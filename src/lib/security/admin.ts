import { hmacHex, safeEqual } from "./crypto";

// Interim single-operator authentication for /admin. A signed, httpOnly session cookie is issued
// after the passphrase matches. This will move to RayneOps Command SSO; see COMMAND_INTEGRATION.md.
export const ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60;
export const ADMIN_COOKIE_NAME = "rayneops_admin";

export interface AdminConfig {
  passphrase: string;
  sessionSecret: string;
}

export function readAdminConfig(env: NodeJS.ProcessEnv = process.env): AdminConfig | null {
  const passphrase = env.ADMIN_PASSPHRASE ?? "";
  const sessionSecret = env.ADMIN_SESSION_SECRET ?? "";
  if (passphrase.length < 16 || sessionSecret.length < 32) return null;
  return { passphrase, sessionSecret };
}

export function checkPassphrase(input: string, expected: string): boolean {
  return safeEqual(input, expected);
}

export function createAdminSession(secret: string, nowSeconds: number): string {
  const expires = nowSeconds + ADMIN_SESSION_TTL_SECONDS;
  return `${expires}.${hmacHex(secret, `admin-session:${expires}`)}`;
}

export function verifyAdminSession(token: string | undefined, secret: string, nowSeconds: number): boolean {
  if (!token) return false;
  const [expiresRaw, signature] = token.split(".");
  const expires = Number(expiresRaw);
  if (!Number.isInteger(expires) || !signature) return false;
  if (expires <= nowSeconds) return false;
  return safeEqual(hmacHex(secret, `admin-session:${expires}`), signature);
}
