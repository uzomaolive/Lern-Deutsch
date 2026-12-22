import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { faelleTief } from "./faelle-erklaert";

describe("Fälle erklärt mastery lesson", () => {
  it("keeps the lesson identity and reaches mastery scope", () => {
    expect(faelleTief).toBeDefined();
    expect(faelleTief.id).toBe("faelle-erklaert");
    expect(faelleTief.title).toBe("Fälle erklärt: Nominativ, Akkusativ, Dativ");
    expect(faelleTief.status).toBe("ready");
    expect(faelleTief.summary.trim().length).toBeGreaterThan(80);
    expect(faelleTief.sections.length).toBeGreaterThanOrEqual(18);
    expect(faelleTief.sections.length).toBeLessThanOrEqual(22);
    expect(faelleTief.vocab.length).toBeGreaterThanOrEqual(35);
    expect(faelleTief.exercises.length).toBeGreaterThanOrEqual(45);
  });

  it("includes every exercise type", () => {
    const types = new Set(faelleTief.exercises.map((exercise) => exercise.type));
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

  it("covers the complete case curriculum", () => {
    const content = JSON.stringify(faelleTief);
    for (const concept of [
      "Lernziele",
      "Was ist ein Fall",
      "Warum Deutsch Fälle benutzt",
      "Die vier Fälle auf einen Blick",
      "Wer oder was?",
      "Wen oder was?",
      "Wem?",
      "Wessen?",
      "Der Mann gibt dem Kind einen Apfel.",
      "der Mann",
      "den Mann",
      "dem Mann",
      "des Mannes",
      "Definite articles",
      "Indefinite articles",
      "Negative articles",
      "Nur maskulin im Akkusativ",
      "alle Geschlechter im Dativ",
      "Vier Schritte",
      "Der Hund beißt den Mann.",
      "Den Hund beißt der Mann.",
      "Das Subjekt steht nicht immer vorn",
      "Direktes Objekt oder Empfänger",
      "Akkusativverben und Akkusativpräpositionen",
      "Dativverben und Dativpräpositionen",
      "Dativ Plural",
      "das kleine -n",
      "Dativpronomen",
      "Genitiv und von + Dativ",
      "zwei Wege für Besitz",
      "Satzanalyse",
      "Alltag",
      "Häufige Fehler",
      "Wiederholung",
      "Abschlusstest",
      "mit den Kindern",
      "Das Buch gefällt mir.",
      "Ich helfe dir.",
      "die Tasche von der Frau",
      "Der Lehrer hilft den Schülern.",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has sequential fe ids and at least eight final Abschlusstest exercises", () => {
    faelleTief.exercises.forEach((exercise, index) => {
      expect(exercise.id).toBe(`fe${String(index + 1).padStart(2, "0")}`);
    });
    expect(new Set(faelleTief.exercises.map((exercise) => exercise.id)).size).toBe(
      faelleTief.exercises.length,
    );
    const finalTests = faelleTief.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest "),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(8);
    const lastTen = faelleTief.exercises.slice(-10);
    expect(
      lastTen.every((exercise) => exercise.title.startsWith("Abschlusstest ")),
    ).toBe(true);
    const finalTypes = new Set(finalTests.map((exercise) => exercise.type));
    expect(finalTypes.size).toBeGreaterThanOrEqual(5);
  });

  it("has rich audio vocabulary with unique kebab-case ids", () => {
    const ids = new Set<string>();
    for (const item of faelleTief.vocab) {
      expect(item.audio, item.id).toBe(true);
      expect(item.id, item.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(ids.has(item.id), item.id).toBe(false);
      ids.add(item.id);
      expect(item.de.trim().length, item.id).toBeGreaterThan(0);
      expect(item.en.trim().length, item.id).toBeGreaterThan(0);
      expect(item.part?.trim().length, item.id).toBeGreaterThan(0);
    }
    for (const group of faelleTief.vocabGroups ?? []) {
      expect(group.title.trim().length).toBeGreaterThan(0);
      expect(group.parts.length).toBeGreaterThan(0);
      expect(
        faelleTief.vocab.some((item) => group.parts.includes(item.part ?? "")),
        group.title,
      ).toBe(true);
    }
    if (faelleTief.vocabGroups) {
      const groupedParts = new Set(
        faelleTief.vocabGroups.flatMap((group) => group.parts),
      );
      for (const item of faelleTief.vocab) {
        expect(groupedParts.has(item.part ?? ""), item.id).toBe(true);
      }
    }
  });

  it("has valid exercise shapes, fill-blank hints and translations, and unique word-order chunks", () => {
    for (const exercise of faelleTief.exercises) {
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
        expect(exercise.prompt, exercise.id).toMatch(/[.?!]$/);
        expect(exercise.prompt.split(/\s+/).length, exercise.id).toBeGreaterThanOrEqual(3);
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

  it("translates every example and gloss and keeps stereo tables intact", () => {
    for (const section of faelleTief.sections) {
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

    const gloss = faelleTief.sections
      .flatMap((section) => section.blocks)
      .find(
        (block) =>
          block.type === "gloss" && block.de === "Der Mann gibt dem Kind einen Apfel.",
      );
    expect(gloss).toBeDefined();
    if (gloss?.type === "gloss") {
      expect(gloss.words.length).toBeGreaterThanOrEqual(7);
    }
  });

  it("resolves detailed bilingual explanations for correct and wrong answers", () => {
    for (const exercise of faelleTief.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} EN ${kind}`).toBeGreaterThan(20);
        expect(resolved.de.trim().length, `${exercise.id} DE ${kind}`).toBeGreaterThan(20);
        expect(resolved.authoredBoth, `${exercise.id} authored ${kind}`).toBe(true);
      }
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(faelleTief)).not.toMatch(/[\u2013\u2014]/);
  });
});
