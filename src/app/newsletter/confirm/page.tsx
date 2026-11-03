import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ConfirmNewsletter } from "@/components/forms/newsletter-actions";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Confirm your subscription",
  robots: { index: false, follow: false },
};

async function ConfirmPageContent({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  await connection();
  const { token } = await searchParams;
  const valid = typeof token === "string" && token.length >= 20;

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "RayneOps Weekly" }]} />
      <div className="container-page max-w-2xl py-16 sm:py-20">
        <SectionHeading eyebrow="RayneOps Weekly" title="Confirm your subscription" description="Confirming makes sure you asked for these emails. Nothing is subscribed until you confirm." />
        <div className="app-window mt-10 rounded-2xl bg-surface p-6 sm:p-8">
          {valid ? (
            <ConfirmNewsletter token={token} />
          ) : (
            <p role="alert" className="rounded-xl border border-error/30 bg-error-soft p-4 text-sm text-fg">
              This confirmation link is not valid. Please subscribe again from the Developer Hub.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default function ConfirmPage(props: Parameters<typeof ConfirmPageContent>[0]) {
  return (
    <Suspense fallback={null}>
      <ConfirmPageContent {...props} />
    </Suspense>
  );
}
