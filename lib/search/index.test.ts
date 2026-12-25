import { describe, expect, it } from "vitest";
import { repository } from "@/content";
import {
  normalizeSearchText,
  searchIndexStats,
  searchSite,
  type VocabularySearchResult,
} from "./index";

describe("site search index", () => {
  it("finds known lessons by title", () => {
    const satzanalyse = searchSite("Satzanalyse");
    const lesson = satzanalyse.items.find(
      (item) =>
        item.type === "lesson" &&
        item.url === "/l/a1/feinschliff/satzanalyse",
    );

    expect(lesson).toBeDefined();
    if (lesson?.type === "lesson") {
      expect(lesson.title).toContain("Satzanalyse");
      expect(lesson.levelLabel).toBe("A1");
      expect(lesson.unitTitle).toContain("Feinschliff");
      expect(lesson.headings[0]).toMatchObject({
        heading: "Die fünf Fragen",
        headingEn: "The five questions",
        anchor: "section-1",
      });
      expect(lesson.titleEn).toBe(
        "Sentence analysis: understanding every sentence",
      );
      expect(lesson.snippet.length).toBeGreaterThan(0);
    }

    const wetter = searchSite("Wettervorhersage");
    expect(wetter.items[0]).toMatchObject({
      type: "lesson",
      title: "Wettervorhersage",
      url: "/l/a2/wetter-und-natur/wettervorhersage",
      levelLabel: "A2",
    });
  });

  it("matches multi-word queries across linked fields and English glosses", () => {
    const lesson = searchSite("wetter morgen");
    expect(
      lesson.items.some(
        (item) =>
          item.type === "lesson" &&
          item.url === "/l/a2/wetter-und-natur/wettervorhersage",
      ),
    ).toBe(true);

    const grammar = searchSite("five questions", "grammar");
    const topic = grammar.items.find(
      (item) =>
        item.type === "grammar" &&
        item.title === "Die fünf Fragen" &&
        item.url === "/l/a1/feinschliff/satzanalyse#section-1",
    );
    expect(topic).toBeDefined();
  });

  it("finds vocabulary with umlaut and transliteration handling", () => {
    expect(normalizeSearchText("Übung, Straße & Kühlschrank")).toBe(
      "uebung strasse kuehlschrank",
    );

    const uebung = searchSite("Uebung", "vocabulary");
    const exercise = uebung.items.find(
      (item): item is VocabularySearchResult =>
        item.type === "vocabulary" && item.de === "die Übung",
    );
    expect(exercise).toBeDefined();
    expect(exercise?.en).toBe("the exercise");
    expect(exercise?.url).toContain("#vocabulary");

    const kuehlschrank = searchSite("Kuehlschrank", "vocabulary");
    expect(
      kuehlschrank.items.some(
        (item) =>
          item.type === "vocabulary" && item.de === "der Kühlschrank",
      ),
    ).toBe(true);

    const strasse = searchSite("strasse", "vocabulary");
    expect(
      strasse.items.some(
        (item) => item.type === "vocabulary" && item.de === "die Straße",
      ),
    ).toBe(true);

    const muede = searchSite("muede", "vocabulary");
    expect(
      muede.items.some(
        (item) => item.type === "vocabulary" && item.de === "müde",
      ),
    ).toBe(true);
  });

  it("filters by type while returning counts for every type", () => {
    const all = searchSite("Wetter");
    const lessons = searchSite("Wetter", "lessons");
    const vocabulary = searchSite("Wetter", "vocabulary");
    const grammar = searchSite("Wetter", "grammar");

    expect(lessons.items.length).toBeGreaterThan(0);
    expect(lessons.items.every((item) => item.type === "lesson")).toBe(true);
    expect(vocabulary.items.length).toBeGreaterThan(0);
    expect(
      vocabulary.items.every((item) => item.type === "vocabulary"),
    ).toBe(true);
    expect(grammar.items.length).toBeGreaterThan(0);
    expect(grammar.items.every((item) => item.type === "grammar")).toBe(true);

    expect(lessons.counts).toEqual(all.counts);
    expect(vocabulary.counts).toEqual(all.counts);
    expect(grammar.counts).toEqual(all.counts);
    expect(all.counts.all).toBe(
      all.counts.lessons + all.counts.vocabulary + all.counts.grammar,
    );
    expect(lessons.items).toHaveLength(all.counts.lessons);
    expect(vocabulary.items).toHaveLength(all.counts.vocabulary);
    expect(grammar.items).toHaveLength(all.counts.grammar);
    expect(all.total).toBe(all.counts.all);
  });

  it("returns empty results for an empty query", () => {
    const result = searchSite("   ", "vocabulary");

    expect(result.items).toEqual([]);
    expect(result.total).toBe(0);
    expect(result.counts).toEqual({
      all: 0,
      lessons: 0,
      vocabulary: 0,
      grammar: 0,
    });
  });

  it("ranks exact titles above partial matches", () => {
    const result = searchSite("Wettervorhersage");
    expect(result.items[0]).toMatchObject({
      type: "lesson",
      title: "Wettervorhersage",
    });

    const vocab = searchSite("die Übung", "vocabulary");
    expect(vocab.items[0]).toMatchObject({
      type: "vocabulary",
      de: "die Übung",
    });
  });

  it("deduplicates vocabulary while keeping all lesson contexts", () => {
    const result = searchSite("der Nachbar", "vocabulary");
    const matches = result.items.filter(
      (item): item is VocabularySearchResult =>
        item.type === "vocabulary" &&
        item.de === "der Nachbar" &&
        item.en === "the neighbor",
    );

    expect(matches).toHaveLength(1);
    expect(matches[0].contexts.length).toBeGreaterThan(1);
    expect(matches[0].contexts[0].url).toContain("#vocabulary");
    expect(matches[0].levelLabel).toBe("A1");
  });

  it("reports index statistics for ready lessons only", () => {
    const stats = searchIndexStats();
    const ready = repository.readyLessons();

    expect(stats.lessons).toBe(ready.length);
    expect(stats.vocabulary).toBeGreaterThan(0);
    expect(stats.grammar).toBeGreaterThan(0);
    expect(stats.total).toBe(
      stats.lessons + stats.vocabulary + stats.grammar,
    );
    expect(stats.rawVocabulary).toBeGreaterThan(stats.vocabulary);
    expect(stats.duplicateVocabulary).toBe(
      stats.rawVocabulary - stats.vocabulary,
    );
    expect(
      stats.byLevel.a1.lessons +
        stats.byLevel.a2.lessons +
        stats.byLevel.b1.lessons +
        stats.byLevel.b2.lessons,
    ).toBe(stats.lessons);
    expect(
      stats.byLevel.a1.vocabulary +
        stats.byLevel.a2.vocabulary +
        stats.byLevel.b1.vocabulary +
        stats.byLevel.b2.vocabulary,
    ).toBe(stats.vocabulary);
    expect(
      stats.byLevel.a1.grammar +
        stats.byLevel.a2.grammar +
        stats.byLevel.b1.grammar +
        stats.byLevel.b2.grammar,
    ).toBe(stats.grammar);
  });
});
