"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { postJson } from "@/lib/http/client";

import { FormStatus, fieldClass, type FormState } from "./form-status";

export function PrivacyRequestForm() {
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const [email, setEmail] = useState("");
  const [requestType, setRequestType] = useState("");
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: "submitting" });
    const result = await postJson("/api/privacy-requests", { email, requestType, details, website });

    if (result.status === 503) {
      setState({
        kind: "unavailable",
        message: result.data.message ?? "Privacy requests are temporarily unavailable. Please email rayneops.hq@gmail.com directly.",
      });
      return;
    }
    if (!result.ok) {
      setState({ kind: "error", message: result.data.message ?? "Please check the form and try again." });
      return;
    }
    setEmail("");
    setRequestType("");
    setDetails("");
    setState({ kind: "success", message: result.data.message ?? "Your request has been sent." });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div aria-hidden="true" className="hidden">
        <label htmlFor="pr-website">Website</label>
        <input id="pr-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div>
        <label htmlFor="pr-email" className="text-sm font-medium text-fg">
          Email address
        </label>
        <input id="pr-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={`mt-2 ${fieldClass}`} />
      </div>
      <div>
        <label htmlFor="pr-type" className="text-sm font-medium text-fg">
          Request type
        </label>
        <select id="pr-type" required value={requestType} onChange={(e) => setRequestType(e.target.value)} className={`mt-2 ${fieldClass}`}>
          <option value="" disabled>
            Select a request
          </option>
          <option value="delete_newsletter">Delete my newsletter subscription data</option>
          <option value="delete_enquiry">Delete data from my project enquiry</option>
          <option value="access">Give me a copy of the data you hold about me</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div>
        <label htmlFor="pr-details" className="text-sm font-medium text-fg">
          Details <span className="text-fg-subtle">(optional)</span>
        </label>
        <textarea id="pr-details" rows={4} value={details} onChange={(e) => setDetails(e.target.value)} className={`mt-2 ${fieldClass}`} />
      </div>
      <FormStatus state={state} />
      <Button type="submit" disabled={state.kind === "submitting"}>
        {state.kind === "submitting" ? "Sending…" : "Submit request"}
      </Button>
    </form>
  );
}
