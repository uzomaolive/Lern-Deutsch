import type { Lesson } from "../../../schema";
import { cards, fill1, listen, mc, wo } from "../lesson-helpers";

export const alsUndWie: Lesson = {
  id: "als-und-wie",
  title: "als oder wie?",
  summary:
    "Use als for differences after a comparative and wie for equality with so ... wie.",
  status: "ready",
  sections: [
    {
      heading: "Der Unterschied: als und wie",
      blocks: [
        {
          type: "paragraph",
          text: "Use als after a comparative to show a difference: Berlin ist größer als Bonn. Use wie to show equality: Bonn ist nicht so groß wie Berlin. The pattern so + adjective + wie means as ... as.",
        },
        {
          type: "table",
          caption: "Vergleich mit als und wie",
          head: ["Form", "Bedeutung", "Beispiel"],
          rows: [
            ["Komparativ + als", "different", "Das Hotel ist teurer als die Pension."],
            ["so + Adjektiv + wie", "equal", "Das Hotel ist so teuer wie die Pension."],
            ["nicht so + Adjektiv + wie", "less", "Der Bus ist nicht so schnell wie der Zug."],
            ["doppelt so + Adjektiv + wie", "twice as", "Das Zimmer ist doppelt so groß wie meins."],
          ],
        },
      ],
    },
    {
      heading: "Gleichheit und Unterschiede",
      blocks: [
        {
          type: "example",
          de: "Mein Bruder ist so alt wie ich.",
          en: "My brother is as old as I am.",
        },
        {
          type: "example",
          de: "Im Sommer ist es in Polen nicht so heiß wie in Spanien.",
          en: "In summer it is not as hot in Poland as in Spain.",
        },
        {
          type: "example",
          de: "Die neue Wohnung ist doppelt so groß wie die alte.",
          en: "The new flat is twice as big as the old one.",
        },
      ],
    },
    {
      heading: "Zahlen und Mengen vergleichen",
      blocks: [
        {
          type: "table",
          caption: "Mengen",
          head: ["Ausdruck", "Beispiel"],
          rows: [
            ["mehr als", "Er arbeitet mehr als zehn Stunden."],
            ["weniger als", "Wir haben weniger als fünfzig Euro."],
            ["genauso viele ... wie", "Sie hat genauso viele Kurse wie ich."],
            ["so viel ... wie", "Ich trinke so viel Wasser wie du."],
          ],
        },
        {
          type: "tip",
          text: "Ask yourself: do I want to say they are different or the same? Different uses als. Same uses wie.",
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
            ["Das ist größer wie das andere.", "Das ist größer als das andere.", "A comparative takes als."],
            ["Das ist genauso groß als meins.", "Das ist genauso groß wie meins.", "Equality takes wie."],
            ["Nicht so teuer als das Hotel.", "Nicht so teuer wie das Hotel.", "so ... wie is a fixed pair."],
            ["Doppelt so groß als.", "Doppelt so groß wie.", "The pattern is doppelt so ... wie."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "gleich", de: "gleich", en: "equal, same", part: "adjective", audio: true },
    { id: "verschieden", de: "verschieden", en: "different", part: "adjective", audio: true },
    { id: "so-gross-wie", de: "so groß wie", en: "as big as", part: "phrase", audio: true },
    { id: "groesser-als", de: "größer als", en: "bigger than", part: "phrase", audio: true },
    { id: "doppelt-so", de: "doppelt so", en: "twice as", part: "phrase", audio: true },
    { id: "genauso", de: "genauso", en: "just as", part: "adverb", audio: true },
    { id: "mehr-als", de: "mehr als", en: "more than", part: "phrase", audio: true },
    { id: "weniger-als", de: "weniger als", en: "less than", part: "phrase", audio: true },
    { id: "der-bruder", de: "der Bruder", en: "the brother", part: "noun m.", plural: "die Brüder", audio: true },
    { id: "die-wohnung", de: "die Wohnung", en: "the flat, apartment", part: "noun f.", plural: "die Wohnungen", audio: true },
  ],
  exercises: [
    mc("aw01", "Übung 1: als oder wie?", "Wählen Sie das richtige Wort.", "Berlin ist größer ___ Bonn.", ["wie", "als", "so"], 1, "A comparative uses als."),
    mc("aw02", "Übung 2: als oder wie?", "Wählen Sie das richtige Wort.", "Mein Bruder ist so alt ___ ich.", ["als", "wie", "doppelt"], 1, "so alt wie shows equality."),
    fill1("aw03", "Übung 3: Equality", "Ergänzen Sie das Wort.", "Das Hotel ist nicht so teuer ___ die Pension.", "wie", "The pattern is nicht so ... wie.", "so ... ___", "The hotel is not as expensive as the guesthouse."),
    fill1("aw04", "Übung 4: Difference", "Ergänzen Sie das Wort.", "Der Zug ist schneller ___ der Bus.", "als", "A comparative uses als.", "schneller ___", "The train is faster than the bus."),
    wo("aw05", "Übung 5: Der Vergleich", "Bauen Sie den Satz.", ["Das", "Zimmer", "ist", "doppelt", "so", "groß", "wie", "meins."], "doppelt so ... wie compares size.", "The room is twice as big as mine."),
    wo("aw06", "Übung 6: Der Vergleich", "Bauen Sie den Satz.", ["Sie", "hat", "genauso", "viele", "Kurse", "wie", "ich."], "genauso viele ... wie shows equality.", "She has just as many courses as I do."),
    listen("aw07", "Übung 7: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Der Bus ist nicht so schnell wie der Zug.", ["The bus is not as fast as the train.", "The bus is faster than the train.", "The bus and the train are the same speed."], 0, "nicht so schnell wie = not as fast as."),
    cards("aw08", "Übung 8: Vergleiche", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Das Hotel ist teurer als die Pension.", back: "The hotel is more expensive than the guesthouse." }, { front: "Mein Bruder ist so alt wie ich.", back: "My brother is as old as I am." }, { front: "Das Zimmer ist doppelt so groß wie meins.", back: "The room is twice as big as mine." }]),
  ],
};
