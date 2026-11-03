import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductCard } from "@/components/marketing/product-card";
import { VentureDetail } from "@/components/marketing/venture-detail";
import { SectionHeading } from "@/components/ui/section-heading";
import { allVentures, getAnyVenture } from "@/lib/data/catalog";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";

export function generateStaticParams() {
  return allVentures.map((venture) => ({ slug: venture.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const venture = getAnyVenture(slug);
  if (!venture) return {};

  return buildPageMetadata({
    title: venture.name,
    description: venture.shortDescription,
    path: `/products/${venture.slug}`,
    image: `/products/${venture.slug}/opengraph-image`,
    imageAlt: `${venture.name} — ${venture.tagline}`,
  });
}

export default async function VenturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const venture = getAnyVenture(slug);
  if (!venture) notFound();

  const related = allVentures.filter((item) => item.slug !== venture.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: venture.name,
          description: venture.shortDescription,
          path: `/products/${venture.slug}`,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: venture.name },
        ]}
      />
      <VentureDetail venture={venture} />
      <section>
        <div className="container-page pb-20">
          <SectionHeading eyebrow="Portfolio" title="Related ventures" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
