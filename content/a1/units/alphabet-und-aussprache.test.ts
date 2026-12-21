import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { alphabetUndAussprache } from "./alphabet-und-aussprache";

const lesson = alphabetUndAussprache;

describe("Alphabet und Aussprache mastery lesson", () => {
  it("keeps the lesson identity and ready status", () => {
    expect(lesson.id).toBe("alphabet-und-aussprache");
    expect(lesson.title).toBe("Alphabet und Aussprache");
    expect(lesson.status).toBe("ready");
  });

  it("is a comprehensive interactive lesson", () => {
    expect(lesson.sections.length).toBeGreaterThanOrEqual(20);
    expect(lesson.sections.length).toBeLessThanOrEqual(24);
    expect(lesson.vocab.length).toBeGreaterThanOrEqual(30);
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(45);
    const types = new Set(lesson.exercises.map((exercise) => exercise.type));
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

  it("covers the complete alphabet and pronunciation curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Alphabet",
      "Buchstabennamen",
      "Umlaute",
      "Eszett",
      "ß",
      "lang oder kurz",
      "ie oder ei",
      "au, eu und äu",
      "w, v und f",
      "z, j und y",
      "ch-Laute",
      "ich-Laut",
      "ach-Laut",
      "sch, st und sp",
      "scht",
      "schp",
      "Auslautverhärtung",
      "vokalisiertes R",
      "Dehnungs-h",
      "Doppelvokal",
      "Wortakzent",
      "Satzmelodie",
      "Fünf-Schritt-Strategie",
      "Buchstabieren",
      "E-Mail",
      "Adresse",
      "Buchstabieralphabet",
      "A wie Anton",
      "häufigsten Aussprachefehler",
      "Schnelle Wiederholung",
      "Abschlusstest",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has at least 8 final revision test exercises", () => {
    const finalTests = lesson.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest"),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(8);
  });

  it("uses unique sequential exercise ids and unique vocab ids", () => {
    const exerciseIds = lesson.exercises.map((exercise) => exercise.id);
    expect(new Set(exerciseIds).size).toBe(exerciseIds.length);
    exerciseIds.forEach((id, index) => {
      expect(id).toBe(`aa${String(index + 1).padStart(2, "0")}`);
    });
    const vocabIds = lesson.vocab.map((item) => item.id);
    expect(new Set(vocabIds).size).toBe(vocabIds.length);
    expect(vocabIds.every((id) => id.trim().length > 0)).toBe(true);
  });

  it("resolves bilingual explanations for all exercises except flashcards", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} ${kind} en`).toBeGreaterThan(10);
        expect(resolved.de.trim().length, `${exercise.id} ${kind} de`).toBeGreaterThan(10);
        expect(resolved.authoredBoth, `${exercise.id} ${kind}`).toBe(true);
      }
    }
  });

  it("gives flashcards bilingual feedback too", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type !== "flashcard") continue;
      const resolved = resolveExerciseExplanation(exercise, "correct");
      expect(resolved.en.trim().length, exercise.id).toBeGreaterThan(10);
      expect(resolved.de.trim().length, exercise.id).toBeGreaterThan(10);
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(lesson)).not.toMatch(/[\u2013\u2014]/);
  });
});
