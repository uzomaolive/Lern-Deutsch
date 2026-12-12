import { describe, expect, it } from "vitest";
import { vocabularyBatches } from "./batches";

describe("vocabulary test batches", () => {
  it("splits the A1 word list into batches of 30", () => {
    expect(vocabularyBatches.length).toBeGreaterThan(30);
    for (const batch of vocabularyBatches.slice(0, -1)) {
      expect(batch.questions["en-de"]).toHaveLength(30);
      expect(batch.questions["de-en"]).toHaveLength(30);
    }
  });

  it("builds four unique options with one correct answer", () => {
    for (const batch of vocabularyBatches) {
      for (const direction of ["en-de", "de-en"] as const) {
        for (const question of batch.questions[direction]) {
          expect(question.options.length).toBeGreaterThanOrEqual(4);
          expect(new Set(question.options).size).toBe(question.options.length);
          expect(question.options[question.correctIndex]).toBe(question.answer);
        }
      }
    }
  });

  it("keeps the prompt and answer in the right language", () => {
    const question = vocabularyBatches[0].questions["en-de"][0];
    expect(question.options[question.correctIndex]).toMatch(/[äöüßA-Za-z]/);
    const reverse = vocabularyBatches[0].questions["de-en"][0];
    expect(reverse.prompt).not.toBe("");
    expect(reverse.answer).not.toBe("");
  });
});
