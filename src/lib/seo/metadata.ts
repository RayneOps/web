import type { Metadata } from "next";

import { SITE_NAME, absoluteUrl } from "@/lib/config/site";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  type?: "website" | "article";
}

// Canonical URLs are always absolute, built from NEXT_PUBLIC_SITE_URL and the route path.
export function buildPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  noindex = false,
  type = "website",
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  // Next merges openGraph shallowly, so every page sets the site image explicitly.
  const images = [{ url: absoluteUrl(image ?? "/opengraph-image"), alt: imageAlt ?? title }];

  const verification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: "en_US",
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images: images?.map((image) => image.url),
    },
    ...(verification ? { verification: { google: verification } } : {}),
  };
}
