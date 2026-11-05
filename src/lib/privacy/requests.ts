import { escapeHtml } from "@/lib/email/templates";
import type { TransactionalEmail } from "@/lib/email/transactional";

export const PRIVACY_REQUEST_TYPES = ["delete_newsletter", "delete_enquiry", "access", "other"] as const;
export type PrivacyRequestType = (typeof PRIVACY_REQUEST_TYPES)[number];

const LABELS: Record<PrivacyRequestType, string> = {
  delete_newsletter: "Delete my newsletter subscription data",
  delete_enquiry: "Delete data from my project enquiry",
  access: "Give me a copy of the data you hold about me",
  other: "Something else",
};

// Privacy requests are delivered to the HQ inbox. They are not stored in a database.
export function privacyRequestEmail(input: {
  to: string;
  email: string;
  requestType: PrivacyRequestType;
  details?: string;
}): TransactionalEmail {
  const label = LABELS[input.requestType];
  const details = input.details ? escapeHtml(input.details).replace(/\n/g, "<br />") : "—";
  return {
    to: input.to,
    replyTo: input.email,
    subject: `Privacy request: ${label}`,
    html: `<h2>Privacy request</h2><p><strong>From:</strong> ${escapeHtml(input.email)}</p><p><strong>Request:</strong> ${escapeHtml(label)}</p><p><strong>Details:</strong></p><p>${details}</p>`,
    text: `Privacy request\nFrom: ${input.email}\nRequest: ${label}\n\nDetails:\n${input.details ?? "—"}`,
  };
}
