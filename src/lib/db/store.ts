// Persistence boundary for the corporate site. Production uses Supabase (supabase-store.ts);
// tests use the in-memory implementation (memory-store.ts). Nothing else talks to the database.

export const TABLES = [
  "cohorts",
  "early_access_applications",
  "early_access_invitations",
  "trial_activations",
  "trial_feedback",
  "testimonials",
  "continuation_interest",
  "newsletter_subscribers",
  "privacy_requests",
  "admin_audit_log",
] as const;

export type TableName = (typeof TABLES)[number];

export type Row = Record<string, unknown>;

export type InsertResult =
  | { ok: true; row: Row }
  | { ok: false; reason: "duplicate" | "error"; message?: string };

export interface RowStore {
  insert(table: TableName, row: Row): Promise<InsertResult>;
  select(table: TableName, eq?: Row, options?: { limit?: number }): Promise<Row[]>;
  update(table: TableName, eq: Row, patch: Row): Promise<Row[]>;
  // Atomically marks a sent, unexpired invitation as redeemed. Returns null if it was already
  // redeemed, expired, revoked, or unknown, so the same link cannot be used twice.
  redeemInvitation(tokenHash: string, nowIso: string): Promise<Row | null>;
  listDueInvitations(nowIso: string, limit: number): Promise<Row[]>;
}
