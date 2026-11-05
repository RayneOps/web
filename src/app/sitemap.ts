import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/config/site";
import { articles } from "@/lib/data/insights";
import { products } from "@/lib/data/products";
import { services } from "@/lib/data/services";
import { forgemind } from "@/lib/data/ventures";

// Only current, indexable pages. Retired initiatives (see src/lib/data/retired.ts), forms,
// token-bearing pages, admin, and API routes are excluded.
const STATIC_ROUTES: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: "2026-11-05" },
  { path: "/solutions", lastModified: "2026-11-05" },
  { path: "/gtm", lastModified: "2026-11-05" },
  { path: "/products", lastModified: "2026-11-05" },
  { path: "/aeryn", lastModified: "2026-11-05" },
  { path: "/insights", lastModified: "2026-11-05" },
  { path: "/company", lastModified: "2026-11-05" },
  { path: "/contact", lastModified: "2026-11-05" },
  { path: "/privacy", lastModified: "2026-11-03" },
  { path: "/cookies", lastModified: "2026-11-03" },
  { path: "/terms", lastModified: "2026-11-03" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_ROUTES.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: new Date(route.lastModified),
    })),
    ...products.map((product) => ({
      url: absoluteUrl(`/products/${product.slug}`),
      lastModified: new Date(product.updatedAt),
    })),
    {
      url: absoluteUrl("/aeryn/forgemind"),
      lastModified: new Date(forgemind.updatedAt),
    },
    ...services.map((service) => ({
      url: absoluteUrl(`/solutions/${service.slug}`),
      lastModified: new Date("2026-11-05"),
    })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/insights/${article.slug}`),
      lastModified: new Date(article.date),
    })),
  ];
}
