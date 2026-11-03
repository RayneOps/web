import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin",
        "/early-access/invite/",
        "/early-access/manage",
        "/newsletter/confirm",
        "/newsletter/unsubscribe",
        "/newsletter/preferences",
      ],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
