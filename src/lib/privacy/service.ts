import type { RowStore } from "@/lib/db/store";

export const PRIVACY_REQUEST_TYPES = ["delete_early_access", "delete_newsletter", "access", "other"] as const;
export type PrivacyRequestType = (typeof PRIVACY_REQUEST_TYPES)[number];

export async function createPrivacyRequest(
  store: RowStore,
  input: { email: string; requestType: PrivacyRequestType; details?: string },
  now: Date,
): Promise<boolean> {
  const result = await store.insert("privacy_requests", {
    email: input.email.trim(),
    request_type: input.requestType,
    details: input.details?.trim() || null,
    status: "received",
    created_at: now.toISOString(),
  });
  return result.ok;
}
