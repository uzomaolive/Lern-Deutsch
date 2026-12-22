import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { verbenTief } from "./verben-erklaert";

const lesson = verbenTief;

describe("Verben erklärt mastery lesson", () => {
  it("preserves the lesson identity and stays ready", () => {
    expect(lesson.id).toBe("verben-erklaert");
    expect(lesson.title).toBe("Verben erklärt: Wie Verben arbeiten");
    expect(lesson.status).toBe("ready");
    expect(lesson.summary.trim().length).toBeGreaterThan(40);
  });

  it("is a comprehensive interactive lesson", () => {
    expect(lesson.sections.length).toBeGreaterThanOrEqual(18);
    expect(lesson.sections.length).toBeLessThanOrEqual(22);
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

  it("uses sequential ve ids and has at least eight final Abschlusstest exercises", () => {
    lesson.exercises.forEach((exercise, index) => {
      expect(exercise.id).toBe(`ve${String(index + 1).padStart(2, "0")}`);
    });
    expect(new Set(lesson.exercises.map((exercise) => exercise.id)).size).toBe(
      lesson.exercises.length,
    );
    const finalTests = lesson.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest "),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(8);
    expect(finalTests.every((exercise) => exercise.title.startsWith("Abschlusstest "))).toBe(
      true,
    );
    expect(lesson.exercises.slice(-finalTests.length)).toEqual(finalTests);
    expect(lesson.sections.at(-1)?.heading).toContain("Abschlusstest");
  });

  it("covers the complete verb curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Was ist ein Verb",
      "jeder Satz ein Verb",
      "Vier Arten von Verben",
      "Handlung",
      "Zustand",
      "Sein",
      "Besitz",
      "Der Infinitiv",
      "Stamm und Endung",
      "Warum sich die Endung ändert",
      "Personalpronomen",
      "Regelmäßige Verben",
      "lernen",
      "machen",
      "wohnen",
      "spielen",
      "kaufen",
      "arbeiten",
      "Verben auf -t und -d",
      "sein und haben",
      "Starke Verben",
      "Vokalwechsel",
      "fahren",
      "sprechen",
      "essen",
      "lesen",
      "sehen",
      "Trennbare Verben",
      "Vorsilbe",
      "Trennbare Verben mit Modalverben",
      "Modalverben",
      "können",
      "müssen",
      "dürfen",
      "sollen",
      "wollen",
      "möchten",
      "Wortstellung",
      "Position 2",
      "Satzklammer",
      "Ja/Nein-Fragen",
      "W-Fragen",
      "Negation",
      "nicht",
      "kein",
      "Alltag",
      "Dialog",
      "häufigsten Fehler",
      "Schnelle Wiederholung",
      "Abschlusstest",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has rich audio vocabulary with unique kebab-case ids and consistent parts", () => {
    const allowedParts = new Set([
      "noun m.",
      "noun f.",
      "noun n.",
      "verb",
      "adjective",
      "adverb",
      "determiner",
      "phrase",
      "question",
    ]);
    const ids = new Set<string>();
    for (const item of lesson.vocab) {
      expect(item.audio, item.id).toBe(true);
      expect(item.id, item.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(ids.has(item.id), item.id).toBe(false);
      ids.add(item.id);
      expect(item.part, item.id).toBeDefined();
      expect(allowedParts.has(item.part ?? ""), item.id).toBe(true);
      expect(item.de.trim().length, item.id).toBeGreaterThan(0);
      expect(item.en.trim().length, item.id).toBeGreaterThan(0);
    }
    for (const required of [
      "das Verb",
      "der Infinitiv",
      "der Stamm",
      "die Endung",
      "das Modalverb",
      "die Satzklammer",
      "lernen",
      "arbeiten",
      "sein",
      "haben",
      "fahren",
      "sprechen",
      "essen",
      "lesen",
      "sehen",
      "aufstehen",
      "können",
      "müssen",
      "dürfen",
      "sollen",
      "wollen",
      "möchten",
      "Ich verstehe nicht.",
      "Kannst du mir helfen?",
    ]) {
      expect(
        lesson.vocab.some((item) => item.de === required),
        required,
      ).toBe(true);
    }
    expect(lesson.vocabGroups?.length).toBeGreaterThanOrEqual(3);
    const groupedParts = new Set(
      (lesson.vocabGroups ?? []).flatMap((group) => group.parts),
    );
    for (const item of lesson.vocab) {
      expect(groupedParts.has(item.part ?? ""), item.id).toBe(true);
    }
  });

  it("has valid exercise shapes, hints, translations, unique word-order chunks, and complete listening prompts", () => {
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
        expect(new Set(exercise.chunks).size, exercise.id).toBe(
          exercise.chunks.length,
        );
        expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.chunks.join(" "), exercise.id).toMatch(/[.?!]$/);
        for (const chunk of exercise.chunks) {
          expect(chunk.trim().length, exercise.id).toBeGreaterThan(0);
        }
      }
      if (exercise.type === "listening") {
        expect(exercise.prompt.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.prompt.trim(), exercise.id).toMatch(/[.?!]$/);
        expect(new Set(exercise.options).size, exercise.id).toBe(
          exercise.options.length,
        );
        expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(2);
        expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
        expect(exercise.correctIndex, exercise.id).toBeLessThan(
          exercise.options.length,
        );
      }
      if (exercise.type === "multiple-choice") {
        expect(new Set(exercise.options).size, exercise.id).toBe(
          exercise.options.length,
        );
        expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(2);
        expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
        expect(exercise.correctIndex, exercise.id).toBeLessThan(
          exercise.options.length,
        );
      }
      if (exercise.type === "matching") {
        const left = exercise.pairs.map(([leftItem]) => leftItem);
        const right = exercise.pairs.map(([, rightItem]) => rightItem);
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

    const listenings = lesson.exercises.filter(
      (exercise) => exercise.type === "listening",
    );
    expect(listenings.length).toBeGreaterThanOrEqual(5);
  });

  it("includes sentence breakdowns and translated examples and tables", () => {
    const blocks = lesson.sections.flatMap((section) => section.blocks);
    const glosses = blocks.filter((block) => block.type === "gloss");
    expect(glosses.length).toBeGreaterThanOrEqual(8);
    for (const block of blocks) {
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
          expect(word.en.trim().length).toBeGreaterThan(0);
          expect(word.detail?.trim().length ?? 0).toBeGreaterThan(0);
        }
      }
      if (block.type === "table") {
        expect(block.caption?.trim().length ?? 0).toBeGreaterThan(0);
        expect((block.head?.length ?? 0)).toBeGreaterThan(1);
        for (const row of block.rows) {
          expect(row.length).toBe(block.head?.length);
          expect(row.every((cell) => cell.trim().length > 0)).toBe(true);
        }
      }
    }
  });

  it("resolves detailed bilingual explanations for correct and wrong answers on all non-flashcard exercises", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} en ${kind}`).toBeGreaterThan(
          20,
        );
        expect(resolved.de.trim().length, `${exercise.id} de ${kind}`).toBeGreaterThan(
          20,
        );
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
