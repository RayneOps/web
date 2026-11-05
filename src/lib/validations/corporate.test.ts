import { describe, expect, it } from "vitest";

import { newsletterSchema, newsletterUnsubscribeSchema, privacyRequestSchema } from "./corporate";

describe("newsletter schema", () => {
  it("requires explicit consent", () => {
    expect(newsletterSchema.safeParse({ email: "a@example.com", consent: false }).success).toBe(false);
    expect(newsletterSchema.safeParse({ email: "a@example.com", consent: true }).success).toBe(true);
  });

  it("rejects malformed addresses", () => {
    expect(newsletterSchema.safeParse({ email: "not-an-email", consent: true }).success).toBe(false);
  });

  it("accepts a filled honeypot so the route can answer generically", () => {
    expect(newsletterSchema.safeParse({ email: "a@example.com", consent: true, website: "http://spam.example" }).success).toBe(true);
  });
});

describe("newsletter unsubscribe schema", () => {
  it("needs only an email address", () => {
    expect(newsletterUnsubscribeSchema.safeParse({ email: "a@example.com" }).success).toBe(true);
    expect(newsletterUnsubscribeSchema.safeParse({ email: "nope" }).success).toBe(false);
  });
});

describe("privacy request schema", () => {
  it("accepts only the defined request types", () => {
    expect(privacyRequestSchema.safeParse({ email: "a@example.com", requestType: "access" }).success).toBe(true);
    expect(privacyRequestSchema.safeParse({ email: "a@example.com", requestType: "delete_early_access" }).success).toBe(false);
    expect(privacyRequestSchema.safeParse({ email: "a@example.com", requestType: "sell-my-data" }).success).toBe(false);
  });
});
