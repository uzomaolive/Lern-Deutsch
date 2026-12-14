import type { LevelId } from "@/content/schema";
import type { ProgressState, ReviewRecord } from "./store";
import { nextStreak, todayKey } from "./streak";
import { EXERCISE_COMPLETED_THRESHOLD } from "./scoring";

export type ReviewRating = "again" | "hard" | "good" | "easy";

function addDays(dayKey: string, days: number): string {
  const date = new Date(`${dayKey}T12:00:00`);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function stampActivity(state: ProgressState): ProgressState {
  const today = todayKey();
  return {
    ...state,
    lastActiveDay: today,
    streak: nextStreak(state.lastActiveDay, today, state.streak),
  };
}

function bumpDaily(
  state: ProgressState,
  field: "exercises" | "reviews",
): ProgressState {
  const today = todayKey();
  const current = state.dailyActivity[today] ?? { exercises: 0, reviews: 0 };
  return {
    ...state,
    dailyActivity: {
      ...state.dailyActivity,
      [today]: { ...current, [field]: current[field] + 1 },
    },
  };
}

export function recordExercise(
  state: ProgressState,
  exerciseKey: string,
  percent: number,
  answer?: unknown,
): ProgressState {
  const previous = state.exercises[exerciseKey];
  const next = stampActivity({
    ...state,
    exercises: {
      ...state.exercises,
      [exerciseKey]: {
        best: Math.max(previous?.best ?? 0, percent),
        attempts: (previous?.attempts ?? 0) + 1,
        ...(answer !== undefined ? { answer } : {}),
      },
    },
  });
  return bumpDaily(next, "exercises");
}

export function recordFlashcard(
  state: ProgressState,
  itemKey: string,
  correct: boolean,
): ProgressState {
  const previous = state.vocab[itemKey];
  const totalCorrect = (previous?.correct ?? 0) + (correct ? 1 : 0);
  const seen = state.seenFlashcards.includes(itemKey)
    ? state.seenFlashcards
    : [...state.seenFlashcards, itemKey];
  return stampActivity({
    ...state,
    vocab: {
      ...state.vocab,
      [itemKey]: {
        correct: totalCorrect,
        known: (previous?.known ?? false) || totalCorrect >= 3,
      },
    },
    seenFlashcards: seen,
  });
}

export function toggleFavorite(state: ProgressState, key: string): ProgressState {
  const exists = state.favorites.includes(key);
  return {
    ...state,
    favorites: exists
      ? state.favorites.filter((item) => item !== key)
      : [...state.favorites, key],
  };
}

export function toggleDifficult(state: ProgressState, key: string): ProgressState {
  const exists = state.difficult.includes(key);
  return {
    ...state,
    difficult: exists
      ? state.difficult.filter((item) => item !== key)
      : [...state.difficult, key],
  };
}

export function scheduleReview(
  state: ProgressState,
  key: string,
  rating: ReviewRating,
  day = todayKey(),
): ProgressState {
  const previous: ReviewRecord =
    state.review[key] ?? {
      correct: 0,
      wrong: 0,
      lastReviewed: null,
      due: day,
      intervalDays: 0,
    };

  let intervalDays = previous.intervalDays;
  let correct = previous.correct;
  let wrong = previous.wrong;

  if (rating === "again") {
    intervalDays = 0;
    wrong += 1;
  } else if (rating === "hard") {
    intervalDays = Math.max(1, Math.round(intervalDays * 1.2) || 1);
    correct += 1;
  } else if (rating === "good") {
    intervalDays = intervalDays === 0 ? 1 : Math.max(1, Math.round(intervalDays * 2));
    correct += 1;
  } else {
    intervalDays = intervalDays === 0 ? 2 : Math.max(2, Math.round(intervalDays * 3));
    correct += 1;
  }

  const nextReview: ReviewRecord = {
    correct,
    wrong,
    lastReviewed: day,
    due: addDays(day, intervalDays),
    intervalDays,
  };
  const next = stampActivity({
    ...state,
    review: { ...state.review, [key]: nextReview },
  });
  return bumpDaily(next, "reviews");
}

export function setNote(state: ProgressState, key: string, note: string): ProgressState {
  const trimmed = note.trim();
  const notes = { ...state.notes };
  if (trimmed.length === 0) {
    delete notes[key];
  } else {
    notes[key] = note;
  }
  return { ...state, notes };
}

export function setDailyGoal(state: ProgressState, goal: number): ProgressState {
  const safe = Number.isFinite(goal) && goal > 0 ? Math.min(200, Math.floor(goal)) : 10;
  return { ...state, dailyGoal: safe };
}

export function setPlacementLevel(
  state: ProgressState,
  level: LevelId,
): ProgressState {
  return { ...state, placementLevel: level };
}

/** A lesson is complete when every one of its exercises reached the threshold. */
export function isLessonCompleted(
  state: ProgressState,
  exerciseKeys: readonly string[],
): boolean {
  return (
    exerciseKeys.length > 0 &&
    exerciseKeys.every(
      (key) => (state.exercises[key]?.best ?? 0) >= EXERCISE_COMPLETED_THRESHOLD,
    )
  );
}
