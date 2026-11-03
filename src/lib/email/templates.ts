import { SITE_NAME } from "@/lib/config/site";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrap(title: string, bodyHtml: string): string {
  return `<!doctype html><html><body style="font-family:Inter,Arial,sans-serif;color:#0B1020;line-height:1.6;max-width:560px;margin:0 auto;padding:24px">
<p style="font-size:13px;color:#5E6B85;margin:0 0 16px">${SITE_NAME}</p>
<h1 style="font-size:20px;margin:0 0 16px">${escapeHtml(title)}</h1>
${bodyHtml}
<p style="font-size:12px;color:#5E6B85;margin-top:32px">You are receiving this because you interacted with ${SITE_NAME}. We never ask for passwords by email.</p>
</body></html>`;
}

export function confirmNewsletterEmail(confirmUrl: string) {
  const subject = `Confirm your subscription to RayneOps Weekly`;
  const html = wrap(
    "Confirm your subscription",
    `<p>Please confirm you want to receive RayneOps Weekly.</p>
<p><a href="${escapeHtml(confirmUrl)}">Confirm subscription</a></p>
<p>If you did not request this, you can ignore this email and no subscription will be created.</p>`,
  );
  const text = `Confirm your subscription to RayneOps Weekly:\n${confirmUrl}\n\nIf you did not request this, ignore this email.`;
  return { subject, html, text };
}

export function applicationReceivedEmail(input: { name: string; manageUrl: string }) {
  const subject = "Your RayneChat early-access application was received";
  const html = wrap(
    "Application received",
    `<p>Hi ${escapeHtml(input.name)},</p>
<p>We received your RayneChat early-access application. Review is not automatic, and receiving this email does not mean you have been approved.</p>
<p>You can review or withdraw your application here: <a href="${escapeHtml(input.manageUrl)}">manage your application</a></p>`,
  );
  const text = `Hi ${input.name},\n\nWe received your RayneChat early-access application. Receiving this email does not mean you have been approved.\n\nManage your application: ${input.manageUrl}`;
  return { subject, html, text };
}

export function applicationDecisionEmail(input: { name: string; decision: "approved" | "waitlisted" | "declined" }) {
  const copy = {
    approved: "Your application has been approved for an upcoming cohort. You will receive a separate invitation with an activation link when your cohort is ready.",
    waitlisted: "Your application is on the waitlist. We will contact you if a place becomes available.",
    declined: "Thank you for applying. We are not able to offer a place in the current cohorts.",
  } as const;
  const subject = `RayneChat early access: application update`;
  const html = wrap("Application update", `<p>Hi ${escapeHtml(input.name)},</p><p>${copy[input.decision]}</p>`);
  const text = `Hi ${input.name},\n\n${copy[input.decision]}`;
  return { subject, html, text };
}

export function invitationEmail(input: { name: string; inviteUrl: string; expiresAt: string }) {
  const subject = "Your RayneChat early-access invitation";
  const html = wrap(
    "Your invitation",
    `<p>Hi ${escapeHtml(input.name)},</p>
<p>You have been invited to a RayneChat early-access cohort. This link can be used once and expires on ${escapeHtml(input.expiresAt)}.</p>
<p><a href="${escapeHtml(input.inviteUrl)}">Accept your invitation</a></p>`,
  );
  const text = `Hi ${input.name},\n\nAccept your RayneChat early-access invitation (single use, expires ${input.expiresAt}):\n${input.inviteUrl}`;
  return { subject, html, text };
}
