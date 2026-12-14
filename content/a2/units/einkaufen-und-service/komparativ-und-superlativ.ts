import type { Lesson } from "../../../schema";
import { cards, fill1, listen, mc, wo } from "../lesson-helpers";

export const komparativUndSuperlativ: Lesson = {
  id: "komparativ-und-superlativ",
  title: "Komparativ und Superlativ",
  summary:
    "Compare two things with -er and als, and compare one thing with all others using am -sten.",
  status: "ready",
  sections: [
    {
      heading: "Der Komparativ: -er + als",
      blocks: [
        {
          type: "paragraph",
          text: "To compare two things, add -er to the adjective and use als: groß → größer als, klein → kleiner als, billig → billiger als. Some common adjectives are irregular: gut → besser, viel → mehr, gern → lieber.",
        },
        {
          type: "table",
          caption: "Komparativ",
          head: ["Grundform", "Komparativ", "Beispiel"],
          rows: [
            ["groß", "größer", "Berlin ist größer als Bonn."],
            ["klein", "kleiner", "Mein Zimmer ist kleiner als deins."],
            ["billig", "billiger", "Der Bus ist billiger als das Taxi."],
            ["teuer", "teurer", "Das Hotel ist teurer als die Pension."],
            ["gut", "besser", "Dieser Kaffee ist besser als der andere."],
            ["gern", "lieber", "Ich trinke lieber Tee."],
            ["viel", "mehr", "Ich brauche mehr Zeit."],
          ],
        },
      ],
    },
    {
      heading: "Der Superlativ: am -sten",
      blocks: [
        {
          type: "paragraph",
          text: "The superlative compares one thing with all others: am + adjective + -sten. groß → am größten, billig → am billigsten, gut → am besten, gern → am liebsten, viel → am meisten.",
        },
        {
          type: "table",
          caption: "Superlativ",
          head: ["Grundform", "Superlativ", "Beispiel"],
          rows: [
            ["groß", "am größten", "Der Dom ist am größten."],
            ["billig", "am billigsten", "Der Markt ist am billigsten."],
            ["gut", "am besten", "Das Café ist am besten."],
            ["gern", "am liebsten", "Am liebsten trinke ich Kaffee."],
            ["viel", "am meisten", "Er arbeitet am meisten."],
          ],
        },
      ],
    },
    {
      heading: "Vergleiche im Alltag",
      blocks: [
        {
          type: "example",
          de: "Der Supermarkt ist billiger als der Kiosk.",
          en: "The supermarket is cheaper than the kiosk.",
        },
        {
          type: "example",
          de: "Das ist das beste Café in der Stadt.",
          en: "That is the best café in the city.",
        },
        {
          type: "tip",
          text: "Use als after a comparative, never wie. Use so ... wie for equality: nicht so teuer wie.",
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
            ["Das ist größer wie das andere.", "Das ist größer als das andere.", "Comparative uses als."],
            ["Das ist am gutsten.", "Das ist am besten.", "gut is irregular: am besten."],
            ["Ich trinke gern Tee als Kaffee.", "Ich trinke lieber Tee als Kaffee.", "The comparative of gern is lieber."],
            ["Das ist mehr teuer.", "Das ist teurer.", "teuer has its own comparative."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "vergleichen", de: "vergleichen", en: "to compare", part: "verb", audio: true },
    { id: "besser", de: "besser", en: "better", part: "adjective", audio: true },
    { id: "am-besten", de: "am besten", en: "best", part: "phrase", audio: true },
    { id: "mehr", de: "mehr", en: "more", part: "adverb", audio: true },
    { id: "billig", de: "billig", en: "cheap", part: "adjective", audio: true },
    { id: "teuer", de: "teuer", en: "expensive", part: "adjective", audio: true },
    { id: "gross", de: "groß", en: "big", part: "adjective", audio: true },
    { id: "klein", de: "klein", en: "small", part: "adjective", audio: true },
    { id: "der-markt", de: "der Markt", en: "the market", part: "noun m.", plural: "die Märkte", audio: true },
    { id: "der-supermarkt", de: "der Supermarkt", en: "the supermarket", part: "noun m.", plural: "die Supermärkte", audio: true },
  ],
  exercises: [
    mc("ks01", "Übung 1: Der Komparativ", "Wählen Sie die richtige Form.", "Berlin ist ___ als Bonn.", ["groß", "größer", "am größten"], 1, "Comparison with als uses the comparative: größer als."),
    mc("ks02", "Übung 2: Der Superlativ", "Wählen Sie die richtige Form.", "Der Dom ist ___.", ["groß", "größer", "am größten"], 2, "Superlative: am größten."),
    fill1("ks03", "Übung 3: gut", "Ergänzen Sie die Vergleichsform.", "Dieser Kaffee ist ___ als der andere.", "besser", "gut → besser.", "gut → ?", "This coffee is better than the other one."),
    fill1("ks04", "Übung 4: gern", "Ergänzen Sie die Vergleichsform.", "Ich trinke ___ Tee als Kaffee.", "lieber", "gern → lieber.", "gern → ?", "I prefer tea to coffee."),
    wo("ks05", "Übung 5: Der Vergleich", "Bauen Sie den Satz.", ["Der", "Bus", "ist", "billiger", "als", "das", "Taxi."], "Comparative + als: billiger als das Taxi.", "The bus is cheaper than the taxi."),
    wo("ks06", "Übung 6: Der Superlativ", "Bauen Sie den Satz.", ["Am", "liebsten", "trinke", "ich", "Wasser."], "am liebsten + verb in position two.", "I like drinking water best."),
    listen("ks07", "Übung 7: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Der Markt ist billiger als der Supermarkt.", ["The market is cheaper than the supermarket.", "The supermarket is cheaper than the market.", "The market is the cheapest."], 0, "billiger als = cheaper than."),
    cards("ks08", "Übung 8: Vergleichsformen", "Sagen Sie die Form laut, dann drehen Sie die Karte um.", [{ front: "groß", back: "größer / am größten" }, { front: "gut", back: "besser / am besten" }, { front: "gern", back: "lieber / am liebsten" }]),
  ],
};
