import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ArticlePreview } from "@/components/marketing/article-preview";
import { Hero } from "@/components/marketing/hero";
import { ProductCard } from "@/components/marketing/product-card";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { articles } from "@/lib/data/insights";
import { products } from "@/lib/data/products";
import { AERYN_NAME, forgemind } from "@/lib/data/ventures";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Systems, Automation & Go-To-Market Engineering",
  description:
    "RayneOps designs and implements AI automation and go-to-market systems for businesses, develops software products, and advances autonomous engineering through Aeryn Systems.",
  path: "/",
});

// The two commercial capabilities. GTM and AI Automation are complementary, not interchangeable.
const CAPABILITIES = [
  {
    href: "/gtm",
    label: "GTM Systems & Services",
    body: "Managed, AI-assisted go-to-market work: market research, prospect qualification, outreach, and pipeline operations, measured against metrics you agree.",
    cta: "Explore GTM",
  },
  {
    href: "/solutions",
    label: "AI Automation Services",
    body: "Customer enquiry automation, AI agents, business integrations, document and knowledge workflows, digital workplace solutions, and custom AI applications.",
    cta: "Explore AI Automation",
  },
];

const HOW_WE_WORK = [
  ["Discovery", "We learn the process, the people in it, and where time or quality is lost."],
  ["Solution design", "We agree the scope, the approval points, and how success will be measured."],
  ["Implementation", "We build against your real tools and data, in small increments you can check."],
  ["Testing", "We test on real examples before anything runs unattended, and record the limits."],
  ["Handover", "You receive documentation and training for the people who will run it."],
  ["Support", "Agreed support after handover, scoped in writing."],
];

export default function HomePage() {
  const openorbit = products.find((product) => product.slug === "openorbit");

  return (
    <>
      <Hero />

      <section id="capabilities" className="border-b border-border scroll-mt-24">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading
            eyebrow="What we do"
            title="Two commercial capabilities for businesses"
            description="Our client work starts with the problem in front of you: an operational process to automate, or a go-to-market engine to build."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {CAPABILITIES.map((capability) => (
              <Link
                key={capability.href}
                href={capability.href}
                className="group flex flex-col rounded-2xl border border-border bg-surface p-8 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-md"
              >
                <h3 className="font-display text-2xl font-semibold text-fg">{capability.label}</h3>
                <p className="mt-4 flex-1 text-base leading-relaxed text-fg-muted">{capability.body}</p>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  {capability.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading eyebrow="How we work" title="From first conversation to handover" />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_WE_WORK.map(([title, body], index) => (
              <li key={title} className="rounded-2xl border border-border bg-surface p-6">
                <span className="font-display text-sm font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-fg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {openorbit ? (
        <section className="border-b border-border">
          <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Software product"
                title="OpenOrbit: opportunity intelligence"
                description={openorbit.shortDescription}
              />
              <p className="mt-6 text-sm leading-relaxed text-fg-muted">Status: {openorbit.statusNote}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/products/openorbit" size="lg">Learn about OpenOrbit</Button>
              </div>
            </div>
            <div className="max-w-md lg:justify-self-end">
              <ProductCard product={openorbit} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="theme-obsidian relative overflow-hidden border-b border-border bg-bg bg-grid text-fg">
        <div className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Autonomous engineering</p>
            <h2 className="balance-text mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{AERYN_NAME}</h2>
            <p className="mt-3 text-lg text-fg-muted">by RayneOps</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted">
              Aeryn is an emerging venture in autonomous aerial engineering: aerial robotics research, engineering modelling,
              simulation, and control. It is software first. No flight hardware is offered or claimed.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/aeryn" size="lg">Explore Aeryn Systems</Button>
              <Button href="/aeryn/forgemind" variant="secondary" size="lg">See ForgeMind</Button>
            </div>
          </div>
          <div className="app-window rounded-2xl bg-surface p-6 text-fg">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fg-subtle">Current experiments</p>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-center justify-between gap-4 border-b border-border pb-3">
                <span>Control-system analysis (in {forgemind.name})</span>
                <span className="text-fg-muted">Working</span>
              </li>
              <li className="flex items-center justify-between gap-4 border-b border-border pb-3">
                <span>Mechanical CAD</span>
                <span className="text-fg-muted">Experimental</span>
              </li>
              <li className="flex items-center justify-between gap-4 border-b border-border pb-3">
                <span>Aerial robotics research</span>
                <span className="text-fg-muted">Planned</span>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span>Engineering simulation</span>
                <span className="text-fg-muted">Planned</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Insights" title="Writing from RayneOps" />
            <Button href="/insights" variant="secondary">All insights</Button>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <ArticlePreview key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Tell us the problem you are trying to solve."
        description="Whether it is an operational process or a go-to-market engine, a short description is enough to start a useful conversation."
        primaryCta={{ label: "Discuss a Project", href: "/contact#project-enquiry" }}
        secondaryCta={{ label: "Explore Our Work", href: "/solutions" }}
      />
    </>
  );
}
