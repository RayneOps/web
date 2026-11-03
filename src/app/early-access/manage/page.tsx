import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContinuationForm, FeedbackForm, TestimonialForm, WithdrawAction } from "@/components/forms/manage-forms";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { getStore } from "@/lib/db";
import { getApplicationByManageToken, type ApplicationStatus } from "@/lib/early-access/service";

// Applicant-only page. Robots are told not to index it because the URL carries a token.
export const metadata: Metadata = {
  title: "Manage your application",
  robots: { index: false, follow: false },
};

const STATUS_TEXT: Record<ApplicationStatus, string> = {
  submitted: "Received and waiting for review.",
  under_review: "Under review.",
  approved: "Approved. You will receive an invitation when your cohort is ready.",
  waitlisted: "On the waitlist. We will contact you if a place becomes available.",
  declined: "Not selected for the current cohorts.",
  invited: "Invited. Check your email for your single-use invitation link.",
  active: "Your trial is active.",
  expired: "Your trial has ended. Thank you for testing.",
  withdrawn: "Withdrawn.",
};

const TRIAL_STATES = ["active", "expired"];

async function ManagePageContent({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  await connection();
  const { token } = await searchParams;
  const store = getStore();

  let body: React.ReactNode;

  if (!store) {
    body = (
      <p role="alert" className="rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-fg">
        This service is temporarily unavailable. Please try again later.
      </p>
    );
  } else if (!token || token.length < 20) {
    body = <InvalidLink />;
  } else {
    const application = await getApplicationByManageToken(store, token);
    if (!application) {
      body = <InvalidLink />;
    } else {
      const status = String(application.status) as ApplicationStatus;
      const inTrial = TRIAL_STATES.includes(status);
      const withdrawable = !["withdrawn", "declined", "active", "expired"].includes(status);

      body = (
        <div className="space-y-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status="early-access" />
              <span className="text-sm text-fg-muted">Current status</span>
            </div>
            <p className="text-base text-fg">{STATUS_TEXT[status] ?? "Status unavailable."}</p>
          </div>

          {withdrawable ? (
            <section aria-labelledby="withdraw-heading" className="space-y-3">
              <h2 id="withdraw-heading" className="font-display text-lg font-semibold text-fg">Withdraw</h2>
              <WithdrawAction token={token} />
            </section>
          ) : null}

          {inTrial ? (
            <>
              <section aria-labelledby="feedback-heading" className="space-y-4">
                <h2 id="feedback-heading" className="font-display text-lg font-semibold text-fg">Share feedback</h2>
                <FeedbackForm token={token} />
              </section>
              <section aria-labelledby="testimonial-heading" className="space-y-4">
                <h2 id="testimonial-heading" className="font-display text-lg font-semibold text-fg">Optional testimonial</h2>
                <TestimonialForm token={token} />
              </section>
              <section aria-labelledby="continuation-heading" className="space-y-4">
                <h2 id="continuation-heading" className="font-display text-lg font-semibold text-fg">Continuation survey</h2>
                <ContinuationForm token={token} />
              </section>
            </>
          ) : null}
        </div>
      );
    }
  }

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Early Access", href: "/early-access" }, { label: "Manage application" }]} />
      <div className="container-page max-w-2xl py-16 sm:py-20">
        <SectionHeading eyebrow="RayneChat early access" title="Manage your application" />
        <div className="app-window mt-10 rounded-2xl bg-surface p-6 sm:p-8">{body}</div>
      </div>
    </>
  );
}

function InvalidLink() {
  return (
    <p role="alert" className="rounded-xl border border-error/30 bg-error-soft p-4 text-sm text-fg">
      This link is not valid. Use the most recent link from your email, or contact us.
    </p>
  );
}

export default function ManagePage(props: Parameters<typeof ManagePageContent>[0]) {
  return (
    <Suspense fallback={null}>
      <ManagePageContent {...props} />
    </Suspense>
  );
}
