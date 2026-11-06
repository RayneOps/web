import { NextResponse } from "next/server";

import { newsletterConfigProblems, readNewsletterConfig, subscribeToNewsletter } from "@/lib/newsletter/brevo-contacts";
import { badRequest, clientIp, parseJson, readBodyText, tooManyRequests } from "@/lib/http/api";
import { isRateLimited } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/validations/corporate";

const UNAVAILABLE = "Newsletter sign-up is temporarily unavailable. Please try again later.";

export async function POST(request: Request) {
  if (await isRateLimited(clientIp(request), "newsletter")) return tooManyRequests();

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");
  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");

  const input = newsletterSchema.safeParse(parsed.value);
  if (!input.success) {
    return badRequest("Please check your email address and consent, then try again.", input.error.flatten().fieldErrors);
  }
  if (input.data.website) {
    return NextResponse.json({ ok: true, sent: false, message: "Thanks for subscribing." }, { status: 202 });
  }

  const config = readNewsletterConfig();
  if (!config) {
    // Logs the names of missing settings only. Values are never logged.
    console.error(`[newsletter] Not configured. Missing or invalid: ${newsletterConfigProblems().join(", ")}`);
    return NextResponse.json({ ok: false, code: "service_unavailable", message: UNAVAILABLE }, { status: 503 });
  }

  const result = await subscribeToNewsletter(input.data.email, config, new Date());

  if (result.kind === "error") {
    // Logs the failing Brevo step, HTTP status, and Brevo error code. Never the address, key, or message text.
    console.error(
      `[newsletter] Brevo ${result.step ?? "request"} failed: status ${result.status ?? "none"}, code ${result.code ?? "none"}, reason ${result.reason}`,
    );
    return NextResponse.json(
      { ok: false, code: "delivery_failed", message: "We could not save your subscription. Please try again later." },
      { status: 502 },
    );
  }

  // Neutral wording for suppressed addresses, so the response does not reveal who has unsubscribed.
  if (result.kind === "suppressed") {
    return NextResponse.json({
      ok: true,
      saved: false,
      message: "If this address can receive RayneOps Insights, a confirmation email is on its way.",
    });
  }

  if (result.kind === "pending") {
    return NextResponse.json(
      { ok: true, saved: false, message: "Check your inbox and confirm your subscription to finish signing up." },
      { status: 202 },
    );
  }

  return NextResponse.json({ ok: true, saved: true, message: "You are subscribed to RayneOps Insights." }, { status: 201 });
}
