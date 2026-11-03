import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { CalendarDays, CheckCircle2, Clock } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/ui/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RAYNECHAT_TIMELINE } from "@/lib/config/site";
import { getAnyVenture } from "@/lib/data/catalog";
import { getApplicationWindow } from "@/lib/early-access/timeline";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "RayneChat Early Access",
  description:
    "Apply for RayneChat early access. Applications open November 2, 2026, with the first cohort cutoff on November 13, 2026. Paid access is a target, not a guarantee.",
  path: "/early-access",
});

const TIMELINE = [
  { label: "Applications open", date: "November 2, 2026", note: "West Africa Time (UTC+1)", at: RAYNECHAT_TIMELINE.applicationsOpen },
  { label: "First cohort application cutoff", date: "November 13, 2026", note: "End of day", at: RAYNECHAT_TIMELINE.firstCohortCutoff },
  { label: "Cohort 1 begins (target)", date: "November 15, 2026", note: "Subject to operational readiness", at: RAYNECHAT_TIMELINE.cohort1Start },
  { label: "Cohort 2 (planned)", date: "December 1, 2026", note: "Planned, not confirmed", at: RAYNECHAT_TIMELINE.cohort2Start },
  { label: "Cohort 3 (planned)", date: "December 15, 2026", note: "Planned, not confirmed", at: RAYNECHAT_TIMELINE.cohort3Start },
  { label: "Paid access (target)", date: "January 1, 2027", note: "A target, not a guarantee", at: RAYNECHAT_TIMELINE.paidAccessTarget },
];

const FAQ_ITEMS = [
  {
    question: "Is applying the same as getting access?",
    answer:
      "No. Applying is not automatic approval. Each application is reviewed by a person, and approved applicants receive a separate, single-use invitation when their cohort is ready.",
  },
  {
    question: "How long is the trial?",
    answer:
      "Each approved tester receives 15 days from the moment their access is actually activated, not from the date they were invited.",
  },
  {
    question: "Are the cohort dates guaranteed?",
    answer:
      "No. Cohort 1 is targeted for November 15, 2026, subject to operational readiness. Cohorts 2 and 3 are planned. We will tell applicants by email if a date changes.",
  },
  {
    question: "Will there be a paid plan?",
    answer:
      "Paid access is targeted for January 1, 2027. It is a target and may change. Trial participants will be asked about continuing, but no commitment is implied by applying.",
  },
  {
    question: "What happens to my information?",
    answer:
      "We store your application securely and use it only to review it and contact you about the program. See the Privacy Policy and Cookie Policy for details, and use the privacy request form to ask for deletion.",
  },
];

async function EarlyAccessPageContent() {
  await connection();
  const now = new Date();
  const window = getApplicationWindow(now);
  const venture = getAnyVenture("raynechat");

  const statusMessage =
    window === "open"
      ? "Applications are open now."
      : window === "not-yet-open"
        ? "Applications open November 2, 2026 (West Africa Time)."
        : "Applications for the first cohort have closed.";

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Early Access" }]} />

      <section className="theme-obsidian border-b border-border bg-bg text-fg">
        <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">RayneChat early access</p>
            <h1 className="balance-text mt-5 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              Help shape RayneChat before it opens to everyone.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
              {venture?.shortDescription} Early testers work with us in small cohorts and tell us what is useful and what is not.
            </p>
            <p
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent-soft-border bg-accent-soft px-4 py-2 text-sm font-medium text-accent"
              aria-live="polite"
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              {statusMessage}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              {window === "open" ? (
                <Button href="/early-access/apply" size="lg">Apply for early access</Button>
              ) : (
                <Button href="/contact" size="lg" variant="secondary">Ask a question</Button>
              )}
            </div>
          </div>

          <div className="app-window overflow-hidden rounded-2xl bg-surface text-fg">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-error/70" />
              <span className="h-3 w-3 rounded-full bg-warning/70" />
              <span className="h-3 w-3 rounded-full bg-success/70" />
              <span className="ml-3 text-xs text-fg-subtle">Cohort timeline</span>
            </div>
            <ol className="divide-y divide-border">
              {TIMELINE.map((item) => (
                <li key={item.label} className="flex items-start gap-4 px-5 py-4">
                  <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-fg">{item.label}</p>
                    <p className="text-sm text-fg-muted">
                      <time dateTime={item.at}>{item.date}</time>
                      {" — "}
                      {item.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading eyebrow="What early access involves" title="Structured testing, not an open beta" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              "A reviewed application, with a clear status at every step",
              "A single-use invitation when your cohort is authorized",
              "A 15-day trial that starts when your access is activated",
              "Structured feedback, with an optional testimonial that you must separately agree to publish",
              "A short survey about whether you would continue after the trial",
              "Email updates at each stage, without ever being asked for a password by email",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-fg-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading eyebrow="FAQ" title="Common questions about early access" />
          <div className="mt-10">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      <CtaSection
        title={window === "open" ? "Applications are open." : "Questions before you apply?"}
        description="Read the timeline and FAQ, then apply when you are ready. Approval is not automatic."
        primaryCta={window === "open" ? { label: "Apply now", href: "/early-access/apply" } : { label: "Contact RayneOps", href: "/contact" }}
        secondaryCta={{ label: "Privacy Policy", href: "/privacy" }}
      />
    </>
  );
}

export default function EarlyAccessPage() {
  return (
    <Suspense fallback={null}>
      <EarlyAccessPageContent />
    </Suspense>
  );
}
