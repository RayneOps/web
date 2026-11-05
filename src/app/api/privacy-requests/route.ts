import { NextResponse } from "next/server";

import { enquiryRecipient } from "@/lib/config/server-env";
import { readEmailConfig, sendTransactionalEmail } from "@/lib/email/transactional";
import { badRequest, clientIp, parseJson, readBodyText, tooManyRequests } from "@/lib/http/api";
import { privacyRequestEmail } from "@/lib/privacy/requests";
import { isRateLimited } from "@/lib/rate-limit";
import { privacyRequestSchema } from "@/lib/validations/corporate";

const UNAVAILABLE = "Privacy requests are temporarily unavailable. Please email rayneops.hq@gmail.com directly.";

export async function POST(request: Request) {
  if (await isRateLimited(clientIp(request), "privacy-request")) return tooManyRequests();

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");
  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");

  const input = privacyRequestSchema.safeParse(parsed.value);
  if (!input.success) {
    return badRequest("Please check the form and try again.", input.error.flatten().fieldErrors);
  }
  if (input.data.website) {
    return NextResponse.json({ ok: true, sent: false, message: "Thanks." }, { status: 202 });
  }

  if (!readEmailConfig()) {
    return NextResponse.json({ ok: false, code: "service_unavailable", message: UNAVAILABLE }, { status: 503 });
  }

  const message = privacyRequestEmail({
    to: enquiryRecipient(),
    email: input.data.email,
    requestType: input.data.requestType,
    details: input.data.details || undefined,
  });
  const result = await sendTransactionalEmail(message);
  if (!result.sent) {
    return NextResponse.json({ ok: false, code: "delivery_failed", message: UNAVAILABLE }, { status: 502 });
  }

  return NextResponse.json(
    { ok: true, sent: true, message: "Your request has been sent. We will respond within the period described in our Privacy Policy." },
    { status: 201 },
  );
}
