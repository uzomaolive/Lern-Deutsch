import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { halloUndGutenTag } from "./hallo-und-guten-tag";

const lesson = halloUndGutenTag;

describe("Hallo und Guten Tag mastery lesson", () => {
  it("has the correct metadata and is a comprehensive interactive lesson", () => {
    expect(lesson.id).toBe("hallo-und-guten-tag");
    expect(lesson.title).toBe("Hallo und Guten Tag");
    expect(lesson.status).toBe("ready");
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

  it("covers the complete greeting curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Begrüßungen nach Tageszeit",
      "Guten Morgen",
      "Guten Tag",
      "Guten Abend",
      "Gute Nacht",
      "Formell oder informell",
      "du oder Sie",
      "Hallo",
      "Tschüss",
      "Auf Wiedersehen",
      "Auf Wiederhören",
      "Bis bald",
      "Bis morgen",
      "Schönen Tag noch",
      "Wie geht es dir",
      "Wie geht es Ihnen",
      "Mir geht es gut",
      "Und dir",
      "Und Ihnen",
      "Wie heißt du",
      "Wie heißen Sie",
      "Ich heiße",
      "Woher kommst du",
      "Woher kommen Sie",
      "Ich komme aus",
      "Ich wohne in",
      "Entschuldigung",
      "Vielen Dank",
      "bitte",
      "danke",
      "Regionale Grüße",
      "Moin",
      "Servus",
      "Grüß Gott",
      "Grüezi",
      "Smalltalk",
      "Herr",
      "Frau",
      "Am Telefon",
      "Sehr geehrte",
      "Mit freundlichen Grüßen",
      "Herzlichen Glückwunsch",
      "Alles Gute",
      "Frohes neues Jahr",
      "Guten Rutsch",
      "Einen guten Rutsch ins neue Jahr",
      "Ich wünsche dir einen guten Rutsch ins neue Jahr",
      "Ich wünsche Ihnen einen guten Rutsch ins neue Jahr",
      "glückliches, gesundes neues Jahr",
      "Guten Appetit",
      "Gesundheit",
      "Vom Sie zum Du",
      "Die häufigsten Fehler",
      "Schnelle Wiederholung",
      "Abschlusstest",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("includes at least eight final revision test exercises and uses hg ids", () => {
    const finalTest = lesson.exercises.filter((exercise) =>
      exercise.title.includes("Abschlusstest"),
    );
    expect(finalTest.length).toBeGreaterThanOrEqual(8);
    const ids = lesson.exercises.map((exercise) => exercise.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^hg\d{2}$/);
    }
  });

  it("has unique vocabulary ids and useful vocabulary fields", () => {
    const vocabIds = lesson.vocab.map((item) => item.id);
    expect(new Set(vocabIds).size).toBe(vocabIds.length);
    for (const item of lesson.vocab) {
      expect(item.de.trim().length, item.id).toBeGreaterThan(0);
      expect(item.en.trim().length, item.id).toBeGreaterThan(0);
      expect(item.audio, item.id).toBe(true);
    }
  });

  it("resolves detailed bilingual explanations for all non-flashcard exercises", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} ${kind} en`).toBeGreaterThan(10);
        expect(resolved.de.trim().length, `${exercise.id} ${kind} de`).toBeGreaterThan(10);
      }
    }
  });

  it("gives fill-blank hints and translations and unique word-order chunks", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "fill-blank") {
        expect(exercise.blanks.length, exercise.id).toBeGreaterThan(0);
        for (const blank of exercise.blanks) {
          expect(blank.hint?.trim().length, exercise.id).toBeGreaterThan(0);
        }
        expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
      }
      if (exercise.type === "word-order") {
        expect(new Set(exercise.chunks).size, exercise.id).toBe(exercise.chunks.length);
        expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
      }
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(lesson)).not.toMatch(/[–—]/);
  });
});
