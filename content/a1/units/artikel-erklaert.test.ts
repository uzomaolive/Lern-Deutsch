import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { artikelTief } from "./artikel-erklaert";

const lesson = artikelTief;

describe("Artikel erklärt mastery lesson", () => {
  it("preserves the lesson identity and stays ready", () => {
    expect(lesson).toBeDefined();
    expect(lesson.id).toBe("artikel-erklaert");
    expect(lesson.title).toBe("Artikel erklärt: der, ein, kein");
    expect(lesson.status).toBe("ready");
    expect(lesson.summary.trim().length).toBeGreaterThan(80);
  });

  it("reaches comprehensive mastery scope", () => {
    expect(lesson.sections.length).toBeGreaterThanOrEqual(18);
    expect(lesson.sections.length).toBeLessThanOrEqual(22);
    expect(lesson.vocab.length).toBeGreaterThanOrEqual(35);
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(45);
  });

  it("includes every exercise type", () => {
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

  it("uses sequential ae ids and has at least eight final Abschlusstest exercises", () => {
    lesson.exercises.forEach((exercise, index) => {
      expect(exercise.id).toBe(`ae${String(index + 1).padStart(2, "0")}`);
    });
    expect(new Set(lesson.exercises.map((exercise) => exercise.id)).size).toBe(
      lesson.exercises.length,
    );
    const finalTests = lesson.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest "),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(8);
    expect(lesson.exercises.slice(-finalTests.length)).toEqual(finalTests);
    expect(lesson.sections.at(-1)?.heading).toContain("Abschlusstest");
    expect(new Set(finalTests.map((exercise) => exercise.type)).size).toBeGreaterThanOrEqual(5);
  });

  it("covers the complete article curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Was ist ein Artikel",
      "Warum Deutsch Artikel braucht",
      "definite article",
      "bestimmte Artikel",
      "der, die, das, die",
      "indefinite article",
      "unbestimmte Artikel",
      "ein, eine, ein",
      "negative article",
      "Negativartikel",
      "kein, keine, keinen",
      "Zero article",
      "Kein Artikel",
      "Plural",
      "professions",
      "Berufe",
      "languages",
      "Sprachen",
      "countries",
      "Länder",
      "grammatical gender",
      "Geschlecht",
      "Endungen",
      "-ung",
      "-chen",
      "Nominativ",
      "Akkusativ",
      "Dativ",
      "Genitiv",
      "Only masculine changes",
      "Warum nur Maskulinum im Akkusativ",
      "All genders change",
      "Warum sich alle Geschlechter im Dativ ändern",
      "Präpositionen",
      "Kontraktionen",
      "im",
      "am",
      "zum",
      "zur",
      "beim",
      "vom",
      "ins",
      "Ländern",
      "Zeitangaben",
      "Alltag",
      "Dialoge",
      "dialogues",
      "common mistakes",
      "häufigsten Fehler",
      "Wiederholung",
      "Abschlusstest",
      "Der Mann liest ein Buch.",
      "Der Mann gibt dem Kind einen Apfel.",
      "Ich habe keinen Hund.",
      "Das Buch liegt auf dem Tisch.",
      "Am Montag gehe ich ins Kino.",
      "Wir fahren im Sommer in die Schweiz.",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has rich audio vocabulary with unique kebab-case ids and consistent groups", () => {
    const ids = new Set<string>();
    for (const item of lesson.vocab) {
      expect(item.audio, item.id).toBe(true);
      expect(item.id, item.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(ids.has(item.id), item.id).toBe(false);
      ids.add(item.id);
      expect(item.de.trim().length, item.id).toBeGreaterThan(0);
      expect(item.en.trim().length, item.id).toBeGreaterThan(0);
      expect(item.part?.trim().length, item.id).toBeGreaterThan(0);
    }
    expect(lesson.vocabGroups?.length).toBeGreaterThanOrEqual(3);
    for (const group of lesson.vocabGroups ?? []) {
      expect(group.title.trim().length).toBeGreaterThan(0);
      expect(group.parts.length).toBeGreaterThan(0);
      expect(
        lesson.vocab.some((item) => group.parts.includes(item.part ?? "")),
        group.title,
      ).toBe(true);
    }
    const groupedParts = new Set(
      (lesson.vocabGroups ?? []).flatMap((group) => group.parts),
    );
    for (const item of lesson.vocab) {
      expect(groupedParts.has(item.part ?? ""), item.id).toBe(true);
    }
  });

  it("has valid exercise shapes, fill-blank hints and translations, and unique word-order chunks", () => {
    for (const exercise of lesson.exercises) {
      expect(exercise.title.trim().length, exercise.id).toBeGreaterThan(0);
      expect(exercise.instruction.trim().length, exercise.id).toBeGreaterThan(0);

      if (exercise.type === "fill-blank") {
        const placeholders = exercise.sentence.match(/___/g)?.length ?? 0;
        expect(placeholders, exercise.id).toBe(exercise.blanks.length);
        expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
        for (const blank of exercise.blanks) {
          expect(blank.answers.length, exercise.id).toBeGreaterThan(0);
          expect(
            blank.answers.every((answer) => answer.trim().length > 0),
            exercise.id,
          ).toBe(true);
          expect(blank.hint?.trim().length, exercise.id).toBeGreaterThan(0);
        }
      }

      if (exercise.type === "word-order") {
        expect(new Set(exercise.chunks).size, exercise.id).toBe(exercise.chunks.length);
        expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.chunks.join(" "), exercise.id).toMatch(/[.?!]$/);
        for (const chunk of exercise.chunks) {
          expect(chunk.trim().length, exercise.id).toBeGreaterThan(0);
        }
      }

      if (exercise.type === "listening") {
        expect(exercise.prompt.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.prompt.trim(), exercise.id).toMatch(/[.?!]$/);
        expect(exercise.prompt.trim().split(/\s+/).length, exercise.id).toBeGreaterThanOrEqual(3);
        expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
        expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(2);
        expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
        expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
      }

      if (exercise.type === "multiple-choice") {
        expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
        expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(2);
        expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
        expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
      }

      if (exercise.type === "matching") {
        const left = exercise.pairs.map(([leftSide]) => leftSide);
        const right = exercise.pairs.map(([, rightSide]) => rightSide);
        expect(new Set(left).size, exercise.id).toBe(left.length);
        expect(new Set(right).size, exercise.id).toBe(right.length);
        expect(exercise.pairs.length, exercise.id).toBeGreaterThanOrEqual(2);
        expect(exercise.explainEn?.trim().length, exercise.id).toBeGreaterThan(20);
        expect(exercise.explainDe?.trim().length, exercise.id).toBeGreaterThan(20);
      }

      if (exercise.type === "writing") {
        expect(exercise.prompt.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.modelAnswer.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.points.length, exercise.id).toBeGreaterThan(0);
        expect(exercise.explainEn?.trim().length, exercise.id).toBeGreaterThan(20);
        expect(exercise.explainDe?.trim().length, exercise.id).toBeGreaterThan(20);
      }

      if (exercise.type === "flashcard") {
        expect(exercise.items.length, exercise.id).toBeGreaterThan(0);
        for (const item of exercise.items) {
          expect(item.frontAudio, item.front).toBe(true);
          expect(item.front.trim().length).toBeGreaterThan(0);
          expect(item.back.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("includes translated examples, glosses, and complete tables", () => {
    const blocks = lesson.sections.flatMap((section) => section.blocks);
    const glosses = blocks.filter((block) => block.type === "gloss");
    expect(glosses.length).toBeGreaterThanOrEqual(8);
    for (const section of lesson.sections) {
      expect(section.heading.trim().length).toBeGreaterThan(0);
      expect(section.blocks.length).toBeGreaterThan(0);
      for (const block of section.blocks) {
        if (block.type === "example") {
          expect(block.de.trim().length).toBeGreaterThan(0);
          expect(block.en.trim().length).toBeGreaterThan(0);
        }
        if (block.type === "gloss") {
          expect(block.de.trim().length).toBeGreaterThan(0);
          expect(block.en.trim().length).toBeGreaterThan(0);
          expect(block.words.length).toBeGreaterThan(0);
          for (const word of block.words) {
            expect(word.word.trim().length).toBeGreaterThan(0);
            expect(word.pos.trim().length).toBeGreaterThan(0);
            expect(word.en.trim().length).toBeGreaterThan(0);
            expect(word.detail?.trim().length).toBeGreaterThan(0);
          }
        }
        if (block.type === "table") {
          expect(block.caption?.trim().length).toBeGreaterThan(0);
          expect(block.head?.length).toBeGreaterThan(1);
          expect(block.rows.length).toBeGreaterThan(0);
          for (const row of block.rows) {
            expect(row.length).toBe(block.head?.length);
            expect(row.every((cell) => cell.trim().length > 0)).toBe(true);
          }
        }
      }
    }
  });

  it("resolves detailed bilingual explanations for correct and wrong answers on all non-flashcard exercises", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} en ${kind}`).toBeGreaterThan(20);
        expect(resolved.de.trim().length, `${exercise.id} de ${kind}`).toBeGreaterThan(20);
        expect(resolved.authoredBoth, `${exercise.id} authored ${kind}`).toBe(true);
        expect(resolved.en, `${exercise.id} en ${kind}`).not.toContain("EN:");
        expect(resolved.de, `${exercise.id} de ${kind}`).not.toContain("DE:");
      }
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(lesson)).not.toMatch(/[\u2013\u2014]/);
  });
});
