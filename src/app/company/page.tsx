import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductCard } from "@/components/marketing/product-card";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Company",
  description:
    "RayneOps is an independent technology company building intelligent software, AI agents, and automation — organized around a portfolio of products and a client solutions division.",
};

export default function CompanyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Company" }]} />

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Company"
            title="An independent technology company, built around a product ecosystem"
            description="RayneOps is an emerging technology company that develops intelligent software products, autonomous AI agents, engineering tools, and workflow automation solutions for individuals, founders, engineers, and organizations. We operate through a portfolio of proprietary products and a client-facing technology solutions division."
          />
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">
              Mission
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              We believe intelligent technology should do more than generate
              answers. It should help people understand problems, make
              better decisions, and turn ideas into meaningful action.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">
              Vision
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              A coherent ecosystem of intelligent products and engineering
              services that founders, engineers, and organizations can
              depend on as real infrastructure for their work — not a
              single tool, but a growing portfolio built on the same
              engineering discipline.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            Engineering philosophy
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Precision over spectacle",
                description:
                  "We'd rather ship a system that does a defined job reliably than a demo that impresses once.",
              },
              {
                title: "Oversight by design",
                description:
                  "Autonomy and human approval aren't opposites. We design explicit approval points into agentic systems from the start.",
              },
              {
                title: "Honest about status",
                description:
                  "Every product on this site shows its real development status. We'd rather say \"in development\" than overstate what's ready.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-border bg-surface p-6"
              >
                <h3 className="font-display text-lg font-semibold text-fg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Product ecosystem"
              title="What we're building"
            />
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            Founder
          </h2>
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
            <div
              aria-hidden="true"
              className="h-20 w-20 shrink-0 rounded-full border border-border bg-surface"
            />
            <div>
              <p className="font-medium text-fg">Founder name — placeholder</p>
              <p className="mt-1 text-sm text-fg-muted">
                Founder bio pending — this section is a placeholder until an
                approved biography and portrait are supplied. It is kept
                separate from the company&rsquo;s core messaging intentionally:
                RayneOps is organized around its products and technology,
                not its founder.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            Long-term direction
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-muted">
            RayneOps is still early. Our focus right now is building each
            product in the portfolio to a point where its real capabilities
            match what&rsquo;s described on this site, and delivering services
            engagements that prove out the same engineering discipline we
            apply to our own products.
          </p>
        </div>
      </section>

      <CtaSection
        title="Want to know more about RayneOps?"
        description="We're happy to talk through our product roadmap, our services approach, or a potential partnership."
        primaryCta={{ label: "Get in Touch", href: "/contact" }}
      />
    </>
  );
}
