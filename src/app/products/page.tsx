import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductCard } from "@/components/marketing/product-card";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/lib/data/products";
import { ventures } from "@/lib/data/ventures";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Products and Ventures",
  description:
    "RayneOps' portfolio of AI software, engineering, and commerce ventures, with each one's honest development status.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
      <div className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Portfolio"
          title="Intelligent products and ventures, each with its real status"
          description="Every RayneOps venture shows where it stands today. Planned and provisional work is labelled as such, so you always know what is available."
        />
        <h2 className="mt-14 font-display text-xl font-semibold text-fg">Software and AI products</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <h2 className="mt-14 font-display text-xl font-semibold text-fg">Engineering and commerce</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {ventures.map((venture) => (
            <ProductCard key={venture.slug} product={venture} />
          ))}
        </div>
      </div>
      <CtaSection
        title="Have an idea for how one of these could fit your work?"
        description="We are glad to talk through fit, timelines, and what is realistic today versus what is still ahead."
        primaryCta={{ label: "Work With Us", href: "/contact" }}
        secondaryCta={{ label: "Explore Solutions", href: "/solutions" }}
      />
    </>
  );
}
