import { describe, expect, it } from "vitest";
import type { LessonSummaryExercise } from "./summary";
import { computeLessonSummary } from "./summary";

const exerciseItems: LessonSummaryExercise[] = [
  { key: "a1/u1/l1:e1", title: "Greeting", type: "multiple-choice" },
  { key: "a1/u1/l1:e2", title: "Farewell", type: "fill-blank" },
];

describe("computeLessonSummary", () => {
  it("summarises progress without marking an untouched lesson complete", () => {
    const summary = computeLessonSummary(
      {
        exerciseItems,
        flashcardKeys: ["a1/u1/l1:flash:0", "a1/u1/l1:flash:1"],
        visitedSectionIds: ["section-1"],
        totalSections: 3,
      },
      { exercises: {}, vocab: {}, seenFlashcards: [] },
    );

    expect(summary).toMatchObject({
      sectionsViewed: 1,
      sectionsTotal: 3,
      exercisesAttempted: 0,
      exercisesCorrect: 0,
      exercisesTotal: 2,
      accuracyPercent: 0,
      completed: false,
    });
  });

  it("reports accuracy, weak exercises, flashcards, and completion after practice", () => {
    const summary = computeLessonSummary(
      {
        exerciseItems,
        flashcardKeys: ["a1/u1/l1:flash:0", "a1/u1/l1:flash:1"],
        visitedSectionIds: ["section-1", "section-2"],
        totalSections: 2,
      },
      {
        exercises: {
          "a1/u1/l1:e1": { best: 100, attempts: 1 },
          "a1/u1/l1:e2": { best: 40, attempts: 2 },
        },
        vocab: {
          "a1/u1/l1:flash:0": { correct: 3, known: true },
          "a1/u1/l1:flash:1": { correct: 1, known: false },
        },
        seenFlashcards: ["a1/u1/l1:flash:0", "a1/u1/l1:flash:1"],
      },
    );

    expect(summary).toMatchObject({
      sectionsViewed: 2,
      exercisesAttempted: 2,
      exercisesCorrect: 1,
      accuracyPercent: 70,
      vocabularyPractised: 2,
      vocabularyMastered: 1,
      vocabularyTotal: 2,
      completed: false,
    });
    expect(summary.weakExercises).toEqual([
      { key: "a1/u1/l1:e2", title: "Farewell", best: 40 },
    ]);
  });

  it("marks the lesson complete only when every exercise is completed", () => {
    const summary = computeLessonSummary(
      {
        exerciseItems,
        flashcardKeys: [],
        visitedSectionIds: ["section-1"],
        totalSections: 1,
      },
      {
        exercises: {
          "a1/u1/l1:e1": { best: 80, attempts: 1 },
          "a1/u1/l1:e2": { best: 60, attempts: 1 },
        },
        vocab: {},
        seenFlashcards: [],
      },
    );

    expect(summary.completed).toBe(true);
    expect(summary.weakExercises).toEqual([
      { key: "a1/u1/l1:e2", title: "Farewell", best: 60 },
    ]);
  });
});
