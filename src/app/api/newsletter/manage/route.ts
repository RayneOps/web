import { NextResponse } from "next/server";
import { z } from "zod";

import { getStore } from "@/lib/db";
import { badRequest, clientIp, parseJson, readBodyText, serviceUnavailable, tooManyRequests } from "@/lib/http/api";
import { unsubscribe, updateTopics } from "@/lib/newsletter/service";
import { isRateLimited } from "@/lib/rate-limit";

const unsubscribeSchema = z.object({
  action: z.literal("unsubscribe"),
  token: z.string().min(20).max(200),
});

const preferencesSchema = z.object({
  action: z.literal("preferences"),
  token: z.string().min(20).max(200),
  topics: z.object({
    ai_tools: z.boolean().optional(),
    open_source: z.boolean().optional(),
    engineering: z.boolean().optional(),
    technology_news: z.boolean().optional(),
  }),
});

const bodySchema = z.discriminatedUnion("action", [unsubscribeSchema, preferencesSchema]);

// Single endpoint for applicant-owned newsletter changes. Authorization is the manage token itself,
// which is stored only as a hash and never appears in logs or responses.
export async function POST(request: Request) {
  const store = getStore();
  if (!store) return serviceUnavailable();
  if (await isRateLimited(clientIp(request), "newsletter-manage")) return tooManyRequests();

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");
  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");
  const input = bodySchema.safeParse(parsed.value);
  if (!input.success) return badRequest("This link is not valid.");

  const now = new Date();
  if (input.data.action === "unsubscribe") {
    const done = await unsubscribe(store, input.data.token, now);
    if (!done) return notFound();
    return NextResponse.json({ ok: true, message: "You have been unsubscribed from RayneOps Weekly." });
  }

  const updated = await updateTopics(store, input.data.token, input.data.topics, now);
  if (!updated) return notFound();
  return NextResponse.json({ ok: true, message: "Your preferences have been saved." });
}

function notFound() {
  return NextResponse.json({ ok: false, code: "invalid_link", message: "This link is not valid." }, { status: 404 });
}

