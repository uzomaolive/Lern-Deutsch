import type { Exercise } from "@/content/schema";
import type { ProgressState } from "@/lib/progress/store";
import { EXERCISE_COMPLETED_THRESHOLD } from "@/lib/progress/scoring";

export interface LessonSummaryExercise {
  key: string;
  title: string;
  type: Exercise["type"];
}

export interface LessonSummaryInput {
  exerciseItems: readonly LessonSummaryExercise[];
  flashcardKeys: readonly string[];
  visitedSectionIds: readonly string[];
  totalSections: number;
}

export interface WeakExerciseSummary {
  key: string;
  title: string;
  best: number;
}

export interface LessonSummaryMetrics {
  sectionsViewed: number;
  sectionsTotal: number;
  exercisesAttempted: number;
  exercisesCorrect: number;
  exercisesTotal: number;
  accuracyPercent: number;
  vocabularyPractised: number;
  vocabularyMastered: number;
  vocabularyTotal: number;
  weakExercises: WeakExerciseSummary[];
  completed: boolean;
}

export function computeLessonSummary(
  input: LessonSummaryInput,
  state: Pick<ProgressState, "exercises" | "vocab" | "seenFlashcards">,
): LessonSummaryMetrics {
  const attemptedRecords = input.exerciseItems
    .map((item) => ({ item, record: state.exercises[item.key] }))
    .filter(
      (entry): entry is { item: LessonSummaryExercise; record: NonNullable<typeof entry.record> } =>
        entry.record !== undefined,
    );

  const exercisesAttempted = attemptedRecords.length;
  const exercisesCorrect = attemptedRecords.filter(
    ({ record }) => record.best >= EXERCISE_COMPLETED_THRESHOLD,
  ).length;
  const accuracyPercent =
    exercisesAttempted === 0
      ? 0
      : Math.round(
          attemptedRecords.reduce((sum, { record }) => sum + record.best, 0) /
            exercisesAttempted,
        );

  const weakExercises = attemptedRecords
    .filter(({ record }) => record.best < 80)
    .map(({ item, record }) => ({
      key: item.key,
      title: item.title,
      best: record.best,
    }))
    .sort((a, b) => a.best - b.best);

  const uniqueFlashcards = [...new Set(input.flashcardKeys)];
  const seen = new Set(state.seenFlashcards);
  const vocabularyPractised = uniqueFlashcards.filter(
    (key) => state.vocab[key] !== undefined || seen.has(key),
  ).length;
  const vocabularyMastered = uniqueFlashcards.filter(
    (key) => state.vocab[key]?.known === true,
  ).length;

  const exercisesTotal = input.exerciseItems.length;
  const completed =
    exercisesTotal > 0 &&
    input.exerciseItems.every(
      (item) =>
        (state.exercises[item.key]?.best ?? 0) >= EXERCISE_COMPLETED_THRESHOLD,
    );

  return {
    sectionsViewed: Math.min(
      new Set(input.visitedSectionIds).size,
      input.totalSections,
    ),
    sectionsTotal: input.totalSections,
    exercisesAttempted,
    exercisesCorrect,
    exercisesTotal,
    accuracyPercent,
    vocabularyPractised,
    vocabularyMastered,
    vocabularyTotal: uniqueFlashcards.length,
    weakExercises,
    completed,
  };
}
