import { describe, expect, it } from "vitest";

import { contactFormSchema } from "./contact";

const validPayload = {
  name: "Jordan Smith",
  email: "jordan@example.com",
  organization: "",
  inquiryType: "General Business Inquiry" as const,
  projectDescription: "We'd like to automate our customer onboarding flow.",
  consent: true as const,
  company_website: "",
};

describe("contactFormSchema", () => {
  it("accepts a valid submission", () => {
    const result = contactFormSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("rejects a short project description", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      projectDescription: "too short",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a submission without consent", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      consent: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid inquiry type", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      inquiryType: "Not A Real Type",
    });
    expect(result.success).toBe(false);
  });

  it("accepts the default empty values of the optional select fields", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      serviceInterest: "",
      budgetRange: "",
    });
    expect(result.success).toBe(true);
  });

  it("allows the honeypot field to hold any string without failing validation", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      company_website: "http://spam.example/anything",
    });
    expect(result.success).toBe(true);
  });
});
