import { ImageResponse } from "next/og";

import { getService, services } from "@/lib/data/services";
import { OgImageContent } from "@/lib/og-image";

export const alt = "RayneOps Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  return new ImageResponse(
    (
      <OgImageContent
        eyebrow="RayneOps Solutions"
        title={service?.name ?? "RayneOps Solutions"}
        description={
          service?.shortDescription ??
          "AI engineering and business automation for your organization."
        }
      />
    ),
    size,
  );
}
