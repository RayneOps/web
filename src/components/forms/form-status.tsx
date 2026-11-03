export type FormState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "unavailable"; message: string }
  | { kind: "error"; message: string };

// role="status" for success and "alert" for problems, so assistive technology announces the outcome.
export function FormStatus({ state }: { state: FormState }) {
  if (state.kind === "success") {
    return (
      <p role="status" className="rounded-xl border border-success/30 bg-success-soft p-4 text-sm text-fg">
        {state.message}
      </p>
    );
  }
  if (state.kind === "unavailable") {
    return (
      <p role="alert" className="rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-fg">
        {state.message}
      </p>
    );
  }
  if (state.kind === "error") {
    return (
      <p role="alert" className="rounded-xl border border-error/30 bg-error-soft p-4 text-sm text-fg">
        {state.message}
      </p>
    );
  }
  return null;
}

export const fieldClass =
  "w-full rounded-lg border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";
