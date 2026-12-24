"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { LevelId } from "@/content/schema";
import { useOptionalAuth } from "@/components/auth/AuthProvider";
import {
  LocalStorageProgress,
  type ProgressState,
} from "@/lib/progress/store";
import { mergeProgressStates } from "@/lib/progress/merge";
import {
  recordExercise as applyExerciseResult,
  recordFlashcard as applyFlashcardResult,
  scheduleReview,
  setDailyGoal as applyDailyGoal,
  setNote as applyNote,
  setPlacementLevel as applyPlacementLevel,
  toggleDifficult,
  toggleFavorite,
  type ReviewRating,
} from "@/lib/progress/reducer";
import { getSupabaseClient } from "@/lib/auth/supabase";
import {
  cloudCacheKey,
  fetchRemoteProgress,
  readCloudMeta,
  saveRemoteProgress,
  writeCloudMeta,
} from "@/lib/sync/progress";

export type SyncStatus = "local" | "loading" | "syncing" | "synced" | "error";

interface ProgressContextValue {
  state: ProgressState;
  recordExercise: (exerciseKey: string, percent: number, answer?: unknown) => void;
  recordFlashcard: (itemKey: string, correct: boolean) => void;
  toggleFavorite: (key: string) => void;
  toggleDifficult: (key: string) => void;
  reviewVocab: (key: string, rating: ReviewRating) => void;
  setNote: (key: string, note: string) => void;
  setDailyGoal: (goal: number) => void;
  setPlacementLevel: (level: LevelId) => void;
  syncStatus: SyncStatus;
  syncError: string | null;
  lastSyncedAt: string | null;
  syncNow: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const auth = useOptionalAuth();
  const [guestStore] = useState(() => new LocalStorageProgress());
  const [state, setState] = useState<ProgressState>(() => guestStore.load());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("local");
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const stateRef = useRef(state);
  const activeStoreRef = useRef<LocalStorageProgress>(guestStore);
  const activeUserIdRef = useRef<string | null>(null);
  const versionRef = useRef(0);
  const dirtyRef = useRef(false);
  const lastRemoteUpdatedAtRef = useRef<string | null>(null);
  const syncingRef = useRef(false);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const syncNowRef = useRef<() => Promise<void>>(async () => {});

  const scheduleSync = useCallback((delay = 700) => {
    if (!activeUserIdRef.current) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(() => {
      syncTimerRef.current = null;
      void syncNowRef.current();
    }, delay);
  }, []);

  const syncNow = useCallback(async () => {
    const userId = activeUserIdRef.current;
    const client = getSupabaseClient();
    if (!userId || !client || syncingRef.current) return;

    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    syncingRef.current = true;
    setSyncStatus("syncing");
    setSyncError(null);

    const startVersion = versionRef.current;
    const wasDirty = dirtyRef.current;

    try {
      const remote = await fetchRemoteProgress(client, userId);
      if (activeUserIdRef.current !== userId) return;

      if (remote) {
        const localChanged = versionRef.current !== startVersion;
        if (!wasDirty && !localChanged) {
          if (
            remote.updatedAt &&
            remote.updatedAt === lastRemoteUpdatedAtRef.current
          ) {
            setLastSyncedAt(remote.updatedAt);
            setSyncStatus("synced");
            return;
          }
          stateRef.current = remote.state;
          activeStoreRef.current.save(remote.state);
          setState(remote.state);
          lastRemoteUpdatedAtRef.current = remote.updatedAt;
          writeCloudMeta(userId, {
            dirty: false,
            lastRemoteUpdatedAt: remote.updatedAt,
          });
          setLastSyncedAt(remote.updatedAt);
          setSyncStatus("synced");
          return;
        }
      } else if (!wasDirty && versionRef.current === startVersion) {
        // No cloud row yet: upload the current local state to create one.
      }

      const merged = remote
        ? mergeProgressStates(stateRef.current, remote.state, "local")
        : stateRef.current;
      if (JSON.stringify(merged) !== JSON.stringify(stateRef.current)) {
        stateRef.current = merged;
        activeStoreRef.current.save(merged);
        setState(merged);
      }

      const uploadVersion = versionRef.current;
      const updatedAt = await saveRemoteProgress(client, userId, merged);
      if (activeUserIdRef.current !== userId) return;

      lastRemoteUpdatedAtRef.current = updatedAt;
      setLastSyncedAt(updatedAt);
      if (versionRef.current === uploadVersion) {
        dirtyRef.current = false;
        writeCloudMeta(userId, { dirty: false, lastRemoteUpdatedAt: updatedAt });
        setSyncStatus("synced");
      } else {
        dirtyRef.current = true;
        writeCloudMeta(userId, { dirty: true, lastRemoteUpdatedAt: updatedAt });
        setSyncStatus("syncing");
        scheduleSync(400);
      }
    } catch {
      if (activeUserIdRef.current === userId) {
        setSyncStatus("error");
        setSyncError(
          "Could not sync with the cloud. Your progress is still saved on this device.",
        );
      }
    } finally {
      syncingRef.current = false;
    }
  }, [scheduleSync]);

  useEffect(() => {
    syncNowRef.current = syncNow;
  }, [syncNow]);

