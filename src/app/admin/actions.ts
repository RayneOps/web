"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_TTL_SECONDS,
  checkPassphrase,
  createAdminSession,
  readAdminConfig,
  verifyAdminSession,
} from "@/lib/security/admin";
import { getStore } from "@/lib/db";
import {
  APPLICATION_STATUSES,
  assignCohort,
  authorizeCohort,
  createCohort,
  scheduleInvitation,
  transitionApplication,
  type ApplicationStatus,
} from "@/lib/early-access/service";
import { applicationDecisionEmail } from "@/lib/email/templates";
import { sendTransactionalEmail } from "@/lib/email/transactional";
import { isRateLimited } from "@/lib/rate-limit";

const ADMIN_ACTOR = "admin";
const DECISIONS = ["approved", "waitlisted", "declined"] as const;

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function isAdminSession(): Promise<boolean> {
  const config = readAdminConfig();
  if (!config) return false;
  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSession(token, config.sessionSecret, Math.floor(Date.now() / 1000));
}

// Every mutation calls this first. Server actions are reachable by direct POST, so the check cannot live only in the page.
async function requireAdmin() {
  if (!(await isAdminSession())) redirect("/admin/login?reason=session");
}

export async function loginAction(_previous: unknown, formData: FormData) {
  const config = readAdminConfig();
  if (!config) return { error: "Administration is not configured on this deployment." };

  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || requestHeaders.get("x-real-ip") || "unknown";
  if (await isRateLimited(ip, "admin-login")) {
    return { error: "Too many sign-in attempts. Please wait and try again." };
  }

  const passphrase = formString(formData, "passphrase");
  if (!passphrase || !checkPassphrase(passphrase, config.passphrase)) {
    return { error: "That passphrase is not correct." };
  }

  const token = createAdminSession(config.sessionSecret, Math.floor(Date.now() / 1000));
  (await cookies()).set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: ADMIN_SESSION_TTL_SECONDS,
  });
  redirect("/admin");
}

export async function logoutAction() {
  (await cookies()).delete({ name: ADMIN_COOKIE_NAME, path: "/admin" });
  redirect("/admin/login");
}

const transitionSchema = z.object({
  applicationId: z.string().uuid(),
  to: z.enum(APPLICATION_STATUSES),
});

export async function transitionAction(formData: FormData) {
  await requireAdmin();
  const store = getStore();
  if (!store) redirect("/admin?error=unavailable");

  const input = transitionSchema.safeParse({
    applicationId: formString(formData, "applicationId"),
    to: formString(formData, "to"),
  });
  if (!input.success) redirect("/admin?error=invalid");

  const now = new Date();
  const result = await transitionApplication(store, input.data.applicationId, input.data.to as ApplicationStatus, ADMIN_ACTOR, now);
  if (!result.ok) redirect(`/admin?error=${result.reason}`);

  if ((DECISIONS as readonly string[]).includes(input.data.to)) {
    const [application] = await store.select("early_access_applications", { id: input.data.applicationId }, { limit: 1 });
    if (application) {
      const decision = input.data.to as (typeof DECISIONS)[number];
      const email = applicationDecisionEmail({ name: String(application.full_name), decision });
      await sendTransactionalEmail({ to: String(application.email), subject: email.subject, html: email.html, text: email.text });
    }
  }
  redirect("/admin?saved=status");
}

export async function createCohortAction(formData: FormData) {
  await requireAdmin();
  const store = getStore();
  if (!store) redirect("/admin?error=unavailable");
  const name = formString(formData, "name");
  const startsAt = formString(formData, "startsAt");
  if (name.length < 2 || name.length > 80) redirect("/admin?error=invalid");
  const startIso = startsAt ? new Date(startsAt).toISOString() : null;
  await createCohort(store, name, startIso, ADMIN_ACTOR);
  redirect("/admin?saved=cohort");
}

export async function assignCohortAction(formData: FormData) {
  await requireAdmin();
  const store = getStore();
  if (!store) redirect("/admin?error=unavailable");
  const applicationId = formString(formData, "applicationId");
  const cohortId = formString(formData, "cohortId");
  if (!z.string().uuid().safeParse(applicationId).success || !z.string().uuid().safeParse(cohortId).success) {
    redirect("/admin?error=invalid");
  }
  await assignCohort(store, applicationId, cohortId, ADMIN_ACTOR, new Date());
  redirect("/admin?saved=cohort-assigned");
}

export async function authorizeCohortAction(formData: FormData) {
  await requireAdmin();
  const store = getStore();
  if (!store) redirect("/admin?error=unavailable");
  const cohortId = formString(formData, "cohortId");
  if (!z.string().uuid().safeParse(cohortId).success) redirect("/admin?error=invalid");
  await authorizeCohort(store, cohortId, ADMIN_ACTOR, new Date());
  redirect("/admin?saved=cohort-authorized");
}

export async function scheduleInvitationAction(formData: FormData) {
  await requireAdmin();
  const store = getStore();
  if (!store) redirect("/admin?error=unavailable");
  const applicationId = formString(formData, "applicationId");
  const when = formString(formData, "scheduledFor");
  const scheduled = new Date(when);
  if (!z.string().uuid().safeParse(applicationId).success || Number.isNaN(scheduled.getTime())) {
    redirect("/admin?error=invalid");
  }
  const result = await scheduleInvitation(store, applicationId, scheduled, ADMIN_ACTOR);
  if (!result.ok) redirect(`/admin?error=${result.reason}`);
  redirect("/admin?saved=invitation-scheduled");
}

const privacyStatuses = ["received", "in_progress", "completed", "rejected"] as const;

export async function privacyRequestAction(formData: FormData) {
  await requireAdmin();
  const store = getStore();
  if (!store) redirect("/admin?error=unavailable");
  const id = formString(formData, "id");
  const status = formString(formData, "status");
  if (!z.string().uuid().safeParse(id).success || !(privacyStatuses as readonly string[]).includes(status)) {
    redirect("/admin?error=invalid");
  }
  await store.update("privacy_requests", { id }, {
    status,
    completed_at: status === "completed" ? new Date().toISOString() : null,
  });
  redirect("/admin?saved=privacy");
}

