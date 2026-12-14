import { describe, expect, it } from "vitest";
import { sentenceStages } from "./sentence-construction";

const CORE_EXAMPLES = [
  "Ich lerne.",
  "Ich lerne heute Deutsch.",
  "Heute lerne ich Deutsch.",
  "Ich kann Deutsch lernen.",
];

const DASH_PATTERN = /[\u2013\u2014]/;

describe("sentence construction content", () => {
  it("has eight progressive stages with unique ids", () => {
    expect(sentenceStages).toHaveLength(8);
    expect(sentenceStages.map((stage) => stage.id)).toEqual([
      "subject-verb",
      "time-and-object",
      "vorfeld-inversion",
      "negation",
      "modal-bracket",
      "perfekt-bracket",
      "subordinate-clauses",
      "questions-imperatives",
    ]);
    expect(new Set(sentenceStages.map((stage) => stage.id)).size).toBe(8);
  });

  it("explains every stage in English and German", () => {
    for (const stage of sentenceStages) {
      expect(stage.title.trim().length, stage.id).toBeGreaterThan(0);
      expect(stage.titleDe.trim().length, stage.id).toBeGreaterThan(0);
      expect(stage.formula.trim().length, stage.id).toBeGreaterThan(0);
      expect(stage.goal.en.trim().length, stage.id).toBeGreaterThan(0);
      expect(stage.goal.de.trim().length, stage.id).toBeGreaterThan(0);
      expect(stage.explanationEn.trim().length, stage.id).toBeGreaterThan(0);
      expect(stage.explanationDe.trim().length, stage.id).toBeGreaterThan(0);
    }
  });

  it("gives every stage three or four complete examples with bilingual breakdowns", () => {
    for (const stage of sentenceStages) {
      expect(stage.examples.length, stage.id).toBeGreaterThanOrEqual(3);
      expect(stage.examples.length, stage.id).toBeLessThanOrEqual(4);
      for (const example of stage.examples) {
        expect(example.de.trim().length, `${stage.id}: de`).toBeGreaterThan(0);
        expect(example.en.trim().length, `${stage.id}: en`).toBeGreaterThan(0);
        expect(example.whyEn.trim().length, `${stage.id}: whyEn`).toBeGreaterThan(0);
        expect(example.whyDe.trim().length, `${stage.id}: whyDe`).toBeGreaterThan(0);
        expect(example.breakdown.length, example.de).toBeGreaterThanOrEqual(2);
        expect(example.de, example.de).toMatch(/[.!?]$/);
        for (const part of example.breakdown) {
          expect(part.text.trim().length, example.de).toBeGreaterThan(0);
          expect(part.roleEn.trim().length, example.de).toBeGreaterThan(0);
          expect(part.roleDe.trim().length, example.de).toBeGreaterThan(0);
          expect(part.detailEn.trim().length, example.de).toBeGreaterThan(0);
          expect(part.detailDe.trim().length, example.de).toBeGreaterThan(0);
          expect(example.de).toContain(part.text);
        }
      }
    }
  });

  it("has three practice sentences per stage with unique chunks and unique ids", () => {
    const practiceIds = new Set<string>();
    for (const stage of sentenceStages) {
      expect(stage.practice.length, stage.id).toBe(3);
      for (const practice of stage.practice) {
        expect(practiceIds.has(practice.id), practice.id).toBe(false);
        practiceIds.add(practice.id);
        expect(practice.chunks.length, practice.id).toBeGreaterThanOrEqual(2);
        expect(new Set(practice.chunks).size, practice.id).toBe(practice.chunks.length);
        expect(practice.chunks.join(" "), practice.id).toMatch(/[.!?]$/);
        expect(practice.translation.trim().length, practice.id).toBeGreaterThan(0);
        expect(practice.explanationEn.trim().length, practice.id).toBeGreaterThan(0);
        expect(practice.explanationDe.trim().length, practice.id).toBeGreaterThan(0);
        expect(practice.hint.trim().length, practice.id).toBeGreaterThan(0);
      }
    }
  });

  it("includes the four core motivating sentence patterns as examples", () => {
    const exampleSentences = sentenceStages.flatMap((stage) =>
      stage.examples.map((example) => example.de),
    );
    for (const core of CORE_EXAMPLES) {
      expect(exampleSentences, core).toContain(core);
    }
  });

  it("uses no em dashes or en dashes anywhere in the content", () => {
    expect(JSON.stringify(sentenceStages)).not.toMatch(DASH_PATTERN);
  });
});
