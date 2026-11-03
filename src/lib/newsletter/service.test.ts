import { describe, expect, it } from "vitest";

import { createMemoryStore } from "@/lib/db/memory-store";

import { confirmSubscription, subscribe, unsubscribe, updateTopics } from "./service";

const NOW = new Date("2026-11-03T10:00:00Z");

describe("newsletter subscription", () => {
  it("requires explicit consent", async () => {
    const store = createMemoryStore();
    const result = await subscribe(store, { email: "a@example.com", consent: false, doubleOptIn: true }, NOW);
    expect(result.kind).toBe("error");
    expect(store.tables.newsletter_subscribers).toHaveLength(0);
  });

  it("stays pending until the confirmation link is used", async () => {
    const store = createMemoryStore();
    const result = await subscribe(store, { email: "A@example.com", consent: true, doubleOptIn: true }, NOW);
    expect(result.kind).toBe("pending");
    expect(store.tables.newsletter_subscribers[0].status).toBe("pending");
    expect(await confirmSubscription(store, result.confirmToken ?? "", NOW)).toBe("confirmed");
    expect(store.tables.newsletter_subscribers[0].status).toBe("subscribed");
  });

  it("rejects an expired confirmation link", async () => {
    const store = createMemoryStore();
    const result = await subscribe(store, { email: "b@example.com", consent: true, doubleOptIn: true }, NOW);
    const later = new Date(NOW.getTime() + 49 * 60 * 60 * 1000);
    expect(await confirmSubscription(store, result.confirmToken ?? "", later)).toBe("invalid");
  });

  it("subscribes directly when double opt-in is disabled", async () => {
    const store = createMemoryStore();
    const result = await subscribe(store, { email: "c@example.com", consent: true, doubleOptIn: false }, NOW);
    expect(result.kind).toBe("subscribed");
    expect(store.tables.newsletter_subscribers[0].status).toBe("subscribed");
  });

  it("does not reveal an existing subscription to a repeat requester", async () => {
    const store = createMemoryStore();
    await subscribe(store, { email: "d@example.com", consent: true, doubleOptIn: false }, NOW);
    const again = await subscribe(store, { email: "D@example.com", consent: true, doubleOptIn: false }, NOW);
    expect(again.kind).toBe("already");
    expect(store.tables.newsletter_subscribers).toHaveLength(1);
  });

  it("issues a fresh confirmation token when a pending address resubscribes", async () => {
    const store = createMemoryStore();
    const first = await subscribe(store, { email: "e@example.com", consent: true, doubleOptIn: true }, NOW);
    const second = await subscribe(store, { email: "e@example.com", consent: true, doubleOptIn: true }, NOW);
    expect(second.kind).toBe("pending");
    expect(await confirmSubscription(store, first.confirmToken ?? "", NOW)).toBe("invalid");
    expect(await confirmSubscription(store, second.confirmToken ?? "", NOW)).toBe("confirmed");
  });

  it("unsubscribes with the manage token", async () => {
    const store = createMemoryStore();
    const result = await subscribe(store, { email: "f@example.com", consent: true, doubleOptIn: false }, NOW);
    expect(await unsubscribe(store, "wrong-token", NOW)).toBe(false);
    expect(await unsubscribe(store, result.manageToken ?? "", NOW)).toBe(true);
    expect(store.tables.newsletter_subscribers[0].status).toBe("unsubscribed");
  });

  it("updates topic preferences only for active subscribers", async () => {
    const store = createMemoryStore();
    const result = await subscribe(store, { email: "g@example.com", consent: true, doubleOptIn: false }, NOW);
    expect(await updateTopics(store, result.manageToken ?? "", { technology_news: true }, NOW)).toBe(true);
    expect((store.tables.newsletter_subscribers[0].topics as Record<string, boolean>).technology_news).toBe(true);
    await unsubscribe(store, result.manageToken ?? "", NOW);
    expect(await updateTopics(store, result.manageToken ?? "", { ai_tools: false }, NOW)).toBe(false);
  });
});
