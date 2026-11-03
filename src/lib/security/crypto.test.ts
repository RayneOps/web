import { describe, expect, it } from "vitest";

import { checkPassphrase, createAdminSession, verifyAdminSession } from "./admin";
import { generateToken, hashToken, signIntegrationRequest, verifyIntegrationRequest } from "./crypto";

const SECRET = "x".repeat(40);
const BODY = JSON.stringify({ applicationId: "a1", activatedAt: "2026-11-15T08:00:00Z" });
const NOW = 1_800_000_000;

describe("tokens", () => {
  it("generates unique high-entropy tokens", () => {
    const a = generateToken();
    const b = generateToken();
    expect(a).not.toBe(b);
    expect(a.length).toBeGreaterThanOrEqual(43);
  });

  it("hashes deterministically without exposing the input", () => {
    expect(hashToken("secret")).toBe(hashToken("secret"));
    expect(hashToken("secret")).not.toContain("secret");
  });
});

describe("integration signatures", () => {
  it("accepts a correctly signed, in-window request", () => {
    const sig = signIntegrationRequest(SECRET, NOW, BODY);
    expect(verifyIntegrationRequest({ secret: SECRET, timestamp: String(NOW), signature: sig, rawBody: BODY, nowSeconds: NOW })).toBe(true);
  });

  it("rejects a tampered body", () => {
    const sig = signIntegrationRequest(SECRET, NOW, BODY);
    expect(verifyIntegrationRequest({ secret: SECRET, timestamp: String(NOW), signature: sig, rawBody: BODY + " ", nowSeconds: NOW })).toBe(false);
  });

  it("rejects a replayed request outside the skew window", () => {
    const sig = signIntegrationRequest(SECRET, NOW, BODY);
    expect(verifyIntegrationRequest({ secret: SECRET, timestamp: String(NOW), signature: sig, rawBody: BODY, nowSeconds: NOW + 301 })).toBe(false);
  });

  it("rejects missing headers and wrong secrets", () => {
    const sig = signIntegrationRequest("other-secret-that-is-long-enough-123", NOW, BODY);
    expect(verifyIntegrationRequest({ secret: SECRET, timestamp: null, signature: sig, rawBody: BODY, nowSeconds: NOW })).toBe(false);
    expect(verifyIntegrationRequest({ secret: SECRET, timestamp: String(NOW), signature: sig, rawBody: BODY, nowSeconds: NOW })).toBe(false);
  });
});

describe("admin session", () => {
  it("accepts a fresh session and rejects an expired one", () => {
    const token = createAdminSession(SECRET, NOW);
    expect(verifyAdminSession(token, SECRET, NOW + 60)).toBe(true);
    expect(verifyAdminSession(token, SECRET, NOW + 9 * 3600)).toBe(false);
  });

  it("rejects a token signed with another secret or with an edited expiry", () => {
    const token = createAdminSession(SECRET, NOW);
    expect(verifyAdminSession(token, "y".repeat(40), NOW)).toBe(false);
    const [expires, sig] = token.split(".");
    expect(verifyAdminSession(`${Number(expires) + 1000}.${sig}`, SECRET, NOW)).toBe(false);
    expect(verifyAdminSession(undefined, SECRET, NOW)).toBe(false);
  });

  it("compares passphrases exactly", () => {
    expect(checkPassphrase("correct horse battery", "correct horse battery")).toBe(true);
    expect(checkPassphrase("correct horse battery ", "correct horse battery")).toBe(false);
  });
});
