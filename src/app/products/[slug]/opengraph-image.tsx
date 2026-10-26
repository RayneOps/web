import { ImageResponse } from "next/og";

import { getProduct, products } from "@/lib/data/products";
import { STATUS_LABEL } from "@/lib/data/status";
import { OgImageContent } from "@/lib/og-image";

export const alt = "RayneOps product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);

  return new ImageResponse(
    (
      <OgImageContent
        eyebrow={product ? STATUS_LABEL[product.status] : "RayneOps"}
        title={product?.name ?? "RayneOps"}
        description={
          product?.tagline ?? "Engineering Intelligence. Automating Possibilities."
        }
      />
    ),
    size,
  );
}
