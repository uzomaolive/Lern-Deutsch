import { describe, expect, it } from "vitest";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { laenderUndSprachen } from "./laender-und-sprachen";

const lesson = laenderUndSprachen;

describe("Länder und Sprachen mastery lesson", () => {
  it("is a complete A1 lesson", () => {
    expect(lesson).toBeDefined();
    expect(lesson.id).toBe("laender-und-sprachen");
    expect(lesson.title).toBe("Länder und Sprachen");
    expect(lesson.status).toBe("ready");
    expect(lesson.sections.length).toBeGreaterThanOrEqual(24);
    expect(lesson.vocab.length).toBeGreaterThanOrEqual(65);
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(60);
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

  it("has the 25 planned sections in order", () => {
    expect(lesson.sections.map((section) => section.heading)).toEqual([
      "Lernziele: Was du in dieser Lektion lernst",
      "Länder ohne Artikel: Deutschland, Frankreich und Spanien",
      "Länder mit Artikel: die Schweiz, die Türkei und die USA",
      "Warum sich der Artikel ändert: aus, in und der Kasus",
      "Woher? Herkunft mit aus + Dativ",
      "Wo? Ort mit in + Dativ",
      "Wohin? Ziel mit nach oder in + Akkusativ",
      "Die Präpositionen im Vergleich: aus, in, nach",
      "Sprachen benennen: Deutsch, Englisch und Französisch",
      "Sprachkenntnisse ausdrücken: von kein bis fließend",
      "Fragen über Sprachen und Lernen",
      "Sprache als Nomen und Adjektiv: Großschreibung",
      "Sprachen, Dialekte und Sprachfamilien",
      "Nationalitäten als Adjektiv: Ich bin deutsch",
      "Nationalitäten als Nomen: Ich bin Deutscher oder Deutsche",
      "Nationalitäten im Überblick: Land, Sprache und Menschen",
      "Land, Sprache, Nationalität: Wörter unterscheiden",
      "Verben und Konjugation: kommen, wohnen, fahren, sprechen, lernen, sein",
      "Satzanalyse 1: Woher und Wo",
      "Satzanalyse 2: Wohin und Sprachen",
      "Dialog 1: Sich kennenlernen",
      "Dialog 2: Über Reisen sprechen",
      "Sprechen: Stell dich vor",
      "Die häufigsten Fehler",
      "Wiederholung: Das Wichtigste auf einen Blick",
    ]);
  });

  it("covers the complete country, language, and nationality scope", () => {
    const content = JSON.stringify(lesson);
    for (const concept of [
      "die Schweiz",
      "die Türkei",
      "die USA",
      "der Iran",
      "der Irak",
      "die Niederlande",
      "der Libanon",
      "die Ukraine",
      "der Sudan",
      "der Jemen",
      "die Slowakei",
      "die Philippinen",
      "Südsudan",
      "Tschad",
      "Mongolei",
      "Moldau",
      "Dominikanische Republik",
      "Bahamas",
      "Malediven",
      "Seychellen",
      "Elfenbeinküste",
      "Belgien",
      "Dänemark",
      "Schweden",
      "Norwegen",
      "Finnland",
      "Portugal",
      "Rumänien",
      "Ungarn",
      "Tschechien",
      "Kroatien",
      "Marokko",
      "Kenia",
      "Kanada",
      "Brasilien",
      "Australien",
      "Südkorea",
      "Portugiesisch",
      "Niederländisch",
      "Tschechisch",
      "Ungarisch",
      "Rumänisch",
      "Bulgarisch",
      "Ukrainisch",
      "Schwedisch",
      "Norwegisch",
      "Dänisch",
      "Finnisch",
      "Arabisch",
      "Hebräisch",
      "Urdu",
      "Bengalisch",
      "Koreanisch",
      "Vietnamesisch",
      "Thailändisch",
      "Swahili",
      "Persisch",
      "Sprachen, Dialekte und Sprachfamilien",
      "Sprachfamilien",
      "German-speaking countries and regions",
      "Luxemburg",
      "Südtirol",
      "aus der Schweiz",
      "in der Schweiz",
      "in die Schweiz",
      "aus den USA",
      "in den USA",
      "in die USA",
      "aus dem Iran",
      "im Iran",
      "in den Iran",
      "Woher",
      "Wo",
      "Wohin",
      "nach Deutschland",
      "der Deutsche",
      "die Deutsche",
      "der Schweizer",
      "die Schweizerin",
      "Rätoromanisch",
      "Hindi",
      "Englisch (Amtssprache auf Bundesebene) und viele weitere Sprachen",
      "Deutsch, Französisch, Italienisch, Rätoromanisch",
      "Hindi, Englisch und viele weitere Sprachen",
      "Sprache(n)",
      "Satzanalyse 1: Woher und Wo",
      "Satzanalyse 2: Wohin und Sprachen",
      "Dialog 1: Sich kennenlernen",
      "Dialog 2: Über Reisen sprechen",
      "Sprechen: Stell dich vor",
      "häufige Fehler",
      "Wiederholung: Das Wichtigste auf einen Blick",
      "Abschlusstest",
      "Ich komme aus Deutschland.",
      "Ich wohne in Deutschland.",
      "Ich fahre nach Deutschland.",
      "Ich wohne in der Schweiz.",
      "Ich fahre in die Schweiz.",
      "Woher kommst du?",
      "Wo wohnst du?",
      "Wohin fährst du?",
      "Welche Sprachen sprichst du?",
      "Ich bin deutsch.",
      "Ich bin Deutscher.",
      "Ich bin Deutsche.",
      "Ich bin Schweizerin.",
      "Ich spreche kein Deutsch.",
      "Ich spreche ein bisschen Deutsch.",
      "Ich spreche etwas Deutsch.",
      "Ich spreche Deutsch, aber nicht sehr gut.",
      "Ich spreche gut Deutsch.",
      "Ich spreche fließend Deutsch.",
      "Ich lerne gerade Deutsch.",
      "Ich lerne die deutsche Sprache.",
      "Das englische Buch ist interessant.",
      "Die französische Küche ist bekannt.",
    ]) {
      expect(content, concept).toContain(concept);
    }
  });

  it("has sequential ids and at least ten final Abschlusstest exercises", () => {
    lesson.exercises.forEach((exercise, index) => {
      expect(exercise.id).toBe(`ls${String(index + 1).padStart(2, "0")}`);
    });
    expect(new Set(lesson.exercises.map((exercise) => exercise.id)).size).toBe(
      lesson.exercises.length,
    );
    const finalTests = lesson.exercises.filter((exercise) =>
      exercise.title.startsWith("Abschlusstest "),
    );
    expect(finalTests.length).toBeGreaterThanOrEqual(10);
    const lastTen = lesson.exercises.slice(-10);
    expect(lastTen.every((exercise) => exercise.title.startsWith("Abschlusstest "))).toBe(
      true,
    );
  });

  it("has rich audio vocabulary with unique kebab-case ids and consistent parts", () => {
    const allowedParts = new Set([
      "country",
      "language",
      "nationality",
      "question",
      "phrase",
      "verb",
      "noun",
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
      "Deutschland",
      "Österreich",
      "die Schweiz",
      "Frankreich",
      "Französisch",
      "Spanisch",
      "Italienisch",
      "Welche Sprachen sprichst du?",
      "Woher kommst du?",
      "Wohin fährst du?",
      "Ich wohne in der Schweiz.",
    ]) {
      expect(
        lesson.vocab.some((item) => item.de === required),
        required,
      ).toBe(true);
    }
    const byId = new Map(lesson.vocab.map((item) => [item.id, item]));
    expect(byId.get("das-land")?.plural).toBe("die Länder");
    expect(byId.get("die-sprache")?.plural).toBe("die Sprachen");
    expect(byId.get("die-nationalitaet")?.plural).toBe("die Nationalitäten");
    expect(byId.get("der-einwohner")?.plural).toBe("die Einwohner");
    expect(byId.get("der-deutsche")?.plural).toBe("die Deutschen");
    expect(byId.get("der-franzose")?.plural).toBe("die Franzosen");
    expect(byId.get("der-spanier")?.plural).toBe("die Spanier");
    expect(byId.get("die-spanierin")?.plural).toBe("die Spanierinnen");
    expect(byId.get("der-oesterreicher")?.plural).toBe("die Österreicher");
    expect(byId.get("die-oesterreicherin")?.plural).toBe("die Österreicherinnen");
    expect(byId.get("die-schweizerin")?.plural).toBe("die Schweizerinnen");
  });

  it("has valid exercise shapes, fill-blank hints and translations, and unique word-order chunks", () => {
    for (const exercise of lesson.exercises) {
      if (exercise.type === "fill-blank") {
        const placeholders = exercise.sentence.match(/___/g)?.length ?? 0;
        expect(placeholders, exercise.id).toBe(exercise.blanks.length);
        expect(exercise.translation?.trim().length, exercise.id).toBeGreaterThan(0);
        for (const blank of exercise.blanks) {
          expect(blank.answers.length, exercise.id).toBeGreaterThan(0);
          expect(blank.answers.every((answer) => answer.trim().length > 0), exercise.id).toBe(
            true,
          );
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
        const left = exercise.pairs.map(([l]) => l);
        const right = exercise.pairs.map(([, r]) => r);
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
    expect(listenings.some((exercise) => /[.?]$/.test(exercise.prompt))).toBe(true);
    expect(JSON.stringify(listenings)).toContain("die Schweiz");

    const flashcards = lesson.exercises.filter((exercise) => exercise.type === "flashcard");
    expect(
      flashcards.some((exercise) =>
        exercise.items.some(
          (item) =>
            item.back.includes("Sprache") &&
            item.back.includes("Männlich") &&
            item.back.includes("Weiblich"),
        ),
      ),
    ).toBe(true);
  });

  it("groups vocabulary by category and includes an interactive country explorer", () => {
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
    const explorer = lesson.sections
      .flatMap((section) => section.blocks)
      .find((block) => block.type === "country-explorer");
    expect(explorer).toBeDefined();
    if (explorer?.type !== "country-explorer") return;
    expect(explorer.items.length).toBeGreaterThanOrEqual(10);
    expect(
      explorer.items.some(
        (item) =>
          item.country === "die Schweiz" &&
          item.from === "aus der Schweiz" &&
          item.to === "in die Schweiz",
      ),
    ).toBe(true);
    expect(
      explorer.items.some(
        (item) =>
          item.country === "die USA" &&
          item.from === "aus den USA" &&
          item.to === "in die USA",
      ),
    ).toBe(true);
  });

  it("adds pronunciation audio to every country and language list table", () => {
    const audioCaptions = [
      "Countries without articles in Europe",
      "Countries without articles around the world",
      "Core countries with an article: origin, location, destination",
      "Additional article countries to recognise",
      "Languages in Europe",
      "Languages around the world",
      "Language or country? Do not mix them",
      "Countries, languages, and nationalities overview",
      "German-speaking countries and regions",
      "Language ability from zero to fluent",
      "Questions about languages and learning",
      "Language as noun or adjective: capitalization",
      "Origin questions and answers",
      "Location questions and answers",
      "Destination questions and answers",
      "Adjective, noun masculine, noun feminine",
      "Germany: five words that look similar",
      "France: country, language, adjective, nouns",
      "Spain: country, language, adjective, nouns",
      "Italy: country, language, adjective, nouns",
    ];
    const tables = lesson.sections.flatMap((section) =>
      section.blocks.filter((block) => block.type === "table"),
    );
    for (const caption of audioCaptions) {
      const table = tables.find(
        (block) => block.type === "table" && block.caption === caption,
      );
      expect(table, caption).toBeDefined();
      if (table?.type !== "table") continue;
      expect(table.rowSpeak?.length, caption).toBe(table.rows.length);
      table.rows.forEach((_, index) => {
        expect(
          table.rowSpeak?.[index]?.trim().length,
          `${caption} row ${index + 1}`,
        ).toBeGreaterThan(0);
      });
    }
    expect(
      lesson.sections.some((section) =>
        section.blocks.some(
          (block) =>
            block.type === "table" &&
            block.caption === "Languages in Europe" &&
            block.rows.length >= 24,
        ),
      ),
    ).toBe(true);
    expect(lesson.vocab.length).toBeGreaterThanOrEqual(180);
  });

  it("resolves detailed bilingual explanations for correct and wrong answers", () => {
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
