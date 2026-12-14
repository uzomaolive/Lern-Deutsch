import type { Lesson } from "../../../schema";
import { cards, fill1, listen, mc, wo } from "../lesson-helpers";

export const wechselpraepositionen: Lesson = {
  id: "wechselpraepositionen",
  title: "Wechselpräpositionen",
  summary:
    "Use the two-way prepositions in, an, auf, über, unter, vor, hinter, neben, and zwischen with dative for where and accusative for where to.",
  status: "ready",
  sections: [
    {
      heading: "Wo oder wohin?",
      blocks: [
        {
          type: "paragraph",
          text: "The nine two-way prepositions can take dative or accusative. Use dative for a position (wo? where?) and accusative for a direction or movement (wohin? where to?). Das Buch liegt auf dem Tisch (wo? dative). Ich lege das Buch auf den Tisch (wohin? accusative).",
        },
        {
          type: "table",
          caption: "Die neun Wechselpräpositionen",
          head: ["Präposition", "Dativ: wo?", "Akkusativ: wohin?"],
          rows: [
            ["in", "in dem / in der", "in das / in die"],
            ["an", "an dem / an der", "an das / an die"],
            ["auf", "auf dem / auf der", "auf das / auf die"],
            ["über", "über dem / über der", "über das / über die"],
            ["unter", "unter dem / unter der", "unter das / unter die"],
            ["vor", "vor dem / vor der", "vor das / vor die"],
            ["hinter", "hinter dem / hinter der", "hinter das / hinter die"],
            ["neben", "neben dem / neben der", "neben das / neben die"],
            ["zwischen", "zwischen dem / zwischen der", "zwischen das / zwischen die"],
          ],
        },
      ],
    },
    {
      heading: "Typische Verben",
      blocks: [
        {
          type: "table",
          caption: "Position und Bewegung",
          head: ["Frage", "Typische Verben", "Beispiel"],
          rows: [
            ["wo? (Dativ)", "sein, liegen, stehen, sitzen, hängen", "Das Bild hängt an der Wand."],
            ["wohin? (Akkusativ)", "legen, stellen, setzen, hängen, gehen", "Ich hänge das Bild an die Wand."],
            ["wo? (Dativ)", "sein, bleiben", "Wir bleiben im Haus."],
            ["wohin? (Akkusativ)", "fahren, gehen, reisen", "Wir fahren in die Stadt."],
          ],
        },
      ],
    },
    {
      heading: "Beispiele im Alltag",
      blocks: [
        {
          type: "example",
          de: "Die Katze liegt unter dem Sofa.",
          en: "The cat is lying under the sofa.",
        },
        {
          type: "example",
          de: "Ich stelle die Flasche in den Kühlschrank.",
          en: "I put the bottle into the fridge.",
        },
        {
          type: "example",
          de: "Wir treffen uns vor der Schule.",
          en: "We meet in front of the school.",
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
            ["Ich lege das Buch auf dem Tisch.", "Ich lege das Buch auf den Tisch.", "legen shows movement, so use accusative."],
            ["Das Buch liegt auf den Tisch.", "Das Buch liegt auf dem Tisch.", "liegen shows position, so use dative."],
            ["Ich gehe in der Stadt.", "Ich gehe in die Stadt.", "gehen shows direction, so use accusative."],
            ["Wir sind in die Schule.", "Wir sind in der Schule.", "sein shows position, so use dative."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "liegen", de: "liegen", en: "to lie, to be lying", part: "verb", audio: true },
    { id: "legen", de: "legen", en: "to lay, to put down", part: "verb", audio: true },
    { id: "stehen", de: "stehen", en: "to stand", part: "verb", audio: true },
    { id: "stellen", de: "stellen", en: "to put upright, to place", part: "verb", audio: true },
    { id: "haengen", de: "hängen", en: "to hang", part: "verb", audio: true },
    { id: "der-tisch", de: "der Tisch", en: "the table", part: "noun m.", plural: "die Tische", audio: true },
    { id: "die-wand", de: "die Wand", en: "the wall", part: "noun f.", plural: "die Wände", audio: true },
    { id: "der-kuehlschrank", de: "der Kühlschrank", en: "the fridge", part: "noun m.", plural: "die Kühlschränke", audio: true },
    { id: "das-sofa", de: "das Sofa", en: "the sofa", part: "noun n.", plural: "die Sofas", audio: true },
    { id: "zwischen", de: "zwischen", en: "between", part: "preposition", audio: true },
  ],
  exercises: [
    mc("wp01", "Übung 1: wo oder wohin?", "Wählen Sie die richtige Form.", "Das Buch liegt auf ___ Tisch.", ["den", "dem", "der"], 1, "liegen shows position, so use dative: auf dem Tisch."),
    mc("wp02", "Übung 2: wo oder wohin?", "Wählen Sie die richtige Form.", "Ich lege das Buch auf ___ Tisch.", ["den", "dem", "der"], 0, "legen shows movement, so use accusative: auf den Tisch."),
    fill1("wp03", "Übung 3: Dativ", "Ergänzen Sie die richtige Artikelform.", "Die Katze liegt unter ___ Sofa.", "dem", "unter + dative, das Sofa → dem Sofa.", "unter + Dativ", "The cat is lying under the sofa."),
    fill1("wp04", "Übung 4: Akkusativ", "Ergänzen Sie die richtige Artikelform.", "Ich stelle die Flasche in ___ Kühlschrank.", "den", "in + accusative, der Kühlschrank → den Kühlschrank.", "in + Akkusativ", "I put the bottle into the fridge."),
    wo("wp05", "Übung 5: Der Satz", "Bauen Sie den Satz.", ["Wir", "treffen", "uns", "vor", "der", "Schule."], "vor der Schule: dative, position.", "We meet in front of the school."),
    wo("wp06", "Übung 6: Der Satz", "Bauen Sie den Satz.", ["Ich", "hänge", "das", "Bild", "an", "die", "Wand."], "an die Wand: accusative, direction.", "I hang the picture on the wall."),
    listen("wp07", "Übung 7: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Die Katze liegt unter dem Sofa.", ["The cat is lying under the sofa.", "The cat is jumping onto the sofa.", "The cat is sitting on the table."], 0, "liegen + dative describes position."),
    cards("wp08", "Übung 8: Präpositionen", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Das Buch liegt auf dem Tisch.", back: "The book is lying on the table." }, { front: "Ich lege das Buch auf den Tisch.", back: "I put the book on the table." }, { front: "Wir gehen in die Stadt.", back: "We are going into town." }]),
  ],
};
