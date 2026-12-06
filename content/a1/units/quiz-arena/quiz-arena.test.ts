import { describe, expect, it } from "vitest";
import { repository } from "../../../index";

const unit = repository.getUnit("a1", "quiz-arena")!;

describe("A1 Quiz Arena", () => {
  it("ships seven quiz lessons", () => {
    expect(unit.lessons.map((lesson) => lesson.id)).toEqual([
      "quiz-begruessungen",
      "quiz-uhrzeit",
      "quiz-satzbau",
      "quiz-lesen",
      "quiz-hoeren",
      "quiz-schreiben",
      "quiz-sprechen",
    ]);
  });

  it("gives every quiz enough practice and feedback fields", () => {
    for (const lesson of unit.lessons) {
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(12);
      expect(lesson.vocab.length, lesson.id).toBeGreaterThanOrEqual(8);
      for (const exercise of lesson.exercises) {
        expect(exercise.instruction.trim().length, `${lesson.id}:${exercise.id}`).toBeGreaterThan(0);
      }
    }
  });

  it("covers the requested time, greeting, and sentence topics", () => {
    const greetings = unit.lessons.find((lesson) => lesson.id === "quiz-begruessungen")!;
    const time = unit.lessons.find((lesson) => lesson.id === "quiz-uhrzeit")!;
    const sentences = unit.lessons.find((lesson) => lesson.id === "quiz-satzbau")!;
    expect(JSON.stringify(greetings)).toContain("Moin");
    expect(JSON.stringify(time)).toContain("halb acht");
    expect(JSON.stringify(sentences)).toContain("Inversion");
  });
});
