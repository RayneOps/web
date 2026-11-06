import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PrivacyRequestForm } from "@/components/forms/privacy-request-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy requests",
  description: "Ask RayneOps for a copy of your data or to delete your enquiry or RayneOps Insights information.",
  path: "/privacy/requests",
});

export default function PrivacyRequestsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy", href: "/privacy" }, { label: "Requests" }]} />
      <div className="container-page max-w-2xl py-16 sm:py-20">
        <SectionHeading
          eyebrow="Your data"
          title="Privacy requests"
          description="Ask for a copy of the information we hold about you, or ask us to delete your enquiry or RayneOps Insights subscription information. We respond within the period required by applicable law."
        />
        <div className="app-window mt-10 rounded-2xl bg-surface p-6 sm:p-8">
          <PrivacyRequestForm />
        </div>
      </div>
    </>
  );
}
