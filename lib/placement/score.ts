/**
 * Placement test scoring rules. Pure functions shared by the quiz UI and tests.
 */

import { placementQuestions } from "@/content/placement";
import type { LevelId } from "@/content/schema";
import { percentCorrect } from "@/lib/progress/scoring";

export type PlacementAnswers = Record<string, number | null | undefined>;

export interface PlacementLevelBreakdown {
  correct: number;
  total: number;
  percent: number;
}

export interface PlacementResult {
  totalCorrect: number;
  totalQuestions: number;
  totalPercent: number;
  answered: number;
  a1: PlacementLevelBreakdown;
  a2: PlacementLevelBreakdown;
  recommendation: LevelId;
}

/** Below this A1 percentage, the learner should review A1 fundamentals. */
export const A1_FUNDAMENTALS_MIN_PERCENT = 60;
/** A1 score needed before A2 is recommended. */
export const A1_READY_MIN_PERCENT = 80;
/** Minimum number of correct A2 answers before A2 is recommended. */
export const A2_READY_MIN_CORRECT = 3;
/** Overall score floor; a low total always points back to A1. */
export const TOTAL_MIN_PERCENT = 50;

/** Total placement questions, or only those for one level when a level is given. */
export function countPlacementQuestions(level?: LevelId): number {
  if (!level) return placementQuestions.length;
  return placementQuestions.filter((question) => question.level === level)
    .length;
}

export function recommendPlacement(input: {
  a1Percent: number;
  a2Correct: number;
  totalPercent: number;
}): LevelId {
  if (input.totalPercent < TOTAL_MIN_PERCENT) return "a1";
  if (input.a1Percent < A1_FUNDAMENTALS_MIN_PERCENT) return "a1";
  if (
    input.a1Percent >= A1_READY_MIN_PERCENT &&
    input.a2Correct >= A2_READY_MIN_CORRECT
  ) {
    return "a2";
  }
  return "a1";
}

export function scorePlacement(answers: PlacementAnswers): PlacementResult {
  const totals: Record<LevelId, number> = { a1: 0, a2: 0, b1: 0, b2: 0 };
  const correct: Record<LevelId, number> = { a1: 0, a2: 0, b1: 0, b2: 0 };
  let answered = 0;

  for (const question of placementQuestions) {
    totals[question.level] += 1;
    const answer = answers[question.id];
    if (
      typeof answer === "number" &&
      Number.isInteger(answer) &&
      answer >= 0 &&
      answer < question.options.length
    ) {
      answered += 1;
      if (answer === question.correctIndex) {
        correct[question.level] += 1;
      }
    }
  }

  const totalQuestions = placementQuestions.length;
  const totalCorrect = Object.values(correct).reduce((sum, value) => sum + value, 0);
  const totalPercent = percentCorrect(totalCorrect, totalQuestions);
  const a1: PlacementLevelBreakdown = {
    correct: correct.a1,
    total: totals.a1,
    percent: percentCorrect(correct.a1, totals.a1),
  };
  const a2: PlacementLevelBreakdown = {
    correct: correct.a2,
    total: totals.a2,
    percent: percentCorrect(correct.a2, totals.a2),
  };

  const recommendation = recommendPlacement({
    a1Percent: a1.percent,
    a2Correct: a2.correct,
    totalPercent,
  });

  return {
    totalCorrect,
    totalQuestions,
    totalPercent,
    answered,
    a1,
    a2,
    recommendation,
  };
}
