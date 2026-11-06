import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "./route";

let ip = 0;
function request(body: unknown) {
  ip += 1;
  return new Request("http://localhost/api/newsletter/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": `10.1.0.${ip}` },
    body: JSON.stringify(body),
  });
}

describe("POST /api/newsletter/subscribe", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("answers 503 without calling Brevo when the configuration is missing", async () => {
    vi.stubEnv("BREVO_API_KEY", "");
    vi.stubEnv("BREVO_NEWSLETTER_LIST_ID", "");
    vi.stubEnv("BREVO_DOUBLE_OPTIN_TEMPLATE_ID", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request({ email: "reader@example.com", consent: true, website: "" }));
    expect(response.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
