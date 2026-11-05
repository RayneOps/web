export const SITE_NAME = "RayneOps";
export const COMPANY_LEGAL_NAME = "RayneOps";
export const SITE_DESCRIPTION =
  "RayneOps develops intelligent software products, autonomous AI agents, engineering tools, and workflow automation solutions for individuals, founders, engineers, and organizations.";

const DEFAULT_SITE_URL = "http://localhost:3000";
const PRODUCTION_SITE_URL = "https://rayneops.dev";

let warned = false;

function warnOnce(message: string) {
  if (warned) return;
  warned = true;
  console.warn(`[site-url] ${message}`);
}

// Metadata is generated on the server. A production build must use the real origin; a development
// run must not silently emit production URLs. Both cases warn (they do not throw), so builds and tests still run.
export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  const raw = configured || DEFAULT_SITE_URL;
  let url: URL;
  try {
    url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("protocol");
  } catch {
    warnOnce(`NEXT_PUBLIC_SITE_URL is not a valid http(s) URL; falling back to ${DEFAULT_SITE_URL}.`);
    url = new URL(DEFAULT_SITE_URL);
  }
  const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (process.env.NODE_ENV === "production" && isLocal) {
    warnOnce(`Production build is using ${url.origin}. Set NEXT_PUBLIC_SITE_URL=${PRODUCTION_SITE_URL} before deploying.`);
  }
  if (process.env.NODE_ENV !== "production" && configured && url.origin === PRODUCTION_SITE_URL) {
    warnOnce(`Development is emitting production URLs (${PRODUCTION_SITE_URL}). Use http://localhost:3000 in .env.local.`);
  }
  url.pathname = "/";
  url.search = "";
  url.hash = "";
  return url;
}

// The site root is written without a trailing slash, so canonicals and sitemap entries agree.
export function absoluteUrl(path: string): string {
  const url = new URL(path, getSiteUrl());
  return path === "/" ? url.origin : url.toString();
}
