"use client";

import { useActionState } from "react";

import { loginAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/forms/form-status";

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(loginAction, null);

  return (
    <form action={action} className="space-y-5" aria-describedby={state?.error ? "login-error" : undefined}>
      <div>
        <label htmlFor="passphrase" className="text-sm font-medium text-fg">
          Administrator passphrase
        </label>
        <input id="passphrase" name="passphrase" type="password" required autoComplete="current-password" className={`mt-2 ${fieldClass}`} />
      </div>
      {state?.error ? (
        <p id="login-error" role="alert" className="rounded-xl border border-error/30 bg-error-soft p-3 text-sm text-fg">
          {state.error}
        </p>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
