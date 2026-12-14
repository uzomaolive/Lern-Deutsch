import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const adjektivdeklination: Lesson = {
  id: "adjektivdeklination",
  title: "Adjektivdeklination",
  summary:
    "Consolidate adjective endings after der-words, ein-words, and with no article across the nominative, accusative, and dative.",
  status: "ready",
  sections: [
    {
      heading: "Die drei Typen der Adjektivdeklination",
      blocks: [
        {
          type: "paragraph",
          text: "German adjectives take an ending when they stand before a noun. The ending depends on three things: the gender of the noun, the case, and the word before the adjective. There are three patterns: after a der-word such as der or dieser, after an ein-word such as ein or mein, and with no article at all.",
        },
        {
          type: "table",
          caption: "Überblick mit dem Nomen der Wein",
          head: ["Typ", "Nominativ", "Akkusativ", "Dativ"],
          rows: [
            ["der-Wort", "der gute Wein", "den guten Wein", "dem guten Wein"],
            ["ein-Wort", "ein guter Wein", "einen guten Wein", "einem guten Wein"],
            ["ohne Artikel", "guter Wein", "guten Wein", "gutem Wein"],
          ],
        },
        {
          type: "paragraph",
          text: "Notice two patterns. In the dative, the adjective always ends in -en. In the nominative masculine, the der-word already shows the gender, while ein has no ending, so the adjective takes -er: ein guter Wein.",
        },
        {
          type: "example",
          de: "Der gute Wein steht im Keller.",
          en: "The good wine is in the basement.",
        },
        {
          type: "example",
          de: "Ich kaufe einen guten Wein.",
          en: "I am buying a good wine.",
        },
        {
          type: "tip",
          text: "After der-words the adjective is weak (-e or -en). After ein-words it is mixed: it takes -en in most forms and shows -er, -es, or -e where ein has no ending or looks like eine.",
        },
      ],
    },
    {
      heading: "Nach der-Wörtern: -e oder -en",
      blocks: [
        {
          type: "paragraph",
          text: "After der-words such as der, die, das, dieser, jeder, and welcher, the adjective has only two endings: -e and -en. Nominative singular and accusative feminine and neuter take -e. Masculine accusative and every dative form take -en. In the dative plural, the noun also adds -n: den guten Kindern.",
        },
        {
          type: "table",
          caption: "Schwache Deklination",
          head: ["Genus", "Nominativ", "Akkusativ", "Dativ"],
          rows: [
            ["maskulin", "der gute Mann", "den guten Mann", "dem guten Mann"],
            ["feminin", "die gute Frau", "die gute Frau", "der guten Frau"],
            ["neutrum", "das gute Kind", "das gute Kind", "dem guten Kind"],
            ["Plural", "die guten Kinder", "die guten Kinder", "den guten Kindern"],
          ],
        },
        {
          type: "example",
          de: "Der kleine Junge spielt im Garten.",
          en: "The little boy is playing in the garden.",
        },
        {
          type: "example",
          de: "Ich kaufe den roten Apfel.",
          en: "I am buying the red apple.",
        },
        {
          type: "tip",
          text: "In the dative, after any der-word, the adjective ends in -en: mit dem neuen Auto, in der kleinen Wohnung, bei den alten Freunden.",
        },
      ],
    },
    {
      heading: "Nach ein-Wörtern: gemischt",
      blocks: [
        {
          type: "paragraph",
          text: "After ein-words such as ein, kein, mein, dein, sein, ihr, unser, and euer, the adjective takes the ending that the definite article would show when ein has no ending. Nominative masculine: ein guter Mann, like der gute Mann. Nominative and accusative neuter: ein gutes Kind, like das gute Kind. Feminine nominative and accusative: eine gute Frau, like die gute Frau. In all other forms the adjective takes -en.",
        },
        {
          type: "table",
          caption: "Gemischte Deklination",
          head: ["Genus", "Nominativ", "Akkusativ", "Dativ"],
          rows: [
            ["maskulin", "ein guter Mann", "einen guten Mann", "einem guten Mann"],
            ["feminin", "eine gute Frau", "eine gute Frau", "einer guten Frau"],
            ["neutrum", "ein gutes Kind", "ein gutes Kind", "einem guten Kind"],
            ["Plural", "keine guten Kinder", "keine guten Kinder", "keinen guten Kindern"],
          ],
        },
        {
          type: "example",
          de: "Ein freundlicher Nachbar hilft mir.",
          en: "A friendly neighbor helps me.",
        },
        {
          type: "example",
          de: "Ich habe eine neue Wohnung.",
          en: "I have a new apartment.",
        },
        {
          type: "tip",
          text: "Look at the article first. If it is einem, einen, einer, or keinen, the adjective ends in -en. If it is ein or eine, check the gender: ein guter Mann, ein gutes Kind, eine gute Frau.",
        },
      ],
    },
    {
      heading: "Ohne Artikel: das Adjektiv trägt die Endung",
      blocks: [
        {
          type: "paragraph",
          text: "Without an article, the adjective shows the case and gender itself, like the definite article. Masculine nominative takes -er, feminine takes -e, neuter takes -es, and plural takes -e. In the accusative, only masculine changes to -en. In the dative, masculine and neuter take -em, feminine takes -er, and plural takes -en. The plural noun also adds -n in the dative.",
        },
        {
          type: "table",
          caption: "Starke Deklination",
          head: ["Genus", "Nominativ", "Akkusativ", "Dativ"],
          rows: [
            ["maskulin", "guter Wein", "guten Wein", "gutem Wein"],
            ["feminin", "gute Milch", "gute Milch", "guter Milch"],
            ["neutrum", "gutes Brot", "gutes Brot", "gutem Brot"],
            ["Plural", "gute Freunde", "gute Freunde", "guten Freunden"],
          ],
        },
        {
          type: "example",
          de: "Ich trinke gern kaltes Wasser.",
          en: "I like drinking cold water.",
        },
        {
          type: "example",
          de: "Mit gutem Wein schmeckt das Essen besser.",
          en: "The food tastes better with good wine.",
        },
        {
          type: "tip",
          text: "These endings appear in many fixed phrases and menus: frischer Kaffee, kaltes Wasser, mit gutem Wein, gute Freunde.",
        },
      ],
    },
    {
      heading: "Die häufigsten Fehler",
      blocks: [
        {
          type: "table",
          caption: "Fehler und die Lösung",
          head: ["Fehler", "Besser", "Warum"],
          rows: [
            [
              "Ich kaufe den guter Apfel.",
              "Ich kaufe den guten Apfel.",
              "After den in the accusative masculine, the adjective ends in -en.",
            ],
            [
              "Ein gute Frau hilft mir.",
              "Eine gute Frau hilft mir.",
              "Feminine nominative needs the article eine, and the adjective ends in -e.",
            ],
            [
              "Wir wohnen in einem klein Haus.",
              "Wir wohnen in einem kleinen Haus.",
              "In the dative after einem, the adjective ends in -en.",
            ],
            [
              "Ich trinke gern kalt Wasser.",
              "Ich trinke gern kaltes Wasser.",
              "Without an article, a neuter accusative adjective takes -es: kaltes Wasser.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "gut", de: "gut", en: "good", part: "adjective", audio: true },
    { id: "neu", de: "neu", en: "new", part: "adjective", audio: true },
    { id: "alt", de: "alt", en: "old", part: "adjective", audio: true },
    { id: "klein", de: "klein", en: "small", part: "adjective", audio: true },
    { id: "gross", de: "groß", en: "big", part: "adjective", audio: true },
    { id: "schoen", de: "schön", en: "beautiful, nice", part: "adjective", audio: true },
    { id: "lecker", de: "lecker", en: "tasty", part: "adjective", audio: true },
    { id: "freundlich", de: "freundlich", en: "friendly", part: "adjective", audio: true },
    { id: "ruhig", de: "ruhig", en: "quiet", part: "adjective", audio: true },
    { id: "das-haus", de: "das Haus", en: "the house", part: "noun n.", plural: "die Häuser", audio: true },
    { id: "die-wohnung", de: "die Wohnung", en: "the apartment", part: "noun f.", plural: "die Wohnungen", audio: true },
    { id: "der-wein", de: "der Wein", en: "the wine", part: "noun m.", plural: "die Weine", audio: true },
  ],
  exercises: [
    mc(
      "ad01",
      "Übung 1: Nach dem",
      "Wählen Sie die richtige Endung.",
      "Ich fahre mit dem ___ Zug.",
      ["neuen", "neue", "neuer"],
      0,
      "mit takes the dative, and after dem the adjective always ends in -en: mit dem neuen Zug.",
    ),
    mc(
      "ad02",
      "Übung 2: Nach ein",
      "Wählen Sie die richtige Endung.",
      "Das ist ein ___ Buch.",
      ["gutes", "gute", "gut"],
      0,
      "Buch is neuter. After ein in the nominative, the adjective takes the ending of das: ein gutes Buch.",
    ),
    fill1(
      "ad03",
      "Übung 3: Ohne Artikel",
      "Ergänzen Sie das Adjektiv.",
      "Ich trinke gern ___ Wasser.",
      "kaltes",
      "Wasser is neuter and has no article here. In the accusative neuter, the adjective takes -es: kaltes Wasser.",
      "kalt + Endung, Akkusativ neutrum",
      "I like drinking cold water.",
    ),
    fill1(
      "ad04",
      "Übung 4: Dativ Plural",
      "Ergänzen Sie das Adjektiv.",
      "Wir feiern mit ___ Freunden.",
      "guten",
      "Without an article in the dative plural, the adjective takes -en, and the noun adds -n: mit guten Freunden.",
      "gut + Endung, Dativ Plural",
      "We are celebrating with good friends.",
    ),
    fill1(
      "ad05",
      "Übung 5: Nach eine",
      "Ergänzen Sie das Adjektiv.",
      "Ich suche eine ___ Wohnung.",
      "ruhige",
      "Wohnung is feminine. After eine in the accusative, the adjective takes -e: eine ruhige Wohnung.",
      "ruhig + Endung, Akkusativ feminin",
      "I am looking for a quiet apartment.",
    ),
    wo(
      "ad06",
      "Übung 6: Der Nachbar",
      "Bauen Sie den Satz.",
      ["Der", "neue", "Nachbar", "ist", "sehr", "freundlich."],
      "After der in the nominative masculine, the adjective takes -e: der neue Nachbar.",
      "The new neighbor is very friendly.",
    ),
    {
      ...match(
        "ad07",
        "Übung 7: Adjektivformen verbinden",
        "Verbinden Sie den deutschen Ausdruck mit der englischen Bedeutung.",
        [
          ["der gute Wein", "the good wine (nominative)"],
          ["einen guten Wein", "a good wine (accusative)"],
          ["mit gutem Wein", "with good wine (dative, no article)"],
          ["ein gutes Buch", "a good book (nominative, neuter)"],
        ],
      ),
      explain:
        "After der-words the adjective is weak (-e or -en). After ein-words it changes between -er, -es, -e, and -en. Without an article it carries the full ending: gutem Wein.",
    },
    listen(
      "ad08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Wir wohnen in einer kleinen Wohnung mit einem großen Balkon.",
      [
        "We live in a small apartment with a big balcony.",
        "We live in a big apartment with a small balcony.",
        "We live in a small house with a big garden.",
      ],
      0,
      "kleinen and großen end in -en because both phrases are dative after einer and einem.",
    ),
  ],
};
