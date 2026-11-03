import { describe, expect, it } from "vitest";

import { getApplicationWindow, isTrialActive, trialExpiryFor } from "./timeline";

describe("RayneChat application window (West Africa Time)", () => {
  it("is not yet open before November 2, 2026 00:00 WAT", () => {
    expect(getApplicationWindow(new Date("2026-11-01T23:59:59+01:00"))).toBe("not-yet-open");
  });

  it("is open from November 2 through the November 13 cutoff", () => {
    expect(getApplicationWindow(new Date("2026-11-02T00:00:00+01:00"))).toBe("open");
    expect(getApplicationWindow(new Date("2026-11-13T23:59:00+01:00"))).toBe("open");
  });

  it("is closed after the first-cohort cutoff", () => {
    expect(getApplicationWindow(new Date("2026-11-14T00:00:00+01:00"))).toBe("closed");
  });
});

describe("trial length", () => {
  it("expires 15 days after activation", () => {
    const expires = trialExpiryFor(new Date("2026-11-15T00:00:00Z"));
    expect(expires.toISOString()).toBe("2026-11-30T00:00:00.000Z");
  });

  it("is active only before expiry", () => {
    const expires = new Date("2026-11-30T00:00:00Z");
    expect(isTrialActive(expires, new Date("2026-11-29T23:59:59Z"))).toBe(true);
    expect(isTrialActive(expires, expires)).toBe(false);
  });
});
