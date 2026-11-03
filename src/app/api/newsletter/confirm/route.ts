import { NextResponse } from "next/server";
import { z } from "zod";

import { getStore } from "@/lib/db";
import { badRequest, clientIp, parseJson, readBodyText, serviceUnavailable, tooManyRequests } from "@/lib/http/api";
import { confirmSubscription } from "@/lib/newsletter/service";
import { isRateLimited } from "@/lib/rate-limit";

const bodySchema = z.object({ token: z.string().min(20).max(200) });

export async function POST(request: Request) {
  const store = getStore();
  if (!store) return serviceUnavailable();
  if (await isRateLimited(clientIp(request), "newsletter-confirm")) return tooManyRequests();

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");
  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");
  const input = bodySchema.safeParse(parsed.value);
  if (!input.success) return badRequest("This confirmation link is not valid.");

  const result = await confirmSubscription(store, input.data.token, new Date());
  if (result === "invalid") {
    return NextResponse.json(
      { ok: false, code: "invalid_link", message: "This confirmation link is invalid or has expired. Please subscribe again." },
      { status: 404 },
    );
  }
  return NextResponse.json({ ok: true, message: "Your subscription is confirmed. Welcome to RayneOps Weekly." });
}
