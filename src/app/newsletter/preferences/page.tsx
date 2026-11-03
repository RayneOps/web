import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PreferencesForm } from "@/components/forms/newsletter-actions";
import { SectionHeading } from "@/components/ui/section-heading";
import { getStore } from "@/lib/db";
import { DEFAULT_TOPICS, findByManageToken, type NewsletterTopics } from "@/lib/newsletter/service";

export const metadata: Metadata = {
  title: "Newsletter preferences",
  robots: { index: false, follow: false },
};

async function PreferencesPageContent({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  await connection();
  const { token } = await searchParams;
  const store = getStore();

  let content: React.ReactNode;
  if (!store) {
    content = (
      <p role="alert" className="rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-fg">
        Preferences are temporarily unavailable. Please try again later.
      </p>
    );
  } else if (!token || token.length < 20) {
    content = <Invalid />;
  } else {
    const subscriber = await findByManageToken(store, token);
    if (!subscriber || subscriber.status !== "subscribed") {
      content = <Invalid />;
    } else {
      const topics = { ...DEFAULT_TOPICS, ...(subscriber.topics as Partial<NewsletterTopics>) };
      content = <PreferencesForm token={token} initial={topics} />;
    }
  }

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "RayneOps Weekly" }]} />
      <div className="container-page max-w-2xl py-16 sm:py-20">
        <SectionHeading eyebrow="RayneOps Weekly" title="Your preferences" />
        <div className="app-window mt-10 rounded-2xl bg-surface p-6 sm:p-8">{content}</div>
      </div>
    </>
  );
}

function Invalid() {
  return (
    <p role="alert" className="rounded-xl border border-error/30 bg-error-soft p-4 text-sm text-fg">
      This link is not valid, or you are not currently subscribed.
    </p>
  );
}

export default function PreferencesPage(props: Parameters<typeof PreferencesPageContent>[0]) {
  return (
    <Suspense fallback={null}>
      <PreferencesPageContent {...props} />
    </Suspense>
  );
}
