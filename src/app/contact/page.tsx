import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactForm } from "@/components/forms/contact-form";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Discuss an AI automation or GTM project with RayneOps, or send a general enquiry. We reply to your work email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <section id="project-enquiry" className="border-b border-border scroll-mt-24">
        <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading level={1}
              eyebrow="Discuss a project"
              title="Tell us what needs to work better"
              description="Choose the service area closest to your problem. Describe the process, the people involved, and what has not worked. We reply to your work email to arrange a conversation."
            />
            <p className="mt-8 text-sm leading-relaxed text-fg-muted">
              Submitting an enquiry does not commit you to anything. We do not publish prices without a written scope, and we
              will not promise results we cannot control.
            </p>
          </div>
          <div className="app-window rounded-2xl bg-surface p-6 sm:p-8">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              eyebrow="General enquiries"
              title="Anything else"
              description="Partnership ideas, press, or a question that does not fit a project. We read every message ourselves."
            />
          </div>
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
