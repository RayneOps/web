"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  budgetRanges,
  contactFormSchema,
  inquiryTypes,
  serviceInterests,
  type ContactFormValues,
} from "@/lib/validations/contact";

const fieldClasses =
  "w-full rounded-md border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      organization: "",
      projectDescription: "",
      company_website: "",
      consent: undefined,
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("submitting");
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setServerError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setServerError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-accent-soft-border bg-accent-soft p-8 text-center"
      >
        <h3 className="font-display text-xl font-semibold text-fg">
          Thanks — your message is on its way.
        </h3>
        <p className="mt-2 text-sm text-fg-muted">
          We read every inquiry and aim to respond within a few business
          days.
        </p>
        <Button className="mt-6" onClick={() => setStatus("idle")} variant="secondary">
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Honeypot — hidden from real visitors, left empty by them. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Website</label>
        <input
          id="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company_website")}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-fg">
            Name
          </label>
          <input id="name" className={`mt-2 ${fieldClasses}`} {...register("name")} />
          {errors.name ? (
            <p className="mt-1.5 text-sm text-error">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-fg">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={`mt-2 ${fieldClasses}`}
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-1.5 text-sm text-error">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="organization" className="text-sm font-medium text-fg">
          Organization <span className="text-fg-subtle">(optional)</span>
        </label>
        <input
          id="organization"
          className={`mt-2 ${fieldClasses}`}
          {...register("organization")}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiryType" className="text-sm font-medium text-fg">
            Inquiry type
          </label>
          <select
            id="inquiryType"
            className={`mt-2 ${fieldClasses}`}
            defaultValue=""
            {...register("inquiryType")}
          >
            <option value="" disabled>
              Select an inquiry type
            </option>
            {inquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.inquiryType ? (
            <p className="mt-1.5 text-sm text-error">{errors.inquiryType.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="serviceInterest" className="text-sm font-medium text-fg">
            Service interest <span className="text-fg-subtle">(optional)</span>
          </label>
          <select
            id="serviceInterest"
            className={`mt-2 ${fieldClasses}`}
            defaultValue=""
            {...register("serviceInterest")}
          >
            <option value="">Not sure yet</option>
            {serviceInterests.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="projectDescription" className="text-sm font-medium text-fg">
          Project description
        </label>
        <textarea
          id="projectDescription"
          rows={5}
          className={`mt-2 ${fieldClasses}`}
          placeholder="What are you trying to build or solve?"
          {...register("projectDescription")}
        />
        {errors.projectDescription ? (
          <p className="mt-1.5 text-sm text-error">
            {errors.projectDescription.message}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="budgetRange" className="text-sm font-medium text-fg">
          Budget range <span className="text-fg-subtle">(optional)</span>
        </label>
        <select
          id="budgetRange"
          className={`mt-2 ${fieldClasses}`}
          defaultValue=""
          {...register("budgetRange")}
        >
          <option value="">Prefer not to say</option>
          {budgetRanges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-border-strong text-accent focus-visible:ring-2 focus-visible:ring-accent"
          {...register("consent")}
        />
        <label htmlFor="consent" className="text-sm text-fg-muted">
          I agree that RayneOps can contact me about this inquiry using the
          details provided above.
        </label>
      </div>
      {errors.consent ? (
        <p className="text-sm text-error">{errors.consent.message}</p>
      ) : null}

      {serverError ? (
        <p role="alert" className="text-sm text-error">
          {serverError}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
