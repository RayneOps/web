import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductCard } from "@/components/marketing/product-card";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/lib/data/products";
import { ventures } from "@/lib/data/ventures";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Products",
  description:
    "RayneOps' active software product, OpenOrbit, and the engineering work of Aeryn Systems, each with its honest development status.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
      <div className="container-page py-16 sm:py-20">
        <SectionHeading level={1}
          eyebrow="Products"
          title="Software we develop, with its real status"
          description="RayneOps develops one active independent software product. Its status is shown plainly, and planned work is labelled as planned."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <h2 className="mt-16 font-display text-xl font-semibold text-fg">Engineering work through Aeryn Systems</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {ventures.map((venture) => (
            <ProductCard key={venture.slug} product={venture} />
          ))}
        </div>
      </div>
      <CtaSection
        title="Need a product or system built for your work?"
        description="We work with organizations through AI automation and GTM services."
        primaryCta={{ label: "Discuss a Project", href: "/contact#project-enquiry" }}
        secondaryCta={{ label: "Explore AI Automation", href: "/solutions" }}
      />
    </>
  );
}
