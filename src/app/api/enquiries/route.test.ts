import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "./route";

const valid = {
  fullName: "Ada Obi",
  workEmail: "ada@example.com",
  organization: "",
  projectCategory: "AI Automation: Agents & task automation",
  projectDescription: "We want an agent that triages inbound supplier requests for review.",
  timeline: "",
  budgetRange: "",
  consent: true,
  website: "",
};

let ip = 0;
function request(body: unknown) {
  ip += 1;
  return new Request("http://localhost/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": `10.0.0.${ip}` },
    body: JSON.stringify(body),
  });
}

describe("POST /api/enquiries", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("reports unavailable with a contact fallback when email is not configured", async () => {
    vi.stubEnv("BREVO_API_KEY", "");
    vi.stubEnv("BREVO_SENDER_EMAIL", "");
    const response = await POST(request(valid));
    const data = await response.json();
    expect(response.status).toBe(503);
    expect(data.ok).toBe(false);
    expect(data.message).toContain("rayneops.hq@gmail.com");
  });

  it("reports sent only after the provider accepts the message, addressed to the HQ inbox", async () => {
    vi.stubEnv("BREVO_API_KEY", "test-key-123");
    vi.stubEnv("BREVO_SENDER_EMAIL", "noreply@rayneops.dev");
    vi.stubEnv("ENQUIRY_RECIPIENT", "");
    vi.stubEnv("BUSINESS_INQUIRY_EMAIL", "");
    const fetchMock = vi.fn(async () => new Response("{}", { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request(valid));
    const data = await response.json();
    expect(response.status).toBe(201);
    expect(data.sent).toBe(true);

    const init = (fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1];
    const sentBody = JSON.parse(String(init.body));
    expect(sentBody.to[0].email).toBe("rayneops.hq@gmail.com");
    expect(sentBody.replyTo.email).toBe("ada@example.com");
  });

  it("does not claim success when the provider rejects the message", async () => {
    vi.stubEnv("BREVO_API_KEY", "test-key-123");
    vi.stubEnv("BREVO_SENDER_EMAIL", "noreply@rayneops.dev");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 500 })));

    const response = await POST(request(valid));
    const data = await response.json();
    expect(response.status).toBe(502);
    expect(data.sent).toBeUndefined();
    expect(data.ok).toBe(false);
  });

  it("answers a filled honeypot with a generic response and sends nothing", async () => {
    vi.stubEnv("BREVO_API_KEY", "test-key-123");
    vi.stubEnv("BREVO_SENDER_EMAIL", "noreply@rayneops.dev");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request({ ...valid, website: "http://spam.example" }));
    expect(response.status).toBe(202);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects an invalid enquiry with field errors", async () => {
    const response = await POST(request({ ...valid, workEmail: "nope", consent: false }));
    expect(response.status).toBe(400);
  });
});
