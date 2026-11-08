import { Check } from "lucide-react";
import type { Metadata } from "next";

import { GtmSystemMap } from "@/components/diagrams/gtm-system-map";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { CtaSection } from "@/components/ui/cta-section";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { IllustrativeBadge } from "@/components/ui/illustrative-badge";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GTM_EXAMPLES, GTM_FAQ, GTM_MEASURES, GTM_OFFERINGS, GTM_PROBLEMS, GTM_SERVICE_LIST, MANAGED_GTM } from "@/lib/data/gtm";
import { contactHref } from "@/lib/data/service-interests";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { servicesSchema } from "@/lib/seo/schema";

const PATH = "/gtm-engineering";

export const metadata: Metadata = buildPageMetadata({
  title: "GTM Engineering: Sales Pipeline & CRM Automation",
  description:
    "RayneOps builds lead qualification systems, CRM implementations, outreach workflows, sales pipeline infrastructure and reporting, and offers managed GTM operations as a scoped service.",
  path: PATH,
});

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-fg-muted">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function GtmEngineeringPage() {
  return (
    <>
      <JsonLd
        data={servicesSchema({
          listName: "RayneOps GTM engineering services",
          serviceType: "Go-to-market systems and sales pipeline automation",
          path: PATH,
          services: GTM_SERVICE_LIST.map((offering) => ({ id: offering.id, name: offering.name, description: offering.summary })),
        })}
      />

      <PageHero
        crumb="GTM Engineering"
        path={PATH}
        eyebrow="GTM Engineering"
        title="Build the system behind your sales pipeline."
        description="Go-to-market (GTM) engineering is the design and build of the systems a business uses to find the right customers, reach them, follow up and measure what happens. We implement those systems in tools you own, and can operate them with you."
      />

      <Section tone="surface" labelledBy="gtm-problems-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              id="gtm-problems-heading"
              eyebrow="Problems we address"
              title="Most pipelines fail in the gaps between steps"
              description="Targeting, outreach, follow-up and reporting are rarely connected, so work leaks out between them."
            />
            <ul className="mt-8 space-y-5">
              {GTM_PROBLEMS.map((problem) => (
                <li key={problem.title}>
                  <h3 className="font-display text-base font-semibold text-fg">{problem.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">{problem.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <GtmSystemMap />
        </div>
      </Section>

      <Section labelledBy="gtm-services-heading">
        <SectionHeading
          id="gtm-services-heading"
          eyebrow="What we build"
          title="From a defined market to a measured pipeline"
          description="Most engagements combine a few of these, scoped to what you actually need."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {GTM_OFFERINGS.map((offering) => (
            <article key={offering.id} id={offering.id} className="reveal scroll-mt-24 rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-fg">{offering.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-fg-muted">{offering.summary}</p>
              <div className="mt-5 border-t border-border pt-5">
                <h4 className="text-sm font-semibold text-fg">What it includes</h4>
                <Checklist items={offering.builds} />
                <h4 className="mt-5 text-sm font-semibold text-fg">What you receive</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {offering.outputs.map((output) => (
                    <li key={output} className="rounded-md border border-border-strong px-2.5 py-1 text-xs text-fg-muted">
                      {output}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id={MANAGED_GTM.id} tone="dark" labelledBy="managed-heading">
        <SectionHeading id="managed-heading" eyebrow="Ongoing service" title={MANAGED_GTM.name} description={MANAGED_GTM.summary} />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-display text-lg font-semibold text-fg">What RayneOps operates</h3>
            <Checklist items={MANAGED_GTM.weOperate} />
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-display text-lg font-semibold text-fg">What stays with you</h3>
            <Checklist items={MANAGED_GTM.youKeep} />
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-display text-lg font-semibold text-fg">What you receive</h3>
            <Checklist items={MANAGED_GTM.deliverables} />
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-fg-muted">{MANAGED_GTM.arrangement}</p>
      </Section>

      <Section id="examples" tone="surface" labelledBy="gtm-examples-heading">
        <SectionHeading
          id="gtm-examples-heading"
          eyebrow="Example situations"
          title="What an engagement could look like"
          description="These are illustrative scenarios that show the kind of work involved. They do not describe past clients or results."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {GTM_EXAMPLES.map((example) => (
            <article key={example.id} className="flex flex-col rounded-2xl border border-border bg-bg p-6">
              <IllustrativeBadge />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-fg-subtle">{example.audience}</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-fg">{example.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{example.situation}</p>
              <h4 className="mt-5 text-sm font-semibold text-fg">The approach</h4>
              <Checklist items={example.approach} />
              <h4 className="mt-5 text-sm font-semibold text-fg">What would be measured</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-fg-muted">
                {example.measures.map((measure) => (
                  <li key={measure}>{measure}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="gtm-measure-heading">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            id="gtm-measure-heading"
            eyebrow="Measurement"
            title="Measures are agreed before work starts"
            description="We report what was measured against what was agreed. We do not promise lead volumes, conversion rates or revenue, because those depend on your offer, your market and your follow-through."
          />
          <ul className="space-y-3">
            {GTM_MEASURES.map((measure) => (
              <li key={measure} className="rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-fg-muted">
                {measure}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="surface" labelledBy="gtm-faq-heading">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="gtm-faq-heading" eyebrow="Questions" title="What buyers usually ask" />
          <FaqAccordion items={GTM_FAQ} />
        </div>
      </Section>

      <CtaSection
        title="Talk about your go-to-market problem."
        description="Tell us about your market, your offer and what has not worked. We will say honestly whether we can help."
        primaryCta={{ label: "Discuss your project", href: contactHref("gtm-engineering") }}
        secondaryCta={{ label: "See how we work", href: "/how-we-work" }}
      />
    </>
  );
}
