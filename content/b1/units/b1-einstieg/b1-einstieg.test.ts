import { describe, expect, it } from "vitest";
import { repository } from "../../../index";

const unit = repository.getUnit("b1", "b1-einstieg")!;

describe("B1 Einstieg unit", () => {
  it("ships the six pilot lessons as ready lessons", () => {
    expect(unit).toBeDefined();
    expect(unit.lessons.map((lesson) => lesson.id)).toEqual([
      "wiederholung-zeiten-und-strukturen",
      "alltag-und-gewohnheiten",
      "meinungen-aeussern",
      "vergleichen-und-bewerten",
      "gespraeche-fuehren",
      "lernziele-und-plan",
    ]);
    for (const lesson of unit.lessons) {
      expect(lesson.status, lesson.id).toBe("ready");
    }
  });

  it("meets the B1 unit quality floor", () => {
    for (const lesson of unit.lessons) {
      expect(lesson.sections.length, lesson.id).toBeGreaterThanOrEqual(6);
      expect(lesson.vocab.length, lesson.id).toBeGreaterThanOrEqual(18);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(12);
      expect(lesson.vocabMeta, lesson.id).toBeDefined();
      expect(Object.keys(lesson.vocabMeta ?? {}).length, lesson.id).toBeGreaterThanOrEqual(4);
      for (const item of lesson.vocab) {
        expect(item.audio, `${lesson.id}:${item.id}`).toBe(true);
      }
    }
  });

  it("covers all seven exercise types across the unit", () => {
    const types = new Set(
      unit.lessons.flatMap((lesson) =>
        lesson.exercises.map((exercise) => exercise.type),
      ),
    );
    for (const type of [
      "multiple-choice",
      "fill-blank",
      "matching",
      "word-order",
      "flashcard",
      "listening",
      "writing",
    ]) {
      expect(types.has(type as never), type).toBe(true);
    }
  });

  it("teaches the mapped B1 bridge topics", () => {
    const content = JSON.stringify(unit);
    expect(content).toContain("Perfekt");
    expect(content).toContain("Meinung");
    expect(content).toContain("Vergleich");
    expect(content).toContain("Gespräch");
    expect(content).toContain("Lernplan");
  });
});
