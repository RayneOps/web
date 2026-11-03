import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description: "Terms governing use of the RayneOps website, early-access applications, and the newsletter.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      <article className="container-page max-w-2xl py-16 sm:py-20">
        <div role="note" className="rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-fg">
          <strong>Draft — pending legal review.</strong> These terms have not been reviewed by counsel and are not yet binding.
        </div>

        <h1 className="mt-8 font-display text-3xl font-semibold tracking-tight text-fg">Terms of Service</h1>
        <p className="mt-2 text-sm text-fg-muted">Draft — last updated November 2026.</p>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-fg-muted">
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">Using this website</h2>
            <p className="mt-3">
              This website is provided to describe RayneOps and its products, services, and programs. Information about
              products states their development status. Planned, provisional, and coming-soon items are not available
              unless their status says otherwise.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">No guarantees</h2>
            <p className="mt-3">
              Dates, cohort schedules, and paid-access targets are plans and may change. Nothing on this website is a promise
              of availability, performance, ranking, or results.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">RayneChat early access</h2>
            <p className="mt-3">
              Submitting an application does not entitle you to access. Applications are reviewed individually. Approved
              applicants receive a single-use invitation when their cohort is authorized, and a trial of 15 days that begins
              when access is activated. Trials may end earlier if the program changes; we will tell you by email. Testimonials
              are published only with your separate written permission.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">Newsletter</h2>
            <p className="mt-3">
              You may unsubscribe at any time using the link in any email. We do not send email you have not asked for.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">Acceptable use</h2>
            <p className="mt-3">
              Do not attempt to access other people&rsquo;s applications or subscriptions, submit content that is unlawful, or
              interfere with the operation of the site. We may block abusive traffic.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-fg">Privacy</h2>
            <p className="mt-3">
              How we handle personal information is described in the <a href="/privacy" className="text-accent underline underline-offset-2">Privacy Policy</a>
              and the <a href="/cookies" className="text-accent underline underline-offset-2">Cookie Policy</a>.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
