import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import type { InsertResult, Row, RowStore, TableName } from "./store";

// Server-only. Uses the service-role key, which bypasses RLS and must never reach the browser.
export interface SupabaseConfig {
  url: string;
  serviceRoleKey: string;
}

export function readSupabaseConfig(env: NodeJS.ProcessEnv = process.env): SupabaseConfig | null {
  const url = env.SUPABASE_URL?.trim();
  const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.hostname !== "localhost" && parsed.hostname !== "127.0.0.1") {
      return null;
    }
  } catch {
    return null;
  }
  return { url, serviceRoleKey };
}

export function createSupabaseStore(config: SupabaseConfig): RowStore {
  const client: SupabaseClient = createClient(config.url, config.serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return {
    async insert(table: TableName, row: Row): Promise<InsertResult> {
      const { data, error } = await client.from(table).insert(row).select().single();
      if (error) {
        if (error.code === "23505") return { ok: false, reason: "duplicate" };
        return { ok: false, reason: "error", message: error.message };
      }
      return { ok: true, row: data as Row };
    },

    async select(table: TableName, eq: Row = {}, options: { limit?: number } = {}) {
      let query = client.from(table).select("*");
      for (const [column, value] of Object.entries(eq)) {
        query = query.eq(column, value as string);
      }
      if (options.limit) query = query.limit(options.limit);
      const { data, error } = await query;
      if (error) throw new Error(`select ${table} failed: ${error.message}`);
      return (data ?? []) as Row[];
    },

    async update(table: TableName, eq: Row, patch: Row) {
      let query = client.from(table).update(patch);
      for (const [column, value] of Object.entries(eq)) {
        query = query.eq(column, value as string);
      }
      const { data, error } = await query.select();
      if (error) throw new Error(`update ${table} failed: ${error.message}`);
      return (data ?? []) as Row[];
    },

    async redeemInvitation(tokenHash: string) {
      const { data, error } = await client.rpc("redeem_invitation", { p_token_hash: tokenHash });
      if (error) throw new Error(`redeem_invitation failed: ${error.message}`);
      const rows = (data ?? []) as Row[];
      return rows[0] ?? null;
    },

    async listDueInvitations(nowIso: string, limit: number) {
      const { data, error } = await client
        .from("early_access_invitations")
        .select("*")
        .eq("status", "scheduled")
        .lte("scheduled_for", nowIso)
        .order("scheduled_for", { ascending: true })
        .limit(limit);
      if (error) throw new Error(`listDueInvitations failed: ${error.message}`);
      return (data ?? []) as Row[];
    },
  };
}
