import { describe, expect, it } from "vitest";
import { evaluateSpeaking } from "./evaluate";

const checklist = [
  "Mein Name ist",
  "Ich komme aus",
  "Ich wohne in",
  "Mein Hobby ist",
];

describe("evaluateSpeaking", () => {
  it("scores a full answer with all checklist items", () => {
    const result = evaluateSpeaking(
      "Mein Name ist Anna. Ich komme aus Polen. Ich wohne in Berlin. Mein Hobby ist Lesen.",
      60,
      checklist,
    );
    expect(result.coveredItems).toHaveLength(4);
    expect(result.missedItems).toHaveLength(0);
    expect(result.criteria.find((criterion) => criterion.id === "task")?.score).toBe(100);
    expect(result.overall).toBeGreaterThanOrEqual(70);
  });

  it("scores an empty transcript at zero", () => {
    const result = evaluateSpeaking("", 60, checklist);
    expect(result.wordCount).toBe(0);
    expect(result.overall).toBe(0);
    expect(result.improvements.length).toBeGreaterThan(0);
  });

  it("penalizes a very slow answer", () => {
    const result = evaluateSpeaking("Mein Name ist Anna.", 60, checklist);
    expect(result.wordsPerMinute).toBe(4);
    expect(result.criteria.find((criterion) => criterion.id === "fluency")?.score).toBeLessThan(20);
  });
});
