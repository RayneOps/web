import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { AERYN_NAME, forgemind } from "@/lib/data/ventures";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildPageMetadata({
  title: `${AERYN_NAME} — by RayneOps`,
  description:
    "Aeryn Systems, by RayneOps, is an emerging venture in autonomous aerial engineering: aerial robotics research, engineering modelling, simulation, and control. Software first. No flight hardware is claimed.",
  path: "/aeryn",
});

// Current experiments are taken from ForgeMind's README. Everything else is a long-term objective.
const CURRENT_EXPERIMENTS = [
  { title: "Control-system analysis", status: "Working in ForgeMind", body: "Transfer functions, PID design, step response, Bode analysis, and stability checks, verified against reference tests." },
  { title: "Mechanical CAD exploration", status: "Experimental", body: "Parametric geometry in build123d. Basic shapes are validated; enclosure export is still being fixed." },
];

const LONG_TERM = [
  { title: "Aerial robotics research", body: "Civilian-only research into autonomous aerial systems, starting from the engineering rather than the airframe." },
  { title: "Engineering simulation", body: "Structural and fluid analysis workflows, planned alongside the tools already in ForgeMind." },
  { title: "Flight-stack integration", body: "Integration with open flight stacks such as PX4 and ArduPilot, planned and not started." },
  { title: "Future hardware research", body: "Any hardware step is a long-term objective. It will follow simulation results and a safety review." },
];

export default function AerynPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: `${AERYN_NAME} — by RayneOps`,
          description: "Emerging venture in autonomous aerial engineering.",
          path: "/aeryn",
        })}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: AERYN_NAME }]} />

      <section className="theme-obsidian relative overflow-hidden border-b border-border bg-bg bg-grid text-fg">
        <div className="container-page py-20 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Emerging venture</p>
          <h1 className="balance-text mt-5 max-w-3xl font-display text-5xl font-semibold tracking-tight sm:text-7xl">
            {AERYN_NAME}
          </h1>
          <p className="mt-3 text-lg text-fg-muted">by RayneOps</p>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-fg">
            Autonomous aerial engineering, built software first. Aeryn is at an early stage: we run engineering experiments
            and set out the longer objectives openly.
          </p>
          <p className="mt-6 inline-flex rounded-full border border-warning/40 bg-warning-soft px-4 py-2 text-sm text-fg">
            No physical prototype, flight test, or aerial vehicle is offered or claimed.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <SectionHeading eyebrow="Why Aeryn" title="Make the engineering verifiable before the aircraft" />
          <div className="space-y-5 text-base leading-relaxed text-fg-muted">
            <p>
              Autonomous aerial systems fail in the details: control loops tested only on paper, parts never checked for
              manufacturability, and software that cannot show how it reached a decision.
            </p>
            <p>
              Aeryn starts by making those parts checkable. Its aim is aerial robotics research that others can review and
              reproduce.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading eyebrow="Current experiments" title="What is happening now" description="Each item states its real status." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {CURRENT_EXPERIMENTS.map((item) => (
              <li key={item.title} className="app-window rounded-2xl bg-surface p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-fg">{item.title}</h3>
                  <span className="rounded-full border border-border-strong px-3 py-1 text-xs font-medium text-fg-muted">{item.status}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-fg-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading eyebrow="Long-term objectives" title="Where the work is heading" description="These are objectives, not delivered capabilities." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {LONG_TERM.map((item) => (
              <li key={item.title} className="rounded-2xl border border-dashed border-border-strong p-6">
                <h3 className="font-display text-lg font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-obsidian border-b border-border bg-bg text-fg">
        <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">First software initiative</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{forgemind.name}</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">{forgemind.shortDescription}</p>
            <p className="mt-4 text-sm text-fg-subtle">Status: {forgemind.statusNote}</p>
          </div>
          <div>
            <Button href="/aeryn/forgemind" size="lg">Explore ForgeMind</Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-2">
          <SectionHeading eyebrow="Relationship to RayneOps" title="Aeryn Systems — by RayneOps" />
          <div className="space-y-5 text-base leading-relaxed text-fg-muted">
            <p>
              Aeryn is a distinct venture created by RayneOps. It has its own engineering identity and technical narrative,
              and its research is published on its own terms. Its legal structure is not yet decided.
            </p>
            <p>
              RayneOps continues to deliver AI automation and GTM services and to develop OpenOrbit. Aeryn does not change
              those commitments.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="text-sm font-medium text-accent underline underline-offset-4">
                Enquire about collaboration
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        title="Interested in autonomous engineering research?"
        description="Research partners, engineers, and students are welcome to get in touch. We will tell you honestly where the work stands."
        primaryCta={{ label: "Enquire about Aeryn", href: "/contact" }}
        secondaryCta={{ label: "Back to RayneOps", href: "/" }}
      />
    </>
  );
}
