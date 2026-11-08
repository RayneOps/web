export const SITE_NAME = "RayneOps";
export const POSITIONING = "Agentic AI, Automation & GTM Engineering";
export const CORE_MESSAGE = "Intelligent systems for business growth.";
export const SITE_DESCRIPTION =
  "RayneOps designs and builds AI agents, business automation workflows and go-to-market systems that help organizations streamline operations, manage customer interactions and improve how they acquire and serve customers.";

export const BUSINESS_EMAIL = "rayneops.hq@gmail.com";
export const WHATSAPP_DISPLAY = "+234 807 080 4833";
export const WHATSAPP_E164 = "+2348070804833";
export const WHATSAPP_URL = "https://wa.me/2348070804833";
/** Verified on 8 November 2026: responds with HTTP 200 and identifies the founder of RayneOps. */
export const FOUNDER_URL = "https://usman.rayneops.dev";

export const PRODUCTION_ORIGIN = "https://www.rayneops.dev";
const CANONICAL_HOSTNAME = "www.rayneops.dev";
const APEX_HOSTNAME = "rayneops.dev";
const DEFAULT_SITE_URL = "http://localhost:3000";

type Env = Record<string, string | undefined>;

let warned = false;

function warnOnce(message: string) {
  if (warned) return;
  warned = true;
  console.warn(`[site-url] ${message}`);
}

// Metadata is generated on the server. A production build must use the real origin; misconfiguration
// warns rather than throws, so builds and tests still run.
export function getSiteUrl(env: Env = process.env): URL {
  const configured = env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  let url: URL;
  try {
    url = new URL(configured || DEFAULT_SITE_URL);
    if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("protocol");
  } catch {
    warnOnce(`NEXT_PUBLIC_SITE_URL is not a valid http(s) URL; falling back to ${DEFAULT_SITE_URL}.`);
    url = new URL(DEFAULT_SITE_URL);
  }
  const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (env.VERCEL_ENV === "production" && isLocal) {
    warnOnce(`Production deployment is using ${url.origin}. Set NEXT_PUBLIC_SITE_URL=${PRODUCTION_ORIGIN}.`);
  }
  // www is the one canonical host, even if NEXT_PUBLIC_SITE_URL still names the apex domain.
  if (url.hostname === APEX_HOSTNAME) url.hostname = CANONICAL_HOSTNAME;
  url.pathname = "/";
  url.search = "";
  url.hash = "";
  return url;
}

// The site root is written without a trailing slash, so canonicals and sitemap entries agree.
export function absoluteUrl(path: string, env?: Env): string {
  const url = new URL(path, getSiteUrl(env));
  return path === "/" ? url.origin : url.toString();
}

/** Only a build for the production origin may be indexed. Preview and local builds never are. */
export function isIndexableDeployment(env: Env = process.env): boolean {
  if (env.VERCEL_ENV === "preview" || env.VERCEL_ENV === "development") return false;
  return getSiteUrl(env).hostname === CANONICAL_HOSTNAME;
}
