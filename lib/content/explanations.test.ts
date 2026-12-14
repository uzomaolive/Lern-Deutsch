import { describe, expect, it } from "vitest";
import {
  resolveExerciseExplanation,
  splitBilingualExplanation,
} from "./explanations";
import type { Exercise } from "@/content/schema";

const fill: Exercise = {
  id: "f1",
  type: "fill-blank",
  title: "Übung",
  instruction: "Ergänzen Sie.",
  sentence: "Ich ___ nach Berlin.",
  translation: "I ___ to Berlin.",
  blanks: [{ answers: ["fahre"], hint: "fahren, ich" }],
  explain: "The subject ich takes fahre.",
};

describe("bilingual explanations", () => {
  it("splits EN and DE markers", () => {
    expect(
      splitBilingualExplanation("EN: Because it is a verb. DE: Weil es ein Verb ist."),
    ).toEqual({ en: "Because it is a verb.", de: "Weil es ein Verb ist." });
  });

  it("keeps authored English and generates a German fallback", () => {
    const resolved = resolveExerciseExplanation(fill, "correct");
    expect(resolved.en).toBe("The subject ich takes fahre.");
    expect(resolved.de).toContain("Richtige Lösungen: 1) fahre");
    expect(resolved.authoredBoth).toBe(false);
  });

  it("generates both languages when an exercise has no explanation", () => {
    const resolved = resolveExerciseExplanation({ ...fill, explain: undefined }, "wrong");
    expect(resolved.en).toContain("Correct answers: 1) fahre");
    expect(resolved.de).toContain("Richtige Lösungen: 1) fahre");
  });

  it("uses authored bilingual fields directly", () => {
    const resolved = resolveExerciseExplanation(
      { ...fill, explainEn: "English reason.", explainDe: "Deutscher Grund." },
      "correct",
    );
    expect(resolved).toMatchObject({
      en: "English reason.",
      de: "Deutscher Grund.",
      authoredBoth: true,
    });
  });

  it("builds listening and writing fallback explanations", () => {
    const listening: Exercise = {
      id: "l1",
      type: "listening",
      title: "Hören",
      instruction: "Was ist richtig?",
      prompt: "Der Zug fährt um acht.",
      options: ["um acht", "um neun"],
      correctIndex: 0,
    };
    expect(resolveExerciseExplanation(listening, "wrong").en).toContain(
      "Der Zug fährt um acht",
    );
    const writing: Exercise = {
      id: "w1",
      type: "writing",
      title: "Schreiben",
      instruction: "Schreiben Sie.",
      prompt: "Schreiben Sie eine SMS.",
      points: ["Grund nennen", "Termin fragen"],
      modelAnswer: "Hallo, ich kann nicht kommen. Passt es morgen?",
    };
    expect(resolveExerciseExplanation(writing, "correct").de).toContain("Grund nennen");
  });
});
