import { NextResponse } from "next/server";

import { getStore } from "@/lib/db";
import type { RowStore } from "@/lib/db/store";
import {
  getApplicationByManageToken,
  transitionApplication,
} from "@/lib/early-access/service";
import { badRequest, clientIp, parseJson, readBodyText, serviceUnavailable, tooManyRequests } from "@/lib/http/api";
import { isRateLimited } from "@/lib/rate-limit";
import { manageActionSchema } from "@/lib/validations/corporate";

const TRIAL_STATES = ["active", "expired"];

export async function POST(request: Request) {
  const store = getStore();
  if (!store) return serviceUnavailable();

  if (await isRateLimited(clientIp(request), "early-access-manage")) return tooManyRequests();

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");
  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");

  const input = manageActionSchema.safeParse(parsed.value);
  if (!input.success) return badRequest("Please check your submission and try again.");

  const application = await getApplicationByManageToken(store, input.data.token);
  if (!application) {
    return NextResponse.json({ ok: false, code: "invalid_link", message: "This link is not valid." }, { status: 404 });
  }
  const applicationId = String(application.id);
  const now = new Date();

  switch (input.data.action) {
    case "withdraw": {
      const result = await transitionApplication(store, applicationId, "withdrawn", "applicant", now);
      if (!result.ok) {
        return NextResponse.json({ ok: false, code: "not_allowed", message: "This application can no longer be withdrawn." }, { status: 409 });
      }
      return NextResponse.json({ ok: true, message: "Your application has been withdrawn." });
    }

    case "feedback": {
      if (!TRIAL_STATES.includes(String(application.status))) return notInTrial();
      const saved = await store.insert("trial_feedback", {
        application_id: applicationId,
        rating: input.data.rating ?? null,
        body: input.data.body,
      });
      if (!saved.ok) return serviceUnavailable("We could not save your feedback. Please try again.");
      return NextResponse.json({ ok: true, message: "Thank you. Your feedback has been saved." });
    }

    case "testimonial": {
      if (!TRIAL_STATES.includes(String(application.status))) return notInTrial();
      const saved = await store.insert("testimonials", {
        application_id: applicationId,
        body: input.data.body,
        display_name: input.data.displayName || null,
        publication_permission: input.data.publicationPermission,
        status: "pending",
      });
      if (!saved.ok) return serviceUnavailable("We could not save your testimonial. Please try again.");
      return NextResponse.json({
        ok: true,
        message: input.data.publicationPermission
          ? "Thank you. Your testimonial is saved and will only be published after review."
          : "Thank you. Your testimonial is saved and will not be published.",
      });
    }

    case "continuation": {
      if (!TRIAL_STATES.includes(String(application.status))) return notInTrial();
      const saved = await saveContinuation(store, applicationId, input.data.interest, input.data.notes || null);
      if (!saved) return serviceUnavailable("We could not save your response. Please try again.");
      return NextResponse.json({ ok: true, message: "Thank you. Your response has been saved." });
    }
  }
}

function notInTrial() {
  return NextResponse.json(
    { ok: false, code: "not_in_trial", message: "This form is available to participants with an active or completed trial." },
    { status: 409 },
  );
}

async function saveContinuation(store: RowStore, applicationId: string, interest: "yes" | "maybe" | "no", notes: string | null) {
  const inserted = await store.insert("continuation_interest", {
    application_id: applicationId,
    interest,
    notes,
  });
  if (inserted.ok) return true;
  if (inserted.reason !== "duplicate") return false;
  const updated = await store.update("continuation_interest", { application_id: applicationId }, { interest, notes });
  return updated.length > 0;
}
