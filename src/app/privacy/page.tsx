import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How RayneOps handles information collected through this website.",
};

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <article className="container-page max-w-2xl py-16 sm:py-20">
        <div className="rounded-lg border border-warning/30 bg-warning-soft p-4 text-sm text-fg">
          <strong>Draft — pending legal review.</strong> This page is a
          placeholder policy and has not been reviewed by legal counsel. Do
          not treat it as a final or binding privacy policy.
        </div>

        <h1 className="mt-8 font-display text-3xl font-semibold tracking-tight text-fg">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-fg-muted">Draft — last updated October 2026.</p>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-fg-muted">
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">
              Information we collect
            </h2>
            <p className="mt-3">
              When you submit the contact form on this site, we collect the
              information you provide: your name, email address,
              organization (if given), inquiry type, service interest,
              project description, and budget range (if given).
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">
              How we use it
            </h2>
            <p className="mt-3">
              We use the information you submit to respond to your inquiry
              and, where relevant, to follow up about a potential project or
              partnership. We do not sell this information.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">
              Retention
            </h2>
            <p className="mt-3">
              We retain inquiry information for as long as reasonably
              necessary to respond to it and maintain a record of business
              correspondence.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">
              Contact
            </h2>
            <p className="mt-3">
              Questions about this policy can be sent through the{" "}
              <a href="/contact" className="text-accent underline">
                contact form
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
