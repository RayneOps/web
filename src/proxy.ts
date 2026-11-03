import { NextResponse, type NextRequest } from "next/server";

import { allVentures } from "@/lib/data/catalog";
import { articles } from "@/lib/data/insights";
import { services } from "@/lib/data/services";

// Under Cache Components, a page's shell streams with HTTP 200 before notFound() runs, so an
// unknown detail slug would be a "soft 404". Rewriting unknown slugs to a path that matches no
// route makes Next answer with a real 404 before anything streams.
const SLUG_SETS: { prefix: string; slugs: Set<string> }[] = [
  { prefix: "/products/", slugs: new Set(allVentures.map((venture) => venture.slug)) },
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

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
  matcher: ["/products/:path*", "/solutions/:path*", "/insights/:path*"],
};
