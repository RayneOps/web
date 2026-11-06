import { describe, expect, it, vi } from "vitest";

import { newsletterConfigProblems, readNewsletterConfig, subscribeToNewsletter, unsubscribeFromNewsletter } from "./brevo-contacts";

describe("newsletterConfigProblems", () => {
  it("names each missing setting and never includes a value", () => {
    const problems = newsletterConfigProblems({ BREVO_API_KEY: "secret-value-abc" });
    expect(problems).toEqual(["BREVO_NEWSLETTER_LIST_ID", "BREVO_DOUBLE_OPTIN_TEMPLATE_ID"]);
    expect(problems.join(" ")).not.toContain("secret-value-abc");
  });

  it("reports nothing when the configuration is complete", () => {
    expect(newsletterConfigProblems(env)).toEqual([]);
  });

  it("does not require the template when double opt-in is off", () => {
    expect(newsletterConfigProblems({ BREVO_API_KEY: KEY, BREVO_NEWSLETTER_LIST_ID: "7", NEWSLETTER_DOUBLE_OPT_IN: "false" })).toEqual([]);
  });
});

const KEY = "xkeysecret-should-never-leak-456";
const env = {
  BREVO_API_KEY: KEY,
  BREVO_NEWSLETTER_LIST_ID: "7",
  BREVO_DOUBLE_OPTIN_TEMPLATE_ID: "12",
  BREVO_DOUBLE_OPTIN_REDIRECT_URL: "https://rayneops.dev/insights",
};
const config = readNewsletterConfig(env)!;
const NOW = new Date("2026-11-05T10:00:00Z");

// A fetch double that answers Brevo's endpoints by method and path.
function brevo(routes: Record<string, { status: number; body?: unknown }>) {
  return vi.fn(async (url: string, init?: RequestInit) => {
    const key = `${init?.method ?? "GET"} ${new URL(url).pathname}`;
    const route = routes[key] ?? { status: 500 };
    return new Response(route.body === undefined ? null : JSON.stringify(route.body), { status: route.status });
  });
}

describe("readNewsletterConfig", () => {
  it("returns null when the API key or list id is missing", () => {
    expect(readNewsletterConfig({})).toBeNull();
    expect(readNewsletterConfig({ BREVO_API_KEY: KEY })).toBeNull();
    expect(readNewsletterConfig({ BREVO_API_KEY: KEY, BREVO_NEWSLETTER_LIST_ID: "abc" })).toBeNull();
  });

  it("requires a template id while double opt-in is on, and not when it is off", () => {
    expect(readNewsletterConfig({ BREVO_API_KEY: KEY, BREVO_NEWSLETTER_LIST_ID: "7" })).toBeNull();
    const single = readNewsletterConfig({ BREVO_API_KEY: KEY, BREVO_NEWSLETTER_LIST_ID: "7", NEWSLETTER_DOUBLE_OPT_IN: "false" });
    expect(single?.doubleOptIn).toBe(false);
    expect(single?.templateId).toBeNull();
  });

  it("defaults to double opt-in", () => {
    expect(config.doubleOptIn).toBe(true);
    expect(config.templateId).toBe(12);
  });
});

