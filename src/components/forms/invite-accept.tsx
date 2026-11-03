"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { postJson } from "@/lib/http/client";

import { FormStatus, type FormState } from "./form-status";

export function InviteAccept({ token }: { token: string }) {
  const [state, setState] = useState<FormState>({ kind: "idle" });

  async function accept() {
    setState({ kind: "submitting" });
    const result = await postJson("/api/early-access/invite", { token });
    if (result.ok) {
      setState({ kind: "success", message: result.data.message ?? "Invitation accepted." });
      return;
    }
    setState(
      result.status === 503
        ? { kind: "unavailable", message: result.data.message ?? "This service is temporarily unavailable." }
        : { kind: "error", message: result.data.message ?? "This invitation is no longer valid." },
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-fg-muted">
        Accepting confirms that you are ready to use this single-use invitation. It does not start your trial by
        itself: the trial starts when your RayneChat access is activated, and we will email you when that happens.
      </p>
      <FormStatus state={state} />
      {state.kind !== "success" ? (
        <Button onClick={accept} disabled={state.kind === "submitting"}>
          {state.kind === "submitting" ? "Accepting…" : "Accept invitation"}
        </Button>
      ) : null}
    </div>
  );
}
