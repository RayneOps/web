import type { Row, RowStore } from "@/lib/db/store";
import { generateToken, hashToken } from "@/lib/security/crypto";

import { trialExpiryFor } from "./timeline";

export const APPLICATION_STATUSES = [
  "submitted",
  "under_review",
  "approved",
  "waitlisted",
  "declined",
  "invited",
  "active",
  "expired",
  "withdrawn",
] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

// Allowed status changes. "invited" and "active" are set by the invitation dispatcher and the
// activation integration, never directly by an administrator.
export const APPLICATION_TRANSITIONS: Record<ApplicationStatus, readonly ApplicationStatus[]> = {
  submitted: ["under_review", "withdrawn"],
  under_review: ["approved", "waitlisted", "declined", "withdrawn"],
  approved: ["invited", "waitlisted", "withdrawn"],
  waitlisted: ["approved", "declined", "withdrawn"],
  invited: ["active", "expired", "withdrawn"],
  active: ["expired"],
  declined: [],
  expired: [],
  withdrawn: [],
};

export const INVITATION_TTL_DAYS = 7;
export const CONSENT_TEXT_VERSION = "2026-11-03";

export interface ApplicationInput {
  fullName: string;
  email: string;
  organization?: string;
  role?: string;
  intendedUse: string;
  experienceLevel?: "beginner" | "intermediate" | "advanced" | "professional";
  consentTerms: boolean;
  consentMarketing: boolean;
}

export type SubmitResult =
  | { ok: true; applicationId: string; manageToken: string }
  | { ok: false; reason: "duplicate" | "error" };

