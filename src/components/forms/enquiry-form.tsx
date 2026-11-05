"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics/track";
import { postJson } from "@/lib/http/client";
import { ENQUIRY_BUDGETS, ENQUIRY_CATEGORIES } from "@/lib/validations/enquiry";

import { FormStatus, fieldClass, type FormState } from "./form-status";

// Success is shown only when the server confirms the message was accepted for delivery.
export function EnquiryForm() {
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const [values, setValues] = useState({
    fullName: "",
    workEmail: "",
    organization: "",
    projectCategory: "",
    projectDescription: "",
    timeline: "",
    budgetRange: "",
    consent: false,
    website: "",
  });

  function update<K extends keyof typeof values>(key: K, value: (typeof values)[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: "submitting" });
    const result = await postJson("/api/enquiries", values);

    if (result.ok && result.data.sent) {
      trackEvent({ event: "service_inquiry" });
      setValues({ ...values, fullName: "", workEmail: "", organization: "", projectDescription: "", timeline: "", budgetRange: "", consent: false });
      setState({ kind: "success", message: result.data.message ?? "Your enquiry has been sent." });
      return;
    }
    if (result.status === 400) {
      const first = result.data.fieldErrors ? Object.values(result.data.fieldErrors).flat().find(Boolean) : undefined;
      setState({ kind: "error", message: first ?? result.data.message ?? "Please check the form and try again." });
      return;
    }
    setState({
      kind: result.status === 503 ? "unavailable" : "error",
      message: result.data.message ?? "We could not send your enquiry. Please email rayneops.hq@gmail.com directly.",
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Project enquiry">
      <div aria-hidden="true" className="hidden">
        <label htmlFor="enq-website">Website</label>
        <input id="enq-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="enq-name" label="Full name">
          <input id="enq-name" autoComplete="name" required value={values.fullName} onChange={(e) => update("fullName", e.target.value)} className={fieldClass} />
        </Field>
        <Field id="enq-email" label="Work email">
          <input id="enq-email" type="email" autoComplete="email" required value={values.workEmail} onChange={(e) => update("workEmail", e.target.value)} className={fieldClass} />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="enq-org" label={<>Organization <span className="text-fg-subtle">(optional)</span></>}>
          <input id="enq-org" autoComplete="organization" value={values.organization} onChange={(e) => update("organization", e.target.value)} className={fieldClass} />
        </Field>
        <Field id="enq-category" label="Project category">
          <select id="enq-category" required value={values.projectCategory} onChange={(e) => update("projectCategory", e.target.value)} className={fieldClass}>
            <option value="" disabled>Select a category</option>
            {ENQUIRY_CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="enq-description" label="Project description">
        <textarea id="enq-description" rows={5} required value={values.projectDescription} onChange={(e) => update("projectDescription", e.target.value)} className={fieldClass} placeholder="What process, product, or system are you trying to improve?" />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="enq-timeline" label={<>Approximate timeline <span className="text-fg-subtle">(optional)</span></>}>
          <input id="enq-timeline" value={values.timeline} onChange={(e) => update("timeline", e.target.value)} className={fieldClass} placeholder="For example, within three months" />
        </Field>
        <Field id="enq-budget" label={<>Budget range <span className="text-fg-subtle">(optional)</span></>}>
          <select id="enq-budget" value={values.budgetRange} onChange={(e) => update("budgetRange", e.target.value)} className={fieldClass}>
            <option value="">Prefer not to say</option>
            {ENQUIRY_BUDGETS.map((budget) => (
              <option key={budget} value={budget}>{budget}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="flex items-start gap-3">
        <input id="enq-consent" type="checkbox" checked={values.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-1 h-4 w-4 accent-accent" />
        <label htmlFor="enq-consent" className="text-sm text-fg-muted">
          I agree that RayneOps may reply to this enquiry at my work email. Enquiry details are used only to respond to me. See the{" "}
          <a href="/privacy" className="text-accent underline underline-offset-2">Privacy Policy</a>.
        </label>
      </div>

      <FormStatus state={state} />
      <Button type="submit" size="lg" disabled={state.kind === "submitting"}>
        {state.kind === "submitting" ? "Sending…" : "Discuss a Project"}
      </Button>
    </form>
  );
}

function Field({ id, label, children }: { id: string; label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
