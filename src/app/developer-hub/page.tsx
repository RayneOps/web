import { Suspense } from "react";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  DEVELOPER_TOOL_CATEGORIES,
  developerTools,
  type ToolCategory,
} from "@/lib/data/developer-hub";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Developer Hub",
  description:
    "A curated directory of open-source AI tools, with source links, licenses, and verification dates. Plus RayneOps Weekly, our newsletter for developers.",
  path: "/developer-hub",
});

const FUTURE_FEATURES = [
  "Developer accounts and profiles",
  "Community submissions of tools and resources",
  "Messaging and collaboration spaces",
  "Developer project showcases",
  "Community discussions",
  "AI-assisted content intelligence (suggestions reviewed by editors)",
];

function isCategory(value: string | undefined): value is ToolCategory {
  return DEVELOPER_TOOL_CATEGORIES.includes(value as ToolCategory);
}

async function DeveloperHubPageContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = isCategory(category) ? category : undefined;
  const tools = active ? developerTools.filter((tool) => tool.category === active) : developerTools;

  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: "Developer Hub",
          description: "Curated open-source AI tools for developers.",
          path: "/developer-hub",
        })}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Developer Hub" }]} />

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="RayneOps Developer Hub"
            title="Open-source AI tools, curated and verified"
            description="Every entry links to its source repository, shows the license we checked, and records the date we last verified it. Nothing here is sponsored."
          />
          <p className="mt-6 max-w-2xl text-sm text-fg-muted">
            Curated by the RayneOps editorial team. Licenses can change, so check the repository before you depend on a tool.
            Report an error or a broken link through the{" "}
            <Link href="/contact" className="text-accent underline underline-offset-2">contact form</Link>.
          </p>
        </div>
      </section>

      <section className="border-b border-border" aria-labelledby="directory-heading">
        <div className="container-page py-16 sm:py-20">
          <h2 id="directory-heading" className="font-display text-2xl font-semibold text-fg">
            Tools directory
          </h2>

          <nav aria-label="Filter by category" className="mt-6">
            <ul className="flex flex-wrap gap-2">
              <FilterLink href="/developer-hub" label="All" current={!active} />
              {DEVELOPER_TOOL_CATEGORIES.map((item) => (
                <FilterLink
                  key={item}
                  href={`/developer-hub?category=${encodeURIComponent(item)}`}
                  label={item}
                  current={active === item}
                />
              ))}
            </ul>
          </nav>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {tools.map((tool) => (
              <li key={tool.slug} className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-fg">{tool.name}</h3>
                  <span className="rounded-full border border-border-strong px-2.5 py-0.5 text-xs text-fg-muted">
                    {tool.category}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{tool.summary}</p>
                <dl className="mt-5 grid grid-cols-2 gap-2 text-xs text-fg-subtle">
                  <div>
                    <dt className="font-medium text-fg-muted">License</dt>
                    <dd>{tool.license}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-fg-muted">Last verified</dt>
                    <dd>
                      <time dateTime={tool.lastVerified}>{tool.lastVerified}</time>
                    </dd>
                  </div>
                </dl>
                <a
                  href={tool.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline underline-offset-4"
                >
                  View source ({new URL(tool.sourceUrl).hostname})
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          {tools.length === 0 ? <p className="mt-8 text-sm text-fg-muted">No tools in this category yet.</p> : null}
        </div>
      </section>

      <section id="newsletter" className="theme-obsidian border-b border-border bg-bg text-fg">
        <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">RayneOps Weekly</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight">A newsletter for builders</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              AI tools, open-source projects, and engineering resources. We send only when there is something worth reading,
              and we do not publish a fixed weekly schedule until we can keep one honestly.
            </p>
            <p className="mt-4 text-sm text-fg-subtle">
              Subscribing requires a confirmation click. You can change topics or unsubscribe from any email.
            </p>
          </div>
          <div className="app-window rounded-2xl bg-surface p-6 text-fg sm:p-8">
            <NewsletterForm />
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading eyebrow="Roadmap" title="Planned for the Developer Hub" description="These are planned, not available. None of them is live today." />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {FUTURE_FEATURES.map((feature) => (
              <li key={feature} className="rounded-xl border border-dashed border-border-strong p-4 text-sm text-fg-muted">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function FilterLink({ href, label, current }: { href: string; label: string; current: boolean }) {
  return (
    <li>
      <Link
        href={href}
        aria-current={current ? "page" : undefined}
        className={
          current
            ? "inline-flex rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-fg"
            : "inline-flex rounded-full border border-border-strong px-3.5 py-1.5 text-sm text-fg-muted hover:text-fg"
        }
      >
        {label}
      </Link>
    </li>
  );
}

export default function DeveloperHubPage(props: Parameters<typeof DeveloperHubPageContent>[0]) {
  return (
    <Suspense fallback={null}>
      <DeveloperHubPageContent {...props} />
    </Suspense>
  );
}
