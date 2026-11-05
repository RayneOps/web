import { Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaSection } from "@/components/ui/cta-section";
import { JsonLd } from "@/components/seo/json-ld";
import { getService, services } from "@/lib/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { serviceSchema } from "@/lib/seo/schema";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return buildPageMetadata({
    title: service.name,
    description: service.shortDescription,
    path: `/solutions/${service.slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions" },
          { label: service.name },
        ]}
      />

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
            RayneOps Solutions
          </p>
          <h1 className="balance-text mt-4 font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
            {service.shortDescription}
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">
              The problem
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {service.problem}
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">
              Our approach
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {service.approach}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            Potential deliverables
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-fg-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">
              Example workflows
            </h2>
            <ul className="mt-6 space-y-3">
              {service.exampleWorkflows.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-border bg-surface p-4 text-sm text-fg-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-fg">
              Integration possibilities
            </h2>
            <ul className="mt-6 space-y-3">
              {service.integrationPossibilities.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-border bg-surface p-4 text-sm text-fg-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-fg">
            Who this is for
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {service.whoFor.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-border bg-surface p-4 text-sm text-fg-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        title={`Ready to talk about ${service.name.toLowerCase()}?`}
        description="Schedule a consultation and we'll follow up with next steps for scoping your project."
        primaryCta={{ label: "Discuss a Project", href: "/contact#project-enquiry" }}
      />
    </>
  );
}
