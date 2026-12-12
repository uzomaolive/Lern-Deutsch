import { describe, expect, it } from "vitest";
import { repository } from "../../../index";

const unit = repository.getUnit("a2", "a2-grammatik")!;

describe("A2 Grammatik Kurs", () => {
  it("adds the Learn German Original A2 grammar sequence", () => {
    expect(unit.lessons).toHaveLength(37);
    const ready = unit.lessons.filter((lesson) => lesson.status === "ready");
    expect(ready.map((lesson) => lesson.id)).toEqual([
      "sich-vorstellen-a2",
      "charaktereigenschaften",
      "adjektivendungen-nominativ",
      "adjektivendungen-akkusativ",
    ]);
    expect(unit.lessons.some((lesson) => lesson.id === "relativsaetze-nominativ")).toBe(true);
    expect(unit.lessons.some((lesson) => lesson.id === "plusquamperfekt")).toBe(true);
  });

  it("gives every ready lesson sections, vocabulary, and practice", () => {
    for (const lesson of unit.lessons.filter((item) => item.status === "ready")) {
      expect(lesson.sections.length, lesson.id).toBeGreaterThanOrEqual(4);
      expect(lesson.vocab.length, lesson.id).toBeGreaterThanOrEqual(10);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(10);
    }
  });

  it("keeps planned lessons as empty shells", () => {
    for (const lesson of unit.lessons.filter((item) => item.status === "planned")) {
      expect(lesson.sections, lesson.id).toEqual([]);
      expect(lesson.vocab, lesson.id).toEqual([]);
      expect(lesson.exercises, lesson.id).toEqual([]);
    }
  });
});
