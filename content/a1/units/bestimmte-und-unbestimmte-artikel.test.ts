import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { artikel } from "./bestimmte-und-unbestimmte-artikel";

describe("Bestimmte und unbestimmte Artikel mastery lesson", () => {
  it("keeps the lesson identity and stays comprehensive", () => {
    expect(artikel.id).toBe("artikel");
    expect(artikel.title).toBe("Bestimmte und unbestimmte Artikel");
    expect(artikel.status).toBe("ready");
    expect(artikel.sections.length).toBeGreaterThanOrEqual(20);
    expect(artikel.sections.length).toBeLessThanOrEqual(24);
    expect(artikel.vocab.length).toBeGreaterThanOrEqual(30);
    expect(artikel.exercises.length).toBeGreaterThanOrEqual(45);
  });

  it("includes every exercise type", () => {
    const types = new Set(artikel.exercises.map((exercise) => exercise.type));
    for (const type of [
      "multiple-choice",
      "fill-blank",
      "matching",
      "word-order",
      "listening",
      "writing",
      "flashcard",
    ] as const) {
      expect(types.has(type), type).toBe(true);
    }
  });

  it("covers the complete article curriculum", () => {
    const content = JSON.stringify(artikel);
    for (const concept of [
      "Was ist ein Artikel",
      "Geschlecht",
      "Genus",
      "Endungen",
      "bestimmte Artikel",
      "unbestimmte Artikel",
      "der, die, das",
      "ein, eine, ein",
      "kein, keine, keinen",
      "Plural",
      "Nominativ",
      "Akkusativ",
      "Dativ",
      "Genitiv",
      "Präpositionen",
      "Kontraktionen",
      "Länder",
      "Alltag",
      "häufigsten Fehler",
      "Wiederholung",
      "Abschlusstest",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("includes a final revision test with at least eight exercises", () => {
    const finalTest = artikel.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest"),
    );
    expect(finalTest.length).toBeGreaterThanOrEqual(8);
    const finalTypes = new Set(finalTest.map((exercise) => exercise.type));
    expect(finalTypes.size).toBeGreaterThanOrEqual(5);
  });

  it("uses unique vocab ids and sequential ar exercise ids", () => {
    const vocabIds = new Set(artikel.vocab.map((item) => item.id));
    expect(vocabIds.size).toBe(artikel.vocab.length);
    const exerciseIds = artikel.exercises.map((exercise) => exercise.id);
    expect(new Set(exerciseIds).size).toBe(exerciseIds.length);
    exerciseIds.forEach((id, index) => {
      expect(id).toBe(`ar${String(index + 1).padStart(2, "0")}`);
    });
  });

  it("gives every fill-blank exercise hints and a translation", () => {
    for (const exercise of artikel.exercises) {
      if (exercise.type !== "fill-blank") continue;
      expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
      for (const blank of exercise.blanks) {
        expect(blank.answers.length, exercise.id).toBeGreaterThan(0);
        expect(blank.hint?.trim().length, exercise.id).toBeGreaterThan(0);
      }
    }
  });

  it("gives every word-order exercise unique chunks and a translation", () => {
    for (const exercise of artikel.exercises) {
      if (exercise.type !== "word-order") continue;
      expect(new Set(exercise.chunks).size, exercise.id).toBe(exercise.chunks.length);
      expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
    }
  });

  it("gives every listening exercise a prompt and distinct options", () => {
    for (const exercise of artikel.exercises) {
      if (exercise.type !== "listening") continue;
      expect(exercise.prompt.trim().length, exercise.id).toBeGreaterThan(0);
      expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
      expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(3);
      expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
      expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
    }
  });

  it("resolves detailed bilingual explanations for all non-flashcard exercises", () => {
    for (const exercise of artikel.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} EN`).toBeGreaterThan(10);
        expect(resolved.de.trim().length, `${exercise.id} DE`).toBeGreaterThan(10);
        expect(resolved.authoredBoth, exercise.id).toBe(true);
      }
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(artikel)).not.toMatch(/[\u2013\u2014]/);
  });
});
