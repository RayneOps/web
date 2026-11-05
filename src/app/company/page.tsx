import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductCard } from "@/components/marketing/product-card";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/lib/data/products";
import { ventures } from "@/lib/data/ventures";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Company",
  description:
    "RayneOps is an AI technology company. We design and implement intelligent systems for businesses, develop software products, and advance autonomous engineering through Aeryn Systems.",
  path: "/company",
});

const PRINCIPLES = [
  {
    title: "Precision over spectacle",
    body: "We would rather deliver a system that does a defined job reliably than a demonstration that impresses once.",
  },
  {
    title: "Oversight by design",
    body: "Autonomy and human approval are not opposites. Approval points are designed into every automated process from the start.",
  },
  {
    title: "Honest about status",
    body: "Every product and venture shows its real development status. We would rather say \"in development\" than overstate what is ready.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Company" }]} />

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading level={1}
            eyebrow="Company"
            title="An AI technology company, focused on practical intelligent systems"
            description="RayneOps designs and implements AI automation and go-to-market systems for businesses. We develop our own software, and we advance autonomous engineering through Aeryn Systems, a venture created by RayneOps. We are an early-stage company, and we describe our work as it stands."
          />
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">Mission</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              Intelligent systems should do more than generate answers. They should help organizations run their operations
              more clearly, and help people make better decisions with the time that is freed up.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">Who we help</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              Businesses with repeatable operational work and go-to-market processes that depend on manual effort. We start
              with a specific problem, not a general transformation programme.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">How we operate</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-display text-lg font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading eyebrow="Work" title="What we are building" description="Software and engineering work, with the status of each stated plainly." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
            {ventures.map((venture) => (
              <ProductCard key={venture.slug} product={venture} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">Where we are going</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-muted">
            Our commercial focus is practical AI automation and AI-powered go-to-market services. Over time we expect to
            offer GTM technology on its own, but that platform is under development and is not available. Aeryn is a longer
            engineering effort, and it will only claim what its experiments show.
          </p>
        </div>
      </section>

      <CtaSection
        title="Want to know more about RayneOps?"
        description="We are happy to talk through our services, our products, and where a partnership might make sense."
        primaryCta={{ label: "Get in touch", href: "/contact" }}
        secondaryCta={{ label: "Discuss a Project", href: "/contact#project-enquiry" }}
      />
    </>
  );
}
