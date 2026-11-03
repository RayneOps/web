import { describe, expect, it } from "vitest";

import { getVentureWebsite } from "./website";

describe("venture website", () => {
  it("returns null when nothing is configured (Coming Soon)", () => {
    expect(getVentureWebsite("VENTURE_URL_X", {})).toBeNull();
  });

  it("accepts only https URLs", () => {
    expect(getVentureWebsite("K", { K: "https://example.com/app" })).toBe("https://example.com/app");
    expect(getVentureWebsite("K", { K: "http://example.com" })).toBeNull();
    expect(getVentureWebsite("K", { K: "javascript:alert(1)" })).toBeNull();
    expect(getVentureWebsite("K", { K: "not a url" })).toBeNull();
  });
});
