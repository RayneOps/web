import { NextResponse } from "next/server";

import { readNewsletterConfig, unsubscribeFromNewsletter } from "@/lib/newsletter/brevo-contacts";
import { badRequest, clientIp, parseJson, readBodyText, tooManyRequests } from "@/lib/http/api";
import { isRateLimited } from "@/lib/rate-limit";
import { newsletterUnsubscribeSchema } from "@/lib/validations/corporate";

const UNAVAILABLE = "Unsubscribing is temporarily unavailable. Reply to any RayneOps Insights email to be removed.";

export async function POST(request: Request) {
  if (await isRateLimited(clientIp(request), "newsletter-unsubscribe")) return tooManyRequests();

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");
  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");

  const input = newsletterUnsubscribeSchema.safeParse(parsed.value);
  if (!input.success) return badRequest("Please enter a valid email address.");
  if (input.data.website) return NextResponse.json({ ok: true, message: "Done." }, { status: 202 });

  const config = readNewsletterConfig();
  if (!config) {
    return NextResponse.json({ ok: false, code: "service_unavailable", message: UNAVAILABLE }, { status: 503 });
  }

  const result = await unsubscribeFromNewsletter(input.data.email, config);
  if (!result.ok) {
    return NextResponse.json({ ok: false, code: "delivery_failed", message: UNAVAILABLE }, { status: 502 });
  }

  // Same reply whether or not the address was a contact.
  return NextResponse.json({
    ok: true,
    message: "If this address was subscribed, it has been unsubscribed from RayneOps Insights.",
  });
}
