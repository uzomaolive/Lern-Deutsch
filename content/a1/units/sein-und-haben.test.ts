import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { seinUndHaben } from "./sein-und-haben";

describe("sein und haben mastery lesson", () => {
  it("preserves the lesson identity and stays ready", () => {
    expect(seinUndHaben.id).toBe("sein-und-haben");
    expect(seinUndHaben.title).toBe("sein und haben");
    expect(seinUndHaben.status).toBe("ready");
  });

  it("is a comprehensive interactive lesson", () => {
    expect(seinUndHaben.sections.length).toBeGreaterThanOrEqual(20);
    expect(seinUndHaben.vocab.length).toBeGreaterThanOrEqual(30);
    expect(seinUndHaben.exercises.length).toBeGreaterThanOrEqual(45);
    const types = new Set(seinUndHaben.exercises.map((exercise) => exercise.type));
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

  it("uses sequential sh exercise ids and unique vocabulary ids", () => {
    expect(seinUndHaben.exercises.map((exercise) => exercise.id)).toEqual(
      seinUndHaben.exercises.map((_, index) => `sh${String(index + 1).padStart(2, "0")}`),
    );
    const vocabIds = seinUndHaben.vocab.map((item) => item.id);
    expect(new Set(vocabIds).size).toBe(vocabIds.length);
  });

  it("covers the complete sein and haben curriculum", () => {
    const content = JSON.stringify(seinUndHaben);
    for (const concept of [
      "Warum sein und haben",
      "Personalpronomen",
      "sein im Präsens",
      "haben im Präsens",
      "Identität",
      "Herkunft",
      "Nationalität",
      "Beruf",
      "Zustand",
      "Ort",
      "Beschreibung",
      "Wetter",
      "Besitz",
      "Familie",
      "Zeit",
      "Hunger",
      "Durst",
      "Gefühle",
      "Nominativ",
      "Akkusativ",
      "nicht",
      "kein",
      "Ja/Nein-Fragen",
      "W-Fragen",
      "Fragewort",
      "es gibt",
      "Ich bin hungrig",
      "Ich habe Hunger",
      "Mir geht es",
      "Dativ",
      "Perfekt",
      "Dialoge",
      "häufigsten Fehler",
      "Wiederholung",
      "Abschlusstest",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("includes a final revision test with at least eight exercises", () => {
    const finalSection = seinUndHaben.sections.at(-1);
    expect(finalSection?.heading).toContain("Abschlusstest");
    const finalExercises = seinUndHaben.exercises.filter((exercise) =>
      exercise.title.includes("Abschlusstest"),
    );
    expect(finalExercises.length).toBeGreaterThanOrEqual(8);
    const finalTypes = new Set(finalExercises.map((exercise) => exercise.type));
    expect(finalTypes.size).toBeGreaterThanOrEqual(4);
  });

  it("resolves bilingual explanations for all exercises except flashcards", () => {
    for (const exercise of seinUndHaben.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} en`).toBeGreaterThan(20);
        expect(resolved.de.trim().length, `${exercise.id} de`).toBeGreaterThan(20);
      }
    }
  });

  it("gives hints, translations, and plausible listening prompts", () => {
    for (const exercise of seinUndHaben.exercises) {
      if (exercise.type === "fill-blank") {
        expect(exercise.blanks.length, exercise.id).toBeGreaterThan(0);
        for (const blank of exercise.blanks) {
          expect(blank.hint?.trim().length, exercise.id).toBeGreaterThan(0);
          expect(blank.answers.length, exercise.id).toBeGreaterThan(0);
        }
      }
      if (exercise.type === "word-order") {
        expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
        expect(new Set(exercise.chunks).size, exercise.id).toBe(exercise.chunks.length);
      }
      if (exercise.type === "listening") {
        expect(exercise.prompt.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(3);
        expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
        expect(exercise.options[exercise.correctIndex], exercise.id).toBeTruthy();
      }
      if (exercise.type === "matching" || exercise.type === "writing") {
        expect(exercise.explainEn?.trim().length, exercise.id).toBeGreaterThan(20);
        expect(exercise.explainDe?.trim().length, exercise.id).toBeGreaterThan(20);
      }
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(seinUndHaben)).not.toMatch(/[\u2013\u2014]/);
  });
});
