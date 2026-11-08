import { ArrowRight, Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { HeroDiagram, HeroDiagramCompact } from "@/components/diagrams/hero-diagram";
import { WorkflowDiagram } from "@/components/diagrams/workflow-diagram";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/ui/cta-section";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { POSITIONING, SITE_DESCRIPTION } from "@/lib/config/site";
import { AI_OFFERINGS } from "@/lib/data/ai-automation";
import { GTM_EXAMPLE_WORKFLOW } from "@/lib/data/gtm";
import { PRIMARY_CTA } from "@/lib/data/nav";
import { OVERSIGHT_PRINCIPLES, PROCESS } from "@/lib/data/process";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Agents, Business Automation & GTM Engineering | RayneOps",
  description: SITE_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

const CAPABILITIES = [
  {
    title: "Agentic AI Systems",
    body: "Software agents that work through multi-step tasks using your tools, and stop for a person when a decision needs judgement.",
    examples: ["Task agents with a written scope", "Research and reporting", "AI-enabled internal tools"],
    href: "/ai-automation#ai-agents",
    cta: "Explore AI agents",
  },
  {
    title: "Business Automation",
    body: "Enquiries, approvals, documents and data that move between your systems without manual copying.",
    examples: ["Customer enquiry handling", "Request and approval workflows", "Application integrations"],
    href: "/ai-automation#customer-enquiry-automation",
    cta: "Explore automation",
  },
  {
    title: "GTM Engineering",
    body: "The systems behind how you find, reach and follow up with customers, and measure what happens next.",
    examples: ["Lead qualification", "CRM implementation", "Managed GTM operations"],
    href: "/gtm-engineering",
    cta: "Explore GTM engineering",
  },
];

const PROBLEMS = [
  { title: "Enquiries wait too long", body: "Requests arrive faster than they can be sorted, and the important ones are not always answered first." },
  { title: "The same details are typed twice", body: "Information moves between tools by copy and paste, and errors are found late." },
  { title: "Follow-up depends on memory", body: "Leads and conversations stall because no one owns the next step." },
  { title: "Routine steps take skilled time", body: "Multi-step administration fills hours that could go to work that needs judgement." },
  { title: "Knowledge is hard to find", body: "Answers exist in documents and inboxes, but finding them takes longer than it should." },
  { title: "The pipeline is hard to read", body: "Reports are rebuilt by hand, and it is unclear which activity actually leads to work." },
];

const SUITABLE = [
  { name: "B2B service businesses", body: "Agencies, consultancies and specialist suppliers that sell expertise and want steadier follow-up." },
  { name: "Professional services firms", body: "Advisory, legal, financial and engineering practices where response time and care both matter." },
  { name: "Operations-heavy teams", body: "Teams handling repeatable requests, documents or records across several tools." },
  { name: "Technology companies and startups", body: "Businesses with an offer people already pay for, that need structure around how they operate and sell." },
];

const NOT_A_FIT = [
  "You want a guaranteed number of leads or meetings",
  "You want bulk, unsolicited messaging at volume",
  "You need a self-service software subscription",
];

const EXPECT = ["A scope agreed before work starts", "Measures agreed in advance", "Systems in accounts you own"];

const FAQ = [
  {
    question: "What does RayneOps do?",
    answer:
      "RayneOps designs and builds AI agents, business automation workflows and go-to-market systems. We take one process at a time, test it on real work, and keep a person in charge of the decisions that matter.",
  },
  {
    question: "Do you guarantee results?",
    answer:
      "No. We commit to a defined scope and to measuring progress against metrics agreed before work starts. Results depend on your process, your market and your follow-through.",
  },
  {
    question: "How is pricing decided?",
    answer: "Each engagement is scoped after discovery and an assessment. You receive a written proposal with scope and pricing before any build begins.",
  },
  {
    question: "How long does a project take?",
    answer: "It depends on scope. We usually recommend a small first phase that can be tested quickly, and we give a timeline estimate in the proposal.",
  },
  {
    question: "Will the automation act without a person?",
    answer: "Only where you decide it should, and only after testing. Consequential actions keep a human approval step by default.",
  },
  {
    question: "Who owns what you build?",
    answer:
      "Configuration is done in accounts your business owns wherever possible, and ownership is set out in the project agreement. Our default proposal is that you own the system built for you.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-grid">
        <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-accent">{POSITIONING}</p>
            <h1 className="balance-text mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-6xl">
              AI agents and automation for the work that slows your business down.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
              We build AI agents, automated workflows and sales pipeline systems that handle enquiries, routine operations and follow-up,
              helping teams focus on higher-value work.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={PRIMARY_CTA.href} size="lg">
                {PRIMARY_CTA.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#services" variant="secondary" size="lg">
                See what we build
              </Button>
            </div>
          </div>
          <div>
            <div className="app-window hidden rounded-2xl p-5 sm:block">
              <HeroDiagram className="h-auto w-full" />
            </div>
            <div className="sm:hidden">
              <HeroDiagramCompact />
            </div>
          </div>
        </div>
      </section>

      <Section id="services" tone="surface" labelledBy="services-heading">
        <SectionHeading
          id="services-heading"
          eyebrow="What we do"
          title="Three capabilities, one way of working"
          description="Every engagement starts with a specific problem in front of you, and ends with a system your team can run."
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {CAPABILITIES.map((capability) => (
            <li key={capability.title} className="reveal flex flex-col rounded-2xl border border-border bg-bg p-7">
              <h3 className="font-display text-xl font-semibold text-fg">{capability.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-fg-muted">{capability.body}</p>
              <ul className="mt-6 flex-1 space-y-2 border-t border-border pt-5">
                {capability.examples.map((example) => (
                  <li key={example} className="flex gap-2.5 text-sm text-fg-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {example}
                  </li>
                ))}
              </ul>
              <Link href={capability.href} className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                {capability.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="problems-heading">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="problems-heading"
            eyebrow="Problems we address"
            title="Most operational problems live in the gaps between steps"
            description="The issue is rarely effort. It is that people, tools and information are not connected, so work leaks out between them."
          />
          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {PROBLEMS.map((problem) => (
              <li key={problem.title} className="bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-fg">{problem.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{problem.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="dark" labelledBy="examples-heading">
        <SectionHeading
          id="examples-heading"
          eyebrow="Example workflows"
          title="What these systems do, step by step"
          description="Two typical workflows. The human checkpoint is designed in from the start."
        />
        <div className="mt-12 space-y-6">
          <WorkflowDiagram workflow={AI_OFFERINGS[1].workflow} />
          <WorkflowDiagram workflow={GTM_EXAMPLE_WORKFLOW} />
        </div>
      </Section>

      <Section labelledBy="process-heading">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="process-heading"
            eyebrow="How we work"
            title="Six stages, each ending in a decision you make"
            description="Nothing is built before a scope is agreed, and nothing is handed over until it has been tested with your team."
          />
          <Link href="/how-we-work" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent hover:underline">
            How an engagement works
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((stage) => (
            <li key={stage.id} className="bg-surface p-6">
              <span className="font-display text-sm font-semibold text-accent">{stage.number}</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-fg">{stage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{stage.summary}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface" labelledBy="audience-heading">
        <SectionHeading
          id="audience-heading"
          eyebrow="Who we help"
          title="Organizations with repeatable work that still runs by hand"
          description="We work best where a process is clear enough to write down and important enough to get right."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <ul className="grid gap-4 sm:grid-cols-2">
            {SUITABLE.map((audience) => (
              <li key={audience.name} className="rounded-2xl border border-border bg-bg p-6">
                <h3 className="font-display text-lg font-semibold text-fg">{audience.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{audience.body}</p>
              </li>
            ))}
          </ul>
          <aside aria-labelledby="not-fit-heading" className="rounded-2xl border border-dashed border-border-strong p-6">
            <h3 id="not-fit-heading" className="font-display text-lg font-semibold text-fg">
              Probably not a fit if
            </h3>
            <ul className="mt-4 space-y-3">
              {NOT_A_FIT.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-fg-subtle" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-sm font-medium text-fg">What you can expect from us</p>
            <ul className="mt-3 space-y-2">
              {EXPECT.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-fg-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section labelledBy="safeguards-heading">
        <SectionHeading
          id="safeguards-heading"
          eyebrow="Safeguards"
          title="Automation with people in charge"
          description="Every system we build follows the same four rules."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OVERSIGHT_PRINCIPLES.map((principle) => (
            <li key={principle.title} className="rounded-2xl border border-human-border bg-human-soft p-6">
              <h3 className="font-display text-base font-semibold text-fg">{principle.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{principle.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" labelledBy="faq-heading">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="faq-heading" eyebrow="Questions" title="Plain answers" />
          <FaqAccordion items={FAQ} />
        </div>
      </Section>

      <CtaSection
        title="Tell us what is slowing your business down."
        description="A short description is enough to start. We reply by email with an honest view of whether we can help."
        primaryCta={PRIMARY_CTA}
        secondaryCta={{ label: "See how we work", href: "/how-we-work" }}
      />
    </>
  );
}
