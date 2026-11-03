import { analyticsAllowed, CONSENT_COOKIE, parseConsent } from "@/lib/privacy/consent";

// Event names are fixed so analytics stays privacy-conscious: no personal data is ever sent.
export const CONVERSION_EVENTS = [
  "contact_inquiry",
  "newsletter_subscribe",
  "early_access_application",
  "product_interest",
  "service_inquiry",
] as const;
export type ConversionEvent = (typeof CONVERSION_EVENTS)[number];

export interface TrackPayload {
  event: ConversionEvent;
  // Only non-identifying values such as a product or service slug.
  label?: string;
}

// Analytics hook for a future provider. Events are dispatched only when the visitor has
// accepted analytics. A provider script listens for "rayneops:track". No third-party script
// is loaded by this site today.
export function trackEvent(payload: TrackPayload, cookieSource: string = document.cookie): boolean {
  const consent = parseConsent(readConsentCookie(cookieSource));
  if (!analyticsAllowed(consent)) return false;
  window.dispatchEvent(new CustomEvent("rayneops:track", { detail: payload }));
  return true;
}

function readConsentCookie(source: string): string | undefined {
  const entry = source.split("; ").find((item) => item.startsWith(`${CONSENT_COOKIE}=`));
  return entry ? decodeURIComponent(entry.slice(CONSENT_COOKIE.length + 1)) : undefined;
}
