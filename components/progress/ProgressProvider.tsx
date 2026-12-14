"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { LevelId } from "@/content/schema";
import {
  LocalStorageProgress,
  type ProgressState,
} from "@/lib/progress/store";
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
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => new LocalStorageProgress());
  const [state, setState] = useState<ProgressState>(() => store.load());

  const update = useCallback(
    (change: (previous: ProgressState) => ProgressState) => {
      setState((previous) => {
        const next = change(previous);
        store.save(next);
        return next;
      });
    },
    [store],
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
