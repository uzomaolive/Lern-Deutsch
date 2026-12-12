import type { Lesson, Unit } from "../../../schema";
import { sichVorstellenA2 } from "./sich-vorstellen-a2";
import { charaktereigenschaften } from "./charaktereigenschaften";
import { adjektivendungenNominativ } from "./adjektivendungen-nominativ";
import { adjektivendungenAkkusativ } from "./adjektivendungen-akkusativ";

function planned(id: string, title: string, summary: string): Lesson {
  return { id, title, summary, status: "planned", sections: [], vocab: [], exercises: [] };
}

/**
 * The grammar sequence from Learn German Original's A2 course, added on top
 * of the thematic units. Overlapping topics are already covered in the
 * thematic chapters; this unit fills the dedicated grammar gaps.
 */
export const a2Grammatik: Unit = {
  id: "a2-grammatik",
  title: "A2 Grammatik Kurs",
  theme: "Learn German Original A2 sequence: adjectives, clauses, past tenses, passive, and exam writing",
  lessons: [
    sichVorstellenA2,
    charaktereigenschaften,
    adjektivendungenNominativ,
    adjektivendungenAkkusativ,
    planned(
      "adjektivendungen-dativ",
      "Adjektivendungen: Dativ",
      "Adjective endings after der- and ein-words in the dative.",
    ),
    planned(
      "genitiv",
      "Der Genitiv",
      "The fourth case: possession with des and der, and when to use von + dative instead.",
    ),
    planned(
      "adjektivendungen-genitiv",
      "Adjektivendungen: Genitiv",
      "Adjective endings in the genitive for recognition and formal writing.",
    ),
    planned(
      "obwohl",
      "Nebensätze mit obwohl",
      "Contrast clauses with verb-final word order: Obwohl es regnet, gehe ich spazieren.",
    ),
    planned(
      "indirekte-fragen",
      "Indirekte Fragen",
      "Polite indirect questions: Können Sie mir sagen, wo der Bahnhof ist?",
    ),
    planned(
      "waehrend-bevor",
      "Nebensätze mit während und bevor",
      "Simultaneous and prior actions with verb-final clauses.",
    ),
    planned(
      "relativsaetze-nominativ",
      "Relativsätze: Nominativ",
      "Relative clauses with der, die, das as the subject.",
    ),
    planned(
      "relativsaetze-akkusativ",
      "Relativsätze: Akkusativ",
      "Relative pronouns in the accusative: den, die, das, die.",
    ),
    planned(
      "relativsaetze-dativ",
      "Relativsätze: Dativ",
      "Relative pronouns in the dative: dem, der, dem, denen.",
    ),
    planned(
      "relativsaetze-genitiv",
      "Relativsätze: Genitiv",
      "Relative pronouns in the genitive for recognition.",
    ),
    planned(
      "relativpronomen-wer-was",
      "Relativpronomen: wer und was",
      "Free relative clauses: Wer kommt, ... and Was du sagst, ...",
    ),
    planned(
      "indefinite-pronomen",
      "Indefinitpronomen",
      "etwas, nichts, jemand, niemand, alle, manche, jeder, beide.",
    ),
    planned(
      "praeteritum-regelmaessig",
      "Präteritum: regelmäßige Verben",
      "Simple past endings for regular verbs in stories and reports.",
    ),
    planned(
      "praeteritum-unregelmaessig",
      "Präteritum: unregelmäßige Verben",
      "Common irregular simple past forms for reading and storytelling.",
    ),
    planned(
      "als-nebensatz",
      "Nebensätze mit als",
      "One-time past events: Als ich Kind war, ...",
    ),
    planned(
      "kindheit",
      "Wie war Ihre Kindheit?",
      "Talk about childhood, school, games, and family life in the past.",
    ),
    planned(
      "stadt-oder-land",
      "Stadt oder Land?",
      "Advantages and disadvantages of city and countryside life.",
    ),
    planned(
      "infinitiv-ohne-zu",
      "Infinitiv ohne zu",
      "Modal verbs, perception verbs, and other verbs that take a bare infinitive.",
    ),
    planned(
      "plusquamperfekt",
      "Plusquamperfekt",
      "The past before the past: hatte gemacht, war gefahren.",
    ),
    planned(
      "nachdem-seitdem",
      "nachdem und seitdem",
      "Sequence and duration with nachdem and seitdem.",
    ),
    planned(
      "vermutungen",
      "Vermutungen ausdrücken",
      "Probably, maybe, certainly: expressing assumptions about a situation.",
    ),
    planned(
      "bild-beschreiben",
      "Ein Bild beschreiben",
      "Describe a picture: people, place, action, and atmosphere.",
    ),
    planned(
      "adjektive-als-nomen",
      "Adjektive als Nomen",
      "das Gute, der Bekannte, die Erwachsenen: adjectives used as nouns.",
    ),
    planned(
      "passiv-teil-1",
      "Passiv: Teil 1",
      "Present passive with werden: Das Haus wird gebaut.",
    ),
    planned(
      "passiv-teil-2",
      "Passiv: Teil 2",
      "Passive with modal verbs and in the past for recognition.",
    ),
    planned(
      "rezept-schreiben",
      "Ein Rezept schreiben",
      "Write and understand a recipe with imperatives and passive forms.",
    ),
    planned(
      "vorschlaege-konjunktiv",
      "Vorschläge mit Konjunktiv II",
      "Suggestions: Wir könnten ... / Wie wäre es mit ...?",
    ),
    planned(
      "sms-schreiben",
      "Eine SMS schreiben",
      "Short exam-style messages: greeting, three points, closing.",
    ),
    planned(
      "gefuehle",
      "Gefühle ausdrücken",
      "Happy, sad, annoyed, relieved, and surprised: describing emotions.",
    ),
    planned(
      "halbformeller-brief",
      "Halbformeller Brief",
      "Goethe A2 Schreiben Teil 2: a semi-formal letter with three content points.",
    ),
    planned(
      "urlaub-erzaehlen",
      "Urlaub erzählen",
      "Talk about a trip: destination, transport, accommodation, activities, opinion.",
    ),
    planned(
      "gemeinsam-planen",
      "Gemeinsam planen",
      "Goethe A2 Sprechen Teil 3: plan something together and reach an agreement.",
    ),
    planned(
      "dialoge",
      "10 authentische Dialoge",
      "Ten everyday situations with natural German dialogues and comprehension tasks.",
    ),
  ],
};
