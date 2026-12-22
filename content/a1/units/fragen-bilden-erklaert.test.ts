import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { fragenTief } from "./fragen-bilden-erklaert";

const lesson = fragenTief;

describe("Fragen bilden erklärt mastery lesson", () => {
  it("keeps the lesson identity and reaches mastery scope", () => {
    expect(lesson).toBeDefined();
    expect(lesson.id).toBe("fragen-bilden-erklaert");
    expect(lesson.title).toBe("Fragen bilden erklärt: zwei Systeme");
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

  it("covers the complete question formation curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Lernziele",
      "zwei Frage-Systeme",
      "Ja/Nein-Fragen",
      "Position 1",
      "Position 2",
      "W-Fragen",
      "Fragewort an Position 1",
      "Die W-Fragewörter",
      "wer",
      "was",
      "wo",
      "woher",
      "wohin",
      "wann",
      "warum",
      "wie viel",
      "wie lange",
      "welcher",
      "Wer, wen, wem",
      "Wen besuchst du?",
      "Wem hilfst du?",
      "Wen? direct object",
      "Wem? receiver",
      "meinen Bruder",
      "meiner Mutter",
      "Fragen mit sein und haben",
      "Modalverben",
      "musst",
      "Trennbare Verben",
      "Wann stehst du auf?",
      "Fragewörter mit Präpositionen",
      "Womit",
      "Wofür",
      "Woher kommst du?",
      "Wo kommst du her?",
      "Höfliche Fragen und die formelle Anrede Sie",
      "Können Sie mir bitte helfen?",
      "Intonation",
      "Kurzantworten",
      "Doch",
      "Fragen im Alltag 1: Einkaufen und Reisen",
      "Fragen im Alltag 2: Beim Arzt und bei der Arbeit",
      "Satzanalyse",
      "Die häufigsten Fehler",
      "Wo du wohnst?",
      "Wie heißen du?",
      "Indirekte Fragen",
      "Ich weiß nicht, wo du wohnst.",
      "Schnelle Wiederholung",
      "Lernstrategie und Prüfungstipps",
      "Abschlusstest",
      "Wo musst du heute arbeiten?",
      "Kannst du mir helfen?",
      "Hast du keine Zeit?",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has sequential fb ids and at least eight final Abschlusstest exercises", () => {
    lesson.exercises.forEach((exercise, index) => {
      expect(exercise.id).toBe(`fb${String(index + 1).padStart(2, "0")}`);
      expect(exercise.title.trim().length, exercise.id).toBeGreaterThan(0);
      expect(exercise.instruction.trim().length, exercise.id).toBeGreaterThan(0);
    });
    expect(new Set(lesson.exercises.map((exercise) => exercise.id)).size).toBe(
      lesson.exercises.length,
    );
    const finalTests = lesson.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest "),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(8);
    const lastTen = lesson.exercises.slice(-10);
    expect(
      lastTen.every((exercise) => exercise.title.startsWith("Abschlusstest ")),
    ).toBe(true);
    const finalTypes = new Set(finalTests.map((exercise) => exercise.type));
    expect(finalTypes.size).toBeGreaterThanOrEqual(5);
  });

  it("has rich audio vocabulary with unique kebab-case ids", () => {
    const ids = new Set<string>();
    const german = new Set<string>();
    for (const item of lesson.vocab) {
      expect(item.audio, item.id).toBe(true);
      expect(item.id, item.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(ids.has(item.id), item.id).toBe(false);
      ids.add(item.id);
      expect(german.has(item.de), item.de).toBe(false);
      german.add(item.de);
      expect(item.de.trim().length, item.id).toBeGreaterThan(0);
      expect(item.en.trim().length, item.id).toBeGreaterThan(0);
      expect(item.part?.trim().length, item.id).toBeGreaterThan(0);
    }
    for (const required of [
      "die Frage",
      "die Antwort",
      "wer",
      "was",
      "wo",
      "woher",
      "wohin",
      "wann",
      "wie",
      "warum",
      "wie viel",
      "wie viele",
      "wie lange",
      "welcher",
      "wen",
      "wem",
      "womit",
      "wofür",
      "mit wem",
      "Wo wohnst du?",
      "Woher kommst du?",
      "Wohin fährst du?",
      "Wann stehst du auf?",
      "Wie heißt du?",
      "Wie heißen Sie?",
      "Können Sie mir bitte helfen?",
    ]) {
      expect(german.has(required), required).toBe(true);
    }
    expect(lesson.vocabGroups?.length).toBeGreaterThanOrEqual(4);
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
        expect(exercise.chunks.length, exercise.id).toBeGreaterThanOrEqual(2);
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
    const listenings = lesson.exercises.filter((exercise) => exercise.type === "listening");
    expect(listenings.length).toBeGreaterThanOrEqual(5);
    const writing = lesson.exercises.filter((exercise) => exercise.type === "writing");
    expect(writing.length).toBeGreaterThanOrEqual(3);
    const matching = lesson.exercises.filter((exercise) => exercise.type === "matching");
    expect(matching.length).toBeGreaterThanOrEqual(3);
    const flashcards = lesson.exercises.filter((exercise) => exercise.type === "flashcard");
    expect(flashcards.length).toBeGreaterThanOrEqual(2);
  });

  it("translates every example and gloss and keeps tables intact", () => {
    for (const section of lesson.sections) {
      expect(section.heading.trim().length).toBeGreaterThan(0);
      expect(section.blocks.length).toBeGreaterThan(0);
      for (const block of section.blocks) {
        if (block.type === "paragraph" || block.type === "tip") {
          expect(block.text.trim().length).toBeGreaterThan(0);
        }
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
    const glosses = lesson.sections
      .flatMap((section) => section.blocks)
      .filter((block) => block.type === "gloss");
    expect(glosses.length).toBeGreaterThanOrEqual(8);
    const examples = lesson.sections
      .flatMap((section) => section.blocks)
      .filter((block) => block.type === "example");
    expect(examples.length).toBeGreaterThanOrEqual(12);
  });

  it("resolves detailed bilingual explanations for correct and wrong answers", () => {
    for (const exercise of lesson.exercises) {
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
    expect(JSON.stringify(lesson)).not.toMatch(/[\u2013\u2014]/);
  });
});
