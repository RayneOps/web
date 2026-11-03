import { describe, expect, it } from "vitest";

import { applicationSchema, manageActionSchema, newsletterSchema, privacyRequestSchema } from "./corporate";

const application = {
  fullName: "Ada Obi",
  email: "ada@example.com",
  intendedUse: "Testing an AI coding assistant for backend services.",
  consentTerms: true,
};

describe("early-access application schema", () => {
  it("accepts a complete application with optional fields empty", () => {
    expect(applicationSchema.safeParse({ ...application, organization: "", experienceLevel: "" }).success).toBe(true);
  });

  it("requires acceptance of the early-access terms", () => {
    expect(applicationSchema.safeParse({ ...application, consentTerms: false }).success).toBe(false);
  });

  it("does not make marketing consent a condition of applying", () => {
    expect(applicationSchema.safeParse({ ...application, consentMarketing: false }).success).toBe(true);
  });

  it("requires a meaningful intended-use answer", () => {
    expect(applicationSchema.safeParse({ ...application, intendedUse: "short" }).success).toBe(false);
  });
});

describe("newsletter schema", () => {
  it("requires explicit consent", () => {
    expect(newsletterSchema.safeParse({ email: "a@example.com", consent: false }).success).toBe(false);
    expect(newsletterSchema.safeParse({ email: "a@example.com", consent: true }).success).toBe(true);
  });

  it("rejects malformed addresses", () => {
    expect(newsletterSchema.safeParse({ email: "not-an-email", consent: true }).success).toBe(false);
  });
});

describe("privacy request schema", () => {
  it("accepts only the defined request types", () => {
    expect(privacyRequestSchema.safeParse({ email: "a@example.com", requestType: "access" }).success).toBe(true);
    expect(privacyRequestSchema.safeParse({ email: "a@example.com", requestType: "sell-my-data" }).success).toBe(false);
  });
});

describe("manage action schema", () => {
  const token = "x".repeat(32);

  it("requires an explicit publication permission for testimonials", () => {
    const result = manageActionSchema.safeParse({
      action: "testimonial",
      token,
      body: "This was genuinely useful for our team.",
    });
    expect(result.success).toBe(false);
  });

  it("rejects unknown actions", () => {
    expect(manageActionSchema.safeParse({ action: "promote", token }).success).toBe(false);
  });

  it("accepts a continuation answer", () => {
    expect(manageActionSchema.safeParse({ action: "continuation", token, interest: "maybe" }).success).toBe(true);
  });
});
