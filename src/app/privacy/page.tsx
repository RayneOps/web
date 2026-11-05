import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "How RayneOps collects, uses, stores, and deletes information from this website, project enquiries, and the newsletter.",
  path: "/privacy",
});

// This text describes behavior the code implements. Retention periods are proposals until counsel approves them.
export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <article className="container-page max-w-2xl py-16 sm:py-20">
        <div role="note" className="rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-fg">
          <strong>Draft — pending legal review.</strong> This policy describes how the site works today. It has not been
          reviewed by legal counsel and is not yet binding. Retention periods are proposals.
        </div>

        <h1 className="mt-8 font-display text-3xl font-semibold tracking-tight text-fg">Privacy Policy</h1>
        <p className="mt-2 text-sm text-fg-muted">Draft — last updated November 2026. Controller: RayneOps.</p>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-fg-muted">
          <Section title="What we collect">
            <ul className="list-disc space-y-2 pl-5">
              <li><strong className="text-fg">Contact form:</strong> name, email, organization, inquiry type, service interest, project description, budget range, and consent.</li>
              <li><strong className="text-fg">Earlier RayneChat early-access records (programme discontinued):</strong> name, email, organization, role, intended use, experience level, consent to the early-access terms, and an optional separate marketing consent. If you apply, we also record feedback, a testimonial, or a continuation answer only when you submit them.</li>
              <li><strong className="text-fg">RayneOps Weekly:</strong> email address, topic preferences, and consent with the time it was given. Subscriptions are confirmed by email before they become active.</li>
              <li><strong className="text-fg">Privacy requests:</strong> the email address and request details you send us.</li>
              <li><strong className="text-fg">Cookies:</strong> see the Cookie Policy. Analytics are off unless you accept them.</li>
            </ul>
          </Section>

          <Section title="How we use it">
            <p>
              We use this information to respond to your inquiry, review applications held from the discontinued early-access programme, run approved early-access
              cohorts, send the newsletter you asked for, and handle privacy requests. We do not sell personal information, and
              we do not use it for advertising.
            </p>
          </Section>

          <Section title="Service providers">
            <p>
              We use Brevo to send enquiry and privacy-request email and to hold newsletter subscriptions as contacts. Brevo
              acts on our instructions. Hosting is provided by the platform that serves this website. Subscription and
              early-access records collected before this change are held in a separate database until they are migrated.
            </p>
          </Section>

          <Section title="Passwords">
            <p>We never ask you for a password by email, and we never send passwords by email.</p>
          </Section>

          <Section title="Retention (proposed)">
            <ul className="list-disc space-y-2 pl-5">
              <li>Contact inquiries: kept while the conversation is active and for up to 24 months afterwards.</li>
              <li>Early-access applications: kept until the cohort decision is complete and for up to 24 months after it, unless you ask us to delete them sooner.</li>
              <li>Newsletter records: kept while you are subscribed. After you unsubscribe we keep only a suppression record, so we do not email you again.</li>
              <li>Privacy request records: kept for up to 24 months after completion, so we can show that we responded.</li>
            </ul>
          </Section>

          <Section title="Your choices and deletion">
            <p>
              You can unsubscribe from the newsletter using the links we send you. You can
              also ask for access to, or deletion of, your data on the{" "}
              <a href="/privacy/requests" className="text-accent underline underline-offset-2">privacy requests page</a>. We
              will respond within the period required by applicable law.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about this policy can be sent through the{" "}
              <a href="/contact" className="text-accent underline underline-offset-2">contact form</a>.
            </p>
          </Section>
        </div>
      </article>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold text-fg">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
