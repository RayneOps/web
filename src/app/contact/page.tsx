import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/seo/metadata";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Tell RayneOps about your AI automation project, custom software need, or partnership inquiry.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's talk about what you're building"
              description="Tell us about your project, product partnership idea, or general question. We read every inquiry ourselves."
            />
            <div className="mt-8 space-y-4 text-sm text-fg-muted">
              <p>
                For AI automation or custom software projects, the more
                detail you can share about your current process, the faster
                we can scope a useful response.
              </p>
              <p>
                We typically respond within a few business days.
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
