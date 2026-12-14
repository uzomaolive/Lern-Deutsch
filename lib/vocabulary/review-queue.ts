import type { ProgressState } from "@/lib/progress/store";
import type { CatalogueWord } from "./catalogue";

export type ReviewMode = "due" | "all" | "favorites" | "difficult" | "a1" | "a2";

export function isDue(state: ProgressState, key: string, day: string): boolean {
  const record = state.review[key];
  if (!record) return true;
  return record.due <= day;
}

export function buildReviewQueue(
  words: readonly CatalogueWord[],
  state: ProgressState,
  mode: ReviewMode,
  day: string,
): CatalogueWord[] {
  return words.filter((word) => {
    if (mode === "favorites") return state.favorites.includes(word.key);
    if (mode === "difficult") return state.difficult.includes(word.key);
    if (mode === "a1") return word.level === "a1";
    if (mode === "a2") return word.level === "a2";
    if (mode === "due") {
      return isDue(state, word.key, day) || state.difficult.includes(word.key);
    }
    return true;
  });
}

export function vocabularyStats(
  words: readonly CatalogueWord[],
  state: ProgressState,
  day: string,
): {
  total: number;
  learned: number;
  due: number;
  favorites: number;
  difficult: number;
} {
  const learnedKeys = new Set<string>();
  for (const [key, record] of Object.entries(state.vocab)) {
    if (record.known) learnedKeys.add(key);
  }
  for (const [key, record] of Object.entries(state.review)) {
    if (record.correct >= 3 && record.intervalDays >= 4) learnedKeys.add(key);
  }
  let learned = 0;
  let due = 0;
  let favorites = 0;
  let difficult = 0;
  for (const word of words) {
    if (learnedKeys.has(word.key)) learned += 1;
    if (isDue(state, word.key, day)) due += 1;
    if (state.favorites.includes(word.key)) favorites += 1;
    if (state.difficult.includes(word.key)) difficult += 1;
  }
  return { total: words.length, learned, due, favorites, difficult };
}
