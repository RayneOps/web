import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";

import {
  assignCohortAction,
  authorizeCohortAction,
  createCohortAction,
  isAdminSession,
  logoutAction,
  privacyRequestAction,
  scheduleInvitationAction,
  transitionAction,
} from "@/app/admin/actions";
import { getStore } from "@/lib/db";
import type { Row, RowStore } from "@/lib/db/store";
import { APPLICATION_STATUSES, APPLICATION_TRANSITIONS, type ApplicationStatus } from "@/lib/early-access/service";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

const PRIVACY_STATUSES = ["received", "in_progress", "completed", "rejected"] as const;

const MESSAGES: Record<string, string> = {
  status: "Application status updated.",
  cohort: "Cohort created.",
  "cohort-assigned": "Application assigned to cohort.",
  "cohort-authorized": "Cohort authorized. Invitations for it can now be sent when enabled.",
  "invitation-scheduled": "Invitation scheduled. It will not send until invitations are enabled and the cohort is authorized.",
  privacy: "Privacy request updated.",
};

async function AdminPageContent({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await connection();
  if (!(await isAdminSession())) redirect("/admin/login?reason=session");

  const { saved, error } = await searchParams;
  const store = getStore();

  return (
    <div className="container-page py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">RayneOps Administration</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-fg">Early access and privacy</h1>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="rounded-lg border border-border-strong px-4 py-2 text-sm text-fg-muted hover:text-fg">
            Sign out
          </button>
        </form>
      </div>

      {saved && MESSAGES[saved] ? (
        <p role="status" className="mt-6 rounded-xl border border-success/30 bg-success-soft p-4 text-sm text-fg">
          {MESSAGES[saved]}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="mt-6 rounded-xl border border-error/30 bg-error-soft p-4 text-sm text-fg">
          {error === "unavailable"
            ? "Storage is not configured, so no changes were made."
            : error === "invalid"
              ? "That change was rejected because the input was not valid."
              : `That change is not allowed (${error}).`}
        </p>
      ) : null}

      {!store ? (
        <p role="alert" className="mt-10 rounded-xl border border-warning/30 bg-warning-soft p-6 text-sm text-fg">
          Supabase is not configured (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY). Early-access and privacy data cannot be
          shown or changed until it is.
        </p>
      ) : (
        <Dashboard store={store} />
      )}
    </div>
  );
}

async function Dashboard({ store }: { store: RowStore }) {
  const [applications, cohorts, privacy, subscribers] = await Promise.all([
    store.select("early_access_applications", {}, { limit: 500 }),
    store.select("cohorts", {}, { limit: 100 }),
    store.select("privacy_requests", {}, { limit: 200 }),
    store.select("newsletter_subscribers", {}, { limit: 5000 }),
  ]);

  const countBy = (rows: Row[], key: string) =>
    rows.reduce<Record<string, number>>((acc, row) => {
      const value = String(row[key]);
      acc[value] = (acc[value] ?? 0) + 1;
      return acc;
    }, {});

  const appCounts = countBy(applications, "status");
  const subCounts = countBy(subscribers, "status");

  return (
    <div className="mt-10 space-y-14">
      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="font-display text-xl font-semibold text-fg">Summary</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-4">
          <Stat label="Applications" value={applications.length} />
          <Stat label="Approved" value={appCounts.approved ?? 0} />
          <Stat label="Active trials" value={appCounts.active ?? 0} />
          <Stat label="Newsletter subscribed" value={subCounts.subscribed ?? 0} />
        </dl>
        <p className="mt-3 text-xs text-fg-subtle">Newsletter counts only. Individual subscriber addresses are not listed here.</p>
      </section>

      <section aria-labelledby="cohorts-heading">
        <h2 id="cohorts-heading" className="font-display text-xl font-semibold text-fg">Cohorts</h2>
        <form action={createCohortAction} className="mt-4 flex flex-wrap items-end gap-3">
          <Field label="Name" name="name" required />
          <Field label="Start (optional)" name="startsAt" type="datetime-local" />
          <button className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-fg" type="submit">Create cohort</button>
        </form>
        <ul className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface">
          {cohorts.length === 0 ? <li className="p-4 text-sm text-fg-muted">No cohorts yet.</li> : null}
          {cohorts.map((cohort) => (
            <li key={String(cohort.id)} className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
              <div>
                <p className="font-medium text-fg">{String(cohort.name)}</p>
                <p className="text-fg-muted">
                  {cohort.authorized_at ? `Authorized ${String(cohort.authorized_at)} by ${String(cohort.authorized_by)}` : "Not authorized"}
                </p>
              </div>
              {cohort.authorized_at ? null : (
                <form action={authorizeCohortAction}>
                  <input type="hidden" name="cohortId" value={String(cohort.id)} />
                  <button type="submit" className="rounded-lg border border-border-strong px-3 py-1.5 text-fg-muted hover:text-fg">
                    Authorize cohort
                  </button>
                </form>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="applications-heading">
        <h2 id="applications-heading" className="font-display text-xl font-semibold text-fg">Applications</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption className="sr-only">RayneChat applications</caption>
            <thead className="border-b border-border text-fg-muted">
              <tr>
                <th scope="col" className="p-3 font-medium">Applicant</th>
                <th scope="col" className="p-3 font-medium">Status</th>
                <th scope="col" className="p-3 font-medium">Cohort</th>
                <th scope="col" className="p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {applications.map((application) => {
                const status = String(application.status) as ApplicationStatus;
                const next = APPLICATION_TRANSITIONS[status] ?? [];
                const cohortName = cohorts.find((c) => String(c.id) === String(application.cohort_id))?.name;
                return (
                  <tr key={String(application.id)} className="align-top">
                    <td className="p-3">
                      <p className="font-medium text-fg">{String(application.full_name)}</p>
                      <p className="text-fg-muted">{String(application.email)}</p>
                      <p className="mt-1 max-w-md text-fg-subtle">{String(application.intended_use)}</p>
                    </td>
                    <td className="p-3 text-fg">{status}</td>
                    <td className="p-3">
                      <form action={assignCohortAction} className="flex gap-2">
                        <input type="hidden" name="applicationId" value={String(application.id)} />
                        <select name="cohortId" defaultValue={String(application.cohort_id ?? "")} className="rounded-md border border-border-strong bg-surface px-2 py-1 text-fg" aria-label="Cohort">
                          <option value="" disabled>{cohortName ? String(cohortName) : "Choose"}</option>
                          {cohorts.map((cohort) => (
                            <option key={String(cohort.id)} value={String(cohort.id)}>{String(cohort.name)}</option>
                          ))}
                        </select>
                        <button type="submit" className="rounded-md border border-border-strong px-2 py-1 text-fg-muted hover:text-fg">Assign</button>
                      </form>
                    </td>
                    <td className="space-y-3 p-3">
                      {next.length > 0 ? (
                        <form action={transitionAction} className="flex flex-wrap gap-2">
                          <input type="hidden" name="applicationId" value={String(application.id)} />
                          <select name="to" className="rounded-md border border-border-strong bg-surface px-2 py-1 text-fg" aria-label="New status">
                            {next.map((option) => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                          <button type="submit" className="rounded-md border border-border-strong px-2 py-1 text-fg-muted hover:text-fg">Set status</button>
                        </form>
                      ) : (
                        <span className="text-fg-subtle">No further status changes</span>
                      )}
                      {status === "approved" && application.cohort_id ? (
                        <form action={scheduleInvitationAction} className="flex flex-wrap gap-2">
                          <input type="hidden" name="applicationId" value={String(application.id)} />
                          <input type="datetime-local" name="scheduledFor" required className="rounded-md border border-border-strong bg-surface px-2 py-1 text-fg" aria-label="Invitation send time" />
                          <button type="submit" className="rounded-md border border-border-strong px-2 py-1 text-fg-muted hover:text-fg">Schedule invitation</button>
                        </form>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
              {applications.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-4 text-fg-muted">No applications yet.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-fg-subtle">
          Available statuses: {APPLICATION_STATUSES.join(", ")}. Invited and active are set by the system, not by hand.
        </p>
      </section>

      <section aria-labelledby="privacy-heading">
        <h2 id="privacy-heading" className="font-display text-xl font-semibold text-fg">Privacy requests</h2>
        <ul className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
          {privacy.length === 0 ? <li className="p-4 text-sm text-fg-muted">No privacy requests.</li> : null}
          {privacy.map((request) => (
            <li key={String(request.id)} className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
              <div>
                <p className="font-medium text-fg">{String(request.request_type)}</p>
                <p className="text-fg-muted">{String(request.email)} · {String(request.created_at)}</p>
                {request.details ? <p className="mt-1 max-w-xl text-fg-subtle">{String(request.details)}</p> : null}
              </div>
              <form action={privacyRequestAction} className="flex gap-2">
                <input type="hidden" name="id" value={String(request.id)} />
                <select name="status" defaultValue={String(request.status)} className="rounded-md border border-border-strong bg-surface px-2 py-1 text-fg" aria-label="Request status">
                  {PRIVACY_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                <button type="submit" className="rounded-md border border-border-strong px-2 py-1 text-fg-muted hover:text-fg">Save</button>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <dt className="text-sm text-fg-muted">{label}</dt>
      <dd className="mt-1 font-display text-2xl font-semibold text-fg">{value}</dd>
    </div>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="flex flex-col gap-1 text-sm text-fg-muted">
      {label}
      <input name={name} type={type} required={required} className="rounded-md border border-border-strong bg-surface px-3 py-2 text-fg" />
    </label>
  );
}

export default function AdminPage(props: Parameters<typeof AdminPageContent>[0]) {
  return (
    <Suspense fallback={null}>
      <AdminPageContent {...props} />
    </Suspense>
  );
}
