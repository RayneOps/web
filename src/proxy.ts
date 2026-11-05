import { NextResponse, type NextRequest } from "next/server";

import { articles } from "@/lib/data/insights";
import { products } from "@/lib/data/products";
import { retiredRouteFor } from "@/lib/data/retired";
import { services } from "@/lib/data/services";
import { ventures } from "@/lib/data/ventures";

// Under Cache Components, a page's shell streams with HTTP 200 before notFound() runs, so an
// unknown detail slug would be a "soft 404". Rewriting unknown slugs to a path that matches no
// route makes Next answer with a real 404 before anything streams.
const SLUG_SETS: { prefix: string; slugs: Set<string> }[] = [
  { prefix: "/products/", slugs: new Set(products.map((product) => product.slug)) },
  { prefix: "/aeryn/", slugs: new Set(ventures.filter((venture) => venture.slug !== "aeryn-systems").map((venture) => venture.slug)) },
  { prefix: "/solutions/", slugs: new Set(services.map((service) => service.slug)) },
  { prefix: "/insights/", slugs: new Set(articles.map((article) => article.slug)) },
];

const UNMATCHED_PATH = "/__rayneops_not_found__";

function safeDecode(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

function goneResponse(initiative: string) {
  const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>No longer available | RayneOps</title></head><body style="font-family:system-ui,sans-serif;max-width:560px;margin:72px auto;padding:0 20px;color:#0B1020"><h1 style="font-size:22px">This page is no longer available</h1><p>${initiative} is no longer an active RayneOps initiative. Explore our current work at <a href="/">rayneops.dev</a>.</p></body></html>`;
  return new NextResponse(body, {
    status: 410,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
  });
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const retired = retiredRouteFor(pathname);
  if (retired) return goneResponse(retired.initiative);

  for (const { prefix, slugs } of SLUG_SETS) {
    if (!pathname.startsWith(prefix)) continue;
    const slug = safeDecode(pathname.slice(prefix.length));
    if (slug === null) return NextResponse.rewrite(new URL(UNMATCHED_PATH, request.url));
    if (slug.length === 0 || slug.includes("/")) return NextResponse.next();
    if (!slugs.has(slug)) {
      return NextResponse.rewrite(new URL(UNMATCHED_PATH, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/products/:path*",
    "/aeryn/:path*",
    "/solutions/:path*",
    "/insights/:path*",
    "/developer-hub/:path*",
    "/early-access/:path*",
    "/api/early-access/:path*",
    "/api/integrations/raynechat/:path*",
    "/api/cron/early-access",
  ],
};
