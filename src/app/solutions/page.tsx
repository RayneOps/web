import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/seo/metadata";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ServiceCard } from "@/components/marketing/service-card";
import { CtaSection } from "@/components/ui/cta-section";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/data/services";

export const metadata: Metadata = buildPageMetadata({
  title: "Solutions",
  description:
    "RayneOps Solutions helps startups, SMEs, and growing organizations put AI agents, automation, and custom software to work on real operations.",
  path: "/solutions",
});

const USE_CASES = [
  {
    title: "Reduce manual operational work",
    description:
      "Replace repetitive, multi-step manual processes with automation that still leaves room for human review where it matters.",
  },
  {
    title: "Scale customer-facing support",
    description:
      "Handle a higher volume of customer and internal questions without a proportional increase in support headcount.",
  },
  {
    title: "Connect systems that don't talk to each other",
    description:
      "Close the gaps between the tools your business already runs on, instead of maintaining the same data in multiple places.",
  },
  {
    title: "Turn scattered data into decisions",
    description:
      "Build research and reporting pipelines that keep decision-makers working from current, structured information.",
  },
];

const ENGAGEMENT_PROCESS = [
  {
    step: "Discovery call",
    description:
      "We learn about your current process, tools, and what success looks like for this specific engagement.",
  },
  {
    step: "Scoping & proposal",
    description:
      "We define what we'll build, what it integrates with, and where approval or oversight steps belong in the workflow.",
  },
  {
    step: "Build",
    description:
      "We build against your real systems, with regular check-ins so there are no surprises at delivery.",
  },
  {
    step: "Handoff & support",
    description:
      "You get documentation and a clear picture of how to operate and maintain what we built.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Do you work with early-stage companies, or only larger organizations?",
    answer:
      "We work with startups, SMEs, and growing organizations. The right engagement size depends on the scope of the problem, not the size of your team.",
  },
  {
    question: "Can you integrate with the tools we already use?",
    answer:
      "In most cases, yes. We scope integration feasibility during discovery and proposal, before any build work begins.",
  },
  {
    question: "What happens if the automated process needs a human decision?",
    answer:
      "We design explicit approval points into the workflow itself, rather than treating human review as an afterthought. Where a decision is high-stakes or hard to reverse, a person stays in the loop.",
  },
  {
    question: "Do you offer ongoing support after delivery?",
    answer:
      "We scope support and maintenance as part of the engagement proposal, based on what the specific project needs.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="RayneOps Solutions"
            title="AI engineering and business automation for your organization"
            description="RayneOps Solutions is our commercial services division. We help startups, SMEs, and growing organizations put agentic AI and automation to work on their own operations — with the oversight that real business processes need."
          />
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            Our services
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            What this looks like in practice
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {USE_CASES.map((useCase) => (
              <div
                key={useCase.title}
                className="rounded-lg border border-border bg-surface p-6"
              >
                <h3 className="font-display text-lg font-semibold text-fg">
                  {useCase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            How an engagement works
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_PROCESS.map((item, index) => (
              <li key={item.step} className="rounded-lg border border-border bg-surface p-6">
                <span className="font-display text-sm font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-fg">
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
        <div className="container-page py-16 sm:py-20">
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <div className="mt-8">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      <CtaSection
        title="Ready to scope your project?"
        description="Tell us about your process and what you're trying to achieve. We'll follow up to schedule a discovery call."
        primaryCta={{ label: "Request a Consultation", href: "/contact" }}
      />
    </>
  );
}
