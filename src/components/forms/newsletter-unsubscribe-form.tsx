"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { postJson } from "@/lib/http/client";

import { FormStatus, fieldClass, type FormState } from "./form-status";

// Every RayneOps Insights email also carries Brevo's unsubscribe link. This form is the fallback.
export function NewsletterUnsubscribeForm() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<FormState>({ kind: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: "submitting" });
    const result = await postJson("/api/newsletter/unsubscribe", { email, website });
    if (result.status === 503 || result.status === 502) {
      setState({ kind: "unavailable", message: result.data.message ?? "Unsubscribing is temporarily unavailable." });
      return;
    }
    if (!result.ok) {
      setState({ kind: "error", message: result.data.message ?? "Please enter a valid email address." });
      return;
    }
    setEmail("");
    setState({ kind: "success", message: result.data.message ?? "Done." });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-label="Unsubscribe from RayneOps Insights">
      <div aria-hidden="true" className="hidden">
        <label htmlFor="unsub-website">Website</label>
        <input id="unsub-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div>
        <label htmlFor="unsub-email" className="text-sm font-medium text-fg">
          Email address to unsubscribe
        </label>
        <input id="unsub-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={`mt-2 ${fieldClass}`} />
      </div>
      <FormStatus state={state} />
      <Button type="submit" variant="secondary" disabled={state.kind === "submitting"}>
        {state.kind === "submitting" ? "Unsubscribing…" : "Unsubscribe"}
      </Button>
    </form>
  );
}
