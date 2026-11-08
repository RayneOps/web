// Retired public routes. Requests to these paths receive HTTP 410 (Gone) from src/proxy.ts with a generic
// body. Source repositories and stored records are not affected by this list. These paths are server-side
// routing data only and are never rendered.
//
// Every entry matches the path and anything beneath it.

export const RETIRED_PREFIXES: readonly string[] = [
  "/products",
  "/aeryn",
  "/insights",
  "/developer-hub",
  "/early-access",
  "/api/early-access",
  "/api/integrations/raynechat",
  "/api/cron/early-access",
  "/api/newsletter",
];

export function isRetiredPath(pathname: string): boolean {
  return RETIRED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
