import { NextResponse } from "next/server";
import { z } from "zod";

import { getStore } from "@/lib/db";
import { redeemInvitation } from "@/lib/early-access/service";
import { badRequest, clientIp, parseJson, readBodyText, serviceUnavailable, tooManyRequests } from "@/lib/http/api";
import { isRateLimited } from "@/lib/rate-limit";

const bodySchema = z.object({ token: z.string().min(20).max(200) });

// Consumes a single-use invitation. Only reached from the invitation page's explicit button,
// so automated link scanners that merely load the page cannot use up an invitation.
export async function POST(request: Request) {
  const store = getStore();
  if (!store) return serviceUnavailable();
  if (await isRateLimited(clientIp(request), "invite-redeem")) return tooManyRequests();

  const body = await readBodyText(request);
  if (!body.ok) return badRequest("Request is too large.");
  const parsed = parseJson(body.text);
  if (!parsed.ok) return badRequest("Invalid request body.");
  const input = bodySchema.safeParse(parsed.value);
  if (!input.success) return badRequest("This invitation link is not valid.");

  const result = await redeemInvitation(store, input.data.token, new Date());
  if (result === "invalid") {
    return NextResponse.json(
      { ok: false, code: "invalid_link", message: "This invitation is no longer valid. It may have been used or expired." },
      { status: 404 },
    );
  }
  return NextResponse.json({
    ok: true,
    message: "Invitation accepted. Your RayneChat trial starts when your access is activated. We will tell you by email.",
  });
}
