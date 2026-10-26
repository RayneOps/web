import type { MetadataRoute } from "next";

import { articles } from "@/lib/data/insights";
import { products } from "@/lib/data/products";
import { services } from "@/lib/data/services";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/solutions",
    "/company",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const dynamicRoutes = [
    ...products.map((product) => `/products/${product.slug}`),
    ...services.map((service) => `/solutions/${service.slug}`),
    ...articles.map((article) => `/insights/${article.slug}`),
  ];

  const lastModified = new Date("2026-10-25");

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
  }));
}
