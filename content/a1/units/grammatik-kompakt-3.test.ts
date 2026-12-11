import { describe, expect, it } from "vitest";
import { repository } from "../../index";
import type { Lesson } from "../../schema";

const unit = repository.getUnit("a1", "grammatik-kompakt-3")!;
const lessons: Lesson[] = unit.lessons;

describe("Grammatik Kompakt 3", () => {
  it("covers the A1 grammar gaps and the sentence workshop", () => {
    expect(lessons.map((lesson) => lesson.id)).toEqual([
      "pronomen-und-konjugation",
      "satzbau-verbposition",
      "ja-nein-fragen-vertieft",
      "reflexive-verben-a1",
      "was-fuer-ein",
      "verben-mit-praepositionen",
      "dieser-diese-dieses",
      "nomen-aus-verben",
    ]);
  });

  it("gives every lesson sections, vocabulary, and at least eight exercises", () => {
    for (const lesson of lessons) {
      expect(lesson.sections.length, lesson.id).toBeGreaterThanOrEqual(4);
      expect(lesson.vocab.length, lesson.id).toBeGreaterThanOrEqual(8);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(8);
    }
  });

  it("trains each item with more than one exercise type", () => {
    for (const lesson of lessons) {
      const types = new Set(lesson.exercises.map((exercise) => exercise.type));
      expect(types.size, lesson.id).toBeGreaterThanOrEqual(3);
    }
  });
});
