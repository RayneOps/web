import { NextResponse } from "next/server";

import { getStore } from "@/lib/db";
import { badRequest, clientIp, parseJson, readBodyText, serviceUnavailable, tooManyRequests } from "@/lib/http/api";
import { isRateLimited } from "@/lib/rate-limit";
import { createPrivacyRequest } from "@/lib/privacy/service";
import { privacyRequestSchema } from "@/lib/validations/corporate";

export async function POST(request: Request) {
  const store = getStore();
  if (!store) return serviceUnavailable("Privacy requests are temporarily unavailable. Please email us instead.");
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
    return NextResponse.json({ ok: true, saved: false, message: "Thanks." }, { status: 202 });
  }

  const saved = await createPrivacyRequest(
    store,
    { email: input.data.email, requestType: input.data.requestType, details: input.data.details || undefined },
    new Date(),
  );
  if (!saved) return serviceUnavailable("We could not record your request. Please try again or email us.");

  return NextResponse.json(
    { ok: true, saved: true, message: "We have recorded your request and will respond within the period described in our Privacy Policy." },
    { status: 201 },
  );
}
