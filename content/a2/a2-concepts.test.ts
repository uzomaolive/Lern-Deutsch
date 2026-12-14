import { describe, expect, it } from "vitest";
import { repository } from "../index";

/**
 * Every concept in the A2 course list must resolve to a ready lesson. Some
 * concepts live in the grammar unit and some in the thematic units, so this
 * map is the single checklist for the full course.
 */
const concepts: [string, string, string][] = [
  ["Introducing yourself", "a2-grammatik", "sich-vorstellen-a2"],
  ["Character traits", "a2-grammatik", "charaktereigenschaften"],
  ["Subordinate clauses with dass", "alltagsgeschichten", "nebensaetze-dass"],
  ["Subordinate clauses with weil and da", "beziehungen-und-feste", "nebensaetze-weil"],
  ["Adjective endings: nominative", "a2-grammatik", "adjektivendungen-nominativ"],
  ["Adjective endings: accusative", "a2-grammatik", "adjektivendungen-akkusativ"],
  ["Adjective endings: dative", "a2-grammatik", "adjektivendungen-dativ"],
  ["Subordinate clauses with wenn", "alltagsgeschichten", "nebensaetze-wenn"],
  ["The genitive case", "a2-grammatik", "genitiv"],
  ["Adjective endings: genitive", "a2-grammatik", "adjektivendungen-genitiv"],
  ["Degrees of comparison: forms", "einkaufen-und-service", "komparativ-und-superlativ"],
  ["Degrees of comparison: comparisons", "wetter-und-natur", "als-und-wie"],
  ["Subordinate clauses with obwohl", "a2-grammatik", "obwohl"],
  ["deshalb and trotzdem", "arbeit-und-kommunikation", "deshalb-und-trotzdem"],
  ["The verb werden", "a2-grammatik", "werden"],
  ["Indirect questions", "a2-grammatik", "indirekte-fragen"],
  ["Subordinate clauses with während and bevor", "a2-grammatik", "waehrend-bevor"],
  ["Relative clauses: nominative", "a2-grammatik", "relativsaetze-nominativ"],
  ["Relative clauses: accusative", "a2-grammatik", "relativsaetze-akkusativ"],
  ["Relative clauses: dative", "a2-grammatik", "relativsaetze-dativ"],
  ["Relative clauses: genitive", "a2-grammatik", "relativsaetze-genitiv"],
  ["Relative pronouns wer and was", "a2-grammatik", "relativpronomen-wer-was"],
  ["Indefinite pronouns", "a2-grammatik", "indefinite-pronomen"],
  ["Preterite: modal verbs", "arbeit-und-kommunikation", "modalverben-im-praeteritum"],
  ["Preterite: regular verbs", "a2-grammatik", "praeteritum-regelmaessig"],
  ["Preterite: irregular verbs", "a2-grammatik", "praeteritum-unregelmaessig"],
  ["Subordinate clauses with als", "a2-grammatik", "als-nebensatz"],
  ["Childhood", "a2-grammatik", "kindheit"],
  ["City or countryside", "a2-grammatik", "stadt-oder-land"],
  ["Infinitive with zu", "einkaufen-und-service", "infinitiv-mit-zu"],
  ["Infinitive without zu", "a2-grammatik", "infinitiv-ohne-zu"],
  ["Past perfect", "a2-grammatik", "plusquamperfekt"],
  ["Conjunctions nachdem and seitdem", "a2-grammatik", "nachdem-seitdem"],
  ["Two-way prepositions", "wohnen-und-nachbarn", "wechselpraepositionen"],
  ["Expressing assumptions", "a2-grammatik", "vermutungen"],
  ["Polite requests", "freizeit-und-kultur", "konjunktiv-ii-bitten"],
  ["Describing a picture", "a2-grammatik", "bild-beschreiben"],
  ["Adjectives as nouns", "a2-grammatik", "adjektive-als-nomen"],
  ["Passive voice: part 1", "a2-grammatik", "passiv-teil-1"],
  ["Passive voice: part 2", "a2-grammatik", "passiv-teil-2"],
  ["Writing a recipe", "a2-grammatik", "rezept-schreiben"],
  ["Giving a suggestion", "a2-grammatik", "vorschlaege-konjunktiv"],
  ["Writing an SMS", "a2-grammatik", "sms-schreiben"],
  ["Expressing emotions", "a2-grammatik", "gefuehle"],
  ["Dream job and career", "lernen-und-berufswahl", "berufswahl"],
  ["Weather forecast", "wetter-und-natur", "wettervorhersage"],
  ["Semi-formal letter", "a2-grammatik", "halbformeller-brief"],
  ["Talking about a holiday", "a2-grammatik", "urlaub-erzaehlen"],
  ["Planning something together", "a2-grammatik", "gemeinsam-planen"],
  ["Authentic dialogues", "a2-grammatik", "dialoge"],
];

describe("A2 concept coverage", () => {
  it("has no planned lessons left in A2", () => {
    const level = repository.getLevel("a2");
    const planned = level?.units.flatMap((unit) =>
      unit.lessons.filter((lesson) => lesson.status !== "ready"),
    );
    expect(planned).toEqual([]);
  });

  it("maps all fifty concepts to ready lessons", () => {
    expect(concepts).toHaveLength(50);
    for (const [concept, unitId, lessonId] of concepts) {
      const unit = repository.getUnit("a2", unitId);
      expect(unit, `${concept}: missing unit ${unitId}`).toBeDefined();
      const lesson = unit?.lessons.find((item) => item.id === lessonId);
      expect(lesson, `${concept}: missing lesson ${lessonId}`).toBeDefined();
      expect(lesson?.status, `${concept}: ${lessonId}`).toBe("ready");
      expect(lesson?.sections.length, `${concept}: ${lessonId}`).toBeGreaterThanOrEqual(4);
      expect(lesson?.vocab.length, `${concept}: ${lessonId}`).toBeGreaterThanOrEqual(8);
      expect(lesson?.exercises.length, `${concept}: ${lessonId}`).toBeGreaterThanOrEqual(10);
    }
  });
});
