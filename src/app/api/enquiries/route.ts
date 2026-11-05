import { NextResponse } from "next/server";

import { enquiryRecipient } from "@/lib/config/server-env";
import { escapeHtml } from "@/lib/email/templates";
import { readEmailConfig, sendTransactionalEmail } from "@/lib/email/transactional";
import { badRequest, clientIp, parseJson, readBodyText, tooManyRequests } from "@/lib/http/api";
import { isRateLimited } from "@/lib/rate-limit";
import { enquirySchema, type EnquiryValues } from "@/lib/validations/enquiry";

const FALLBACK = "Enquiries are temporarily unavailable. Please email rayneops.hq@gmail.com directly.";

function notificationFor(values: EnquiryValues) {
  const rows: [string, string][] = [
    ["Name", values.fullName],
    ["Work email", values.workEmail],
    ["Organization", values.organization || "—"],
    ["Project category", values.projectCategory],
    ["Timeline", values.timeline || "—"],
    ["Budget range", values.budgetRange || "—"],
  ];
  const table = rows
    .map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`)
    .join("\n");
  const description = escapeHtml(values.projectDescription).replace(/\n/g, "<br />");
  return {
    subject: `Project enquiry: ${values.projectCategory} — ${values.fullName}`,
    html: `<h2>New project enquiry</h2>\n${table}\n<p><strong>Project description:</strong></p>\n<p>${description}</p>`,
    text: [
      "New project enquiry",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      "Project description:",
      values.projectDescription,
    ].join("\n"),
  };
}

export async function POST(request: Request) {
  if (await isRateLimited(clientIp(request), "enquiry")) return tooManyRequests();

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");
  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");

  const input = enquirySchema.safeParse(parsed.value);
  if (!input.success) {
    return badRequest("Please correct the highlighted fields and try again.", input.error.flatten().fieldErrors);
  }
  if (input.data.website) {
    return NextResponse.json({ ok: true, sent: false, message: "Thank you." }, { status: 202 });
  }

  if (!readEmailConfig()) {
    return NextResponse.json({ ok: false, code: "service_unavailable", message: FALLBACK }, { status: 503 });
  }

  const message = notificationFor(input.data);
  const result = await sendTransactionalEmail({
    to: enquiryRecipient(),
    replyTo: input.data.workEmail,
    subject: message.subject,
    html: message.html,
    text: message.text,
  });

  // Only a provider-accepted send is reported as sent. Content is never logged.
  if (!result.sent) {
    return NextResponse.json({ ok: false, code: "delivery_failed", message: FALLBACK }, { status: 502 });
  }
  return NextResponse.json(
    { ok: true, sent: true, message: "Your enquiry has been sent. We will reply to your work email." },
    { status: 201 },
  );
}
