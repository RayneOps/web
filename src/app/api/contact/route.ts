import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

import { sendContactNotification } from "@/lib/email/brevo";
import { isDuplicateSubmission, isRateLimited } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validations/contact";

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (await isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = contactFormSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // Honeypot: a real visitor never populates this hidden field.
  if (parsed.data.company_website) {
    return NextResponse.json({ ok: true });
  }

  const fingerprint = createHash("sha256")
    .update(`${parsed.data.email}:${parsed.data.projectDescription}`)
    .digest("hex");

  if (await isDuplicateSubmission(fingerprint)) {
    return NextResponse.json({ ok: true });
  }

  try {
    const result = await sendContactNotification(parsed.data);

    if (!result.sent) {
      console.error("Contact notification not sent:", result.reason);
      return NextResponse.json(
        {
          ok: false,
          error:
            "We couldn't deliver your message right now. Please email us directly instead.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again shortly." },
      { status: 500 },
    );
  }
}
