import { Check, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { WorkflowDiagram } from "@/components/diagrams/workflow-diagram";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { CtaSection } from "@/components/ui/cta-section";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { AI_FAQ, AI_OFFERINGS, type AiOffering } from "@/lib/data/ai-automation";
import { contactHref } from "@/lib/data/service-interests";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { servicesSchema } from "@/lib/seo/schema";

const PATH = "/ai-automation";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Agents & Business Workflow Automation Services",
  description:
    "RayneOps builds AI agents, customer enquiry automation, business process automation, application integrations, document workflows and AI-enabled internal tools, with human approval built in.",
  path: PATH,
});

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-display text-base font-semibold text-fg">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-fg-muted">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Offering({ offering, index }: { offering: AiOffering; index: number }) {
  const headingId = `${offering.id}-heading`;
  return (
    <Section id={offering.id} tone={index % 2 === 0 ? "default" : "surface"} labelledBy={headingId}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 id={headingId} className="balance-text font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            {offering.name}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-fg">{offering.summary}</p>
          <h3 className="mt-8 font-display text-base font-semibold text-fg">The business problem</h3>
          <p className="mt-3 text-sm leading-relaxed text-fg-muted">{offering.problem}</p>
          <Link href={contactHref(offering.interest)} className="mt-6 inline-block text-sm font-medium text-accent underline underline-offset-4">
            Discuss this work with us
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <ListBlock title="What we build" items={offering.builds} />
          <ListBlock title="What you receive" items={offering.receives} />
        </div>
      </div>
      <div className="mt-10">
        <h3 className="sr-only">How the workflow operates</h3>
        <WorkflowDiagram workflow={offering.workflow} className={index % 2 === 0 ? "bg-surface" : undefined} />
      </div>
      <div className="mt-6 rounded-xl border border-human-border bg-human-soft p-5">
        <h3 className="flex items-center gap-2 font-display text-base font-semibold text-fg">
          <UserRound className="h-4 w-4 text-human-text" aria-hidden="true" />
          Where human oversight applies
        </h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {offering.oversight.map((item) => (
            <li key={item} className="text-sm leading-relaxed text-fg-muted">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function AiAutomationPage() {
  return (
    <>
      <JsonLd
        data={servicesSchema({
          listName: "RayneOps agentic AI and automation services",
          serviceType: "AI agent development and business automation",
          path: PATH,
          services: AI_OFFERINGS.map((offering) => ({ id: offering.id, name: offering.name, description: offering.summary })),
        })}
      />

      <PageHero
        crumb="AI & Automation"
        path={PATH}
        eyebrow="Agentic AI & Automation"
        title="AI agents and automated workflows, built around how your business actually runs."
        description="We design, build and hand over AI agents, workflows and integrations. One process at a time, tested on real examples, with a person approving the steps that matter."
      >
        <nav aria-label="Services on this page" className="mt-10 flex flex-wrap gap-2">
          {AI_OFFERINGS.map((offering) => (
            <a
              key={offering.id}
              href={`#${offering.id}`}
              className="rounded-full border border-border-strong bg-bg px-4 py-2 text-sm text-fg-muted transition-colors hover:border-accent hover:text-fg"
            >
              {offering.name}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section tone="surface" labelledBy="definitions-heading">
        <SectionHeading id="definitions-heading" eyebrow="In plain terms" title="Agents and automation are different tools" />
        <dl className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-bg p-6">
            <dt className="font-display text-lg font-semibold text-fg">Business automation</dt>
            <dd className="mt-2 text-sm leading-relaxed text-fg-muted">
              Software that follows fixed rules to move information and trigger the next step. It is the right choice when the rules are clear:
              it is predictable, inexpensive to run and easy to audit.
            </dd>
          </div>
          <div className="rounded-2xl border border-border bg-bg p-6">
            <dt className="font-display text-lg font-semibold text-fg">Agentic AI</dt>
            <dd className="mt-2 text-sm leading-relaxed text-fg-muted">
              Software that uses an AI model to decide the next step of a defined task, within limits you set. It helps when the input varies, such
              as free-text messages or documents, and it needs a human checkpoint for decisions that matter.
            </dd>
          </div>
        </dl>
      </Section>

      {AI_OFFERINGS.map((offering, index) => (
        <Offering key={offering.id} offering={offering} index={index} />
      ))}

      <Section tone="surface" labelledBy="ai-faq-heading">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="ai-faq-heading" eyebrow="Questions" title="What buyers usually ask" />
          <FaqAccordion items={AI_FAQ} />
        </div>
      </Section>

      <CtaSection
        title="Have a process in mind?"
        description="Describe what happens today and what a better result would look like. We will tell you whether AI, plain automation or neither is the right answer."
        primaryCta={{ label: "Discuss your project", href: contactHref("agentic-ai") }}
        secondaryCta={{ label: "See how we work", href: "/how-we-work" }}
      />
    </>
  );
}