  // Switch the active local cache when the signed-in account changes.
  useEffect(() => {
    const userId = auth?.user?.id ?? null;
    let cancelled = false;

    if (!userId) {
      const wasSignedIn = activeUserIdRef.current !== null;
      activeUserIdRef.current = null;
      activeStoreRef.current = guestStore;
      dirtyRef.current = false;
      lastRemoteUpdatedAtRef.current = null;
      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }
      if (!wasSignedIn) return;
      const guestState = guestStore.load();
      stateRef.current = guestState;
      queueMicrotask(() => {
        if (cancelled) return;
        setState(guestState);
        setLastSyncedAt(null);
        setSyncError(null);
        setSyncStatus("local");
      });
      return () => {
        cancelled = true;
      };
    }

    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    activeUserIdRef.current = userId;
    const userStore = new LocalStorageProgress(cloudCacheKey(userId));
    activeStoreRef.current = userStore;
    const meta = readCloudMeta(userId);
    const cached = userStore.load();
    let initial = cached;

    if (!meta) {
      // First sign-in on this browser: import existing guest progress once.
      const guest = guestStore.load();
      initial = mergeProgressStates(guest, cached, "remote");
      userStore.save(initial);
      dirtyRef.current = true;
      lastRemoteUpdatedAtRef.current = null;
      writeCloudMeta(userId, { dirty: true, lastRemoteUpdatedAt: null });
    } else {
      dirtyRef.current = meta.dirty;
      lastRemoteUpdatedAtRef.current = meta.lastRemoteUpdatedAt;
    }

    stateRef.current = initial;
    queueMicrotask(() => {
      if (cancelled) return;
      setState(initial);
      setLastSyncedAt(meta?.lastRemoteUpdatedAt ?? null);
      setSyncError(null);
      setSyncStatus("loading");
    });
    void syncNowRef.current();
    return () => {
      cancelled = true;
    };
  }, [auth?.configured, auth?.loading, auth?.user?.id, guestStore]);

  // Pull remote updates when the tab becomes active or the network returns.
  useEffect(() => {
    const syncIfSignedIn = () => {
      if (activeUserIdRef.current) void syncNowRef.current();
    };
    const handleVisibility = () => {
      if (document.visibilityState === "visible") syncIfSignedIn();
    };
    window.addEventListener("online", syncIfSignedIn);
    window.addEventListener("focus", syncIfSignedIn);
    document.addEventListener("visibilitychange", handleVisibility);
    const interval = window.setInterval(syncIfSignedIn, 60_000);
    return () => {
      window.removeEventListener("online", syncIfSignedIn);
      window.removeEventListener("focus", syncIfSignedIn);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.clearInterval(interval);
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, []);

  const update = useCallback(
    (change: (previous: ProgressState) => ProgressState) => {
      setState((previous) => {
        const next = change(previous);
        stateRef.current = next;
        activeStoreRef.current.save(next);
        versionRef.current += 1;
        const userId = activeUserIdRef.current;
        if (userId) {
          dirtyRef.current = true;
          writeCloudMeta(userId, {
            dirty: true,
            lastRemoteUpdatedAt: lastRemoteUpdatedAtRef.current,
          });
          scheduleSync();
        }
        return next;
      });
    },
    [scheduleSync],
  );

  const recordExercise = useCallback(
    (exerciseKey: string, percent: number, answer?: unknown) => {
      update((previous) => applyExerciseResult(previous, exerciseKey, percent, answer));
    },
    [update],
  );

  const recordFlashcard = useCallback(
    (itemKey: string, correct: boolean) => {
      update((previous) => applyFlashcardResult(previous, itemKey, correct));
    },
    [update],
  );

  const favorite = useCallback(
    (key: string) => update((previous) => toggleFavorite(previous, key)),
    [update],
  );

  const difficult = useCallback(
    (key: string) => update((previous) => toggleDifficult(previous, key)),
    [update],
  );

  const reviewVocab = useCallback(
    (key: string, rating: ReviewRating) =>
      update((previous) => scheduleReview(previous, key, rating)),
    [update],
  );

  const setNote = useCallback(
    (key: string, note: string) =>
      update((previous) => applyNote(previous, key, note)),
    [update],
  );

  const setDailyGoal = useCallback(
    (goal: number) => update((previous) => applyDailyGoal(previous, goal)),
    [update],
  );

  const setPlacementLevel = useCallback(
    (level: LevelId) => update((previous) => applyPlacementLevel(previous, level)),
    [update],
  );

  const value = useMemo(
    () => ({
      state,
      recordExercise,
      recordFlashcard,
      toggleFavorite: favorite,
      toggleDifficult: difficult,
      reviewVocab,
      setNote,
      setDailyGoal,
      setPlacementLevel,
      syncStatus,
      syncError,
      lastSyncedAt,
      syncNow,
    }),
    [
      state,
      recordExercise,
      recordFlashcard,
      favorite,
      difficult,
      reviewVocab,
      setNote,
      setDailyGoal,
      setPlacementLevel,
      syncStatus,
      syncError,
      lastSyncedAt,
      syncNow,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used inside ProgressProvider");
  }
  return context;
}
