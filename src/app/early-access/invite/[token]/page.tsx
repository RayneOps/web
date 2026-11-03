import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { InviteAccept } from "@/components/forms/invite-accept";
import { SectionHeading } from "@/components/ui/section-heading";
import { getStore } from "@/lib/db";
import { inspectInvitation } from "@/lib/early-access/service";

export const metadata: Metadata = {
  title: "RayneChat Invitation",
  robots: { index: false, follow: false },
};

async function InvitePageContent({ params }: { params: Promise<{ token: string }> }) {
  await connection();
  const { token } = await params;
  const store = getStore();

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Early Access", href: "/early-access" }, { label: "Invitation" }]} />
      <div className="container-page max-w-2xl py-16 sm:py-20">
        <SectionHeading eyebrow="RayneChat early access" title="Your invitation" />
        <div className="app-window mt-10 rounded-2xl bg-surface p-6 sm:p-8">
          {!store ? (
            <p role="alert" className="rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-fg">
              Invitations are temporarily unavailable. Please try again later.
            </p>
          ) : token.length < 20 || (await inspectInvitation(store, token, new Date())) !== "valid" ? (
            <p role="alert" className="rounded-xl border border-error/30 bg-error-soft p-4 text-sm text-fg">
              This invitation is not valid. It may already have been used, or it may have expired. Invitations are single use.
            </p>
          ) : (
            <InviteAccept token={token} />
          )}
        </div>
      </div>
    </>
  );
}

export default function InvitePage(props: Parameters<typeof InvitePageContent>[0]) {
  return (
    <Suspense fallback={null}>
      <InvitePageContent {...props} />
    </Suspense>
  );
}
