import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/config/site";
import { allVentures } from "@/lib/data/catalog";
import { articles } from "@/lib/data/insights";
import { services } from "@/lib/data/services";

// Only indexable pages. Token-bearing, admin, form-only, and API routes are excluded.
const STATIC_ROUTES: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: "2026-11-03" },
  { path: "/products", lastModified: "2026-11-03" },
  { path: "/solutions", lastModified: "2026-10-25" },
  { path: "/early-access", lastModified: "2026-11-03" },
  { path: "/developer-hub", lastModified: "2026-11-03" },
  { path: "/company", lastModified: "2026-10-25" },
  { path: "/insights", lastModified: "2026-10-06" },
  { path: "/contact", lastModified: "2026-10-25" },
  { path: "/privacy", lastModified: "2026-11-03" },
  { path: "/cookies", lastModified: "2026-11-03" },
  { path: "/terms", lastModified: "2026-10-25" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_ROUTES.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: new Date(route.lastModified),
    })),
    ...allVentures.map((venture) => ({
      url: absoluteUrl(`/products/${venture.slug}`),
      lastModified: new Date(venture.updatedAt),
    })),
    ...services.map((service) => ({
      url: absoluteUrl(`/solutions/${service.slug}`),
      lastModified: new Date("2026-10-25"),
    })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/insights/${article.slug}`),
      lastModified: new Date(article.date),
    })),
  ];
}
