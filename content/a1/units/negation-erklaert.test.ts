import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { negationTief } from "./negation-erklaert";

const lesson = negationTief;

describe("Negation erklärt mastery lesson", () => {
  it("preserves the lesson identity and reaches mastery scope", () => {
    expect(lesson).toBeDefined();
    expect(lesson.id).toBe("negation-erklaert");
    expect(lesson.title).toBe("Negation erklärt: nicht, kein, nichts, nie");
    expect(lesson.status).toBe("ready");
    expect(lesson.summary.trim().length).toBeGreaterThan(80);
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

  it("covers the complete negation curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Lernziele",
      "Was ist Negation",
      "nicht oder kein",
      "Warum kein",
      "kein-Formen im Nominativ",
      "kein-Formen im Akkusativ",
      "keinen",
      "Dativ",
      "kein-Tabelle",
      "Position von nicht",
      "am Satzende",
      "vor Präpositionen",
      "nichts",
      "nie",
      "niemals",
      "niemand",
      "noch nicht",
      "noch kein",
      "noch keine",
      "schon",
      "noch",
      "Negative Fragen und Antworten",
      "doch",
      "nein",
      "können",
      "müssen",
      "dürfen",
      "nicht müssen",
      "nicht dürfen",
      "Alltag",
      "Einkaufen",
      "Essen",
      "Pläne",
      "Gefühle",
      "Häufige Fehler",
      "Schnelle Wiederholung",
      "Abschlusstest",
      "Dialogue 1: At the bakery",
      "Dialogue 2: Plans for the weekend",
      "Ich habe kein Auto.",
      "Ich arbeite nicht.",
      "Ich sehe nichts.",
      "Ich trinke nie Kaffee.",
      "Niemand ist zu Hause.",
      "Ich helfe keinen Kindern.",
      "Du musst nicht kommen.",
      "Du darfst nicht rauchen.",
      "Hast du kein Auto? Doch, ich habe ein Auto.",
      "keinem",
      "keiner",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has sequential ng ids and at least eight final Abschlusstest exercises", () => {
    lesson.exercises.forEach((exercise, index) => {
      expect(exercise.id).toBe(`ng${String(index + 1).padStart(2, "0")}`);
    });
    expect(new Set(lesson.exercises.map((exercise) => exercise.id)).size).toBe(
      lesson.exercises.length,
    );
    const finalSection = lesson.sections.at(-1);
    expect(finalSection?.heading).toContain("Abschlusstest");
    const finalTests = lesson.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest "),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(8);
    expect(
      lesson.exercises
        .slice(-finalTests.length)
        .every((exercise) => exercise.title.startsWith("Abschlusstest ")),
    ).toBe(true);
    const finalTypes = new Set(finalTests.map((exercise) => exercise.type));
    expect(finalTypes.size).toBeGreaterThanOrEqual(5);
  });

  it("has rich audio vocabulary with unique kebab-case ids and complete groups", () => {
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
    expect(lesson.vocabGroups?.length).toBeGreaterThanOrEqual(1);
    const groupedParts = new Set(
      (lesson.vocabGroups ?? []).flatMap((group) => group.parts),
    );
    for (const item of lesson.vocab) {
      expect(groupedParts.has(item.part ?? ""), item.id).toBe(true);
    }
    for (const group of lesson.vocabGroups ?? []) {
      expect(group.title.trim().length, group.title).toBeGreaterThan(0);
      expect(group.parts.length, group.title).toBeGreaterThan(0);
      expect(
        lesson.vocab.some((item) => group.parts.includes(item.part ?? "")),
        group.title,
      ).toBe(true);
    }
  });

  it("has valid exercise shapes, fill-blank hints and translations, and unique word-order chunks", () => {
    for (const exercise of lesson.exercises) {
      expect(exercise.title.trim().length, exercise.id).toBeGreaterThan(0);
      expect(exercise.instruction.trim().length, exercise.id).toBeGreaterThan(0);

      if (exercise.type === "fill-blank") {
        const placeholders = exercise.sentence.match(/___/g)?.length ?? 0;
        expect(placeholders, exercise.id).toBe(exercise.blanks.length);
        expect(placeholders, exercise.id).toBeGreaterThan(0);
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
        expect(exercise.chunks.length, exercise.id).toBeGreaterThanOrEqual(3);
        expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
        for (const chunk of exercise.chunks) {
          expect(chunk.trim().length, exercise.id).toBeGreaterThan(0);
        }
      }

      if (exercise.type === "listening") {
        expect(exercise.prompt.trim().length, exercise.id).toBeGreaterThan(0);
        expect(/[.?!]$/.test(exercise.prompt.trim()), exercise.id).toBe(true);
        expect(
          exercise.prompt.trim().split(/\s+/).length,
          exercise.id,
        ).toBeGreaterThanOrEqual(3);
        expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
        expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(3);
        expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
        expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
      }

      if (exercise.type === "multiple-choice") {
        expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
        expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(3);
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
          expect(item.front.trim().length, item.front).toBeGreaterThan(0);
          expect(item.back.trim().length, item.front).toBeGreaterThan(0);
        }
      }
    }
  });

  it("includes translated examples, gloss breakdowns, tables, and practical dialogues", () => {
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
          expect(block.head?.length).toBeGreaterThan(0);
          expect(block.rows.length).toBeGreaterThan(0);
          for (const row of block.rows) {
            expect(row.length, block.caption).toBe(block.head?.length);
            expect(row.every((cell) => cell.trim().length > 0), block.caption).toBe(true);
          }
        }
      }
    }

    const blocks = lesson.sections.flatMap((section) => section.blocks);
    expect(blocks.filter((block) => block.type === "gloss").length).toBeGreaterThanOrEqual(5);
    expect(blocks.filter((block) => block.type === "example").length).toBeGreaterThanOrEqual(10);
    expect(blocks.filter((block) => block.type === "table").length).toBeGreaterThanOrEqual(15);
    const captions = blocks
      .filter((block) => block.type === "table")
      .map((block) => (block.type === "table" ? block.caption ?? "" : ""));
    expect(captions).toContain("Dialogue 1: At the bakery");
    expect(captions).toContain("Dialogue 2: Plans for the weekend");
  });

  it("resolves detailed bilingual explanations for correct and wrong answers", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} EN ${kind}`).toBeGreaterThan(30);
        expect(resolved.de.trim().length, `${exercise.id} DE ${kind}`).toBeGreaterThan(30);
        expect(resolved.authoredBoth, `${exercise.id} authored ${kind}`).toBe(true);
      }
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(lesson)).not.toMatch(/[\u2013\u2014]/);
  });
});
