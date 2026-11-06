import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ArticlePreview } from "@/components/marketing/article-preview";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { NewsletterUnsubscribeForm } from "@/components/forms/newsletter-unsubscribe-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { articles } from "@/lib/data/insights";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights",
  description:
    "Writing from RayneOps on applied AI, intelligent automation, engineering, and go-to-market systems. Plus RayneOps Insights, our newsletter.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
      <div className="container-page py-16 sm:py-20">
        <SectionHeading level={1}
          eyebrow="Insights"
          title="Writing on applied AI, automation, and engineering"
          description="Practical thinking from the work of building RayneOps' services, products, and engineering projects."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticlePreview key={article.slug} article={article} />
          ))}
        </div>
      </div>

      <section id="newsletter" className="theme-obsidian border-t border-border bg-bg text-fg scroll-mt-24">
        <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">RayneOps Insights</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Notes on applied AI, automation, and engineering
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              Occasional notes on applied AI, intelligent automation, engineering, go-to-market systems, and what we are
              learning as we build. We send when there is something worth reading, not on a fixed schedule we cannot keep.
            </p>
            <p className="mt-4 text-sm text-fg-subtle">
              Subscribing requires a confirmation click. You can unsubscribe from any email or with the form below.
            </p>
          </div>
          <div className="app-window rounded-2xl bg-surface p-6 text-fg sm:p-8">
            <NewsletterForm />
            <details className="mt-6 text-sm text-fg-muted">
              <summary className="cursor-pointer text-fg underline underline-offset-2">Unsubscribe</summary>
              <div className="mt-4">
                <NewsletterUnsubscribeForm />
              </div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
