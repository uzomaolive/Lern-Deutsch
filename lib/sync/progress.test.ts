import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  cloudCacheKey,
  cloudMetaKey,
  fetchRemoteProgress,
  readCloudMeta,
  saveRemoteProgress,
  writeCloudMeta,
} from "./progress";
import { emptyState } from "@/lib/progress/store";

function fakeClient(options: { row?: unknown; error?: unknown; writeError?: unknown } = {}) {
  const maybeSingle = vi.fn().mockResolvedValue({ data: options.row ?? null, error: options.error ?? null });
  const eq = vi.fn(() => ({ maybeSingle }));
  const select = vi.fn(() => ({ eq }));
  const upsert = vi.fn().mockResolvedValue({ error: options.writeError ?? null });
  const from = vi.fn(() => ({ select, upsert }));
  return {
    client: { from } as unknown as SupabaseClient,
    from,
    select,
    eq,
    maybeSingle,
    upsert,
  };
}

describe("cloud progress storage helpers", () => {
  beforeEach(() => localStorage.clear());

  it("uses a per-user cache key and metadata key", () => {
    expect(cloudCacheKey("user-123")).toBe("lern-deutsch:progress:user:user-123");
    expect(cloudMetaKey("user-123")).toBe("lern-deutsch:progress:meta:user-123");
  });

  it("reads, writes, and rejects malformed sync metadata", () => {
    expect(readCloudMeta("user-1")).toBeNull();
    writeCloudMeta("user-1", { dirty: true, lastRemoteUpdatedAt: "2026-12-24T10:00:00.000Z" });
    expect(readCloudMeta("user-1")).toEqual({
      dirty: true,
      lastRemoteUpdatedAt: "2026-12-24T10:00:00.000Z",
    });

    localStorage.setItem(cloudMetaKey("user-1"), "{broken");
    expect(readCloudMeta("user-1")).toBeNull();
    localStorage.setItem(cloudMetaKey("user-1"), JSON.stringify({ dirty: "yes" }));
    expect(readCloudMeta("user-1")).toEqual({ dirty: false, lastRemoteUpdatedAt: null });
  });

  it("fetches and sanitizes remote state", async () => {
    const fake = fakeClient({
      row: {
        state: {
          exercises: { "lesson:1": { best: 100, attempts: 2 } },
          unknown: "ignored",
        },
        updated_at: "2026-12-24T10:00:00.000Z",
      },
    });
    const result = await fetchRemoteProgress(fake.client, "user-1");
    expect(fake.from).toHaveBeenCalledWith("user_progress");
    expect(fake.select).toHaveBeenCalledWith("state, updated_at");
    expect(fake.eq).toHaveBeenCalledWith("user_id", "user-1");
    expect(result).toEqual({
      state: expect.objectContaining({
        exercises: { "lesson:1": { best: 100, attempts: 2 } },
      }),
      updatedAt: "2026-12-24T10:00:00.000Z",
    });
    expect(result?.state).not.toHaveProperty("unknown");
  });

  it("returns null when the account has no cloud row yet", async () => {
    const fake = fakeClient();
    await expect(fetchRemoteProgress(fake.client, "user-1")).resolves.toBeNull();
  });

  it("throws when a remote read fails", async () => {
    const fake = fakeClient({ error: new Error("network down") });
    await expect(fetchRemoteProgress(fake.client, "user-1")).rejects.toThrow("network down");
  });

  it("upserts the signed-in user's progress row", async () => {
    const fake = fakeClient();
    const state = emptyState();
    const updatedAt = await saveRemoteProgress(fake.client, "user-1", state);
    expect(Number.isNaN(Date.parse(updatedAt))).toBe(false);
    expect(fake.from).toHaveBeenCalledWith("user_progress");
    expect(fake.upsert).toHaveBeenCalledWith(
      { user_id: "user-1", state, updated_at: updatedAt },
      { onConflict: "user_id" },
    );
  });

  it("throws when a remote write fails", async () => {
    const fake = fakeClient({ writeError: new Error("permission denied") });
    await expect(saveRemoteProgress(fake.client, "user-1", emptyState())).rejects.toThrow(
      "permission denied",
    );
  });
});
