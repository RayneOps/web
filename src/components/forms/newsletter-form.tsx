"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics/track";
import { postJson } from "@/lib/http/client";

import { FormStatus, fieldClass, type FormState } from "./form-status";

// Newsletter consent is a separate checkbox from the RayneChat application terms.
export function NewsletterForm({ compact = false }: { compact?: boolean }) {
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
      setState({ kind: "error", message: result.data.message ?? "Please check your email address and try again." });
      return;
    }
    trackEvent({ event: "newsletter_subscribe" });
    setEmail("");
    setConsent(false);
    setState({ kind: "success", message: result.data.message ?? "Thanks for subscribing." });
  }

  return (
    <form onSubmit={onSubmit} noValidate className={compact ? "space-y-4" : "space-y-5"} aria-label="Subscribe to RayneOps Weekly">
      <div aria-hidden="true" className="hidden">
        <label htmlFor="nl-website">Website</label>
        <input id="nl-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div>
        <label htmlFor="nl-email" className="text-sm font-medium text-fg">
          Email address
        </label>
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`mt-2 ${fieldClass}`}
        />
      </div>
      <div className="flex items-start gap-3">
        <input
          id="nl-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-accent"
        />
        <label htmlFor="nl-consent" className="text-sm text-fg-muted">
          I agree to receive RayneOps Weekly by email. I can unsubscribe at any time. See the{" "}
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
