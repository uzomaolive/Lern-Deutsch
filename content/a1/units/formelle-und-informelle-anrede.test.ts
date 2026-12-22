import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { anrede as lesson } from "./formelle-und-informelle-anrede";

const requiredTypes = [
  "multiple-choice",
  "fill-blank",
  "matching",
  "word-order",
  "listening",
  "writing",
  "flashcard",
] as const;

const exactHeadings = [
  "Lernziele: Was du in dieser Lektion lernst",
  "Was sind du, ihr und Sie? Drei Arten, you zu sagen",
  "Die drei Formen im Vergleich: du, ihr und Sie",
  "Wann duzt man und wann siezt man?",
  "Verben und Konjugation: warum sich die Endung ändert",
  "Unregelmäßige Verben: sein, haben und weitere wichtige Verben",
  "Possessivformen: dein, euer und Ihr",
  "Possessivformen in Sätzen und im Alltag",
  "Herr und Frau: die Titel",
  "Fragen: sich vorstellen formell und informell",
  "Fragen im Gespräch, beim Einkaufen und bei der Arbeit",
  "Begrüßungen und Verabschiedungen formell und informell",
  "duzen und siezen: das Angebot und der Wechsel",
  "Formelle Briefe und E-Mails: Anrede und Gruß",
  "Informelle Nachrichten und der Vergleich mit formellen Nachrichten",
  "Typische Situationen: Welche Anrede passt?",
  "Dialog 1: Zwei Freunde treffen sich",
  "Dialog 2: Im Geschäft",
  "Dialog 3: Erster Tag bei der Arbeit",
  "Aussprache und Hören: du, ihr und Sie",
  "Die häufigsten Fehler und wie du sie korrigierst",
  "Schnelle Wiederholung: alles auf einen Blick",
];

