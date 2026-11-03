import { NextResponse } from "next/server";

import { absoluteUrl } from "@/lib/config/site";
import { cronSecret, invitationsEnabled } from "@/lib/config/server-env";
import { getStore } from "@/lib/db";
import { dispatchDueInvitations, expireTrials } from "@/lib/early-access/service";
import { invitationEmail } from "@/lib/email/templates";
import { sendTransactionalEmail } from "@/lib/email/transactional";
import { safeEqual } from "@/lib/security/crypto";

// Invoked by the hosting scheduler with "Authorization: Bearer <CRON_SECRET>". POST only, so
// link prefetchers and crawlers cannot trigger it. Dispatch is a no-op unless
// RAYNECHAT_INVITATIONS_ENABLED=true and the cohort has been authorized by an administrator.
const BATCH_LIMIT = 25;

export async function POST(request: Request) {
  const secret = cronSecret();
  if (!secret) {
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  }

  const header = request.headers.get("authorization") ?? "";
  const expected = `Bearer ${secret}`;
  if (!safeEqual(header, expected)) {
    return NextResponse.json({ ok: false, code: "unauthorized" }, { status: 401 });
  }

  const store = getStore();
  if (!store) return NextResponse.json({ ok: false, code: "service_unavailable" }, { status: 503 });

  const now = new Date();
  const dispatch = await dispatchDueInvitations(store, {
    now,
    invitationsEnabled: invitationsEnabled(),
    limit: BATCH_LIMIT,
    inviteBaseUrl: absoluteUrl("/early-access/invite"),
    sendInvitation: async ({ to, name, inviteUrl, expiresAt }) => {
      const email = invitationEmail({ name, inviteUrl, expiresAt });
      const result = await sendTransactionalEmail({ to, subject: email.subject, html: email.html, text: email.text });
      return result.sent;
    },
  });
  const expired = await expireTrials(store, now);

  return NextResponse.json({ ok: true, dispatch, expiredTrials: expired });
}
