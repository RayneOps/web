import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EarlyAccessForm } from "@/components/forms/early-access-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { getStore } from "@/lib/db";
import { getApplicationWindow } from "@/lib/early-access/timeline";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Apply for RayneChat Early Access",
  description: "Apply to join a RayneChat early-access cohort. Applications open November 2, 2026, and review is not automatic.",
  path: "/early-access/apply",
  noindex: false,
});

async function ApplyPageContent() {
  await connection();
  const window = getApplicationWindow(new Date());
  const configured = getStore() !== null;

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Early Access", href: "/early-access" }, { label: "Apply" }]} />
      <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading
            eyebrow="RayneChat early access"
            title="Apply for a cohort"
            description="Tell us who you are and how you plan to use RayneChat. We read every application. Submitting does not guarantee a place."
          />
          <p className="mt-8 text-sm leading-relaxed text-fg-muted">
            Your application is stored securely and used only to review it and contact you about the program. You will
            receive a link to review or withdraw your application.
          </p>
        </div>

        <div className="app-window rounded-2xl bg-surface p-6 sm:p-8">
          {window === "not-yet-open" ? (
            <p className="rounded-xl border border-border bg-bg p-4 text-sm text-fg-muted" role="status">
              Applications open on November 2, 2026 (West Africa Time). Please come back then.
            </p>
          ) : window === "closed" ? (
            <p className="rounded-xl border border-border bg-bg p-4 text-sm text-fg-muted" role="status">
              Applications for the first cohort have closed. Contact us if you would like to ask about later cohorts.
            </p>
          ) : !configured ? (
            <p className="rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-fg" role="alert">
              Applications are temporarily unavailable. Please try again later.
            </p>
          ) : (
            <EarlyAccessForm />
          )}
        </div>
      </div>
    </>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={null}>
      <ApplyPageContent />
    </Suspense>
  );
}
