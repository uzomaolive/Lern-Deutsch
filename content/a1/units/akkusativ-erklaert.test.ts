import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { akkusativTief } from "./akkusativ-erklaert";

const lesson = akkusativTief;

describe("Akkusativ mastery lesson", () => {
  it("preserves the lesson identity and stays ready", () => {
    expect(lesson).toBeDefined();
    expect(lesson.id).toBe("akkusativ-erklaert");
    expect(lesson.title).toBe("Der Akkusativ erklärt: Wen oder was?");
    expect(lesson.status).toBe("ready");
    expect(lesson.summary.trim().length).toBeGreaterThan(80);
  });

  it("has the required depth and all seven exercise types", () => {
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

  it("has sequential at ids and at least eight Abschlusstest exercises at the end", () => {
    lesson.exercises.forEach((exercise, index) => {
      expect(exercise.id).toBe(`at${String(index + 1).padStart(2, "0")}`);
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
    expect(finalTests.length).toBeLessThanOrEqual(10);
    expect(
      lesson.exercises
        .slice(-finalTests.length)
        .every((exercise) => exercise.title.startsWith("Abschlusstest ")),
    ).toBe(true);
    const finalTypes = new Set(finalTests.map((exercise) => exercise.type));
    expect(finalTypes.size).toBeGreaterThanOrEqual(5);
  });

  it("covers the complete accusative curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Lernziele",
      "Was ist ein direktes Objekt",
      "Warum Englischsprecher auf die Artikel achten müssen",
      "Nominativ und Akkusativ",
      "Wen oder was?",
      "Bestimmte Artikel im Akkusativ",
      "Unbestimmte Artikel im Akkusativ",
      "Negative Artikel im Akkusativ",
      "Warum sich nur der maskuline Artikel sichtbar ändert",
      "Nomen, die im Nominativ und Akkusativ gleich aussehen",
      "Verben mit Akkusativ",
      "haben",
      "kaufen",
      "sehen",
      "essen",
      "trinken",
      "lesen",
      "brauchen",
      "suchen",
      "finden",
      "kennen",
      "nehmen",
      "machen",
      "schreiben",
      "lieben",
      "Akkusativpräpositionen",
      "durch",
      "für",
      "gegen",
      "ohne",
      "um",
      "Der Hund beißt den Mann.",
      "Den Hund beißt der Mann.",
      "Das Subjekt steht nicht immer vorn",
      "Pronomen im Akkusativ",
      "mich",
      "dich",
      "ihn",
      "uns",
      "euch",
      "Akkusativ im Alltag",
      "Dialoge mit Akkusativ",
      "Zeitangaben im Akkusativ",
      "jeden Tag",
      "nächste Woche",
      "häufigsten Fehler",
      "Schnelle Wiederholung",
      "Abschlusstest",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has audio vocabulary with unique kebab-case ids and complete groups", () => {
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
    for (const required of [
      "der Akkusativ",
      "das direkte Objekt",
      "den",
      "einen",
      "keinen",
      "die",
      "das",
      "eine",
      "keine",
      "ein",
      "kein",
      "haben",
      "kaufen",
      "sehen",
      "essen",
      "trinken",
      "lesen",
      "brauchen",
      "suchen",
      "finden",
      "kennen",
      "nehmen",
      "machen",
      "schreiben",
      "lieben",
      "durch",
      "für",
      "gegen",
      "ohne",
      "um",
      "mich",
      "dich",
      "ihn",
      "es",
      "uns",
      "euch",
      "jeden Tag",
      "nächste Woche",
    ]) {
      expect(
        lesson.vocab.some((item) => item.de.includes(required)),
        required,
      ).toBe(true);
    }
    expect(lesson.vocabGroups?.length).toBeGreaterThanOrEqual(5);
    const groupedParts = new Set(
      (lesson.vocabGroups ?? []).flatMap((group) => group.parts),
    );
    for (const item of lesson.vocab) {
      expect(groupedParts.has(item.part ?? ""), item.id).toBe(true);
    }
    for (const group of lesson.vocabGroups ?? []) {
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
        for (const chunk of exercise.chunks) {
          expect(chunk.trim().length, exercise.id).toBeGreaterThan(0);
        }
      }

      if (exercise.type === "listening") {
        expect(exercise.prompt.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.prompt.trim(), exercise.id).toMatch(/[.?!]$/);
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
        expect(exercise.pairs.length, exercise.id).toBeGreaterThanOrEqual(4);
        expect(exercise.explainEn?.trim().length, exercise.id).toBeGreaterThan(30);
        expect(exercise.explainDe?.trim().length, exercise.id).toBeGreaterThan(30);
      }

      if (exercise.type === "writing") {
        expect(exercise.prompt.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.modelAnswer.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.points.length, exercise.id).toBeGreaterThan(0);
        expect(exercise.wordCount?.trim().length, exercise.id).toBeGreaterThan(0);
        expect(exercise.explainEn?.trim().length, exercise.id).toBeGreaterThan(30);
        expect(exercise.explainDe?.trim().length, exercise.id).toBeGreaterThan(30);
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

  it("includes bilingual examples, gloss breakdowns, tables, and dialogues", () => {
    const blocks = lesson.sections.flatMap((section) => section.blocks);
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
            expect(row.length).toBe(block.head?.length);
            expect(row.every((cell) => cell.trim().length > 0)).toBe(true);
          }
        }
      }
    }

    const glosses = blocks.filter((block) => block.type === "gloss");
    expect(glosses.length).toBeGreaterThanOrEqual(5);
    const examples = blocks.filter((block) => block.type === "example");
    expect(examples.length).toBeGreaterThanOrEqual(10);
    const tables = blocks.filter((block) => block.type === "table");
    expect(tables.length).toBeGreaterThanOrEqual(15);

    const beatGloss = glosses.find(
      (block) =>
        block.type === "gloss" && block.de === "Der Hund beißt den Mann.",
    );
    expect(beatGloss).toBeDefined();
    if (beatGloss?.type === "gloss") {
      expect(beatGloss.words.length).toBeGreaterThanOrEqual(5);
    }
    const reversedGloss = glosses.find(
      (block) =>
        block.type === "gloss" && block.de === "Den Hund beißt der Mann.",
    );
    expect(reversedGloss).toBeDefined();
    if (reversedGloss?.type === "gloss") {
      expect(reversedGloss.words.length).toBeGreaterThanOrEqual(5);
    }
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
