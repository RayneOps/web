import { describe, expect, it } from "vitest";

import { createMemoryStore } from "@/lib/db/memory-store";
import { hashToken } from "@/lib/security/crypto";

import {
  assignCohort,
  authorizeCohort,
  canTransition,
  createCohort,
  dispatchDueInvitations,
  expireTrials,
  inspectInvitation,
  recordActivation,
  redeemInvitation,
  scheduleInvitation,
  submitApplication,
  transitionApplication,
  type ApplicationInput,
} from "./service";

const NOW = new Date("2026-11-03T10:00:00Z");

const application: ApplicationInput = {
  fullName: "Ada Obi",
  email: "Ada@Example.com",
  intendedUse: "Testing an AI coding assistant for backend services.",
  consentTerms: true,
  consentMarketing: false,
};

async function approvedApplicationInCohort() {
  const store = createMemoryStore();
  const submitted = await submitApplication(store, application, NOW);
  if (!submitted.ok) throw new Error("setup failed");
  const id = submitted.applicationId;
  await transitionApplication(store, id, "under_review", "admin", NOW);
  await transitionApplication(store, id, "approved", "admin", NOW);
  const cohort = await createCohort(store, "Cohort 1", "2026-11-15T00:00:00+01:00", "admin");
  if (!cohort) throw new Error("cohort setup failed");
  await assignCohort(store, id, String(cohort.id), "admin", NOW);
  return { store, id, cohortId: String(cohort.id) };
}

async function dispatchWith(store: ReturnType<typeof createMemoryStore>, enabled: boolean, capture?: (url: string) => void) {
  return dispatchDueInvitations(store, {
    now: NOW,
    invitationsEnabled: enabled,
    limit: 10,
    inviteBaseUrl: "https://example.test/invite",
    sendInvitation: async (input) => {
      capture?.(input.inviteUrl);
      return true;
    },
  });
}

describe("application status transitions", () => {
  it("allows the administrator path and blocks skipping review", () => {
    expect(canTransition("submitted", "under_review")).toBe(true);
    expect(canTransition("under_review", "approved")).toBe(true);
    expect(canTransition("submitted", "approved")).toBe(false);
  });

  it("never lets an administrator set invited or active directly", () => {
    expect(canTransition("approved", "active")).toBe(false);
    expect(canTransition("approved", "invited")).toBe(true);
  });
});

describe("application submission", () => {
  it("stores the application with a hashed manage token and normalized email", async () => {
    const store = createMemoryStore();
    const result = await submitApplication(store, application, NOW);
    expect(result.ok).toBe(true);
    const row = store.tables.early_access_applications[0];
    expect(row.email_normalized).toBe("ada@example.com");
    expect(row.manage_token_hash).toBe(hashToken(result.ok ? result.manageToken : ""));
    expect(row.status).toBe("submitted");
    expect(row.consent_marketing_at).toBeNull();
  });

  it("rejects a second application for the same address", async () => {
    const store = createMemoryStore();
    await submitApplication(store, application, NOW);
    const again = await submitApplication(store, { ...application, email: "ADA@example.com" }, NOW);
    expect(again).toEqual({ ok: false, reason: "duplicate" });
  });

  it("refuses to store without terms consent", async () => {
    const store = createMemoryStore();
    const result = await submitApplication(store, { ...application, consentTerms: false }, NOW);
    expect(result.ok).toBe(false);
    expect(store.tables.early_access_applications).toHaveLength(0);
  });
});

