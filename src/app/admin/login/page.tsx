import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";

import { isAdminSession } from "@/app/admin/actions";
import { AdminLoginForm } from "@/components/admin/login-form";
import { readAdminConfig } from "@/lib/security/admin";

export const metadata: Metadata = {
  title: "Administration sign-in",
  robots: { index: false, follow: false },
};

async function AdminLoginPageContent({ searchParams }: { searchParams: Promise<{ reason?: string }> }) {
  await connection();
  if (await isAdminSession()) redirect("/admin");

  const { reason } = await searchParams;
  const configured = readAdminConfig() !== null;

  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-16">
      <div className="app-window w-full max-w-sm rounded-2xl bg-surface p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">RayneOps Administration</p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-fg">Sign in</h1>
        <div className="mt-6">
          {!configured ? (
            <p role="alert" className="rounded-xl border border-warning/30 bg-warning-soft p-3 text-sm text-fg">
              Administration is not configured on this deployment. Set ADMIN_PASSPHRASE and ADMIN_SESSION_SECRET.
            </p>
          ) : (
            <>
              {reason === "session" ? (
                <p className="mb-4 text-sm text-fg-muted">Your session has ended. Please sign in again.</p>
              ) : null}
              <AdminLoginForm />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage(props: Parameters<typeof AdminLoginPageContent>[0]) {
  return (
    <Suspense fallback={null}>
      <AdminLoginPageContent {...props} />
    </Suspense>
  );
}
