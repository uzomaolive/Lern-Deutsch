import { describe, expect, it } from "vitest";
import { placementQuestions } from "@/content/placement";
import {
  A1_FUNDAMENTALS_MIN_PERCENT,
  A1_READY_MIN_PERCENT,
  A2_READY_MIN_CORRECT,
  TOTAL_MIN_PERCENT,
  countPlacementQuestions,
  scorePlacement,
  type PlacementAnswers,
} from "./score";

function answersWith(
  level: "a1" | "a2",
  correctCount: number,
): PlacementAnswers {
  const answers: PlacementAnswers = {};
  let remaining = correctCount;
  for (const question of placementQuestions) {
    if (question.level !== level) continue;
    if (remaining > 0) {
      answers[question.id] = question.correctIndex;
      remaining -= 1;
    } else {
      answers[question.id] =
        (question.correctIndex + 1) % question.options.length;
    }
  }
  return answers;
}

function answersFor(a1Correct: number, a2Correct: number): PlacementAnswers {
  return {
    ...answersWith("a1", a1Correct),
    ...answersWith("a2", a2Correct),
  };
}

describe("placement question content", () => {
  it("has 24 questions split across A1 and A2", () => {
    expect(placementQuestions).toHaveLength(24);
    expect(countPlacementQuestions()).toBe(24);
    expect(countPlacementQuestions("a1")).toBe(14);
    expect(countPlacementQuestions("a2")).toBe(10);
  });

  it("uses unique kebab-case ASCII ids", () => {
    const ids = placementQuestions.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it("keeps every question valid and complete", () => {
    for (const question of placementQuestions) {
      expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
      expect(
        question.options.length,
        question.id,
      ).toBeGreaterThanOrEqual(3);
      expect(question.options.length, question.id).toBeLessThanOrEqual(4);
      expect(new Set(question.options).size, question.id).toBe(
        question.options.length,
      );
      expect(question.correctIndex, question.id).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex, question.id).toBeLessThan(
        question.options.length,
      );
      expect(question.explanationEn.trim().length, question.id).toBeGreaterThan(
        40,
      );
      expect(question.explanationDe.trim().length, question.id).toBeGreaterThan(
        40,
      );
    }
  });

  it("covers grammar, vocabulary, and reading at both levels", () => {
    for (const level of ["a1", "a2"] as const) {
      const skills = new Set(
        placementQuestions
          .filter((question) => question.level === level)
          .map((question) => question.skill),
      );
      expect(skills).toEqual(new Set(["grammar", "vocabulary", "reading"]));
    }
  });

  it("contains no em dashes or en dashes", () => {
    for (const question of placementQuestions) {
      const texts = [
        question.id,
        question.prompt,
        ...question.options,
        question.explanationEn,
        question.explanationDe,
      ];
      for (const text of texts) {
        expect(text, question.id).not.toMatch(/[\u2013\u2014]/);
      }
    }
  });
});

describe("scorePlacement", () => {
  it("handles empty answers without crashing", () => {
    const result = scorePlacement({});
    expect(result.answered).toBe(0);
    expect(result.totalCorrect).toBe(0);
    expect(result.totalQuestions).toBe(24);
    expect(result.totalPercent).toBe(0);
    expect(result.a1).toEqual({ correct: 0, total: 14, percent: 0 });
    expect(result.a2).toEqual({ correct: 0, total: 10, percent: 0 });
    expect(result.recommendation).toBe("a1");
  });

  it("computes per-level counts and the total percentage", () => {
    const result = scorePlacement(answersFor(12, 5));
    expect(result.a1).toEqual({ correct: 12, total: 14, percent: 86 });
    expect(result.a2).toEqual({ correct: 5, total: 10, percent: 50 });
    expect(result.totalCorrect).toBe(17);
    expect(result.totalPercent).toBe(71);
    expect(result.answered).toBe(24);
    expect(result.recommendation).toBe("a2");
  });

  it("ignores unknown question ids and out-of-range answers", () => {
    const first = placementQuestions[0];
    const result = scorePlacement({
      unknown: 0,
      [first.id]: first.options.length,
    });
    expect(result.answered).toBe(0);
    expect(result.totalCorrect).toBe(0);
    expect(result.recommendation).toBe("a1");
  });

  it("recommends A1 when A1 fundamentals are weak", () => {
    const result = scorePlacement(answersFor(8, 10));
    expect(result.a1.percent).toBeLessThan(A1_FUNDAMENTALS_MIN_PERCENT);
    expect(result.recommendation).toBe("a1");
  });

  it("recommends A1 when the total score is low", () => {
    const result = scorePlacement(answersFor(9, 0));
    expect(result.totalPercent).toBeLessThan(TOTAL_MIN_PERCENT);
    expect(result.recommendation).toBe("a1");
  });

  it("recommends A1 when A1 is below the ready threshold", () => {
    const result = scorePlacement(answersFor(11, 10));
    expect(result.a1.percent).toBeLessThan(A1_READY_MIN_PERCENT);
    expect(result.recommendation).toBe("a1");
  });

  it("recommends A1 when A1 is strong but A2 correct is too low", () => {
    const result = scorePlacement(answersFor(12, A2_READY_MIN_CORRECT - 1));
    expect(result.a1.percent).toBeGreaterThanOrEqual(A1_READY_MIN_PERCENT);
    expect(result.a2.correct).toBeLessThan(A2_READY_MIN_CORRECT);
    expect(result.recommendation).toBe("a1");
  });

  it("recommends A2 at the minimum ready threshold", () => {
    const result = scorePlacement(answersFor(12, A2_READY_MIN_CORRECT));
    expect(result.a1.percent).toBeGreaterThanOrEqual(A1_READY_MIN_PERCENT);
    expect(result.a2.correct).toBe(A2_READY_MIN_CORRECT);
    expect(result.recommendation).toBe("a2");
  });

  it("recommends A2 for a perfect score", () => {
    const result = scorePlacement(answersFor(14, 10));
    expect(result.totalPercent).toBe(100);
    expect(result.a1.percent).toBe(100);
    expect(result.a2.percent).toBe(100);
    expect(result.recommendation).toBe("a2");
  });
});
