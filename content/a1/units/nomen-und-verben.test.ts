import { describe, expect, it } from "vitest";
import { repository } from "../../index";
import { resolveExerciseExplanation } from "@/lib/content/explanations";

const lesson = repository.getLesson("a1", "kennenlernen", "nomen-und-verben")!;

describe("Nomen und Verben mastery lesson", () => {
  it("is a comprehensive interactive lesson", () => {
    expect(lesson).toBeDefined();
    expect(lesson.status).toBe("ready");
    expect(lesson.sections.length).toBeGreaterThanOrEqual(20);
    expect(lesson.vocab.length).toBeGreaterThanOrEqual(35);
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

  it("covers the complete noun and verb curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Was ist ein Nomen",
      "Großschreibung",
      "Der, die, das",
      "Bestimmte und unbestimmte Artikel",
      "kein, keine, keinen",
      "Singular und Plural",
      "Umlaute",
      "Nominativ",
      "Akkusativ",
      "Dativ",
      "Genitiv",
      "Infinitive, Stamm und Endung",
      "Personalpronomen",
      "Regelmäßige Verben",
      "sein und haben",
      "Starke Verben",
      "können",
      "müssen",
      "dürfen",
      "sollen",
      "wollen",
      "möchten",
      "Verben mit Akkusativ, Dativ und beiden",
      "Trennbare Verben",
      "Wortstellung",
      "Fragen und Imperativ",
      "Nomen und Verben im Alltag verbinden",
      "Alltagsausdrücke",
      "Die häufigsten Fehler",
      "Schnelle Wiederholung",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("explains cases through roles, contrasts, and a clear question order", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Die vier Fälle: Rollen im Satz",
      "Der Mann gibt dem Kind einen Apfel.",
      "Der Hund beißt den Mann. Den Hund beißt der Mann.",
      "Four steps to find the case",
      "Wer oder was + verb?",
      "Wen oder was + verb?",
      "Wem + verb?",
      "The same nouns in all four cases",
      "The subject is not always first",
      "Direct object or receiver?",
      "Dative pronouns",
      "Fälle-Training 1",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("resolves bilingual explanations for all exercises except flashcards", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "flashcard") continue;
      const resolved = resolveExerciseExplanation(exercise, "correct");
      expect(resolved.en.trim().length, exercise.id).toBeGreaterThan(10);
      expect(resolved.de.trim().length, exercise.id).toBeGreaterThan(10);
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(lesson)).not.toMatch(/[–—]/);
  });
});
