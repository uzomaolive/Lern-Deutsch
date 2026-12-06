import { describe, expect, it } from "vitest";
import { repository } from "../../../index";

const unit = repository.getUnit("a1", "wortschatz")!;
const lesson = unit.lessons.find((item) => item.id === "wortschatz-goethe-komplett")!;

describe("Goethe A1 word list completion", () => {
  it("adds the official entries that were missing from the letter lessons", () => {
    expect(lesson).toBeDefined();
    const words = new Set(lesson.vocab.map((item) => item.de));
    for (const word of [
      "der Aufzug",
      "die Bahn",
      "die Briefmarke",
      "der Schalter",
      "die Sehenswürdigkeit",
      "das Praktikum",
      "der Verwandte",
      "die Großeltern",
    ]) {
      expect(words.has(word), word).toBe(true);
    }
  });

  it("practises the new words with several exercise types", () => {
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(8);
    const types = new Set(lesson.exercises.map((exercise) => exercise.type));
    expect(types.has("matching")).toBe(true);
    expect(types.has("fill-blank")).toBe(true);
    expect(types.has("multiple-choice")).toBe(true);
    expect(types.has("listening")).toBe(true);
    expect(types.has("flashcard")).toBe(true);
  });
});
