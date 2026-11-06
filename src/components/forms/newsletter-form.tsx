"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics/track";
import { postJson } from "@/lib/http/client";

import { FormStatus, fieldClass, type FormState } from "./form-status";

// Shared by the footer and the Insights page. Both call /api/newsletter/subscribe, so the Brevo backend is the same.
export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const uid = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<FormState>({ kind: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consent) {
      setState({ kind: "error", message: "Please tick the consent box to subscribe." });
      return;
    }
    setState({ kind: "submitting" });
    const result = await postJson("/api/newsletter/subscribe", { email, consent: true, website });

    if (result.status === 503) {
      setState({ kind: "unavailable", message: result.data.message ?? "Newsletter sign-up is temporarily unavailable." });
      return;
    }
    if (!result.ok) {
      setState({ kind: "error", message: result.data.message ?? "We could not complete your subscription. Please try again." });
      return;
    }
    trackEvent({ event: "newsletter_subscribe" });
    setEmail("");
    setConsent(false);
    setState({ kind: "success", message: result.data.message ?? "Thanks for subscribing." });
  }

  const emailId = `${uid}-email`;
  const consentId = `${uid}-consent`;
  const websiteId = `${uid}-website`;

  return (
    <form onSubmit={onSubmit} noValidate className={compact ? "space-y-4" : "space-y-5"} aria-label="Subscribe to RayneOps Insights">
      <div aria-hidden="true" className="hidden">
        <label htmlFor={websiteId}>Website</label>
        <input id={websiteId} tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div>
        <label htmlFor={emailId} className="text-sm font-medium text-fg">
          Email address
        </label>
        <input
          id={emailId}
          type="email"
          autoComplete="email"
          required
          aria-describedby={`${emailId}-hint`}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`mt-2 ${fieldClass}`}
        />
        <p id={`${emailId}-hint`} className="sr-only">
          Enter the email address you want to receive RayneOps Insights at.
        </p>
      </div>
      <div className="flex items-start gap-3">
        <input
          id={consentId}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-accent"
        />
        <label htmlFor={consentId} className="text-sm text-fg-muted">
          I agree to receive RayneOps Insights by email. I can unsubscribe at any time. See the{" "}
          <a href="/privacy" className="text-accent underline underline-offset-2">
            Privacy Policy
          </a>
          .
        </label>
      </div>
      <FormStatus state={state} />
      <Button type="submit" disabled={state.kind === "submitting"}>
        {state.kind === "submitting" ? "Subscribing…" : "Subscribe"}
      </Button>
    </form>
  );
}
