import type { Row, RowStore } from "@/lib/db/store";
import { generateToken, hashToken } from "@/lib/security/crypto";

import { CONSENT_TEXT_VERSION, normalizeEmail } from "@/lib/early-access/service";

export const NEWSLETTER_TOPICS = ["ai_tools", "open_source", "engineering", "technology_news"] as const;
export type NewsletterTopic = (typeof NEWSLETTER_TOPICS)[number];
export type NewsletterTopics = Record<NewsletterTopic, boolean>;

export const DEFAULT_TOPICS: NewsletterTopics = {
  ai_tools: true,
  open_source: true,
  engineering: true,
  technology_news: false,
};

export const CONFIRM_TTL_MS = 48 * 60 * 60 * 1000;

export interface SubscribeOutcome {
  // "pending" means a confirmation email must be sent. "subscribed" means no confirmation needed.
  // "already" means the address is subscribed; callers must not reveal this to the requester.
  kind: "pending" | "subscribed" | "already" | "error";
  confirmToken?: string;
  manageToken?: string;
}

export async function subscribe(
  store: RowStore,
  input: { email: string; consent: boolean; topics?: Partial<NewsletterTopics>; doubleOptIn: boolean },
  now: Date,
): Promise<SubscribeOutcome> {
  if (!input.consent) return { kind: "error" };

  const emailNormalized = normalizeEmail(input.email);
  const topics = { ...DEFAULT_TOPICS, ...input.topics };
  const confirmToken = generateToken();
  const manageToken = generateToken();
  const status = input.doubleOptIn ? "pending" : "subscribed";

  const inserted = await store.insert("newsletter_subscribers", {
    email: input.email.trim(),
    email_normalized: emailNormalized,
    status,
    consent_at: now.toISOString(),
    consent_text_version: CONSENT_TEXT_VERSION,
    source: "website",
    topics,
    confirm_token_hash: input.doubleOptIn ? hashToken(confirmToken) : null,
    confirm_expires_at: input.doubleOptIn ? new Date(now.getTime() + CONFIRM_TTL_MS).toISOString() : null,
    manage_token_hash: hashToken(manageToken),
    confirmed_at: input.doubleOptIn ? null : now.toISOString(),
    updated_at: now.toISOString(),
  });

  if (inserted.ok) {
    return input.doubleOptIn
      ? { kind: "pending", confirmToken, manageToken }
      : { kind: "subscribed", manageToken };
  }
  if (inserted.reason !== "duplicate") return { kind: "error" };

  const [existing] = await store.select("newsletter_subscribers", { email_normalized: emailNormalized }, { limit: 1 });
  if (!existing) return { kind: "error" };

  // A subscribed address is never re-consented silently; the requester gets the same neutral reply.
  if (existing.status === "subscribed") return { kind: "already" };

  // Pending or previously unsubscribed: refresh consent and issue new tokens.
  const refreshed = await store.update("newsletter_subscribers", { id: String(existing.id) }, {
    status,
    consent_at: now.toISOString(),
    consent_text_version: CONSENT_TEXT_VERSION,
    topics,
    confirm_token_hash: input.doubleOptIn ? hashToken(confirmToken) : null,
    confirm_expires_at: input.doubleOptIn ? new Date(now.getTime() + CONFIRM_TTL_MS).toISOString() : null,
    manage_token_hash: hashToken(manageToken),
    confirmed_at: input.doubleOptIn ? null : now.toISOString(),
    unsubscribed_at: null,
    updated_at: now.toISOString(),
  });
  if (refreshed.length === 0) return { kind: "error" };

  return input.doubleOptIn
    ? { kind: "pending", confirmToken, manageToken }
    : { kind: "subscribed", manageToken };
}

export async function confirmSubscription(
  store: RowStore,
  confirmToken: string,
  now: Date,
): Promise<"confirmed" | "invalid"> {
  const [subscriber] = await store.select("newsletter_subscribers", { confirm_token_hash: hashToken(confirmToken), status: "pending" }, { limit: 1 });
  if (!subscriber) return "invalid";
  if (new Date(String(subscriber.confirm_expires_at)).getTime() <= now.getTime()) return "invalid";

  await store.update("newsletter_subscribers", { id: String(subscriber.id) }, {
    status: "subscribed",
    confirmed_at: now.toISOString(),
    confirm_token_hash: null,
    confirm_expires_at: null,
    updated_at: now.toISOString(),
  });
  return "confirmed";
}

export async function findByManageToken(store: RowStore, manageToken: string): Promise<Row | null> {
  const [subscriber] = await store.select("newsletter_subscribers", { manage_token_hash: hashToken(manageToken) }, { limit: 1 });
  return subscriber ?? null;
}

export async function unsubscribe(store: RowStore, manageToken: string, now: Date): Promise<boolean> {
  const subscriber = await findByManageToken(store, manageToken);
  if (!subscriber) return false;
  await store.update("newsletter_subscribers", { id: String(subscriber.id) }, {
    status: "unsubscribed",
    unsubscribed_at: now.toISOString(),
    updated_at: now.toISOString(),
  });
  return true;
}

export async function updateTopics(
  store: RowStore,
  manageToken: string,
  topics: Partial<NewsletterTopics>,
  now: Date,
): Promise<boolean> {
  const subscriber = await findByManageToken(store, manageToken);
  if (!subscriber || subscriber.status !== "subscribed") return false;
  const merged = { ...(subscriber.topics as NewsletterTopics), ...topics };
  await store.update("newsletter_subscribers", { id: String(subscriber.id) }, {
    topics: merged,
    updated_at: now.toISOString(),
  });
  return true;
}
