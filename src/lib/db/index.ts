import { createSupabaseStore, readSupabaseConfig } from "./supabase-store";
import type { RowStore } from "./store";

let cached: RowStore | null | undefined;

// Returns null when Supabase is not configured. Routes must answer with an unavailable state
// in that case and must never report a successful save.
export function getStore(): RowStore | null {
  if (cached !== undefined) return cached;
  const config = readSupabaseConfig();
  cached = config ? createSupabaseStore(config) : null;
  return cached;
}
