import type { SupabaseClient } from "@supabase/supabase-js";
import { parseProgressState, type ProgressState } from "@/lib/progress/store";

export const PROGRESS_TABLE = "user_progress";

export interface RemoteProgress {
  state: ProgressState;
  updatedAt: string | null;
}

export interface CloudSyncMeta {
  dirty: boolean;
  lastRemoteUpdatedAt: string | null;
}

export function cloudCacheKey(userId: string): string {
  return `lern-deutsch:progress:user:${userId}`;
}

export function cloudMetaKey(userId: string): string {
  return `lern-deutsch:progress:meta:${userId}`;
}

export function readCloudMeta(userId: string): CloudSyncMeta | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(cloudMetaKey(userId));
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return null;
    }
    const record = parsed as Record<string, unknown>;
    return {
      dirty: record.dirty === true,
      lastRemoteUpdatedAt:
        typeof record.lastRemoteUpdatedAt === "string"
          ? record.lastRemoteUpdatedAt
          : null,
    };
  } catch {
    return null;
  }
}

export function writeCloudMeta(userId: string, meta: CloudSyncMeta): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(cloudMetaKey(userId), JSON.stringify(meta));
}

export function clearCloudLocalCache(userId: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(cloudCacheKey(userId));
  window.localStorage.removeItem(cloudMetaKey(userId));
}

export async function fetchRemoteProgress(
  client: SupabaseClient,
  userId: string,
): Promise<RemoteProgress | null> {
  const { data, error } = await client
    .from(PROGRESS_TABLE)
    .select("state, updated_at")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  const row = data as { state?: unknown; updated_at?: unknown };
  return {
    state: parseProgressState(row.state),
    updatedAt: typeof row.updated_at === "string" ? row.updated_at : null,
  };
}

export async function saveRemoteProgress(
  client: SupabaseClient,
  userId: string,
  state: ProgressState,
): Promise<string> {
  const updatedAt = new Date().toISOString();
  const { error } = await client
    .from(PROGRESS_TABLE)
    .upsert({ user_id: userId, state, updated_at: updatedAt }, { onConflict: "user_id" });

  if (error) throw error;
  return updatedAt;
}
