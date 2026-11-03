import { Hammer, ShieldCheck, Workflow } from "lucide-react";
import type { Metadata } from "next";

import { ArticlePreview } from "@/components/marketing/article-preview";
import { Hero } from "@/components/marketing/hero";
import { ProductCard } from "@/components/marketing/product-card";
import { ServiceCard } from "@/components/marketing/service-card";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { articles } from "@/lib/data/insights";
import { products } from "@/lib/data/products";
import { services } from "@/lib/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Intelligence. Automating Possibilities.",
  description:
    "RayneOps develops intelligent software products, autonomous AI agents, engineering tools, and workflow automation solutions for individuals, founders, engineers, and organizations.",
  path: "/",
});

const CAPABILITIES = [
  {
    icon: Workflow,
    title: "Agentic systems",
    description:
      "AI agents that plan across multiple steps, take real actions through your tools, and know when to stop and ask for approval.",
  },
  {
    icon: Hammer,
    title: "Engineering-grade software",
    description:
      "Products and integrations built to run as part of a real business, not demos — with the testing and documentation that implies.",
  },
  {
    icon: ShieldCheck,
    title: "Accountable automation",
    description:
      "Automation designed with clear approval points and audit trails, so speed never comes at the cost of oversight.",
  },
];

const APPROACH = [
  {
    step: "Understand",
    description:
      "We start with the actual process or problem, not a predefined tool. What's the current workflow, who's involved, and where does it break down?",
  },
  {
    step: "Design",
    description:
      "We design the system around that process, deciding deliberately what should run autonomously and where a person needs to stay in the loop.",
  },
  {
    step: "Build & operate",
    description:
      "We build against your real tools and data, then hand over documentation and monitoring so the system stays accountable after launch.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading
            eyebrow="Who we are"
            title="A technology company building a portfolio of intelligent products"
            description="RayneOps develops intelligent software products, autonomous AI agents, engineering tools, and workflow automation solutions for individuals, founders, engineers, and organizations. We operate a portfolio of proprietary products alongside a client-facing technology solutions division."
          />
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading
            eyebrow="Capabilities"
            title="How we think about building intelligent systems"
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {CAPABILITIES.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-border bg-surface p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-fg">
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
        <div className="container-page py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Product ecosystem"
              title="Intelligent products for founders, engineers, and individuals"
              description="Each product is built around a specific kind of work. Development status is shown on every product so you always know what's available today."
            />
            <Button href="/products" variant="secondary">
              View all products
            </Button>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="RayneOps Solutions"
              title="AI engineering and automation for your organization"
              description="Our commercial services division helps startups, SMEs, and growing organizations put agentic AI and automation to work on their own operations."
            />
            <Button href="/solutions" variant="secondary">
              Explore Solutions
            </Button>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading
            eyebrow="How we work"
            title="Our approach to engineering intelligent systems"
            description="Every engagement, whether it's a product on our roadmap or a client project, follows the same discipline."
          />
          <ol className="mt-12 grid gap-8 sm:grid-cols-3">
            {APPROACH.map((item, index) => (
              <li key={item.step} className="rounded-lg border border-border bg-surface p-6">
                <span className="font-display text-sm font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-fg">
                  {item.step}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Insights"
              title="Recent thinking from RayneOps"
            />
            <Button href="/insights" variant="secondary">
              View all insights
            </Button>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <ArticlePreview key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">RayneChat early access</p>
            <h2 className="balance-text mt-3 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Applications for the first cohort are open
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              Apply to test RayneChat in a small cohort and help shape it before it opens more widely. Applications for the
              first cohort close on November 13, 2026. Approval is not automatic.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:justify-end">
            <Button href="/early-access" size="lg">Read about early access</Button>
            <Button href="/developer-hub#newsletter" variant="secondary" size="lg">Get RayneOps Weekly</Button>
          </div>
        </div>
      </section>

      <CtaSection
        title="Let's build what's next."
        description="Whether you're exploring our products or need a custom AI system for your organization, we're ready to talk about what you're trying to build."
        primaryCta={{ label: "Explore Our Products", href: "/products" }}
        secondaryCta={{ label: "Work With Us", href: "/contact" }}
      />
    </>
  );
}
