import type { Lesson } from "../../../schema";
import { cards, fill1, listen, mc, wo } from "../lesson-helpers";

export const nebensaetzeWenn: Lesson = {
  id: "nebensaetze-wenn",
  title: "Sätze mit wenn",
  summary:
    "Use wenn for repeated events, conditions, and wishes, keep the verb at the end, and know when als is the better word.",
  status: "ready",
  sections: [
    {
      heading: "Die Regel: das Verb am Ende",
      blocks: [
        {
          type: "paragraph",
          text: "wenn introduces a subordinate clause. The conjugated verb goes to the end. Wenn ich Zeit habe, gehe ich schwimmen. The wenn clause can come before or after the main clause.",
        },
        {
          type: "table",
          caption: "wenn-Satz und Hauptsatz",
          head: ["wenn-Satz", "Hauptsatz"],
          rows: [
            ["Wenn ich Zeit habe,", "gehe ich schwimmen."],
            ["Ich gehe schwimmen,", "wenn ich Zeit habe."],
            ["Wenn es regnet,", "bleiben wir zu Hause."],
            ["Wir bleiben zu Hause,", "wenn es regnet."],
          ],
        },
      ],
    },
    {
      heading: "Wann benutzt man wenn?",
      blocks: [
        {
          type: "paragraph",
          text: "Use wenn for repeated events in the present or future, for conditions, and for general truths: Wenn ich früh aufstehe, bin ich müde. Use als for a single event in the past: Als ich Kind war, wohnte ich in Polen. This is the main difference between wenn and als.",
        },
        {
          type: "table",
          caption: "wenn oder als?",
          head: ["Wort", "Situation", "Beispiel"],
          rows: [
            ["wenn", "repeated, present or future", "Wenn ich Zeit habe, lese ich."],
            ["wenn", "condition", "Wenn du kommst, freue ich mich."],
            ["als", "one-time event in the past", "Als ich Kind war, war ich schüchtern."],
          ],
        },
      ],
    },
    {
      heading: "wenn am Anfang",
      blocks: [
        {
          type: "paragraph",
          text: "When the wenn clause comes first, it takes position 1 as a whole. The main clause starts with the conjugated verb: Wenn ich Zeit habe, gehe ich ins Kino. The subject ich comes after gehe.",
        },
        {
          type: "example",
          de: "Wenn das Wetter schön ist, machen wir einen Ausflug.",
          en: "If the weather is nice, we are going on a trip.",
        },
        {
          type: "example",
          de: "Wenn ich in Berlin bin, besuche ich das Museum.",
          en: "When I am in Berlin, I visit the museum.",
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
            ["Wenn ich Zeit habe, ich gehe schwimmen.", "Wenn ich Zeit habe, gehe ich schwimmen.", "The main clause starts with the verb."],
            ["Wenn ich habe Zeit, gehe ich schwimmen.", "Wenn ich Zeit habe, gehe ich schwimmen.", "The verb goes to the end of the wenn clause."],
            ["Wenn ich Kind war, ... (one-time past)", "Als ich Kind war, ...", "A single past period uses als."],
            ["Wenn es regnet, wir bleiben zu Hause.", "Wenn es regnet, bleiben wir zu Hause.", "Verb before subject in the main clause."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "wenn", de: "wenn", en: "when, if", part: "conjunction", audio: true },
    { id: "als", de: "als", en: "when (one time in the past)", part: "conjunction", audio: true },
    { id: "die-zeit", de: "die Zeit", en: "the time", part: "noun f.", audio: true },
    { id: "das-wetter", de: "das Wetter", en: "the weather", part: "noun n.", audio: true },
    { id: "regnen", de: "regnen", en: "to rain", part: "verb", audio: true },
    { id: "der-ausflug", de: "der Ausflug", en: "the trip", part: "noun m.", plural: "die Ausflüge", audio: true },
    { id: "besuchen", de: "besuchen", en: "to visit", part: "verb", audio: true },
    { id: "frueh", de: "früh", en: "early", part: "adverb", audio: true },
    { id: "muede", de: "müde", en: "tired", part: "adjective", audio: true },
    { id: "das-kind", de: "das Kind", en: "the child", part: "noun n.", plural: "die Kinder", audio: true },
  ],
  exercises: [
    mc("wn01", "Übung 1: Die Wortstellung", "Welcher Satz ist richtig?", "Wenn ich Zeit habe, ...", ["ich gehe schwimmen.", "gehe ich schwimmen.", "gehe schwimmen ich."], 1, "The main clause starts with the verb after a fronted wenn clause."),
    mc("wn02", "Übung 2: wenn oder als?", "Welches Wort passt?", "___ ich Kind war, wohnte ich in Polen.", ["Wenn", "Als", "Ob"], 1, "A single period in the past uses als."),
    fill1("wn03", "Übung 3: Das Verb am Ende", "Ergänzen Sie das Verb.", "Wenn ich Zeit ___, lese ich ein Buch.", "habe", "haben goes to the end of the wenn clause.", "haben, ich", "If I have time, I read a book."),
    fill1("wn04", "Übung 4: Das Verb am Ende", "Ergänzen Sie das Verb.", "Wenn es ___, bleiben wir zu Hause.", "regnet", "regnen goes to the end of the wenn clause.", "regnen, es", "If it rains, we stay at home."),
    wo("wn05", "Übung 5: Der Satz", "Bauen Sie den Satz.", ["Wenn", "es", "regnet,", "bleibe", "ich", "zu", "Hause."], "Fronted wenn clause, verb, subject.", "If it rains, I stay at home."),
    wo("wn06", "Übung 6: Der Satz", "Bauen Sie den Satz.", ["Wir", "bleiben", "zu", "Hause,", "wenn", "es", "regnet."], "When the main clause is first, the wenn clause follows.", "We stay at home if it rains."),
    listen("wn07", "Übung 7: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Wenn das Wetter schön ist, machen wir einen Ausflug.", ["If the weather is nice, we are going on a trip.", "When we are on a trip, the weather is nice.", "We do not go on a trip."], 0, "wenn gives the condition."),
    cards("wn08", "Übung 8: wenn-Sätze", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Wenn ich Zeit habe, lerne ich Deutsch.", back: "If I have time, I learn German." }, { front: "Wenn es regnet, bleiben wir zu Hause.", back: "If it rains, we stay at home." }, { front: "Als ich Kind war, war ich schüchtern.", back: "When I was a child, I was shy." }]),
  ],
};
