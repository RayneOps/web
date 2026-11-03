"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { postJson } from "@/lib/http/client";

import { FormStatus, fieldClass, type FormState } from "./form-status";

function failureState(status: number, message: string): FormState {
  return { kind: status === 503 ? "unavailable" : "error", message };
}

// Applicant-owned actions. The manage token comes from the link, is sent only in the request
// body, and is never displayed back to the visitor.
export function WithdrawAction({ token }: { token: string }) {
  const [state, setState] = useState<FormState>({ kind: "idle" });

  async function withdraw() {
    if (!window.confirm("Withdraw your early-access application? You can apply again later only if applications are open.")) return;
    setState({ kind: "submitting" });
    const result = await postJson("/api/early-access/manage", { action: "withdraw", token });
    setState(
      result.ok
        ? { kind: "success", message: result.data.message ?? "Your application has been withdrawn." }
        : failureState(result.status, result.data.message ?? "We could not withdraw your application."),
    );
  }

  return (
    <div className="space-y-4">
      <FormStatus state={state} />
      <Button variant="secondary" onClick={withdraw} disabled={state.kind === "submitting"}>
        Withdraw my application
      </Button>
    </div>
  );
}

export function FeedbackForm({ token }: { token: string }) {
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const [body, setBody] = useState("");
  const [rating, setRating] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: "submitting" });
    const result = await postJson("/api/early-access/manage", {
      action: "feedback",
      token,
      body,
      rating: rating ? Number(rating) : undefined,
    });
    if (result.ok) {
      setBody("");
      setRating("");
      setState({ kind: "success", message: result.data.message ?? "Thank you." });
    } else {
      setState(failureState(result.status, result.data.message ?? "We could not save your feedback."));
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="fb-rating" className="text-sm font-medium text-fg">
          Overall rating <span className="text-fg-subtle">(optional)</span>
        </label>
        <select id="fb-rating" value={rating} onChange={(e) => setRating(e.target.value)} className={`mt-2 ${fieldClass}`}>
          <option value="">No rating</option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} out of 5
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="fb-body" className="text-sm font-medium text-fg">
          Feedback
        </label>
        <textarea id="fb-body" rows={5} required value={body} onChange={(e) => setBody(e.target.value)} className={`mt-2 ${fieldClass}`} />
      </div>
      <FormStatus state={state} />
      <Button type="submit" disabled={state.kind === "submitting"}>
        Send feedback
      </Button>
    </form>
  );
}

export function TestimonialForm({ token }: { token: string }) {
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const [body, setBody] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [permission, setPermission] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: "submitting" });
    const result = await postJson("/api/early-access/manage", {
      action: "testimonial",
      token,
      body,
      displayName,
      publicationPermission: permission,
    });
    if (result.ok) {
      setBody("");
      setState({ kind: "success", message: result.data.message ?? "Thank you." });
    } else {
      setState(failureState(result.status, result.data.message ?? "We could not save your testimonial."));
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="ts-body" className="text-sm font-medium text-fg">
          Testimonial
        </label>
        <textarea id="ts-body" rows={4} required value={body} onChange={(e) => setBody(e.target.value)} className={`mt-2 ${fieldClass}`} />
      </div>
      <div>
        <label htmlFor="ts-name" className="text-sm font-medium text-fg">
          Name to display <span className="text-fg-subtle">(optional)</span>
        </label>
        <input id="ts-name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className={`mt-2 ${fieldClass}`} />
      </div>
      <div className="flex items-start gap-3">
        <input id="ts-permission" type="checkbox" checked={permission} onChange={(e) => setPermission(e.target.checked)} className="mt-1 h-4 w-4 accent-accent" />
        <label htmlFor="ts-permission" className="text-sm text-fg-muted">
          I give RayneOps permission to publish this testimonial after review. Leaving this unticked means it will not be published. Submitting does not publish it.
        </label>
      </div>
      <FormStatus state={state} />
      <Button type="submit" disabled={state.kind === "submitting"}>
        Submit testimonial
      </Button>
    </form>
  );
}

export function ContinuationForm({ token }: { token: string }) {
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const [interest, setInterest] = useState("");
  const [notes, setNotes] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: "submitting" });
    const result = await postJson("/api/early-access/manage", { action: "continuation", token, interest, notes });
    setState(
      result.ok
        ? { kind: "success", message: result.data.message ?? "Thank you." }
        : failureState(result.status, result.data.message ?? "We could not save your response."),
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <fieldset>
        <legend className="text-sm font-medium text-fg">Would you be interested in continuing with RayneChat after the trial?</legend>
        <div className="mt-3 flex flex-wrap gap-4 text-sm text-fg-muted">
          {[
            ["yes", "Yes"],
            ["maybe", "Maybe"],
            ["no", "No"],
          ].map(([value, label]) => (
            <label key={value} className="inline-flex items-center gap-2">
              <input type="radio" name="interest" value={value} checked={interest === value} onChange={(e) => setInterest(e.target.value)} className="accent-accent" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="ci-notes" className="text-sm font-medium text-fg">
          Notes <span className="text-fg-subtle">(optional)</span>
        </label>
        <textarea id="ci-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className={`mt-2 ${fieldClass}`} />
      </div>
      <FormStatus state={state} />
      <Button type="submit" disabled={!interest || state.kind === "submitting"}>
        Save response
      </Button>
    </form>
  );
}
