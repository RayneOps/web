import { NextResponse } from "next/server";
import { z } from "zod";

import { getStore } from "@/lib/db";
import { recordActivation } from "@/lib/early-access/service";
import { badRequest, parseJson, readBodyText } from "@/lib/http/api";
import { verifyIntegrationRequest } from "@/lib/security/crypto";
import { raynechatIntegrationSecret } from "@/lib/config/server-env";

// Contract for the RayneChat backend (see COMMAND_INTEGRATION.md and EARLY_ACCESS.md).
// The backend calls this endpoint AFTER it has activated the account in its own entitlement system.
// The website only records the activation and expiry. It never grants access itself.
const bodySchema = z.object({
  applicationId: z.string().uuid(),
  activatedAt: z.string().datetime({ offset: true }),
});

export async function POST(request: Request) {
  const secret = raynechatIntegrationSecret();
  if (!secret) {
    return NextResponse.json({ ok: false, code: "not_configured", message: "Integration is not configured." }, { status: 503 });
  }

  const store = getStore();
  if (!store) {
    return NextResponse.json({ ok: false, code: "service_unavailable", message: "Storage is not configured." }, { status: 503 });
  }

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");

  const verified = verifyIntegrationRequest({
    secret,
    timestamp: request.headers.get("x-rayneops-timestamp"),
    signature: request.headers.get("x-rayneops-signature"),
    rawBody: body.text,
    nowSeconds: Math.floor(Date.now() / 1000),
  });
  if (!verified) {
    return NextResponse.json({ ok: false, code: "unauthorized", message: "Signature verification failed." }, { status: 401 });
  }

  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");
  const input = bodySchema.safeParse(parsed.value);
  if (!input.success) return badRequest("applicationId and activatedAt are required.");

  const result = await recordActivation(store, input.data.applicationId, input.data.activatedAt, new Date());
  if (!result.ok) {
    const status = result.reason === "not-found" ? 404 : result.reason === "not-invited" ? 409 : 422;
    return NextResponse.json({ ok: false, code: result.reason, message: "Activation could not be recorded." }, { status });
  }

  return NextResponse.json({ ok: true, created: result.created, expiresAt: result.expiresAt });
}
