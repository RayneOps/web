import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export function generateToken(bytes = 32): string {
  return randomBytes(bytes).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const left = createHash("sha256").update(a, "utf8").digest();
  const right = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(left, right) && a.length === b.length;
}

export function hmacHex(secret: string, message: string): string {
  return createHmac("sha256", secret).update(message, "utf8").digest("hex");
}

// Integration requests are signed as HMAC-SHA256(secret, `${timestamp}.${rawBody}`).
// The timestamp is checked against a skew window to limit replay.
export const INTEGRATION_MAX_SKEW_SECONDS = 300;

export function signIntegrationRequest(secret: string, timestamp: number, rawBody: string): string {
  return hmacHex(secret, `${timestamp}.${rawBody}`);
}

export function verifyIntegrationRequest(input: {
  secret: string;
  timestamp: string | null;
  signature: string | null;
  rawBody: string;
  nowSeconds: number;
}): boolean {
  if (!input.timestamp || !input.signature) return false;
  const timestamp = Number(input.timestamp);
  if (!Number.isInteger(timestamp)) return false;
  if (Math.abs(input.nowSeconds - timestamp) > INTEGRATION_MAX_SKEW_SECONDS) return false;
  const expected = signIntegrationRequest(input.secret, timestamp, input.rawBody);
  return safeEqual(expected, input.signature.trim().toLowerCase());
}
