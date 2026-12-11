import { describe, expect, it } from "vitest";
import { repository } from "../../../index";

const unit = repository.getUnit("a1", "feinschliff")!;

describe("A1 Feinschliff", () => {
  it("adds the last eight structure lessons", () => {
    expect(unit.lessons.map((lesson) => lesson.id)).toEqual([
      "satzanalyse",
      "adjektive-und-menschen",
      "war-und-hatte",
      "wissen-kennen-werden",
      "vergleichen-und-mengen",
      "aussprache-und-intonation",
      "schreiben-und-grossschreibung",
      "sondern-und-besitz",
    ]);
  });

  it("gives every lesson sections, vocabulary, and at least ten exercises", () => {
    for (const lesson of unit.lessons) {
      expect(lesson.sections.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.vocab.length, lesson.id).toBeGreaterThanOrEqual(8);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(10);
    }
  });

  it("covers the gaps found in the audit", () => {
    const content = JSON.stringify(unit);
    expect(content).toContain("wissen");
    expect(content).toContain("werden");
    expect(content).toContain("größer");
    expect(content).toContain("Intonation");
    expect(content).toContain("Großschreibung");
    expect(content).toContain("sondern");
    expect(content).toContain("Satzanalyse");
    expect(content).toContain("Akkusativobjekt");
    expect(content).toContain("war");
    expect(content).toContain("hatte");
  });
});
