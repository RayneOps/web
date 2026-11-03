import { randomUUID } from "node:crypto";

import type { InsertResult, Row, RowStore, TableName } from "./store";

// Test double only. Mirrors the unique constraints and the single-use redemption rule in
// supabase/migrations/0001_corporate_site.sql so unit tests check the same invariants.
const UNIQUE_COLUMNS: Partial<Record<TableName, string[]>> = {
  early_access_applications: ["email_normalized", "manage_token_hash"],
  early_access_invitations: ["token_hash"],
  trial_activations: ["application_id"],
  continuation_interest: ["application_id"],
  newsletter_subscribers: ["email_normalized", "manage_token_hash"],
};

export function createMemoryStore(): RowStore & { tables: Record<TableName, Row[]> } {
  const tables = {} as Record<TableName, Row[]>;
  const tableNames: TableName[] = [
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
  ];
  for (const name of tableNames) tables[name] = [];

  const matches = (row: Row, eq: Row = {}) =>
    Object.entries(eq).every(([column, value]) => row[column] === value);

  return {
    tables,

    async insert(table: TableName, row: Row): Promise<InsertResult> {
      const uniques = UNIQUE_COLUMNS[table] ?? [];
      for (const column of uniques) {
        if (row[column] === undefined || row[column] === null) continue;
        if (tables[table].some((existing) => existing[column] === row[column])) {
          return { ok: false, reason: "duplicate" };
        }
      }
      const stored: Row = { id: randomUUID(), created_at: new Date().toISOString(), ...row };
      tables[table].push(stored);
      return { ok: true, row: { ...stored } };
    },

    async select(table: TableName, eq: Row = {}, options: { limit?: number } = {}) {
      const rows = tables[table].filter((row) => matches(row, eq)).map((row) => ({ ...row }));
      return options.limit ? rows.slice(0, options.limit) : rows;
    },

    async update(table: TableName, eq: Row, patch: Row) {
      const updated: Row[] = [];
      for (const row of tables[table]) {
        if (matches(row, eq)) {
          Object.assign(row, patch);
          updated.push({ ...row });
        }
      }
      return updated;
    },

    async redeemInvitation(tokenHash: string, nowIso: string) {
      const now = new Date(nowIso).getTime();
      const invitation = tables.early_access_invitations.find(
        (row) =>
          row.token_hash === tokenHash &&
          row.status === "sent" &&
          new Date(String(row.expires_at)).getTime() > now,
      );
      if (!invitation) return null;
      invitation.status = "redeemed";
      invitation.redeemed_at = nowIso;
      return { ...invitation };
    },

    async listDueInvitations(nowIso: string, limit: number) {
      const now = new Date(nowIso).getTime();
      return tables.early_access_invitations
        .filter(
          (row) =>
            row.status === "scheduled" && new Date(String(row.scheduled_for)).getTime() <= now,
        )
        .slice(0, limit)
        .map((row) => ({ ...row }));
    },
  };
}
