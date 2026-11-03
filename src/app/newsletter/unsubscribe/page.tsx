import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { UnsubscribeNewsletter } from "@/components/forms/newsletter-actions";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
};

async function UnsubscribePageContent({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  await connection();
  const { token } = await searchParams;
  const valid = typeof token === "string" && token.length >= 20;

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "RayneOps Weekly" }]} />
      <div className="container-page max-w-2xl py-16 sm:py-20">
        <SectionHeading eyebrow="RayneOps Weekly" title="Unsubscribe" />
        <div className="app-window mt-10 rounded-2xl bg-surface p-6 sm:p-8">
          {valid ? (
            <UnsubscribeNewsletter token={token} />
          ) : (
            <p role="alert" className="rounded-xl border border-error/30 bg-error-soft p-4 text-sm text-fg">
              This unsubscribe link is not valid. Reply to any RayneOps Weekly email or contact us and we will remove you.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default function UnsubscribePage(props: Parameters<typeof UnsubscribePageContent>[0]) {
  return (
    <Suspense fallback={null}>
      <UnsubscribePageContent {...props} />
    </Suspense>
  );
}
