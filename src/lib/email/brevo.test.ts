import { afterEach, describe, expect, it, vi } from "vitest";

import { sendContactNotification } from "./brevo";
import { readEmailConfig, sendTransactionalEmail } from "./transactional";

const KEY = "xkeysecret-should-never-leak-123";
const contact = {
  name: "Ada Obi",
  email: "ada@example.com",
  organization: "",
  inquiryType: "General Business Inquiry" as const,
  serviceInterest: undefined,
  projectDescription: "We want to automate our customer onboarding flow end to end.",
  budgetRange: undefined,
  consent: true as const,
  company_website: "",
};

function fetchReturning(status: number) {
  return vi.fn(async () => new Response("{}", { status }));
}

describe("sendTransactionalEmail", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("reports not-configured without calling the provider", async () => {
    const fetchMock = fetchReturning(201);
    vi.stubGlobal("fetch", fetchMock);
    const result = await sendTransactionalEmail(
      { to: "a@example.com", subject: "s", html: "<p>h</p>", text: "t" },
      { config: null },
    );
    expect(result).toEqual({ sent: false, reason: "not-configured" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports sent only when the provider returns a success status", async () => {
    vi.stubGlobal("fetch", fetchReturning(201));
    const result = await sendTransactionalEmail(
      { to: "a@example.com", subject: "s", html: "<p>h</p>", text: "t" },
      { config: { apiKey: KEY, senderEmail: "noreply@rayneops.dev", senderName: "RayneOps" } },
    );
    expect(result).toEqual({ sent: true });
  });

  it("maps a provider rejection to provider-error and never reports sent", async () => {
    vi.stubGlobal("fetch", fetchReturning(401));
    const result = await sendTransactionalEmail(
      { to: "a@example.com", subject: "s", html: "<p>h</p>", text: "t" },
      { config: { apiKey: KEY, senderEmail: "noreply@rayneops.dev", senderName: "RayneOps" } },
    );
    expect(result).toEqual({ sent: false, reason: "provider-error" });
    expect(JSON.stringify(result)).not.toContain(KEY);
  });

  it("maps a network failure to network-error", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("fetch failed"); }));
    const result = await sendTransactionalEmail(
      { to: "a@example.com", subject: "s", html: "<p>h</p>", text: "t" },
      { config: { apiKey: KEY, senderEmail: "noreply@rayneops.dev", senderName: "RayneOps" } },
    );
    expect(result).toEqual({ sent: false, reason: "network-error" });
  });

  it("sends the API key only in the request header, and the reply-to is the enquirer", async () => {
    const fetchMock = fetchReturning(201);
    vi.stubGlobal("fetch", fetchMock);
    await sendTransactionalEmail(
      { to: "hq@example.com", subject: "s", html: "<p>h</p>", text: "t", replyTo: "ada@example.com" },
      { config: { apiKey: KEY, senderEmail: "noreply@rayneops.dev", senderName: "RayneOps" } },
    );
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.brevo.com/v3/smtp/email");
    expect((init.headers as Record<string, string>)["api-key"]).toBe(KEY);
    const body = JSON.parse(String(init.body));
    expect(body.replyTo.email).toBe("ada@example.com");
    expect(JSON.stringify(body)).not.toContain(KEY);
  });

  it("reads configuration from the environment and reports missing values", () => {
    expect(readEmailConfig({})).toBeNull();
    expect(readEmailConfig({ BREVO_API_KEY: KEY, BREVO_SENDER_EMAIL: "noreply@rayneops.dev" })?.senderName).toBe("RayneOps");
  });
});

describe("sendContactNotification (Brevo transport)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("reports unconfigured when the API key or sender is missing", async () => {
    vi.stubEnv("BREVO_API_KEY", "");
    vi.stubEnv("BREVO_SENDER_EMAIL", "");
    const result = await sendContactNotification(contact);
    expect(result.sent).toBe(false);
    expect(result.reason).toContain("BREVO_API_KEY");
    expect(result.reason).not.toContain(KEY);
  });

  it("addresses the HQ inbox by default and reports sent on provider acceptance", async () => {
    vi.stubEnv("BREVO_API_KEY", KEY);
    vi.stubEnv("BREVO_SENDER_EMAIL", "noreply@rayneops.dev");
    vi.stubEnv("ENQUIRY_RECIPIENT", "");
    vi.stubEnv("BUSINESS_INQUIRY_EMAIL", "");
    const fetchMock = fetchReturning(201);
    vi.stubGlobal("fetch", fetchMock);

    expect(await sendContactNotification(contact)).toEqual({ sent: true });
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const body = JSON.parse(String(init.body));
    expect(body.to[0].email).toBe("rayneops.hq@gmail.com");
    expect(body.replyTo.email).toBe("ada@example.com");
  });

  it("reports a provider error with the status only, never the key", async () => {
    vi.stubEnv("BREVO_API_KEY", KEY);
    vi.stubEnv("BREVO_SENDER_EMAIL", "noreply@rayneops.dev");
    vi.stubGlobal("fetch", fetchReturning(500));
    const result = await sendContactNotification(contact);
    expect(result).toEqual({ sent: false, reason: "Brevo API responded with status 500." });
    expect(JSON.stringify(result)).not.toContain(KEY);
  });

  it("escapes markup in the notification body", async () => {
    vi.stubEnv("BREVO_API_KEY", KEY);
    vi.stubEnv("BREVO_SENDER_EMAIL", "noreply@rayneops.dev");
    const fetchMock = fetchReturning(201);
    vi.stubGlobal("fetch", fetchMock);
    await sendContactNotification({ ...contact, projectDescription: "<script>alert(1)</script> and more text here" });
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const body = JSON.parse(String(init.body));
    expect(body.htmlContent).not.toContain("<script>alert(1)</script>");
    expect(body.htmlContent).toContain("&lt;script&gt;");
  });
});
