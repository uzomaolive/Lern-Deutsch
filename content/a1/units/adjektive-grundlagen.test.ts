import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { adjektiveGrundlagen as lesson } from "./adjektive-grundlagen";

const requiredTypes = [
  "multiple-choice",
  "fill-blank",
  "matching",
  "word-order",
  "listening",
  "writing",
  "flashcard",
] as const;

describe("Adjektive: groß oder klein? mastery lesson", () => {
  it("preserves the lesson identity and stays comprehensive", () => {
    expect(lesson).toBeDefined();
    expect(lesson.id).toBe("adjektive-grundlagen");
    expect(lesson.title).toBe("Adjektive: groß oder klein?");
    expect(lesson.status).toBe("ready");
    expect(lesson.sections.length).toBeGreaterThanOrEqual(18);
    expect(lesson.sections.length).toBeLessThanOrEqual(22);
    expect(lesson.vocab.length).toBeGreaterThanOrEqual(35);
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(45);
  });

  it("includes all seven exercise types", () => {
    const types = new Set(lesson.exercises.map((exercise) => exercise.type));
    for (const type of requiredTypes) {
      expect(types.has(type), type).toBe(true);
    }
  });

  it("uses sequential ag exercise ids and at least eight final test exercises", () => {
    const ids = lesson.exercises.map((exercise) => exercise.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id, index) => {
      expect(id).toBe(`ag${String(index + 1).padStart(2, "0")}`);
    });
    const finalTests = lesson.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest "),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(8);
    const lastExercises = lesson.exercises.slice(-finalTests.length);
    expect(
      lastExercises.every((exercise) => exercise.title.startsWith("Abschlusstest ")),
    ).toBe(true);
    expect(new Set(finalTests.map((exercise) => exercise.type)).size).toBeGreaterThanOrEqual(4);
  });

  it("covers the complete adjective curriculum and key contrasts", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Was ist ein Adjektiv",
      "Adjektive nach sein",
      "Adjektive vor Nomen",
      "Warum Endungen",
      "bestimmten Artikeln",
      "unbestimmten Artikeln",
      "Endungen ohne Artikel",
      "Endungen im Überblick",
      "Groß oder klein",
      "Capitalization",
      "Farben",
      "Größe und Form",
      "Aussehen und Person",
      "Persönlichkeit und Charakter",
      "Gefühle",
      "Essen und Zuhause",
      "Wetter und Alltag",
      "Gegenteile",
      "Adjektiv + sein",
      "Dialoge und Alltag",
      "häufigsten Fehler",
      "Schnelle Wiederholung und Abschlusstest",
      "Abschlusstest",
      "Nominativ",
      "Akkusativ",
      "Dativ",
      "der große Mann",
      "ein großer Mann",
      "großer Mann",
      "Das Haus ist groß.",
      "das große Haus",
      "ein kleines Haus",
      "Die rote Tasche ist schön.",
      "Die Kinder sind müde.",
      "Es ist sonnig.",
      "Meine Schwester ist jung und freundlich.",
      "lecker",
      "gemütlich",
      "sonnig",
      "windig",
      "glücklich",
      "freundlich",
      "Wie ist das Wetter?",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has audio vocabulary with unique kebab-case ids and complete groups", () => {
    const allowedParts = new Set([
      "color",
      "size",
      "appearance",
      "personality",
      "feeling",
      "food",
      "home",
      "weather",
      "grammar",
      "phrase",
    ]);
    const ids = new Set<string>();
    for (const item of lesson.vocab) {
      expect(item.audio, item.id).toBe(true);
      expect(item.id, item.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(ids.has(item.id), item.id).toBe(false);
      ids.add(item.id);
      expect(item.de.trim().length, item.id).toBeGreaterThan(0);
      expect(item.en.trim().length, item.id).toBeGreaterThan(0);
      expect(item.part, item.id).toBeDefined();
      expect(allowedParts.has(item.part ?? ""), item.id).toBe(true);
    }
    for (const required of [
      "groß",
      "klein",
      "rot",
      "blau",
      "freundlich",
      "lustig",
      "glücklich",
      "müde",
      "lecker",
      "hell",
      "gemütlich",
      "sonnig",
      "windig",
      "kalt",
      "Das Haus ist groß.",
      "Ich bin müde.",
      "Wie ist das Wetter?",
    ]) {
      expect(
        lesson.vocab.some((item) => item.de === required),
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

  it("has valid fill-blank, word-order, listening, matching, and writing shapes", () => {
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
        expect(exercise.chunks.every((chunk) => chunk.trim().length > 0), exercise.id).toBe(
          true,
        );
        expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
      }
      if (exercise.type === "listening") {
        expect(exercise.prompt.trim().length, exercise.id).toBeGreaterThan(0);
        expect(/[.!?]$/.test(exercise.prompt.trim()), exercise.id).toBe(true);
        expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(3);
        expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
        expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
        expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
      }
      if (exercise.type === "multiple-choice") {
        expect(exercise.options.length, exercise.id).toBeGreaterThanOrEqual(3);
        expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
        expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
        expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
      }
      if (exercise.type === "matching") {
        const left = exercise.pairs.map(([first]) => first);
        const right = exercise.pairs.map(([, second]) => second);
        expect(new Set(left).size, exercise.id).toBe(left.length);
        expect(new Set(right).size, exercise.id).toBe(right.length);
        expect(exercise.pairs.length, exercise.id).toBeGreaterThanOrEqual(4);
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
  });

  it("resolves detailed bilingual explanations for all non-flashcard exercises", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} en ${kind}`).toBeGreaterThan(20);
        expect(resolved.de.trim().length, `${exercise.id} de ${kind}`).toBeGreaterThan(20);
        expect(resolved.authoredBoth, `${exercise.id} authored ${kind}`).toBe(true);
      }
    }
  });

  it("includes translated examples, tables, and sentence glosses", () => {
    const blocks = lesson.sections.flatMap((section) => section.blocks);
    const examples = blocks.filter((block) => block.type === "example");
    expect(examples.length).toBeGreaterThanOrEqual(10);
    for (const example of examples) {
      if (example.type !== "example") continue;
      expect(example.de.trim().length).toBeGreaterThan(0);
      expect(example.en.trim().length).toBeGreaterThan(0);
    }
    const glosses = blocks.filter((block) => block.type === "gloss");
    expect(glosses.length).toBeGreaterThanOrEqual(5);
    for (const gloss of glosses) {
      if (gloss.type !== "gloss") continue;
      expect(gloss.de.trim().length).toBeGreaterThan(0);
      expect(gloss.en.trim().length).toBeGreaterThan(0);
      expect(gloss.words.length).toBeGreaterThanOrEqual(3);
      for (const word of gloss.words) {
        expect(word.word.trim().length).toBeGreaterThan(0);
        expect(word.pos.trim().length).toBeGreaterThan(0);
        expect(word.en.trim().length).toBeGreaterThan(0);
      }
    }
    const tables = blocks.filter((block) => block.type === "table");
    expect(tables.length).toBeGreaterThanOrEqual(15);
    for (const table of tables) {
      if (table.type !== "table") continue;
      expect(table.rows.length).toBeGreaterThanOrEqual(2);
      for (const row of table.rows) {
        expect(row.every((cell) => cell.trim().length > 0)).toBe(true);
      }
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(lesson)).not.toMatch(/[\u2013\u2014]/);
  });
});
