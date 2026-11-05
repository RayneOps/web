import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "GTM Systems & Services",
  description:
    "AI-assisted go-to-market systems from RayneOps: managed market research, prospecting, qualification, outreach, and pipeline operations. Structured engagements, measured against agreed metrics.",
  path: "/gtm",
});

const PROBLEMS = [
  "Target lists are built by hand and go stale quickly",
  "Good-fit prospects are not identified or prioritized consistently",
  "Follow-up depends on who remembers to do it",
  "Pipeline reporting is assembled from several tools each week",
];

const MANAGED_INCLUDES = [
  "Market and account research against criteria you agree",
  "Prospect identification and enrichment from approved sources",
  "Qualification against your ideal-customer definition",
  "Outreach sequencing and response handling, within your approval rules",
  "Pipeline hygiene, follow-up tasks, and reporting",
  "Review of sales operations, with recommendations you decide on",
];

const ENGAGEMENT = [
  ["Define", "Agree the ideal customer, the offer, the channels you are willing to use, and the metrics that matter."],
  ["Set up", "Connect the sources and tools, set the qualification criteria, and agree approval rules for outreach."],
  ["Run", "Operate the research, qualification, and outreach workflow, with a named review point every week."],
  ["Review", "Compare results with the agreed metrics and decide together what to change."],
];

const MEASURED = [
  "Qualified prospects per week against the agreed definition",
  "Response and meeting rates, reported as measured, without estimates",
  "Time from prospect identification to first contact",
  "Pipeline hygiene: records complete, follow-ups completed on time",
];

const CUSTOMER_RESPONSIBILITIES = [
  "A clear ideal-customer definition and offer",
  "Access to the CRM and other tools the workflow uses",
  "Decisions on outreach approval, and responsibility for compliance with the laws that apply to your outreach",
  "Timely review of what is drafted and sent in your name",
];

const FAQ_ITEMS = [
  {
    question: "Do you guarantee sales or meetings?",
    answer:
      "No. We commit to a defined process and to measuring it against metrics agreed before we start. Results depend on your offer, your market, and your follow-through, and we will not promise outcomes we cannot control.",
  },
  {
    question: "Is there a self-service GTM platform I can sign up for?",
    answer:
      "Not yet. RayneOps is developing its own GTM technology, which is intended to become a platform customers can use independently. It is under development and is not available for signup or purchase.",
  },
  {
    question: "What do you need from us to start?",
    answer:
      "An agreed ideal-customer definition, the offer you are promoting, access to the tools the workflow touches, and a named person who can approve outreach.",
  },
];

export default function GtmPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "GTM Systems" }]} />

      <section className="theme-obsidian border-b border-border bg-bg bg-grid text-fg">
        <div className="container-page py-20 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">GTM Systems & Services</p>
          <h1 className="balance-text mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
            Go-to-market work, run as a system you can measure.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
            Go-to-market (GTM) is how a business finds the right customers, reaches them, and turns conversations into
            customers. RayneOps runs that work as a structured, AI-assisted engagement, with clear approval points and
            agreed measures.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact#project-enquiry" size="lg">Discuss a Project</Button>
            <Button href="#managed" variant="secondary" size="lg">See what is included</Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <SectionHeading eyebrow="The problem" title="Where GTM work breaks down" />
          <ul className="space-y-4">
            {PROBLEMS.map((problem) => (
              <li key={problem} className="rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-fg-muted">
                {problem}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="managed" className="border-b border-border scroll-mt-24">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading
            eyebrow="Managed AI GTM"
            title="A structured service, delivered with your team"
            description="RayneOps operates the research, qualification, and outreach workflow with you. Everything is reviewed against rules you approve."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {MANAGED_INCLUDES.map((item) => (
              <li key={item} className="rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-fg-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading eyebrow="How an engagement works" title="Four stages, with a review at each" />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT.map(([title, body], index) => (
              <li key={title} className="rounded-2xl border border-border bg-surface p-6">
                <span className="font-display text-sm font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-fg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Measurement" title="How performance is measured" description="Metrics are agreed before the engagement starts. We report what was measured, not estimates." />
          </div>
          <ul className="space-y-4">
            {MEASURED.map((item) => (
              <li key={item} className="rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-fg-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <SectionHeading eyebrow="Your part" title="What the customer is responsible for" />
          <ul className="space-y-4">
            {CUSTOMER_RESPONSIBILITIES.map((item) => (
              <li key={item} className="rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-fg-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-obsidian border-b border-border bg-bg text-fg">
        <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">GTM Technology</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Under development</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              RayneOps is building its own GTM technology and operational workflows. The long-term goal is a subscription
              platform that customers can use on their own, alongside managed services. That platform is not launched:
              there is no public signup, no subscription, and no demo account.
            </p>
          </div>
          <p className="rounded-2xl border border-border bg-surface/60 p-6 text-sm leading-relaxed text-fg-muted">
            Today, GTM engagements are delivered as managed services, using existing tools and selective custom engineering.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading eyebrow="Questions" title="Frequently asked" />
          <div className="mt-10">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      <CtaSection
        title="Talk about your go-to-market problem"
        description="Tell us about your market, your offer, and what has not worked. We will say honestly whether a managed GTM engagement fits."
        primaryCta={{ label: "Discuss a Project", href: "/contact#project-enquiry" }}
        secondaryCta={{ label: "AI Automation services", href: "/solutions" }}
      />
    </>
  );
}
