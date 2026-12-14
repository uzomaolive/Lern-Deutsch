import { describe, expect, it } from "vitest";
import { evaluateWriting } from "./evaluate";
import type { WritingExercise } from "@/content/schema";

const exercise: WritingExercise = {
  id: "w1",
  type: "writing",
  title: "Freies Schreiben",
  instruction: "Schreiben Sie.",
  prompt: "Sie können nicht zum Kurs kommen. Schreiben Sie eine E-Mail.",
  points: [
    "Sagen Sie, dass Sie nicht kommen können.",
    "Nennen Sie den Grund.",
    "Fragen Sie nach den Hausaufgaben.",
  ],
  modelAnswer:
    "Liebe Frau Berger, leider kann ich am Samstag nicht zum Kurs kommen. Ich muss arbeiten. Können Sie mir die Hausaufgaben schicken? Viele Grüße, Anna",
  wordCount: "circa 30 Wörter",
};

describe("evaluateWriting", () => {
  it("rewards a complete answer with greeting, closing and content points", () => {
    const result = evaluateWriting(
      "Liebe Frau Berger, leider kann ich am Samstag nicht zum Kurs kommen. Ich muss arbeiten. Können Sie mir die Hausaufgaben schicken? Viele Grüße, Anna",
      exercise,
    );
    expect(result.coveredPoints).toEqual([0, 1, 2]);
    expect(result.missingPoints).toHaveLength(0);
    expect(result.issues).toHaveLength(0);
    expect(result.overall).toBeGreaterThanOrEqual(80);
  });

  it("flags missing greeting, closing and short length", () => {
    const result = evaluateWriting("Ich komme nicht.", exercise);
    expect(result.wordCount).toBe(3);
    expect(result.criteria.find((criterion) => criterion.id === "structure")?.score).toBeLessThan(40);
    expect(result.overall).toBeLessThan(50);
  });

  it("detects the Perfekt helper error", () => {
    const result = evaluateWriting(
      "Liebe Frau Berger, ich habe nach Berlin gegangen. Viele Grüße, Anna",
      exercise,
    );
    expect(result.issues.join(" ")).toContain("Bewegungsverben");
  });

  it("recognises A2 letter content points and word target", () => {
    const a2Exercise: WritingExercise = {
      id: "w2",
      type: "writing",
      title: "Halbformeller Brief",
      instruction: "Schreiben Sie einen Brief.",
      prompt: "Sie möchten einen Deutschkurs besuchen. Schreiben Sie an die Sprachschule.",
      points: [
        "Fragen Sie nach dem Kurs und der Uhrzeit.",
        "Nennen Sie den Grund für Ihren Wunsch.",
        "Fragen Sie nach einer Alternative am Abend.",
      ],
      modelAnswer:
        "Sehr geehrte Damen und Herren, ich möchte gern einen Deutschkurs besuchen, weil ich in Deutschland arbeite. Könnten Sie mir bitte die Uhrzeiten mitteilen? Gibt es auch einen Abendkurs? Mit freundlichen Grüßen, Anna Weber",
      wordCount: "circa 60 Wörter",
    };
    const result = evaluateWriting(
      "Sehr geehrte Damen und Herren, ich möchte gern einen Deutschkurs besuchen, weil ich in Deutschland arbeite. Könnten Sie mir bitte die Uhrzeiten mitteilen? Gibt es auch einen Abendkurs als Alternative? Mit freundlichen Grüßen, Anna Weber",
      a2Exercise,
    );
    expect(result.targetWords).toBe(60);
    expect(result.coveredPoints).toEqual([0, 1, 2]);
    expect(result.missingPoints).toHaveLength(0);
    expect(result.overall).toBeGreaterThanOrEqual(70);
  });
});
