import { describe, expect, it } from "vitest";
import { a2VocabularyBatches } from "./a2-batches";

describe("A2 vocabulary test batches", () => {
  it("splits the A2 course vocabulary into batches of 30", () => {
    expect(a2VocabularyBatches.length).toBeGreaterThanOrEqual(10);
    for (const batch of a2VocabularyBatches.slice(0, -1)) {
      expect(batch.questions["en-de"]).toHaveLength(30);
      expect(batch.questions["de-en"]).toHaveLength(30);
    }
  });

  it("builds four unique options with one correct answer", () => {
    for (const batch of a2VocabularyBatches) {
      for (const direction of ["en-de", "de-en"] as const) {
        for (const question of batch.questions[direction]) {
          expect(question.options.length).toBeGreaterThanOrEqual(4);
          expect(new Set(question.options).size).toBe(question.options.length);
          expect(question.options[question.correctIndex]).toBe(question.answer);
        }
      }
    }
  });
});
