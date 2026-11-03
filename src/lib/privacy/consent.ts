// Cookie-consent state. The banner writes a first-party cookie that records the visitor's
// choice. Strictly necessary cookies (none are set by this site beyond the admin session,
// which is only issued after sign-in) do not need consent. Optional categories do.
export const CONSENT_COOKIE = "rayneops_consent";
export const CONSENT_VERSION = 1;

export interface ConsentState {
  version: number;
  analytics: boolean;
  decidedAt: string;
}

export function parseConsent(raw: string | undefined | null): ConsentState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (parsed.version !== CONSENT_VERSION || typeof parsed.analytics !== "boolean") return null;
    if (typeof parsed.decidedAt !== "string") return null;
    return { version: parsed.version, analytics: parsed.analytics, decidedAt: parsed.decidedAt };
  } catch {
    return null;
  }
}

export function serializeConsent(analytics: boolean, now: Date = new Date()): string {
  return JSON.stringify({ version: CONSENT_VERSION, analytics, decidedAt: now.toISOString() });
}

export function analyticsAllowed(state: ConsentState | null): boolean {
  return state?.analytics === true;
}