describe("Du oder Sie? mastery lesson", () => {
  it("keeps the lesson identity and reaches mastery scope", () => {
    expect(lesson).toBeDefined();
    expect(lesson.id).toBe("formelle-und-informelle-anrede");
    expect(lesson.title).toBe("Du oder Sie?");
    expect(lesson.status).toBe("ready");
    expect(lesson.summary.trim().length).toBeGreaterThan(80);
    expect(lesson.sections.length).toBe(22);
    expect(lesson.vocab.length).toBeGreaterThanOrEqual(60);
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(65);
  });

  it("uses the 22 exact headings in the required order", () => {
    expect(lesson.sections.map((section) => section.heading)).toEqual(exactHeadings);
  });

  it("includes every exercise type", () => {
    const types = new Set(lesson.exercises.map((exercise) => exercise.type));
    for (const type of requiredTypes) {
      expect(types.has(type), type).toBe(true);
    }
  });

  it("has sequential an ids and at least ten final Abschlusstest exercises", () => {
    const ids = lesson.exercises.map((exercise) => exercise.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id, index) => {
      expect(id).toBe(`an${String(index + 1).padStart(2, "0")}`);
    });
    for (const exercise of lesson.exercises) {
      expect(exercise.title.trim().length, exercise.id).toBeGreaterThan(0);
      expect(exercise.instruction.trim().length, exercise.id).toBeGreaterThan(0);
    }
    const finalTests = lesson.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest "),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(10);
    const tail = lesson.exercises.slice(-finalTests.length);
    expect(tail.every((exercise) => exercise.title.startsWith("Abschlusstest "))).toBe(true);
    expect(new Set(finalTests.map((exercise) => exercise.type)).size).toBeGreaterThanOrEqual(5);
  });

  it("covers the complete formal and informal address curriculum", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "Lernziele: Was du in dieser Lektion lernst",
      "Drei Arten, you zu sagen",
      "Die drei Formen im Vergleich",
      "Wann duzt man und wann siezt man?",
      "starting with Sie is a safe default",
      "not automatically use du because of age",
      "Possessivformen",
      "Herr und Frau: die Titel",
      "Fragen: sich vorstellen formell und informell",
      "Fragen im Gespräch, beim Einkaufen und bei der Arbeit",
      "Begrüßungen und Verabschiedungen formell und informell",
      "duzen und siezen: das Angebot und der Wechsel",
      "Formelle Briefe und E-Mails: Anrede und Gruß",
      "Informelle Nachrichten und der Vergleich mit formellen Nachrichten",
      "Typische Situationen: Welche Anrede passt?",
      "Dialog 1: Zwei Freunde treffen sich",
      "Dialog 2: Im Geschäft",
      "Dialog 3: Erster Tag bei der Arbeit",
      "Aussprache und Hören: du, ihr und Sie",
      "Die häufigsten Fehler und wie du sie korrigierst",
      "Schnelle Wiederholung: alles auf einen Blick",
      "Abschlusstest",
      "Du bist nett.",
      "Ihr seid nett.",
      "Sie sind nett.",
      "Wie heißt du?",
      "Wie heißt ihr?",
      "Wie heißen Sie?",
      "Wo wohnst du?",
      "Wo wohnt ihr?",
      "Wo wohnen Sie?",
      "Wie geht es dir?",
      "Wie geht es euch?",
      "Wie geht es Ihnen?",
      "Haben Sie Zeit?",
      "Hast du Zeit?",
      "Sprechen Sie Deutsch?",
      "Sprichst du Deutsch?",
      "Können Sie mir helfen?",
      "Kannst du mir helfen?",
      "Was möchten Sie?",
      "Was möchtest du?",
      "Brauchen Sie Hilfe?",
      "Brauchst du Hilfe?",
      "Möchten Sie Wasser?",
      "Möchtest du Wasser?",
      "Sind Sie neu hier?",
      "Bist du neu hier?",
      "Kennen Sie Anna?",
      "Kennst du Anna?",
      "Wo arbeiten Sie?",
      "Wo arbeitest du?",
      "Darf ich du sagen?",
      "Wir können uns duzen.",
      "Wollen wir uns duzen?",
      "Ja, gerne!",
      "Bleiben wir beim Sie?",
      "euch",
      "dir",
      "Ihnen",
      "dein",
      "euer",
      "Ihr",
      "dein Vater",
      "deine Mutter",
      "euer Kind",
      "eure Mutter",
      "Ihre Mutter",
      "Ihr Name",
      "ihr Name",
      "Herr Müller",
      "Frau Weber",
      "Frau Dr. Weber",
      "Herr Paul",
      "Sehr geehrte Frau Müller,",
      "Sehr geehrter Herr Schmidt,",
      "Mit freundlichen Grüßen",
      "Liebe Anna,",
      "Lieber Paul,",
      "Liebe Grüße",
      "Bis bald!",
      "Tschüss!",
      "Auf Wiedersehen!",
      "Guten Tag!",
      "Hallo!",
      "Sie lernst Deutsch.",
      "Sie lernen Deutsch.",
      "Du lernen Deutsch.",
      "Du lernst Deutsch.",
      "Wie heißt Sie?",
      "Wie geht es du?",
      "Ihr sind nett.",
      "Ihr seid müde.",
      "Du bist müde.",
      "Sie bist müde.",
      "Sie sind müde.",
      "Ich möchte Sie etwas fragen.",
      "Ich möchte dich etwas fragen.",
      "dein Mutter",
      "Ihr Mutter",
      "eure Mutter",
      "euer Mutter",
      "arbeiten",
      "fährst",
      "sprichst",
      "liest",
      "siehst",
      "kannst",
      "könnt",
      "musst",
      "müsst",
      "willst",
      "wollt",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has rich audio vocabulary with unique kebab-case ids and complete groups", () => {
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
      "du",
      "ihr",
      "Sie",
      "euch",
      "dir",
      "Ihnen",
      "duzen",
      "siezen",
      "Darf ich du sagen?",
      "Wir können uns duzen.",
      "Ja, gerne!",
      "dein",
      "dein Vater",
      "deine Mutter",
      "euer",
      "eure",
      "Ihr",
      "Ihre",
      "Herr",
      "Frau",
      "Herr Müller",
      "Frau Weber",
      "Wie heißen Sie?",
      "Wie heißt du?",
      "Wie geht es Ihnen?",
      "Wie geht es dir?",
      "Wie geht es euch?",
      "Haben Sie Zeit?",
      "Hast du Zeit?",
      "Sprechen Sie Deutsch?",
      "Sprichst du Deutsch?",
      "Können Sie mir helfen?",
      "Kannst du mir helfen?",
      "Sehr geehrte Frau Müller,",
      "Sehr geehrter Herr Schmidt,",
      "Mit freundlichen Grüßen",
      "Liebe Anna,",
      "Lieber Paul,",
      "Liebe Grüße",
      "Bis bald!",
      "Hallo!",
      "Guten Tag!",
      "Tschüss!",
      "Auf Wiedersehen!",
    ]) {
      expect(german.has(required), required).toBe(true);
    }
    expect(lesson.vocabGroups?.length).toBeGreaterThanOrEqual(5);
    const groupedParts = new Set(
      (lesson.vocabGroups ?? []).flatMap((group) => group.parts),
    );
    for (const group of lesson.vocabGroups ?? []) {
      expect(group.title.trim().length).toBeGreaterThan(0);
      expect(group.parts.length).toBeGreaterThan(0);
      expect(
        lesson.vocab.some((item) => group.parts.includes(item.part ?? "")),
        group.title,
      ).toBe(true);
    }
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
    expect(writing.length).toBeGreaterThanOrEqual(5);
    const matching = lesson.exercises.filter((exercise) => exercise.type === "matching");
    expect(matching.length).toBeGreaterThanOrEqual(5);
    const flashcards = lesson.exercises.filter((exercise) => exercise.type === "flashcard");
    expect(flashcards.length).toBeGreaterThanOrEqual(2);
    const wordOrder = lesson.exercises.filter((exercise) => exercise.type === "word-order");
    expect(wordOrder.length).toBeGreaterThanOrEqual(4);
    const listeningPrompts = listenings.map((exercise) =>
      exercise.type === "listening" ? exercise.prompt : "",
    );
    for (const prompt of [
      "Sie lernen Deutsch.",
      "Seid ihr müde?",
      "Wie heißen Sie?",
      "Wie geht es Ihnen?",
      "Wie geht es dir?",
      "Kannst du mir helfen?",
      "Sind Sie müde?",
    ]) {
      expect(listeningPrompts, prompt).toContain(prompt);
    }
    const writingTitles = writing.map((exercise) => exercise.title.toLowerCase());
    for (const titlePart of [
      "formell in informell umschreiben",
      "formelle e-mail schreiben",
      "informelle nachricht schreiben",
      "sprechübung",
      "zwei kurze nachrichten",
    ]) {
      expect(writingTitles.join(" | "), titlePart).toContain(titlePart);
    }
  });

  it("translates every example and gloss and keeps tables and audio rows intact", () => {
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
          if (block.rowSpeak) {
            expect(block.rowSpeak.length, block.caption).toBe(block.rows.length);
            for (const speak of block.rowSpeak) {
              if (speak !== undefined) {
                expect(speak.trim().length, block.caption).toBeGreaterThan(0);
              }
            }
          }
        }
      }
    }
    const blocks = lesson.sections.flatMap((section) => section.blocks);
    const glosses = blocks.filter((block) => block.type === "gloss");
    expect(glosses.length).toBeGreaterThanOrEqual(5);
    const examples = blocks.filter((block) => block.type === "example");
    expect(examples.length).toBeGreaterThanOrEqual(12);
    const tables = blocks.filter((block) => block.type === "table");
    expect(tables.length).toBeGreaterThanOrEqual(15);
    const audioTables = tables.filter(
      (table) => table.type === "table" && (table.rowSpeak?.length ?? 0) > 0,
    );
    expect(audioTables.length).toBeGreaterThanOrEqual(10);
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

  it("has no em or en dashes", () => {
    expect(JSON.stringify(lesson)).not.toMatch(/[\u2013\u2014]/);
  });
});