describe("subscribeToNewsletter", () => {
  it("requests a double opt-in confirmation and reports pending, never subscribed", async () => {
    const fetchMock = brevo({
      "GET /v3/contacts/ada%40example.com": { status: 404 },
      "POST /v3/contacts/doubleOptinConfirmation": { status: 204 },
    });
    const result = await subscribeToNewsletter("ada@example.com", config, NOW, fetchMock);
    expect(result).toEqual({ kind: "pending" });

    const post = fetchMock.mock.calls.find((c) => (c[1] as RequestInit)?.method === "POST") as unknown as [string, RequestInit];
    const body = JSON.parse(String(post[1].body));
    expect(body.includeListIds).toEqual([7]);
    expect(body.templateId).toBe(12);
    expect(body.attributes.CONSENT_AT).toBe(NOW.toISOString());
  });

  it("never re-adds an address that previously unsubscribed", async () => {
    const fetchMock = brevo({
      "GET /v3/contacts/ada%40example.com": { status: 200, body: { emailBlacklisted: true } },
    });
    const result = await subscribeToNewsletter("ada@example.com", config, NOW, fetchMock);
    expect(result).toEqual({ kind: "suppressed" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("adds directly with duplicate handling when double opt-in is off", async () => {
    const single = readNewsletterConfig({ BREVO_API_KEY: KEY, BREVO_NEWSLETTER_LIST_ID: "7", NEWSLETTER_DOUBLE_OPT_IN: "false" })!;
    const fetchMock = brevo({
      "GET /v3/contacts/ada%40example.com": { status: 404 },
      "POST /v3/contacts": { status: 201 },
    });
    expect(await subscribeToNewsletter("ada@example.com", single, NOW, fetchMock)).toEqual({ kind: "subscribed" });
    const post = fetchMock.mock.calls.find((c) => (c[1] as RequestInit)?.method === "POST") as unknown as [string, RequestInit];
    expect(JSON.parse(String(post[1].body)).updateEnabled).toBe(true);
  });

  it("reports a provider error without claiming success, with step, status and code only", async () => {
    const fetchMock = brevo({
      "GET /v3/contacts/ada%40example.com": { status: 404 },
      "POST /v3/contacts/doubleOptinConfirmation": {
        status: 400,
        body: { code: "invalid_parameter", message: "Attribute CONSENT_AT does not exist for ada@example.com" },
      },
    });
    const result = await subscribeToNewsletter("ada@example.com", config, NOW, fetchMock);
    expect(result).toEqual({ kind: "error", reason: "provider-error", step: "double-opt-in", status: 400, code: "invalid_parameter" });
    expect(JSON.stringify(result)).not.toContain("ada@example.com");
    expect(JSON.stringify(result)).not.toContain("does not exist");
  });

  it("discards anything that is not a plain Brevo error code", async () => {
    const fetchMock = brevo({
      "GET /v3/contacts/ada%40example.com": { status: 404 },
      "POST /v3/contacts/doubleOptinConfirmation": { status: 500, body: { code: "ada@example.com leaked" } },
    });
    const result = await subscribeToNewsletter("ada@example.com", config, NOW, fetchMock);
    expect(result).toMatchObject({ kind: "error", step: "double-opt-in", status: 500, code: null });
  });

  it("names the lookup step when Brevo rejects the key", async () => {
    const fetchMock = brevo({
      "GET /v3/contacts/ada%40example.com": { status: 401, body: { code: "unauthorized", message: "Key not found" } },
    });
    const result = await subscribeToNewsletter("ada@example.com", config, NOW, fetchMock);
    expect(result).toEqual({ kind: "error", reason: "provider-error", step: "lookup", status: 401, code: "unauthorized" });
  });

  it("reports a network failure as an error", async () => {
    const fetchMock = vi.fn(async () => { throw new TypeError("fetch failed"); });
    expect(await subscribeToNewsletter("ada@example.com", config, NOW, fetchMock )).toEqual({
      kind: "error",
      reason: "network-error",
    });
  });

  it("never includes the API key in a result", async () => {
    const fetchMock = brevo({ "GET /v3/contacts/ada%40example.com": { status: 500 } });
    const result = await subscribeToNewsletter("ada@example.com", config, NOW, fetchMock);
    expect(JSON.stringify(result)).not.toContain(KEY);
  });
});

describe("unsubscribeFromNewsletter", () => {
  it("blacklists the contact in Brevo", async () => {
    const fetchMock = brevo({ "PUT /v3/contacts/ada%40example.com": { status: 204 } });
    expect(await unsubscribeFromNewsletter("ada@example.com", config, fetchMock)).toEqual({ ok: true });
    const put = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(String(put[1].body))).toEqual({ emailBlacklisted: true });
  });

  it("answers the same for an unknown address", async () => {
    const fetchMock = brevo({ "PUT /v3/contacts/nobody%40example.com": { status: 404 } });
    expect(await unsubscribeFromNewsletter("nobody@example.com", config, fetchMock)).toEqual({ ok: true });
  });

  it("reports a provider failure", async () => {
    const fetchMock = brevo({ "PUT /v3/contacts/ada%40example.com": { status: 500 } });
    expect(await unsubscribeFromNewsletter("ada@example.com", config, fetchMock)).toEqual({ ok: false, reason: "provider-error" });
  });
});
