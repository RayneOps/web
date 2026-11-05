import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ServiceCard } from "@/components/marketing/service-card";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/ui/cta-section";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Automation Services",
  description:
    "AI automation services from RayneOps: customer enquiry automation, AI agents, business integrations, document and knowledge automation, digital workplace solutions, and custom AI applications.",
  path: "/solutions",
});

const DELIVERY = [
  ["Discovery", "We learn the process, the people in it, the tools, and where time or quality is lost."],
  ["Solution design", "We agree the scope, the approval points, the success measures, and what the first version will and will not do."],
  ["Implementation", "We build against your real tools and data, in small increments you can see working."],
  ["Testing", "We test on real examples before anything runs unattended, and record the known limits."],
  ["Handover", "You receive documentation, training for the people who run it, and a clear operating guide."],
  ["Support", "Agreed support after handover, scoped in writing. We do not promise uptime we cannot control."],
];

// Illustrative only. This describes a use case we can design for, not a delivered client result.
const REAL_ESTATE_EXAMPLE = [
  "Enquiries from listing portals and websites are classified by property type, location, and urgency.",
  "A draft reply is prepared from the listing details, and an agent approves it before it is sent.",
  "Viewing requests are logged to the CRM with the context already attached.",
  "Documents such as tenancy forms are checked for missing fields before they reach a person.",
];

const FAQ_ITEMS = [
  {
    question: "Do you work only with real estate businesses?",
    answer:
      "Real estate and property-related businesses are a starting focus, because the enquiry and document workflows there are clear. We also design for other businesses with similar operational problems.",
  },
  {
    question: "Do you publish fixed prices?",
    answer:
      "No. Scope and pricing depend on the process being automated. We scope each project and give a written proposal before any work begins.",
  },
  {
    question: "Will the automation act without a person?",
    answer:
      "Only where you decide it should. We define approval points for consequential actions, and we test those rules before anything runs unattended.",
  },
  {
    question: "What is the difference between AI automation and GTM?",
    answer:
      "AI automation builds workflows inside your operations, such as enquiries, documents, and integrations. GTM is a go-to-market service that finds and qualifies customers. They are complementary, and you can use either on its own.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">AI Automation Services</p>
          <h1 className="balance-text mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            AI automation for the operational work your team repeats every day.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
            RayneOps designs and builds AI workflows, agents, and integrations that take measurable work off your team,
            keep a person in the loop where it matters, and fit the tools you already use.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact#project-enquiry" size="lg">Discuss a Project</Button>
            <Button href="#services" variant="secondary" size="lg">Explore Our Capabilities</Button>
          </div>
        </div>
      </section>

      <section id="services" className="border-b border-border scroll-mt-24">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading eyebrow="Services" title="Six areas of AI automation work" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Example use case"
              title="Property enquiries, handled with a person in the loop"
              description="Illustrative. This shows the kind of workflow we design for property businesses. It is not a description of a delivered client project."
            />
          </div>
          <ul className="space-y-4">
            {REAL_ESTATE_EXAMPLE.map((item) => (
              <li key={item} className="rounded-xl border border-dashed border-border-strong bg-surface p-5 text-sm leading-relaxed text-fg-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading eyebrow="How we work" title="From first conversation to handover" />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVERY.map(([title, body], index) => (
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
        <div className="container-page py-20 sm:py-24">
          <SectionHeading eyebrow="Questions" title="Common questions about AI automation" />
          <div className="mt-10">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      <CtaSection
        title="Tell us which process takes the most time"
        description="A short description is enough to start. We will tell you whether automation fits, and what it would involve."
        primaryCta={{ label: "Discuss a Project", href: "/contact#project-enquiry" }}
        secondaryCta={{ label: "GTM Systems", href: "/gtm" }}
      />
    </>
  );
}