describe("invitations", () => {
  it("cannot be scheduled before approval", async () => {
    const store = createMemoryStore();
    const submitted = await submitApplication(store, application, NOW);
    if (!submitted.ok) throw new Error("setup");
    const result = await scheduleInvitation(store, submitted.applicationId, NOW, "admin");
    expect(result).toEqual({ ok: false, reason: "not-approved" });
  });

  it("does not send anything while invitations are disabled", async () => {
    const { store, id } = await approvedApplicationInCohort();
    await scheduleInvitation(store, id, NOW, "admin");
    let sends = 0;
    const summary = await dispatchWith(store, false, () => {
      sends += 1;
    });
    expect(summary.skippedDisabled).toBe(1);
    expect(sends).toBe(0);
  });

  it("does not send for a cohort that has not been authorized", async () => {
    const { store, id } = await approvedApplicationInCohort();
    await scheduleInvitation(store, id, NOW, "admin");
    const summary = await dispatchWith(store, true);
    expect(summary.skippedNotAuthorized).toBe(1);
    expect(store.tables.early_access_invitations[0].status).toBe("scheduled");
  });

  it("sends once an authorized cohort is due, stores only the token hash, and is single-use", async () => {
    const { store, id, cohortId } = await approvedApplicationInCohort();
    await authorizeCohort(store, cohortId, "admin", NOW);
    await scheduleInvitation(store, id, NOW, "admin");

    let sentUrl = "";
    const summary = await dispatchWith(store, true, (url) => {
      sentUrl = url;
    });
    expect(summary.sent).toBe(1);
    const token = sentUrl.split("/").pop() ?? "";
    expect(token.length).toBeGreaterThan(30);

    const stored = store.tables.early_access_invitations[0];
    expect(stored.token_hash).toBe(hashToken(token));
    expect(JSON.stringify(store.tables)).not.toContain(token);
    expect(store.tables.early_access_applications[0].status).toBe("invited");

    expect(await inspectInvitation(store, token, NOW)).toBe("valid");
    expect(await redeemInvitation(store, token, NOW)).toBe("redeemed");
    expect(await redeemInvitation(store, token, NOW)).toBe("invalid");
    expect(await inspectInvitation(store, token, NOW)).toBe("invalid");
  });

  it("treats an expired invitation as invalid", async () => {
    const { store, id, cohortId } = await approvedApplicationInCohort();
    await authorizeCohort(store, cohortId, "admin", NOW);
    await scheduleInvitation(store, id, NOW, "admin");
    let sentUrl = "";
    await dispatchWith(store, true, (url) => {
      sentUrl = url;
    });
    const token = sentUrl.split("/").pop() ?? "";
    const later = new Date(NOW.getTime() + 8 * 86_400_000);
    expect(await inspectInvitation(store, token, later)).toBe("invalid");
    expect(await redeemInvitation(store, token, later)).toBe("invalid");
  });
});

describe("trial activation", () => {
  async function invitedApplication() {
    const setup = await approvedApplicationInCohort();
    await authorizeCohort(setup.store, setup.cohortId, "admin", NOW);
    await scheduleInvitation(setup.store, setup.id, NOW, "admin");
    await dispatchWith(setup.store, true);
    return setup;
  }

  it("records a 15-day trial from the activation timestamp", async () => {
    const { store, id } = await invitedApplication();
    const result = await recordActivation(store, id, "2026-11-03T08:00:00Z", NOW);
    expect(result).toEqual({ ok: true, expiresAt: "2026-11-18T08:00:00.000Z", created: true });
    expect(store.tables.early_access_applications[0].status).toBe("active");
  });

  it("is idempotent when the backend reports the same activation twice", async () => {
    const { store, id } = await invitedApplication();
    await recordActivation(store, id, "2026-11-03T08:00:00Z", NOW);
    const again = await recordActivation(store, id, "2026-11-03T08:00:00Z", NOW);
    expect(again).toEqual({ ok: true, expiresAt: "2026-11-18T08:00:00.000Z", created: false });
    expect(store.tables.trial_activations).toHaveLength(1);
  });

  it("rejects activation for an application that was never invited", async () => {
    const { store, id } = await approvedApplicationInCohort();
    const result = await recordActivation(store, id, "2026-11-03T08:00:00Z", NOW);
    expect(result).toEqual({ ok: false, reason: "not-invited" });
  });

  it("rejects activation timestamps in the future", async () => {
    const { store, id } = await invitedApplication();
    const result = await recordActivation(store, id, "2026-12-01T00:00:00Z", NOW);
    expect(result).toEqual({ ok: false, reason: "future-timestamp" });
  });

  it("marks trials and applications expired after 15 days", async () => {
    const { store, id } = await invitedApplication();
    await recordActivation(store, id, "2026-11-03T08:00:00Z", NOW);
    expect(await expireTrials(store, new Date("2026-11-17T00:00:00Z"))).toBe(0);
    expect(await expireTrials(store, new Date("2026-11-19T00:00:00Z"))).toBe(1);
    expect(store.tables.early_access_applications[0].status).toBe("expired");
  });
});
