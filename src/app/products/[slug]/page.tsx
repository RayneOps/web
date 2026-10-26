import { Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductCard } from "@/components/marketing/product-card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { capabilitiesHeading, STATUS_CTA_LABEL } from "@/lib/data/status";
import { getProduct, getRelatedProducts, products } from "@/lib/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const related = getRelatedProducts(slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={product.status} />
            <span className="text-sm text-fg-muted">{product.category}</span>
          </div>
          <h1 className="balance-text mt-5 font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 text-xl font-medium text-accent">
            {product.tagline}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
            {product.shortDescription}
          </p>
          <div className="mt-8">
            <Button href="/contact" size="lg">
              {STATUS_CTA_LABEL[product.status]}
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">
              The problem
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {product.problem}
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">
              Our vision for {product.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {product.vision}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            {capabilitiesHeading(product.status)}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {product.status === "live" || product.status === "beta"
              ? "What this product supports today."
              : "What we're building toward. These capabilities are not all available yet — current status is shown above."}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {product.capabilities.map((capability) => (
              <li key={capability} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-fg-muted">
                  {capability}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            Who it&rsquo;s for
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {product.intendedUsers.map((user) => (
              <li
                key={user}
                className="rounded-lg border border-border bg-surface p-4 text-sm text-fg-muted"
              >
                {user}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            Related products
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {related.map((relatedProduct) => (
              <ProductCard key={relatedProduct.slug} product={relatedProduct} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
