export const SITE_NAME = "RayneOps";
export const COMPANY_LEGAL_NAME = "RayneOps";
export const SITE_DESCRIPTION =
  "RayneOps develops intelligent software products, autonomous AI agents, engineering tools, and workflow automation solutions for individuals, founders, engineers, and organizations.";

const DEFAULT_SITE_URL = "http://localhost:3000";

// Validated once. Production must set NEXT_PUBLIC_SITE_URL to the real https origin.
export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL;
  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("protocol");
    url.pathname = "/";
    url.search = "";
    url.hash = "";
    return url;
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
}

export function absoluteUrl(path: string): string {
  return new URL(path, getSiteUrl()).toString();
}

export const RAYNECHAT_TIMELINE = {
  timezone: "West Africa Time (UTC+1)",
  applicationsOpen: "2026-11-02T00:00:00+01:00",
  firstCohortCutoff: "2026-11-13T23:59:59+01:00",
  cohort1Start: "2026-11-15T00:00:00+01:00",
  cohort2Start: "2026-12-01T00:00:00+01:00",
  cohort3Start: "2026-12-15T00:00:00+01:00",
  paidAccessTarget: "2027-01-01T00:00:00+01:00",
  trialLengthDays: 15,
} as const;
