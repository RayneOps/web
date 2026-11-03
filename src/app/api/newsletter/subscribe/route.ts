import { NextResponse } from "next/server";

import { absoluteUrl } from "@/lib/config/site";
import { getStore } from "@/lib/db";
import { newsletterDoubleOptIn } from "@/lib/config/server-env";
import { confirmNewsletterEmail } from "@/lib/email/templates";
import { sendTransactionalEmail } from "@/lib/email/transactional";
import { badRequest, clientIp, parseJson, readBodyText, serviceUnavailable, tooManyRequests } from "@/lib/http/api";
import { subscribe } from "@/lib/newsletter/service";
import { isRateLimited } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/validations/corporate";

export async function POST(request: Request) {
  const store = getStore();
  if (!store) return serviceUnavailable("Newsletter sign-up is temporarily unavailable. Please try again later.");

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
    return NextResponse.json({ ok: true, saved: false, message: "Thanks for subscribing." }, { status: 202 });
  }

  const outcome = await subscribe(
    store,
    {
      email: input.data.email,
      consent: input.data.consent,
      topics: input.data.topics,
      doubleOptIn: newsletterDoubleOptIn(),
    },
    new Date(),
  );

  if (outcome.kind === "error") {
    return serviceUnavailable("We could not save your subscription. Please try again later.");
  }

  if (outcome.kind === "already") {
    // Same wording whether or not the address exists, so the form cannot reveal subscribers.
    return NextResponse.json({
      ok: true,
      saved: false,
      message: "If this address is not already subscribed, a confirmation email is on its way.",
    });
  }

  if (outcome.kind === "subscribed") {
    return NextResponse.json({ ok: true, saved: true, message: "You are subscribed to RayneOps Weekly." }, { status: 201 });
  }

  // Pending: the subscription exists only once the link is confirmed. Do not claim it is active.
  const email = confirmNewsletterEmail(absoluteUrl(`/newsletter/confirm?token=${outcome.confirmToken}`));
  const sent = await sendTransactionalEmail({
    to: input.data.email,
    subject: email.subject,
    html: email.html,
    text: email.text,
  });
  if (!sent.sent) {
    return serviceUnavailable("We saved your request but could not send the confirmation email. Please try again later.");
  }

  return NextResponse.json(
    { ok: true, saved: true, message: "Check your inbox and confirm your subscription to finish signing up." },
    { status: 201 },
  );
}
