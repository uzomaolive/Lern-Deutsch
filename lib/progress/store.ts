/**
 * Typed progress state persisted to localStorage behind a small interface.
 * Swapping to accounts and cloud sync later means replacing
 * LocalStorageProgress and the provider wiring, not components.
 */

import type { LevelId } from "@/content/schema";

export interface ExerciseRecord {
  best: number;
  attempts: number;
  /** Last submitted answer payload, restored on revisit. Undefined until answered. */
  answer?: unknown;
}

export interface VocabRecord {
  correct: number;
  known: boolean;
}

export interface ReviewRecord {
  correct: number;
  wrong: number;
  lastReviewed: string | null;
  /** YYYY-MM-DD when this card should be reviewed again. */
  due: string;
  intervalDays: number;
}

export interface DailyActivity {
  exercises: number;
  reviews: number;
}

export interface ProgressState {
  /** Keyed by exercise key: "<lessonKey>:<exerciseId>". */
  exercises: Record<string, ExerciseRecord>;
  /** Keyed by flashcard item key: "<exerciseKey>:<itemIndex>". */
  vocab: Record<string, VocabRecord>;
  /** YYYY-MM-DD in local time. */
  lastActiveDay: string | null;
  streak: number;
  seenFlashcards: string[];
  /** Vocabulary keys saved for quick review. */
  favorites: string[];
  /** Vocabulary keys marked as difficult. */
  difficult: string[];
  /** Spaced review schedule keyed by vocabulary key. */
  review: Record<string, ReviewRecord>;
  /** Personal notes keyed by lesson key or vocabulary key. */
  notes: Record<string, string>;
  /** Daily exercise and vocabulary review goal. */
  dailyGoal: number;
  /** Activity counters keyed by local day key. */
  dailyActivity: Record<string, DailyActivity>;
  /** Saved placement test recommendation. */
  placementLevel: LevelId | null;
}

export function emptyState(): ProgressState {
  return {
    exercises: {},
    vocab: {},
    lastActiveDay: null,
    streak: 0,
    seenFlashcards: [],
    favorites: [],
    difficult: [],
    review: {},
    notes: {},
    dailyGoal: 10,
    dailyActivity: {},
    placementLevel: null,
  };
}

export const STORAGE_KEY = "lern-deutsch:progress:v1";

function toRecord(value: unknown, fallback: () => Record<string, unknown>): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : fallback();
}

function parseExercise(value: unknown): ExerciseRecord {
  const record = toRecord(value, () => ({}));
  const best = Number(record.best);
  const attempts = Number(record.attempts);
  const parsed: ExerciseRecord = {
    best: Number.isFinite(best) && best >= 0 ? best : 0,
    attempts: Number.isFinite(attempts) && attempts >= 0 ? attempts : 0,
  };
  if (record.answer !== undefined) {
    parsed.answer = record.answer;
  }
  return parsed;
}

function parseVocab(value: unknown): VocabRecord {
  const record = toRecord(value, () => ({}));
  const correct = Number(record.correct);
  return {
    correct: Number.isFinite(correct) && correct >= 0 ? correct : 0,
    known: record.known === true,
  };
}

function parseReview(value: unknown): ReviewRecord {
  const record = toRecord(value, () => ({}));
  const correct = Number(record.correct);
  const wrong = Number(record.wrong);
  const intervalDays = Number(record.intervalDays);
  return {
    correct: Number.isFinite(correct) && correct >= 0 ? correct : 0,
    wrong: Number.isFinite(wrong) && wrong >= 0 ? wrong : 0,
    lastReviewed: typeof record.lastReviewed === "string" ? record.lastReviewed : null,
    due: typeof record.due === "string" ? record.due : "1970-01-01",
    intervalDays: Number.isFinite(intervalDays) && intervalDays >= 0 ? intervalDays : 0,
  };
}

function parseStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function parseNotes(value: unknown): Record<string, string> {
  const raw = toRecord(value, () => ({}));
  return Object.fromEntries(
    Object.entries(raw).filter(([, note]) => typeof note === "string") as [string, string][],
  );
}

function parseDailyActivity(value: unknown): Record<string, DailyActivity> {
  const raw = toRecord(value, () => ({}));
  return Object.fromEntries(
    Object.entries(raw).map(([day, entry]) => {
      const record = toRecord(entry, () => ({}));
      const exercises = Number(record.exercises);
      const reviews = Number(record.reviews);
      return [
        day,
        {
          exercises: Number.isFinite(exercises) && exercises >= 0 ? Math.floor(exercises) : 0,
          reviews: Number.isFinite(reviews) && reviews >= 0 ? Math.floor(reviews) : 0,
        },
      ];
    }),
  );
}

export interface ProgressStore {
  load(): ProgressState;
  save(state: ProgressState): void;
}

export function parseProgressState(parsed: unknown): ProgressState {
  const root = toRecord(parsed, () => ({}));
  const exercisesRaw = toRecord(root.exercises, () => ({}));
  const vocabRaw = toRecord(root.vocab, () => ({}));
  const reviewRaw = toRecord(root.review, () => ({}));
  const goal = Number(root.dailyGoal);

  return {
    exercises: Object.fromEntries(
      Object.entries(exercisesRaw).map(([key, value]) => [
        key,
        parseExercise(value),
      ]),
    ),
    vocab: Object.fromEntries(
      Object.entries(vocabRaw).map(([key, value]) => [key, parseVocab(value)]),
    ),
    lastActiveDay:
      typeof root.lastActiveDay === "string" ? root.lastActiveDay : null,
    streak:
      typeof root.streak === "number" && Number.isFinite(root.streak)
        ? Math.max(0, root.streak)
        : 0,
    seenFlashcards: parseStringArray(root.seenFlashcards),
    favorites: parseStringArray(root.favorites),
    difficult: parseStringArray(root.difficult),
    review: Object.fromEntries(
      Object.entries(reviewRaw).map(([key, value]) => [key, parseReview(value)]),
    ),
    notes: parseNotes(root.notes),
    dailyGoal: Number.isFinite(goal) && goal > 0 ? Math.floor(goal) : 10,
    dailyActivity: parseDailyActivity(root.dailyActivity),
    placementLevel:
      root.placementLevel === "a1" || root.placementLevel === "a2"
        ? root.placementLevel
        : null,
  };
}

export class LocalStorageProgress implements ProgressStore {
  constructor(private readonly storageKey: string = STORAGE_KEY) {}

  load(): ProgressState {
    if (typeof window === "undefined") return emptyState();
    const raw = window.localStorage.getItem(this.storageKey);
    if (!raw) return emptyState();

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return emptyState();
    }

    return parseProgressState(parsed);
  }

  save(state: ProgressState): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(this.storageKey, JSON.stringify(state));
  }
}
