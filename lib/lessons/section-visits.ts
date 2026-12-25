import { useSyncExternalStore } from "react";

const STORAGE_KEY = "lern-deutsch:lesson-sections:v1";

interface SectionState {
  visited: Record<string, string[]>;
  last: Record<string, string>;
}

const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedState: SectionState | null = null;

function emptyState(): SectionState {
  return { visited: {}, last: {} };
}

function sanitizeState(value: unknown): SectionState {
  if (typeof value !== "object" || value === null) return emptyState();
  const root = value as { visited?: unknown; last?: unknown };
  const visited: Record<string, string[]> = {};
  if (typeof root.visited === "object" && root.visited !== null) {
    for (const [key, entries] of Object.entries(root.visited)) {
      if (!Array.isArray(entries)) continue;
      visited[key] = entries.filter((entry): entry is string => typeof entry === "string");
    }
  }
  const last: Record<string, string> = {};
  if (typeof root.last === "object" && root.last !== null) {
    for (const [key, value] of Object.entries(root.last)) {
      if (typeof value === "string") last[key] = value;
    }
  }
  return { visited, last };
}

function loadState(): SectionState {
  if (typeof window === "undefined") return emptyState();
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return emptyState();
  }
  if (raw === cachedRaw && cachedState) return cachedState;
  cachedRaw = raw;
  if (!raw) {
    cachedState = emptyState();
    return cachedState;
  }
  try {
    cachedState = sanitizeState(JSON.parse(raw));
  } catch {
    cachedState = emptyState();
  }
  return cachedState;
}

function saveState(state: SectionState) {
  cachedState = state;
  cachedRaw = JSON.stringify(state);
  try {
    window.localStorage.setItem(STORAGE_KEY, cachedRaw);
  } catch {
    // Storage can be unavailable in private mode; the in-memory copy still works.
  }
  for (const listener of listeners) listener();
}

export function readLastLessonSection(lessonKey: string): string | null {
  return loadState().last[lessonKey] ?? null;
}

export function recordLessonSectionVisit(
  lessonKey: string,
  sectionId: string,
) {
  if (typeof window === "undefined") return;
  const state = loadState();
  const current = state.visited[lessonKey] ?? [];
  const alreadyVisited = current.includes(sectionId);
  if (alreadyVisited && state.last[lessonKey] === sectionId) return;
  saveState({
    visited: {
      ...state.visited,
      [lessonKey]: alreadyVisited ? current : [...current, sectionId],
    },
    last: { ...state.last, [lessonKey]: sectionId },
  });
}

function subscribe(listener: () => void) {
  if (typeof window === "undefined") return () => {};
  listeners.add(listener);
  const onStorage = () => {
    cachedRaw = null;
    cachedState = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useVisitedSections(lessonKey: string): readonly string[] {
  return useSyncExternalStore(
    subscribe,
    () => loadState().visited[lessonKey] ?? EMPTY,
    () => EMPTY,
  );
}
