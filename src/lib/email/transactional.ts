export const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

export interface TransactionalEmail {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export type EmailResult =
  | { sent: true }
  | { sent: false; reason: "not-configured" | "provider-error" | "network-error" };

export interface EmailConfig {
  apiKey: string;
  senderEmail: string;
  senderName: string;
}

export function readEmailConfig(env: Record<string, string | undefined> = process.env): EmailConfig | null {
  const apiKey = env.BREVO_API_KEY?.trim();
  const senderEmail = env.BREVO_SENDER_EMAIL?.trim();
  if (!apiKey || !senderEmail) return null;
  return { apiKey, senderEmail, senderName: env.BREVO_SENDER_NAME?.trim() || "RayneOps" };
}

export async function sendTransactionalEmail(
  message: TransactionalEmail,
  options: { config?: EmailConfig | null; fetchImpl?: typeof fetch } = {},
): Promise<EmailResult> {
  const config = options.config === undefined ? readEmailConfig() : options.config;
  if (!config) return { sent: false, reason: "not-configured" };

  const fetchImpl = options.fetchImpl ?? fetch;
  try {
    const response = await fetchImpl(BREVO_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "api-key": config.apiKey,
      },
      body: JSON.stringify({
        sender: { email: config.senderEmail, name: config.senderName },
        to: [{ email: message.to }],
        ...(message.replyTo ? { replyTo: { email: message.replyTo } } : {}),
        subject: message.subject,
        htmlContent: message.html,
        textContent: message.text,
      }),
    });
    if (!response.ok) return { sent: false, reason: "provider-error" };
    return { sent: true };
  } catch {
    return { sent: false, reason: "network-error" };
  }
}
