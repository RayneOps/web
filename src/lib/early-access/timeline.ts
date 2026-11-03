import { RAYNECHAT_TIMELINE } from "@/lib/config/site";

export type ApplicationWindow = "not-yet-open" | "open" | "closed";

export function getApplicationWindow(now: Date = new Date()): ApplicationWindow {
  if (now < new Date(RAYNECHAT_TIMELINE.applicationsOpen)) return "not-yet-open";
  if (now > new Date(RAYNECHAT_TIMELINE.firstCohortCutoff)) return "closed";
  return "open";
}

export function trialExpiryFor(activatedAt: Date): Date {
  return new Date(activatedAt.getTime() + RAYNECHAT_TIMELINE.trialLengthDays * 24 * 60 * 60 * 1000);
}

export function isTrialActive(expiresAt: Date, now: Date = new Date()): boolean {
  return now < expiresAt;
}
