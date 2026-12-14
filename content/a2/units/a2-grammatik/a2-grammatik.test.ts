import { describe, expect, it } from "vitest";
import { repository } from "../../../index";

const unit = repository.getUnit("a2", "a2-grammatik")!;

describe("A2 Grammatik Kurs", () => {
  it("ships the complete A2 grammar sequence", () => {
    expect(unit.lessons).toHaveLength(41);
    const ready = unit.lessons.filter((lesson) => lesson.status === "ready");
    expect(ready.map((lesson) => lesson.id)).toEqual([
      "sich-vorstellen-a2",
      "charaktereigenschaften",
      "adjektivendungen-nominativ",
      "adjektivendungen-akkusativ",
      "adjektivendungen-dativ",
      "genitiv",
      "adjektivendungen-genitiv",
      "obwohl",
      "werden",
      "indirekte-fragen",
      "waehrend-bevor",
      "relativsaetze-nominativ",
      "relativsaetze-akkusativ",
      "relativsaetze-dativ",
      "relativsaetze-genitiv",
      "relativpronomen-wer-was",
      "indefinite-pronomen",
      "praeteritum-regelmaessig",
      "praeteritum-unregelmaessig",
      "als-nebensatz",
      "kindheit",
      "stadt-oder-land",
      "infinitiv-ohne-zu",
      "plusquamperfekt",
      "nachdem-seitdem",
      "vermutungen",
      "bild-beschreiben",
      "adjektive-als-nomen",
      "passiv-teil-1",
      "passiv-teil-2",
      "rezept-schreiben",
      "vorschlaege-konjunktiv",
      "sms-schreiben",
      "gefuehle",
      "halbformeller-brief",
      "urlaub-erzaehlen",
      "gemeinsam-planen",
      "dialoge",
      "verben-mit-festen-praepositionen",
      "relativsaetze-erkennen",
      "aussprache-und-connected-speech",
    ]);
    expect(unit.lessons.every((lesson) => lesson.status === "ready")).toBe(true);
  });

  it("gives every ready lesson sections, vocabulary, and practice", () => {
    for (const lesson of unit.lessons.filter((item) => item.status === "ready")) {
      expect(lesson.sections.length, lesson.id).toBeGreaterThanOrEqual(4);
      expect(lesson.vocab.length, lesson.id).toBeGreaterThanOrEqual(10);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(10);
    }
  });

  it("keeps planned lessons as empty shells", () => {
    for (const lesson of unit.lessons.filter((item) => item.status === "planned")) {
      expect(lesson.sections, lesson.id).toEqual([]);
      expect(lesson.vocab, lesson.id).toEqual([]);
      expect(lesson.exercises, lesson.id).toEqual([]);
    }
  });
});
