import { NextResponse } from "next/server";

import { getStore } from "@/lib/db";
import { absoluteUrl } from "@/lib/config/site";
import { getApplicationWindow } from "@/lib/early-access/timeline";
import { submitApplication } from "@/lib/early-access/service";
import { applicationReceivedEmail } from "@/lib/email/templates";
import { sendTransactionalEmail } from "@/lib/email/transactional";
import { badRequest, clientIp, parseJson, readBodyText, serviceUnavailable, tooManyRequests } from "@/lib/http/api";
import { isRateLimited } from "@/lib/rate-limit";
import { applicationSchema } from "@/lib/validations/corporate";

export async function POST(request: Request) {
  const store = getStore();
  if (!store) return serviceUnavailable("Early-access applications are temporarily unavailable. Please try again later.");

  if (await isRateLimited(clientIp(request), "early-access-apply")) return tooManyRequests();

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");
  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");

  const result = applicationSchema.safeParse(parsed.value);
  if (!result.success) {
    return badRequest("Please correct the highlighted fields and try again.", result.error.flatten().fieldErrors);
  }

  // A filled honeypot gets a generic response and nothing is stored.
  if (result.data.website) {
    return NextResponse.json({ ok: true, saved: false, message: "Thanks for your interest." }, { status: 202 });
  }

  const now = new Date();
  if (getApplicationWindow(now) !== "open") {
    return NextResponse.json(
      { ok: false, code: "window_closed", message: "Applications for the current cohort are not open." },
      { status: 409 },
    );
  }

  const outcome = await submitApplication(
    store,
    {
      fullName: result.data.fullName,
      email: result.data.email,
      organization: result.data.organization || undefined,
      role: result.data.role || undefined,
      intendedUse: result.data.intendedUse,
      experienceLevel: result.data.experienceLevel || undefined,
      consentTerms: result.data.consentTerms,
      consentMarketing: result.data.consentMarketing === true,
    },
    now,
  );

  if (!outcome.ok) {
    if (outcome.reason === "duplicate") {
      // Neutral wording so the form cannot be used to discover who has applied.
      return NextResponse.json(
        {
          ok: false,
          code: "duplicate",
          message: "If you have already applied, check your email for the link to manage your application.",
        },
        { status: 409 },
      );
    }
    return serviceUnavailable("We could not save your application. Please try again later.");
  }

  // The application is durably stored at this point, so the response may say so.
  const email = applicationReceivedEmail({
    name: result.data.fullName,
    manageUrl: absoluteUrl(`/early-access/manage?token=${outcome.manageToken}`),
  });
  const sent = await sendTransactionalEmail({
    to: result.data.email,
    subject: email.subject,
    html: email.html,
    text: email.text,
  });

  return NextResponse.json(
    { ok: true, saved: true, emailSent: sent.sent },
    { status: 201 },
  );
}
