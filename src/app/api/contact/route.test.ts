import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/email/brevo", () => ({
  sendContactNotification: vi.fn(async () => ({ sent: true })),
}));

import { sendContactNotification } from "@/lib/email/brevo";

import { POST } from "./route";

function makeRequest(body: unknown, ip: string) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

const basePayload = {
  name: "Jordan Smith",
  email: "jordan@example.com",
  organization: "",
  inquiryType: "General Business Inquiry",
  projectDescription: "We'd like to automate our customer onboarding flow.",
  consent: true,
  company_website: "",
};

describe("POST /api/contact", () => {
  it("sends the notification and returns ok for a valid submission", async () => {
    const response = await POST(makeRequest(basePayload, "1.1.1.1"));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(sendContactNotification).toHaveBeenCalled();
  });

  it("returns a 400 with field errors for an invalid submission", async () => {
    const response = await POST(
      makeRequest({ ...basePayload, email: "not-an-email" }, "1.1.1.2"),
    );
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(data.fieldErrors.email).toBeDefined();
  });

  it("silently reports success when the honeypot field is filled", async () => {
    vi.mocked(sendContactNotification).mockClear();

    const response = await POST(
      makeRequest(
        { ...basePayload, company_website: "http://spam.example" },
        "1.1.1.3",
      ),
    );
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(sendContactNotification).not.toHaveBeenCalled();
  });

  it("rate limits after too many requests from the same IP", async () => {
    const ip = "1.1.1.4";
    const responses = [];
    for (let i = 0; i < 6; i++) {
      responses.push(
        await POST(
          makeRequest(
            { ...basePayload, projectDescription: `Attempt number ${i} with enough length.` },
            ip,
          ),
        ),
      );
    }

    const statuses = responses.map((response) => response.status);
    expect(statuses.filter((status) => status === 429).length).toBeGreaterThan(0);
  });
});
