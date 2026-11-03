"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics/track";
import { postJson } from "@/lib/http/client";
import { applicationSchema, type ApplicationFormValues } from "@/lib/validations/corporate";

import { FormStatus, fieldClass, type FormState } from "./form-status";

const EXPERIENCE_OPTIONS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
  { value: "professional", label: "Professional" },
];

export function EarlyAccessForm() {
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      organization: "",
      role: "",
      intendedUse: "",
      experienceLevel: "",
      consentTerms: undefined as unknown as true,
      consentMarketing: false,
      website: "",
    },
  });

  async function onSubmit(values: ApplicationFormValues) {
    setState({ kind: "submitting" });
    const result = await postJson("/api/early-access/applications", values);

    if (result.ok && result.data.saved) {
      trackEvent({ event: "early_access_application" });
      reset();
      setState({
        kind: "success",
        message: result.data.emailSent === false
          ? "Your application is saved. We could not send the confirmation email just now, so please keep this page or contact us if you do not hear from us."
          : "Application received. Check your inbox for a link to review or withdraw your application.",
      });
      return;
    }

    if (result.status === 503) {
      setState({ kind: "unavailable", message: result.data.message ?? "Applications are temporarily unavailable. Please try again later." });
      return;
    }

    if (result.status === 409 && result.data.code === "window_closed") {
      setState({ kind: "unavailable", message: result.data.message ?? "Applications are closed." });
      return;
    }

    if (result.status === 409) {
      setState({ kind: "error", message: result.data.message ?? "We could not complete this application." });
      return;
    }

    setState({ kind: "error", message: result.data.message ?? "Please correct the highlighted fields and try again." });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate aria-describedby="application-status">
      <div aria-hidden="true" className="hidden">
        <label htmlFor="ea-website">Website</label>
        <input id="ea-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="ea-name" label="Full name" error={errors.fullName?.message}>
          <input id="ea-name" autoComplete="name" className={fieldClass} aria-invalid={!!errors.fullName} {...register("fullName")} />
        </Field>
        <Field id="ea-email" label="Email" error={errors.email?.message}>
          <input id="ea-email" type="email" autoComplete="email" className={fieldClass} aria-invalid={!!errors.email} {...register("email")} />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="ea-org" label={<>Organization <Optional /></>} error={errors.organization?.message}>
          <input id="ea-org" autoComplete="organization" className={fieldClass} {...register("organization")} />
        </Field>
        <Field id="ea-role" label={<>Role <Optional /></>} error={errors.role?.message}>
          <input id="ea-role" className={fieldClass} {...register("role")} />
        </Field>
      </div>

      <Field id="ea-experience" label={<>Experience level <Optional /></>} error={errors.experienceLevel?.message}>
        <select id="ea-experience" className={fieldClass} defaultValue="" {...register("experienceLevel")}>
          <option value="">Prefer not to say</option>
          {EXPERIENCE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>

      <Field id="ea-use" label="How do you plan to use RayneChat?" error={errors.intendedUse?.message}>
        <textarea id="ea-use" rows={5} className={fieldClass} aria-invalid={!!errors.intendedUse} {...register("intendedUse")} />
      </Field>

      <div className="space-y-4 rounded-xl border border-border bg-bg p-5">
        <div className="flex items-start gap-3">
          <input
            id="ea-consent-terms"
            type="checkbox"
            className="mt-1 h-4 w-4 accent-accent"
            aria-invalid={!!errors.consentTerms}
            {...register("consentTerms")}
          />
          <label htmlFor="ea-consent-terms" className="text-sm text-fg-muted">
            I accept the early-access terms and understand that trial access depends on operational readiness, that
            paid access is a target rather than a guarantee, and that approval is not automatic.
          </label>
        </div>
        {errors.consentTerms ? <p className="text-sm text-error">{errors.consentTerms.message}</p> : null}

        <div className="flex items-start gap-3">
          <input id="ea-consent-marketing" type="checkbox" className="mt-1 h-4 w-4 accent-accent" {...register("consentMarketing")} />
          <label htmlFor="ea-consent-marketing" className="text-sm text-fg-muted">
            <span className="font-medium text-fg">Optional:</span> send me RayneOps product updates. This is separate from
            the early-access terms, and you can change it at any time.
          </label>
        </div>
      </div>

      <div id="application-status" aria-live="polite">
        <FormStatus state={state} />
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting || state.kind === "submitting"}>
        {state.kind === "submitting" ? "Submitting…" : "Submit application"}
      </Button>
    </form>
  );
}

function Optional() {
  return <span className="text-fg-subtle">(optional)</span>;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? <p className="mt-1.5 text-sm text-error">{error}</p> : null}
    </div>
  );
}
