import { enquiryRecipient } from "@/lib/config/server-env";
import type { ContactFormValues } from "@/lib/validations/contact";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

export interface SendResult {
  sent: boolean;
  reason?: string;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Sends the business-inquiry notification through Brevo's transactional
 * email API. Requires BREVO_API_KEY, BREVO_SENDER_EMAIL, and
 * ENQUIRY_RECIPIENT to be configured (optional) — see ENVIRONMENT.md. Without
 * them, this intentionally no-ops and reports `sent: false` rather than
 * throwing, so the API route can still return a clear response instead of
 * a 500. This integration has not been exercised against a live Brevo
 * account in this environment; treat it as implemented but unverified
 * until it's been tested with real credentials.
 */
export async function sendContactNotification(
  data: ContactFormValues,
): Promise<SendResult> {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  const recipientEmail = enquiryRecipient();

  if (!apiKey || !senderEmail) {
    return {
      sent: false,
      reason:
        "Email delivery is not configured (missing BREVO_API_KEY or BREVO_SENDER_EMAIL).",
    };
  }

  const subject = `New business inquiry: ${data.inquiryType} — ${data.name}`;

  const htmlContent = `
    <h2>New business inquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Organization:</strong> ${escapeHtml(data.organization || "—")}</p>
    <p><strong>Inquiry type:</strong> ${escapeHtml(data.inquiryType)}</p>
    <p><strong>Service interest:</strong> ${escapeHtml(data.serviceInterest || "—")}</p>
    <p><strong>Budget range:</strong> ${escapeHtml(data.budgetRange || "—")}</p>
    <p><strong>Project description:</strong></p>
    <p>${escapeHtml(data.projectDescription).replace(/\n/g, "<br />")}</p>
  `;

  const response = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: { email: senderEmail, name: "RayneOps Website" },
      to: [{ email: recipientEmail }],
      replyTo: { email: data.email, name: data.name },
      subject,
      htmlContent,
    }),
  });

  if (!response.ok) {
    return {
      sent: false,
      reason: `Brevo API responded with status ${response.status}.`,
    };
  }

  return { sent: true };
}
