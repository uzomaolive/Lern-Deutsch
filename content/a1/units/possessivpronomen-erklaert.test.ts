import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { possessivTief } from "./possessivpronomen-erklaert";

const lesson = possessivTief;

describe("Possessivpronomen mastery lesson", () => {
  it("preserves the lesson identity and stays ready", () => {
    expect(lesson).toBeDefined();
    expect(lesson.id).toBe("possessivpronomen-erklaert");
    expect(lesson.title).toBe("Possessivpronomen erklärt: mein, dein, sein");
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

  it("has sequential pp ids and at least eight Abschlusstest exercises at the end", () => {
    lesson.exercises.forEach((exercise, index) => {
      expect(exercise.id).toBe(`pp${String(index + 1).padStart(2, "0")}`);
    });
    expect(new Set(lesson.exercises.map((exercise) => exercise.id)).size).toBe(
      lesson.exercises.length,
    );
    const finalSection = lesson.sections.at(-1);
    expect(finalSection?.heading).toContain("Abschlusstest");
    const finalTests = lesson.exercises.filter((exercise) =>
      exercise.title.includes("Abschlusstest"),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(8);
    expect(finalTests.length).toBeLessThanOrEqual(10);
    expect(
      lesson.exercises
        .slice(-finalTests.length)
        .every((exercise) => exercise.title.includes("Abschlusstest")),
    ).toBe(true);
    const finalTypes = new Set(finalTests.map((exercise) => exercise.type));
    expect(finalTypes.size).toBeGreaterThanOrEqual(4);
  });

  it("covers the complete possessive article and pronoun curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Lernziele",
      "Was ist Besitz",
      "mein, dein und sein",
      "my",
      "your",
      "his",
      "her",
      "our",
      "their",
      "Die Besitzer und ihre Stämme",
      "ich -> mein",
      "du -> dein",
      "er / es",
      "sie (she)",
      "wir",
      "ihr (you, informal plural)",
      "Sie (formal)",
      "Warum sich die Endung ändert",
      "Das Nomen bestimmt die Form",
      "Die Endungen im Nominativ",
      "Die Endungen im Akkusativ",
      "Der Dativ",
      "Die große Tabelle",
      "mein Bruder",
      "meine Schwester",
      "mein Kind",
      "meine Kinder",
      "meinen Bruder",
      "meine Mutter",
      "meinem Vater",
      "meiner Mutter",
      "meinen Kindern",
      "sein oder ihr",
      "du, ihr, Sie und ihr",
      "euer",
      "eure",
      "euren",
      "Ihr Name",
      "Possessivartikel",
      "Possessivpronomen",
      "meins",
      "meiner",
      "eigen",
      "mein eigenes Zimmer",
      "von meinem Vater",
      "gehören",
      "Familie",
      "Zuhause",
      "Schule",
      "Alltag",
      "Wem gehört das",
      "Wessen Buch ist das",
      "Satzanalyse",
      "Dialog 1: Familie und Zuhause",
      "Dialog 2: In der Schule und im Alltag",
      "häufigsten Fehler",
      "Schnelle Wiederholung",
      "Abschlusstest",
      "Ich sehe meinen Bruder.",
      "Ich helfe meinem Vater.",
      "Mein Vater ist Lehrer.",
      "Meine Mutter ist Ärztin.",
      "Das Buch ist meins.",
      "Ist das Ihr Buch?",
      "Eure Bücher sind neu.",
      "Wem gehört das Auto?",
      "Das Auto gehört meinem Vater.",
      "Ich wohne in meiner eigenen Wohnung.",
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
      "mein",
      "dein",
      "sein",
      "unser",
      "euer",
      "Ihr",
      "die Familie",
      "der Vater",
      "die Mutter",
      "das Haus",
      "die Schule",
      "das Buch",
      "meinen Bruder",
      "meinem Vater",
      "meiner Mutter",
      "meins",
      "eigen",
      "gehören",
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
        const left = exercise.pairs.map(([l]) => l);
        const right = exercise.pairs.map(([, r]) => r);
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
  });

  it("includes bilingual examples, gloss breakdowns, tables, and dialogue audio", () => {
    const blocks = lesson.sections.flatMap((section) => section.blocks);
    const glosses = blocks.filter((block) => block.type === "gloss");
    expect(glosses.length).toBeGreaterThanOrEqual(5);
    for (const gloss of glosses) {
      expect(gloss.en.trim().length).toBeGreaterThan(0);
      expect(gloss.words.length).toBeGreaterThan(0);
      for (const word of gloss.words) {
        expect(word.word.trim().length).toBeGreaterThan(0);
        expect(word.en.trim().length).toBeGreaterThan(0);
        expect(word.detail?.trim().length ?? 0).toBeGreaterThan(0);
      }
    }
    const examples = blocks.filter((block) => block.type === "example");
    expect(examples.length).toBeGreaterThanOrEqual(10);
    for (const example of examples) {
      expect(example.de.trim().length).toBeGreaterThan(0);
      expect(example.en.trim().length).toBeGreaterThan(0);
    }
    const tables = blocks.filter((block) => block.type === "table");
    expect(tables.length).toBeGreaterThanOrEqual(15);
    for (const table of tables) {
      expect(table.head?.length ?? 0, table.caption).toBeGreaterThan(0);
      for (const row of table.rows) {
        expect(row.length, table.caption).toBe(table.head?.length);
      }
      if (table.rowSpeak) {
        expect(table.rowSpeak.length, table.caption).toBe(table.rows.length);
        for (const spoken of table.rowSpeak) {
          expect((spoken ?? "").trim().length, table.caption).toBeGreaterThan(0);
        }
      }
    }
  });

  it("resolves detailed bilingual explanations for correct and wrong answers", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "flashcard") continue;
      for (const kind of ["correct", "wrong"] as const) {
        const resolved = resolveExerciseExplanation(exercise, kind);
        expect(resolved.en.trim().length, `${exercise.id} en ${kind}`).toBeGreaterThan(30);
        expect(resolved.de.trim().length, `${exercise.id} de ${kind}`).toBeGreaterThan(30);
        expect(resolved.authoredBoth, `${exercise.id} authored ${kind}`).toBe(true);
      }
    }
  });

  it("has no em or en dashes", () => {
    expect(JSON.stringify(lesson)).not.toMatch(/[\u2013\u2014]/);
  });
});
