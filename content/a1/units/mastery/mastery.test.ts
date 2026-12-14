import { describe, expect, it } from "vitest";
import { repository } from "../../../index";

const unit = repository.getUnit("a1", "a1-meisterklasse")!;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

describe("A1 Meisterklasse", () => {
  it("ships six comprehensive mastery lessons", () => {
    expect(unit.lessons).toHaveLength(6);
    expect(unit.lessons.map((lesson) => lesson.id)).toEqual([
      "verbkonjugation-meister",
      "artikel-und-faelle",
      "adjektivendungen-meister",
      "praepositionen-meister",
      "satzbau-meister",
      "aussprache-und-datum",
    ]);
    for (const lesson of unit.lessons) {
      expect(lesson.status).toBe("ready");
      expect(lesson.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson.vocab.length).toBeGreaterThanOrEqual(10);
      expect(lesson.exercises.length).toBe(16);
    }
  });

  it("keeps ids, exercise shapes, and bilingual explanations valid", () => {
    for (const lesson of unit.lessons) {
      expect(lesson.id).toMatch(SLUG);
      for (const item of lesson.vocab) expect(item.id).toMatch(SLUG);
      for (const exercise of lesson.exercises) {
        expect(exercise.id).toMatch(SLUG);
        if (exercise.type === "word-order") {
          expect(new Set(exercise.chunks).size).toBe(exercise.chunks.length);
        }
        if (exercise.type === "fill-blank") {
          expect(exercise.sentence.match(/___/g)?.length ?? 0).toBe(
            exercise.blanks.length,
          );
        }
        if (
          exercise.type === "multiple-choice" ||
          exercise.type === "fill-blank" ||
          exercise.type === "word-order" ||
          exercise.type === "listening" ||
          exercise.type === "writing"
        ) {
          expect(exercise.explain, exercise.id).toContain("EN:");
          expect(exercise.explain, exercise.id).toContain("DE:");
        }
      }
    }
  });

  it("does not use em or en dashes", () => {
    expect(JSON.stringify(unit)).not.toMatch(/[–—]/);
  });
});
