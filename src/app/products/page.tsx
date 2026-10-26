import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductCard } from "@/components/marketing/product-card";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "VenturePilot, OpenOrbit, ForgeMind, and Orvia — RayneOps's portfolio of intelligent software products.",
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
      <div className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Product ecosystem"
          title="Intelligent products for founders, engineers, and individuals"
          description="Each RayneOps product is built around a specific kind of work. Development status is shown on every product card so you always know what's available today versus what's still in progress."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
      <CtaSection
        title="Have an idea for how one of these could fit your work?"
        description="We're glad to talk through fit, timelines, and what's realistic today versus what's still ahead."
        primaryCta={{ label: "Work With Us", href: "/contact" }}
        secondaryCta={{ label: "Explore Solutions", href: "/solutions" }}
      />
    </>
  );
}
