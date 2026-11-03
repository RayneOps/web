import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy",
  description: "The cookies RayneOps sets, why, and how to change your choice.",
  path: "/cookies",
});

export default function CookiePolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cookie Policy" }]} />
      <article className="container-page max-w-2xl py-16 sm:py-20">
        <div role="note" className="rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-fg">
          <strong>Draft — pending legal review.</strong> This policy matches the cookies the site sets today.
        </div>

        <h1 className="mt-8 font-display text-3xl font-semibold tracking-tight text-fg">Cookie Policy</h1>
        <p className="mt-2 text-sm text-fg-muted">Draft — last updated November 2026.</p>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-fg-muted">
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">Strictly necessary</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <code>rayneops_consent</code>: stores your cookie choice so the banner does not ask again. Lasts 180 days.
              </li>
              <li>
                <code>rayneops_admin</code>: set only on the RayneOps administration pages after a successful sign-in. It is
                httpOnly, lasts 8 hours, and is never set for visitors.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-fg">Optional</h2>
            <p className="mt-3">
              Analytics are optional and off by default. This site does not currently load a third-party analytics script. If
              analytics are added, they will run only after you choose &ldquo;Accept analytics&rdquo;. The events we record
              are limited to: contact inquiries, newsletter subscriptions, early-access applications, product interest, and
              service inquiries. We never record names, email addresses, or project details.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-fg">Changing your choice</h2>
            <p className="mt-3">
              To change your choice, clear the <code>rayneops_consent</code> cookie in your browser. The banner will appear
              again on your next visit.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
