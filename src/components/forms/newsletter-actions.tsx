"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { postJson } from "@/lib/http/client";
import { NEWSLETTER_TOPICS, type NewsletterTopic, type NewsletterTopics } from "@/lib/newsletter/service";

import { FormStatus, type FormState } from "./form-status";

const TOPIC_LABELS: Record<NewsletterTopic, string> = {
  ai_tools: "AI tools",
  open_source: "Open-source projects",
  engineering: "Engineering resources",
  technology_news: "Relevant technology news",
};

function stateFor(status: number, message: string): FormState {
  return { kind: status === 503 ? "unavailable" : "error", message };
}

export function ConfirmNewsletter({ token }: { token: string }) {
  const [state, setState] = useState<FormState>({ kind: "idle" });

  async function confirm() {
    setState({ kind: "submitting" });
    const result = await postJson("/api/newsletter/confirm", { token });
    setState(result.ok ? { kind: "success", message: result.data.message ?? "Subscription confirmed." } : stateFor(result.status, result.data.message ?? "This link is not valid."));
  }

  return (
    <div className="space-y-4">
      <FormStatus state={state} />
      {state.kind !== "success" ? (
        <Button onClick={confirm} disabled={state.kind === "submitting"}>
          {state.kind === "submitting" ? "Confirming…" : "Confirm subscription"}
        </Button>
      ) : null}
    </div>
  );
}

export function UnsubscribeNewsletter({ token }: { token: string }) {
  const [state, setState] = useState<FormState>({ kind: "idle" });

  async function unsubscribe() {
    setState({ kind: "submitting" });
    const result = await postJson("/api/newsletter/manage", { action: "unsubscribe", token });
    setState(result.ok ? { kind: "success", message: result.data.message ?? "You have been unsubscribed." } : stateFor(result.status, result.data.message ?? "This link is not valid."));
  }

  return (
    <div className="space-y-4">
      <FormStatus state={state} />
      {state.kind !== "success" ? (
        <Button variant="secondary" onClick={unsubscribe} disabled={state.kind === "submitting"}>
          {state.kind === "submitting" ? "Unsubscribing…" : "Unsubscribe from RayneOps Weekly"}
        </Button>
      ) : null}
    </div>
  );
}

export function PreferencesForm({ token, initial }: { token: string; initial: NewsletterTopics }) {
  const [topics, setTopics] = useState<NewsletterTopics>(initial);
  const [state, setState] = useState<FormState>({ kind: "idle" });

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: "submitting" });
    const result = await postJson("/api/newsletter/manage", { action: "preferences", token, topics });
    setState(result.ok ? { kind: "success", message: result.data.message ?? "Preferences saved." } : stateFor(result.status, result.data.message ?? "We could not save your preferences."));
  }

  return (
    <form onSubmit={save} className="space-y-5" noValidate>
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-fg">Topics</legend>
        {NEWSLETTER_TOPICS.map((topic) => (
          <label key={topic} className="flex items-center gap-3 text-sm text-fg-muted">
            <input
              type="checkbox"
              checked={topics[topic]}
              onChange={(e) => setTopics({ ...topics, [topic]: e.target.checked })}
              className="h-4 w-4 accent-accent"
            />
            {TOPIC_LABELS[topic]}
          </label>
        ))}
      </fieldset>
      <FormStatus state={state} />
      <Button type="submit" disabled={state.kind === "submitting"}>
        Save preferences
      </Button>
    </form>
  );
}