export function canTransition(from: ApplicationStatus, to: ApplicationStatus): boolean {
  return APPLICATION_TRANSITIONS[from].includes(to);
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function submitApplication(
  store: RowStore,
  input: ApplicationInput,
  now: Date,
): Promise<SubmitResult> {
  if (!input.consentTerms) return { ok: false, reason: "error" };

  const manageToken = generateToken();
  const result = await store.insert("early_access_applications", {
    full_name: input.fullName.trim(),
    email: input.email.trim(),
    email_normalized: normalizeEmail(input.email),
    organization: input.organization?.trim() || null,
    role: input.role?.trim() || null,
    intended_use: input.intendedUse.trim(),
    experience_level: input.experienceLevel ?? null,
    status: "submitted",
    consent_terms_at: now.toISOString(),
    consent_marketing_at: input.consentMarketing ? now.toISOString() : null,
    consent_text_version: CONSENT_TEXT_VERSION,
    manage_token_hash: hashToken(manageToken),
    updated_at: now.toISOString(),
  });

  if (!result.ok) return { ok: false, reason: result.reason === "duplicate" ? "duplicate" : "error" };
  return { ok: true, applicationId: String(result.row.id), manageToken };
}

export async function getApplicationByManageToken(store: RowStore, token: string): Promise<Row | null> {
  const rows = await store.select("early_access_applications", { manage_token_hash: hashToken(token) }, { limit: 1 });
  return rows[0] ?? null;
}

export async function transitionApplication(
  store: RowStore,
  applicationId: string,
  to: ApplicationStatus,
  actor: string,
  now: Date,
): Promise<{ ok: true } | { ok: false; reason: "not-found" | "invalid-transition" }> {
  const [application] = await store.select("early_access_applications", { id: applicationId }, { limit: 1 });
  if (!application) return { ok: false, reason: "not-found" };

  const from = String(application.status) as ApplicationStatus;
  if (!canTransition(from, to)) return { ok: false, reason: "invalid-transition" };

  await store.update("early_access_applications", { id: applicationId }, {
    status: to,
    updated_at: now.toISOString(),
  });
  await audit(store, actor, "application.status", "early_access_applications", applicationId, { from, to });
  return { ok: true };
}

export async function createCohort(store: RowStore, name: string, startsAt: string | null, actor: string) {
  const result = await store.insert("cohorts", { name: name.trim(), status: "draft", starts_at: startsAt });
  if (!result.ok) return null;
  await audit(store, actor, "cohort.create", "cohorts", String(result.row.id), { name });
  return result.row;
}

export async function assignCohort(
  store: RowStore,
  applicationId: string,
  cohortId: string,
  actor: string,
  now: Date,
): Promise<boolean> {
  const updated = await store.update("early_access_applications", { id: applicationId }, {
    cohort_id: cohortId,
    updated_at: now.toISOString(),
  });
  if (updated.length === 0) return false;
  await audit(store, actor, "application.assign_cohort", "early_access_applications", applicationId, { cohortId });
  return true;
}

export async function authorizeCohort(store: RowStore, cohortId: string, actor: string, now: Date): Promise<boolean> {
  const updated = await store.update("cohorts", { id: cohortId }, {
    authorized_at: now.toISOString(),
    authorized_by: actor,
    status: "scheduled",
  });
  if (updated.length === 0) return false;
  await audit(store, actor, "cohort.authorize", "cohorts", cohortId, {});
  return true;
}

export async function scheduleInvitation(
  store: RowStore,
  applicationId: string,
  scheduledFor: Date,
  actor: string,
): Promise<{ ok: true } | { ok: false; reason: "not-approved" | "no-cohort" | "not-found" }> {
  const [application] = await store.select("early_access_applications", { id: applicationId }, { limit: 1 });
  if (!application) return { ok: false, reason: "not-found" };
  if (application.status !== "approved") return { ok: false, reason: "not-approved" };
  if (!application.cohort_id) return { ok: false, reason: "no-cohort" };

  // The plain invitation token is generated at dispatch time, so no hash exists yet.
  await store.insert("early_access_invitations", {
    application_id: applicationId,
    token_hash: null,
    status: "scheduled",
    scheduled_for: scheduledFor.toISOString(),
    expires_at: new Date(scheduledFor.getTime() + INVITATION_TTL_DAYS * 86_400_000).toISOString(),
  });
  await audit(store, actor, "invitation.schedule", "early_access_applications", applicationId, {
    scheduledFor: scheduledFor.toISOString(),
  });
  return { ok: true };
}

export interface DispatchSummary {
  sent: number;
  skippedDisabled: number;
  skippedNotAuthorized: number;
  failed: number;
}

export async function dispatchDueInvitations(
  store: RowStore,
  deps: {
    now: Date;
    invitationsEnabled: boolean;
    limit: number;
    inviteBaseUrl: string;
    sendInvitation: (input: { to: string; name: string; inviteUrl: string; expiresAt: string }) => Promise<boolean>;
  },
): Promise<DispatchSummary> {
  const summary: DispatchSummary = { sent: 0, skippedDisabled: 0, skippedNotAuthorized: 0, failed: 0 };
  const due = await store.listDueInvitations(deps.now.toISOString(), deps.limit);

  for (const invitation of due) {
    if (!deps.invitationsEnabled) {
      summary.skippedDisabled += 1;
      continue;
    }

    const [application] = await store.select("early_access_applications", { id: String(invitation.application_id) }, { limit: 1 });
    if (!application || application.status !== "approved" || !application.cohort_id) {
      summary.skippedNotAuthorized += 1;
      continue;
    }

    const [cohort] = await store.select("cohorts", { id: String(application.cohort_id) }, { limit: 1 });
    if (!cohort || !cohort.authorized_at) {
      summary.skippedNotAuthorized += 1;
      continue;
    }

    const token = generateToken();
    const expiresAt = new Date(deps.now.getTime() + INVITATION_TTL_DAYS * 86_400_000).toISOString();
    const delivered = await deps.sendInvitation({
      to: String(application.email),
      name: String(application.full_name),
      inviteUrl: `${deps.inviteBaseUrl}/${token}`,
      expiresAt,
    });
    if (!delivered) {
      summary.failed += 1;
      continue;
    }

    await store.update("early_access_invitations", { id: String(invitation.id) }, {
      token_hash: hashToken(token),
      status: "sent",
      sent_at: deps.now.toISOString(),
      expires_at: expiresAt,
    });
    await store.update("early_access_applications", { id: String(application.id) }, {
      status: "invited",
      updated_at: deps.now.toISOString(),
    });
    await audit(store, "system", "invitation.sent", "early_access_invitations", String(invitation.id), {});
    summary.sent += 1;
  }

  return summary;
}

// Read-only check used by the invitation landing page. It does not consume the link, so email
// link scanners cannot burn a single-use invitation.
export async function inspectInvitation(store: RowStore, token: string, now: Date): Promise<"valid" | "invalid"> {
  const rows = await store.select("early_access_invitations", { token_hash: hashToken(token), status: "sent" }, { limit: 1 });
  const invitation = rows[0];
  if (!invitation) return "invalid";
  return new Date(String(invitation.expires_at)).getTime() > now.getTime() ? "valid" : "invalid";
}

export async function redeemInvitation(store: RowStore, token: string, now: Date): Promise<"redeemed" | "invalid"> {
  const row = await store.redeemInvitation(hashToken(token), now.toISOString());
  if (!row) return "invalid";
  await audit(store, "applicant", "invitation.redeemed", "early_access_invitations", String(row.id), {});
  return "redeemed";
}

export type ActivationResult =
  | { ok: true; expiresAt: string; created: boolean }
  | { ok: false; reason: "not-found" | "not-invited" | "future-timestamp" | "invalid-timestamp" };

// Called only by the RayneChat backend integration, after its own entitlement system activates
// the account. The website records the activation and the expiry; it does not grant access.
export async function recordActivation(
  store: RowStore,
  applicationId: string,
  activatedAtIso: string,
  now: Date,
): Promise<ActivationResult> {
  const activatedAt = new Date(activatedAtIso);
  if (Number.isNaN(activatedAt.getTime())) return { ok: false, reason: "invalid-timestamp" };
  if (activatedAt.getTime() > now.getTime() + 5 * 60_000) return { ok: false, reason: "future-timestamp" };

  const [application] = await store.select("early_access_applications", { id: applicationId }, { limit: 1 });
  if (!application) return { ok: false, reason: "not-found" };

  const existing = await store.select("trial_activations", { application_id: applicationId }, { limit: 1 });
  if (existing[0]) return { ok: true, expiresAt: String(existing[0].expires_at), created: false };

  if (application.status !== "invited") return { ok: false, reason: "not-invited" };

  const expiresAt = trialExpiryFor(activatedAt).toISOString();
  const inserted = await store.insert("trial_activations", {
    application_id: applicationId,
    activated_at: activatedAt.toISOString(),
    expires_at: expiresAt,
    status: "active",
    source: "raynechat-backend",
  });
  if (!inserted.ok) {
    const [raced] = await store.select("trial_activations", { application_id: applicationId }, { limit: 1 });
    return { ok: true, expiresAt: String(raced?.expires_at ?? expiresAt), created: false };
  }

  await store.update("early_access_applications", { id: applicationId }, {
    status: "active",
    updated_at: now.toISOString(),
  });
  await audit(store, "raynechat-backend", "trial.activated", "trial_activations", applicationId, { expiresAt });
  return { ok: true, expiresAt, created: true };
}

export async function expireTrials(store: RowStore, now: Date): Promise<number> {
  const active = await store.select("trial_activations", { status: "active" });
  let expired = 0;
  for (const activation of active) {
    if (new Date(String(activation.expires_at)).getTime() > now.getTime()) continue;
    await store.update("trial_activations", { id: String(activation.id) }, { status: "expired" });
    await store.update("early_access_applications", { id: String(activation.application_id) }, {
      status: "expired",
      updated_at: now.toISOString(),
    });
    expired += 1;
  }
  return expired;
}

export async function audit(
  store: RowStore,
  actor: string,
  action: string,
  entity: string,
  entityId: string | null,
  details: Record<string, unknown>,
) {
  await store.insert("admin_audit_log", { actor, action, entity, entity_id: entityId, details });
}
