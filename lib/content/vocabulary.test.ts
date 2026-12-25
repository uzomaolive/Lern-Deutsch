import { describe, expect, it } from "vitest";
import { halloUndGutenTag } from "@/content/a1/units/hallo-und-guten-tag";
import type { VocabItem } from "@/content/schema";
import {
  classifyVocabImportance,
  countVocabImportance,
  resolveLessonVocabulary,
} from "./vocabulary";

const items: VocabItem[] = [
  {
    id: "gruss",
    de: "der Gruß",
    en: "the greeting",
    part: "noun m.",
    plural: "die Grüße",
  },
  {
    id: "moin",
    de: "Moin!",
    en: "Hello! (northern Germany, any time of day)",
    part: "interjection",
    phrase: true,
  },
  {
    id: "frage",
    de: "Wie geht es dir?",
    en: "How are you?",
    part: "phrase",
    phrase: true,
  },
];

describe("lesson vocabulary helpers", () => {
  it("uses explicit metadata for importance, examples, and pronunciation", () => {
    const resolved = resolveLessonVocabulary(
      [items[0]],
      {
        gruss: {
          importance: "essential",
          example: "Ein freundlicher Gruß.",
          exampleEn: "A friendly greeting.",
          pronunciation: "dair groos",
        },
      },
    );

    expect(resolved[0]).toMatchObject({
      importance: "essential",
      article: "der",
      gender: "Masculine",
      plural: "die Grüße",
      example: "Ein freundlicher Gruß.",
      exampleEn: "A friendly greeting.",
      pronunciation: "dair groos",
    });
  });

  it("falls back to clear heuristics and examples from the lesson", () => {
    const resolved = resolveLessonVocabulary(items, {}, [
      {
        heading: "Beispiel",
        blocks: [
          {
            type: "example",
            de: "Hallo Anna! Wie geht es dir?",
            en: "Hello Anna! How are you?",
          },
        ],
      },
    ]);

    expect(classifyVocabImportance(items[0])).toBe("essential");
    expect(classifyVocabImportance(items[1])).toBe("additional");
    expect(classifyVocabImportance(items[2])).toBe("useful");
    expect(resolved[2].example).toBe("Hallo Anna! Wie geht es dir?");
    expect(resolved[2].exampleEn).toBe("Hello Anna! How are you?");
    expect(countVocabImportance(resolved)).toEqual({
      essential: 1,
      useful: 1,
      additional: 1,
    });
  });

  it("places the Hallo lesson's key phrases in the right categories", () => {
    const resolved = resolveLessonVocabulary(
      halloUndGutenTag.vocab,
      halloUndGutenTag.vocabMeta,
      halloUndGutenTag.sections,
    );
    const byId = new Map(resolved.map((item) => [item.id, item]));

    for (const id of [
      "hallo-hallo",
      "hallo-guten-morgen",
      "hallo-guten-tag",
      "hallo-guten-abend",
      "hallo-tschuss",
      "hallo-auf-wiedersehen",
    ]) {
      expect(byId.get(id)?.importance, id).toBe("essential");
    }
    for (const id of [
      "hallo-wie-geht-es-dir",
      "hallo-wie-heissen-sie",
      "hallo-ich-heisse",
      "hallo-freut-mich",
      "hallo-bis-morgen",
    ]) {
      expect(byId.get(id)?.importance, id).toBe("useful");
    }
    for (const id of [
      "hallo-moin",
      "hallo-servus",
      "hallo-gruess-gott",
      "hallo-gruezi",
    ]) {
      expect(byId.get(id)?.importance, id).toBe("additional");
    }
    expect(byId.get("hallo-gruss")).toMatchObject({
      example: "Ein freundlicher Gruß.",
      exampleEn: "A friendly greeting.",
      article: "der",
      gender: "Masculine",
    });
  });
});
