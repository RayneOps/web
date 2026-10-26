import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the RayneOps website.",
};

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      <article className="container-page max-w-2xl py-16 sm:py-20">
        <div className="rounded-lg border border-warning/30 bg-warning-soft p-4 text-sm text-fg">
          <strong>Draft — pending legal review.</strong> This page is a
          placeholder and has not been reviewed by legal counsel. Do not
          treat it as final or binding terms.
        </div>

        <h1 className="mt-8 font-display text-3xl font-semibold tracking-tight text-fg">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-fg-muted">Draft — last updated October 2026.</p>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-fg-muted">
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">
              Use of this website
            </h2>
            <p className="mt-3">
              This website describes RayneOps, its products, and its
              services. Product capabilities described here reflect current
              development status, which is shown on each product page.
              Capabilities described as planned are not yet available.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">
              No warranty
            </h2>
            <p className="mt-3">
              Content on this site is provided for informational purposes
              and is not a guarantee of future product availability,
              features, or timelines.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">
              Contact
            </h2>
            <p className="mt-3">
              Questions about these terms can be sent through the{" "}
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
