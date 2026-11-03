import { ImageResponse } from "next/og";

import { allVentures, getAnyVenture } from "@/lib/data/catalog";
import { STATUS_LABEL } from "@/lib/data/status";
import { OgImageContent } from "@/lib/og-image";

export const alt = "RayneOps product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return allVentures.map((venture) => ({ slug: venture.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const venture = getAnyVenture(slug);

  return new ImageResponse(
    (
      <OgImageContent
        eyebrow={venture ? STATUS_LABEL[venture.status] : "RayneOps"}
        title={venture?.name ?? "RayneOps"}
        description={venture?.tagline ?? "Engineering Intelligence. Automating Possibilities."}
      />
    ),
    size,
  );
}
