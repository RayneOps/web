// Newsletter subscriptions held in Brevo Contacts. Brevo is the system of record for subscribers,
// consent evidence, double opt-in confirmation, and suppression (unsubscribes).
//
// Nothing here sends campaigns. Campaign sending is not enabled and needs separate approval.

const BREVO_API = "https://api.brevo.com/v3";

// The module only calls fetch with string URLs; injecting this narrower type keeps test doubles simple.
export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;

export interface NewsletterConfig {
  apiKey: string;
  listId: number;
  doubleOptIn: boolean;
  templateId: number | null;
  redirectUrl: string;
}

export type SubscribeResult =
  | { kind: "pending" } // confirmation email requested from Brevo; not yet subscribed
  | { kind: "subscribed" } // added to the list without confirmation (double opt-in disabled)
  | { kind: "suppressed" } // previously unsubscribed; never re-added automatically
  | { kind: "error"; reason: "not-configured" | "provider-error" | "network-error" };

// Names of the required settings that are missing or invalid. Names only, never values.
export function newsletterConfigProblems(
  env: Record<string, string | undefined> = process.env,
): string[] {
  const problems: string[] = [];
  if (!env.BREVO_API_KEY?.trim()) problems.push("BREVO_API_KEY");
  const listId = Number(env.BREVO_NEWSLETTER_LIST_ID);
  if (!Number.isInteger(listId) || listId <= 0) problems.push("BREVO_NEWSLETTER_LIST_ID");
  if (env.NEWSLETTER_DOUBLE_OPT_IN !== "false") {
    const templateId = Number(env.BREVO_DOUBLE_OPTIN_TEMPLATE_ID);
    if (!Number.isInteger(templateId) || templateId <= 0) problems.push("BREVO_DOUBLE_OPTIN_TEMPLATE_ID");
  }
  return problems;
}

export function readNewsletterConfig(
  env: Record<string, string | undefined> = process.env,
): NewsletterConfig | null {
  if (newsletterConfigProblems(env).length > 0) return null;

  const doubleOptIn = env.NEWSLETTER_DOUBLE_OPT_IN !== "false";
  return {
    apiKey: env.BREVO_API_KEY!.trim(),
    listId: Number(env.BREVO_NEWSLETTER_LIST_ID),
    doubleOptIn,
    templateId: doubleOptIn ? Number(env.BREVO_DOUBLE_OPTIN_TEMPLATE_ID) : null,
    redirectUrl: env.BREVO_DOUBLE_OPTIN_REDIRECT_URL?.trim() || "https://rayneops.dev/insights",
  };
}

function headers(apiKey: string) {
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    "api-key": apiKey,
  };
}

async function findContact(
  email: string,
  config: NewsletterConfig,
  fetchImpl: FetchLike,
): Promise<{ exists: false } | { exists: true; blacklisted: boolean } | { error: true }> {
  const response = await fetchImpl(`${BREVO_API}/contacts/${encodeURIComponent(email)}`, {
    method: "GET",
    headers: headers(config.apiKey),
  });
  if (response.status === 404) return { exists: false };
  if (!response.ok) return { error: true };
  const contact = (await response.json()) as { emailBlacklisted?: boolean };
  return { exists: true, blacklisted: contact.emailBlacklisted === true };
}

// Consent is recorded as Brevo contact attributes (see EXTERNAL setup in ENVIRONMENT.md).
// Brevo also keeps double opt-in confirmation evidence on the contact.
export async function subscribeToNewsletter(
  email: string,
  config: NewsletterConfig,
  now: Date,
  fetchImpl: FetchLike = (url, init) => fetch(url, init),
): Promise<SubscribeResult> {
  try {
    const existing = await findContact(email, config, fetchImpl);
    if ("error" in existing) return { kind: "error", reason: "provider-error" };
    if (existing.exists && existing.blacklisted) return { kind: "suppressed" };

    const attributes = { SOURCE: "website", CONSENT_AT: now.toISOString(), CONSENT_VERSION: "2026-11-05" };

    if (config.doubleOptIn) {
      const response = await fetchImpl(`${BREVO_API}/contacts/doubleOptinConfirmation`, {
        method: "POST",
        headers: headers(config.apiKey),
        body: JSON.stringify({
          email,
          includeListIds: [config.listId],
          templateId: config.templateId,
          redirectionUrl: config.redirectUrl,
          attributes,
        }),
      });
      if (!response.ok) return { kind: "error", reason: "provider-error" };
      return { kind: "pending" };
    }

    const response = await fetchImpl(`${BREVO_API}/contacts`, {
      method: "POST",
      headers: headers(config.apiKey),
      body: JSON.stringify({ email, listIds: [config.listId], attributes, updateEnabled: true }),
    });
    if (!response.ok) return { kind: "error", reason: "provider-error" };
    return { kind: "subscribed" };
  } catch {
    return { kind: "error", reason: "network-error" };
  }
}

// Marks the address as unsubscribed in Brevo, which stops all marketing email to it.
// An unknown address is reported as success so the response never reveals who subscribes.
export async function unsubscribeFromNewsletter(
  email: string,
  config: NewsletterConfig,
  fetchImpl: FetchLike = (url, init) => fetch(url, init),
): Promise<{ ok: true } | { ok: false; reason: "provider-error" | "network-error" }> {
  try {
    const response = await fetchImpl(`${BREVO_API}/contacts/${encodeURIComponent(email)}`, {
      method: "PUT",
      headers: headers(config.apiKey),
      body: JSON.stringify({ emailBlacklisted: true }),
    });
    if (response.ok || response.status === 404) return { ok: true };
    return { ok: false, reason: "provider-error" };
  } catch {
    return { ok: false, reason: "network-error" };
  }
}
