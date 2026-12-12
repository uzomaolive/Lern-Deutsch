import { describe, expect, it } from "vitest";
import { repository } from "../../../index";

const unit = repository.getUnit("a2", "beziehungen-und-feste")!;

describe("A2 Beziehungen und Feste", () => {
  it("ships six ready lessons", () => {
    expect(unit.lessons.map((lesson) => lesson.id)).toEqual([
      "feste-und-feiern",
      "einladungen-planen",
      "geschenke",
      "reflexivverben-einfuehrung",
      "nebensaetze-weil",
      "dativverben",
    ]);
    for (const lesson of unit.lessons) {
      expect(lesson.status, lesson.id).toBe("ready");
    }
  });

  it("gives every lesson sections, vocabulary, and at least ten exercises", () => {
    for (const lesson of unit.lessons) {
      expect(lesson.sections.length, lesson.id).toBeGreaterThanOrEqual(4);
      expect(lesson.vocab.length, lesson.id).toBeGreaterThanOrEqual(10);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(10);
    }
  });

  it("covers all seven exercise types across the unit", () => {
    const types = new Set(
      unit.lessons.flatMap((lesson) => lesson.exercises.map((exercise) => exercise.type)),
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

  it("teaches celebrations, invitations, gifts, reflexive verbs, weil, and dative verbs", () => {
    const content = JSON.stringify(unit);
    expect(content).toContain("Weihnachten");
    expect(content).toContain("Einladung");
    expect(content).toContain("Geschenk");
    expect(content).toContain("sich freuen");
    expect(content).toContain("weil");
    expect(content).toContain("Dativ");
  });
});
