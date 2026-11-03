import { NextResponse } from "next/server";

export const MAX_JSON_BYTES = 16 * 1024;

export function serviceUnavailable(message = "This service is temporarily unavailable. Please try again later.") {
  return NextResponse.json({ ok: false, code: "service_unavailable", message }, { status: 503 });
}

export function badRequest(message: string, fieldErrors?: Record<string, string[] | undefined>) {
  return NextResponse.json({ ok: false, code: "invalid_request", message, fieldErrors }, { status: 400 });
}

export function tooManyRequests() {
  return NextResponse.json(
    { ok: false, code: "rate_limited", message: "Too many requests. Please try again later." },
    { status: 429 },
  );
}

export function clientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

// Reads a bounded JSON body as text so integration routes can verify a signature over the exact bytes.
export async function readBodyText(request: Request): Promise<{ ok: true; text: string } | { ok: false }> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > MAX_JSON_BYTES) return { ok: false };
  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > MAX_JSON_BYTES) return { ok: false };
  return { ok: true, text };
}

export function parseJson(text: string): { ok: true; value: unknown } | { ok: false } {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return { ok: false };
  }
}
