import { Check, ExternalLink } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Product } from "@/lib/data/products";
import { STATUS_CTA_LABEL, capabilitiesHeading } from "@/lib/data/status";
import { getVentureWebsite } from "@/lib/ventures/website";

// Shared template for every product and venture page. The "Visit Website" action only
// becomes a link when a verified https URL is configured; otherwise it stays disabled.
export function VentureDetail({ venture }: { venture: Product }) {
  const websiteUrl = getVentureWebsite(venture.websiteEnvKey);
  const ctaHref = venture.status === "early-access" ? "/early-access" : "/contact";
  const isShipping = venture.status === "early-access" || venture.status === "beta" || venture.status === "live";

  return (
    <>
      <section className="theme-obsidian border-b border-border bg-bg text-fg">
        <div className="container-page py-16 sm:py-24">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={venture.status} />
            <span className="text-sm text-fg-muted">{venture.category}</span>
          </div>
          <h1 className="balance-text mt-6 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
            {venture.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-accent">{venture.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{venture.shortDescription}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={ctaHref} size="lg">
              {STATUS_CTA_LABEL[venture.status]}
            </Button>
            {websiteUrl ? (
              <Button href={websiteUrl} external variant="secondary" size="lg">
                Visit Website
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex h-12 cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-border-strong px-6 text-base font-medium text-fg-subtle opacity-70"
              >
                Visit Website (Coming Soon)
              </button>
            )}
          </div>

          <p className="mt-8 max-w-2xl rounded-xl border border-border bg-surface/60 p-4 text-sm leading-relaxed text-fg-muted">
            <strong className="font-semibold text-fg">Development status: </strong>
            {venture.statusNote}
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">The problem</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">{venture.problem}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">Product vision</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">{venture.vision}</p>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">{capabilitiesHeading(venture.status)}</h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {isShipping
              ? "What this product supports today, as described in its own status notes."
              : "What we are building toward. These are not generally available; the status above is authoritative."}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {venture.capabilities.map((capability) => (
              <li key={capability} className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-fg-muted">{capability}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">Intended users</h2>
            <ul className="mt-6 space-y-3">
              {venture.intendedUsers.map((user) => (
                <li key={user} className="rounded-xl border border-border bg-surface p-4 text-sm text-fg-muted">
                  {user}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">Related technologies</h2>
            {venture.technologies.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2">
                {venture.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border-strong px-3 py-1 text-sm text-fg-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 rounded-xl border border-dashed border-border-strong p-4 text-sm text-fg-muted">
                No technology stack has been published for this venture yet.
              </p>
            )}
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-border bg-surface p-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-fg">Talk to us about {venture.name}</h2>
              <p className="mt-2 max-w-xl text-sm text-fg-muted">
                Share what you are working on. We will tell you honestly what is available today and what is still planned.
              </p>
            </div>
            <Link href="/contact" className="text-sm font-medium text-accent underline underline-offset-4">
              Contact RayneOps
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
