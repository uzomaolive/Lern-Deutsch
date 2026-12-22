import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { pronomenTief } from "./pronomen-erklaert";

const lesson = pronomenTief;

describe("Pronomen erklärt mastery lesson", () => {
  it("preserves the lesson identity and stays ready", () => {
    expect(lesson.id).toBe("pronomen-erklaert");
    expect(lesson.title).toBe("Pronomen erklärt: ich, du, er und ihre Fälle");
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

  it("uses sequential pe ids and has at least eight final Abschlusstest exercises", () => {
    lesson.exercises.forEach((exercise, index) => {
      expect(exercise.id).toBe(`pe${String(index + 1).padStart(2, "0")}`);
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

  it("covers the complete pronoun curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Lernziele",
      "Was ist ein Pronomen",
      "Stellvertreter",
      "Nomen ersetzen",
      "ich, du, er, sie, es, wir, ihr, sie, Sie",
      "du, ihr oder Sie",
      "Formell",
      "informell",
      "Warum sich Pronomen ändern",
      "Rollen im Satz",
      "der Kasus",
      "Die Akkusativpronomen",
      "mich, dich, ihn, sie, es, uns, euch, sie, Sie",
      "Die Dativpronomen",
      "mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen",
      "Die komplette Falltabelle",
      "Gloss breakdown: all 27 pronoun forms",
      "Nominativ (subject)",
      "Akkusativ (direct object)",
      "Dativ (receiver)",
      "er, sie, es",
      "das Mädchen",
      "Wo steht das Pronomen",
      "Wortstellung",
      "Pronomen, Artikel und Possessivpronomen",
      "Fragen und Antworten mit Pronomen",
      "Wie geht es dir?",
      "Wie geht es Ihnen?",
      "Dialog 1: Im Café",
      "Dialog 2: Im Büro mit einer neuen Kollegin",
      "Satzanalyse",
      "man und es",
      "Es gibt viele Geschäfte.",
      "Man spricht hier Deutsch.",
      "Die häufigsten Fehler",
      "Praktische Anwendung",
      "Schnelle Wiederholung",
      "Abschlusstest",
      "Ich sehe ihn.",
      "Ich helfe ihm.",
      "Ich helfe ihr.",
      "Kannst du mir helfen?",
      "Das Buch gefällt mir.",
      "Ich gebe es ihm.",
      "Können Sie sie uns geben?",
      "Ich zeige es ihm.",
      "Schmeckt es Ihnen?",
      "Das ist mein Bruder. Er heißt Paul.",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has rich audio vocabulary with unique kebab-case ids, groups, and consistent parts", () => {
    const allowedParts = new Set([
      "noun m.",
      "noun f.",
      "noun n.",
      "verb",
      "pronoun",
      "possessive",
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
    expect(lesson.vocabGroups?.length).toBeGreaterThanOrEqual(3);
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
    for (const required of [
      "das Pronomen",
      "der Nominativ",
      "der Akkusativ",
      "der Dativ",
      "ich",
      "du",
      "er",
      "sie",
      "es",
      "wir",
      "ihr",
      "Sie",
      "mich",
      "dich",
      "ihn",
      "uns",
      "euch",
      "mir",
      "dir",
      "ihm",
      "ihnen",
      "Ihnen",
      "man",
      "helfen",
      "gefallen",
      "Kannst du mir helfen?",
      "Wie geht es dir?",
      "Wie geht es Ihnen?",
      "Das Buch gefällt mir.",
      "Es tut mir leid.",
      "es gibt",
      "Ich zeige es ihm.",
    ]) {
      expect(
        lesson.vocab.some((item) => item.de === required),
        required,
      ).toBe(true);
    }
  });

  it("has valid exercise shapes, hints, translations, unique chunks, and complete listening prompts", () => {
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
        if (block.rowSpeak) {
          expect(block.rowSpeak.length).toBe(block.rows.length);
          for (const text of block.rowSpeak) {
            expect(text?.trim().length ?? 0).toBeGreaterThan(0);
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
