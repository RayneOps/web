// Discontinued initiatives and their public routes. Requests to these paths receive HTTP 410 (Gone)
// from src/proxy.ts. Source repositories and stored records are not deleted by this list.
//
// Matching: "exact" matches the path only; "prefix" matches the path and anything beneath it.

export interface RetiredRoute {
  path: string;
  match: "exact" | "prefix";
  initiative: string;
}

export const RETIRED_ROUTES: RetiredRoute[] = [
  { path: "/products/venturepilot", match: "exact", initiative: "VenturePilot AI" },
  { path: "/products/orvia", match: "exact", initiative: "Orvia AI" },
  { path: "/products/operyn", match: "exact", initiative: "Operyn" },
  { path: "/products/raynechat", match: "exact", initiative: "RayneChat" },
  { path: "/products/rayneops-store", match: "exact", initiative: "RayneOps Store" },
  { path: "/developer-hub", match: "prefix", initiative: "RayneOps Developer Hub" },
  { path: "/early-access", match: "prefix", initiative: "RayneChat early access" },
  { path: "/api/early-access", match: "prefix", initiative: "RayneChat early access" },
  { path: "/api/integrations/raynechat", match: "prefix", initiative: "RayneChat integration" },
  { path: "/api/cron/early-access", match: "exact", initiative: "RayneChat invitation dispatch" },
  { path: "/solutions/workflow-automation", match: "exact", initiative: "Earlier service listing (superseded)" },
  { path: "/solutions/custom-software-integration", match: "exact", initiative: "Earlier service listing (superseded)" },
  { path: "/solutions/data-research-intelligence", match: "exact", initiative: "Earlier service listing (superseded)" },
];

export function retiredRouteFor(pathname: string): RetiredRoute | undefined {
  return RETIRED_ROUTES.find((route) =>
    route.match === "exact"
      ? pathname === route.path || pathname === `${route.path}/`
      : pathname === route.path || pathname.startsWith(`${route.path}/`),
  );
}
