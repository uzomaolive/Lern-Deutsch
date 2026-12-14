import type { Lesson } from "../../../schema";
import { cards, fill1, listen, mc, wo } from "../lesson-helpers";

export const deshalbUndTrotzdem: Lesson = {
  id: "deshalb-und-trotzdem",
  title: "Deshalb und trotzdem",
  summary:
    "Connect ideas with deshalb for a result and trotzdem for a contrast, and keep the verb in position two after both.",
  status: "ready",
  sections: [
    {
      heading: "deshalb: die Folge",
      blocks: [
        {
          type: "paragraph",
          text: "deshalb means therefore or that is why. It introduces the result of the previous sentence. The connector takes position 1, so the conjugated verb comes next: Ich bin müde, deshalb gehe ich schlafen. The subject ich comes after the verb.",
        },
        {
          type: "table",
          caption: "Ursache und Folge",
          head: ["Ursache", "deshalb", "Folge"],
          rows: [
            ["Ich bin müde,", "deshalb", "gehe ich schlafen."],
            ["Es regnet,", "deshalb", "bleiben wir zu Hause."],
            ["Der Bus ist voll,", "deshalb", "nehme ich das Fahrrad."],
          ],
        },
      ],
    },
    {
      heading: "trotzdem: der Gegensatz",
      blocks: [
        {
          type: "paragraph",
          text: "trotzdem means nevertheless or still. It introduces a result that is surprising because of the previous sentence. Again, the verb comes directly after trotzdem: Es regnet, trotzdem gehen wir spazieren.",
        },
        {
          type: "example",
          de: "Ich hatte wenig Zeit, trotzdem habe ich für die Prüfung gelernt.",
          en: "I had little time; nevertheless I studied for the exam.",
        },
        {
          type: "example",
          de: "Der Kurs war schwer, trotzdem hat es Spaß gemacht.",
          en: "The course was difficult; still, it was fun.",
        },
      ],
    },
    {
      heading: "deshalb, trotzdem, weil, obwohl",
      blocks: [
        {
          type: "table",
          caption: "Vier Verbindungen",
          head: ["Wort", "Bedeutung", "Wortstellung", "Beispiel"],
          rows: [
            ["deshalb", "therefore", "Position 1, Verb 2", "Ich bin müde, deshalb gehe ich schlafen."],
            ["trotzdem", "nevertheless", "Position 1, Verb 2", "Es regnet, trotzdem gehen wir."],
            ["weil", "because", "verb at the end", "Ich gehe schlafen, weil ich müde bin."],
            ["obwohl", "although", "verb at the end", "Wir gehen, obwohl es regnet."],
          ],
        },
        {
          type: "tip",
          text: "deshalb and trotzdem are adverbs, so they trigger inversion. weil and obwohl are conjunctions, so they send the verb to the end.",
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
            ["Ich bin müde, deshalb ich gehe schlafen.", "Ich bin müde, deshalb gehe ich schlafen.", "The verb comes after deshalb."],
            ["Es regnet, trotzdem wir bleiben zu Hause.", "Es regnet, trotzdem bleiben wir zu Hause.", "trotzdem takes position 1."],
            ["Ich bin müde, weil ich gehe schlafen.", "Ich bin müde, deshalb gehe ich schlafen.", "weil needs a subject and verb at the end."],
            ["Ich bin müde, trotzdem gehe ich schlafen.", "Ich bin müde, deshalb gehe ich schlafen.", "deshalb shows a result; trotzdem shows a contrast."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "deshalb", de: "deshalb", en: "therefore, that is why", part: "adverb", audio: true },
    { id: "trotzdem", de: "trotzdem", en: "nevertheless, still", part: "adverb", audio: true },
    { id: "weil", de: "weil", en: "because", part: "conjunction", audio: true },
    { id: "obwohl", de: "obwohl", en: "although", part: "conjunction", audio: true },
    { id: "muede", de: "müde", en: "tired", part: "adjective", audio: true },
    { id: "der-ursprung", de: "der Ursprung", en: "the origin, cause", part: "noun m.", plural: "die Ursprünge", audio: true },
    { id: "die-folge", de: "die Folge", en: "the consequence", part: "noun f.", plural: "die Folgen", audio: true },
    { id: "der-gegensatz", de: "der Gegensatz", en: "the contrast", part: "noun m.", plural: "die Gegensätze", audio: true },
    { id: "spazieren-gehen", de: "spazieren gehen", en: "to go for a walk", part: "phrase", audio: true },
    { id: "die-pruefung", de: "die Prüfung", en: "the exam", part: "noun f.", plural: "die Prüfungen", audio: true },
  ],
  exercises: [
    mc("dt01", "Übung 1: deshalb oder trotzdem?", "Welches Wort passt?", "Ich bin müde, ___ gehe ich schlafen.", ["trotzdem", "deshalb", "obwohl"], 1, "Being tired is the reason, so use deshalb."),
    mc("dt02", "Übung 2: deshalb oder trotzdem?", "Welches Wort passt?", "Es regnet, ___ gehen wir spazieren.", ["deshalb", "trotzdem", "weil"], 1, "The walk is surprising because of the rain, so use trotzdem."),
    fill1("dt03", "Übung 3: Wortstellung", "Ergänzen Sie das Verb.", "Ich bin müde, deshalb ___ ich schlafen.", "gehe", "After deshalb the verb comes next.", "gehen, ich", "I am tired, therefore I am going to sleep."),
    fill1("dt04", "Übung 4: Wortstellung", "Ergänzen Sie das Verb.", "Es regnet, trotzdem ___ wir zu Hause.", "bleiben", "After trotzdem the verb comes next.", "bleiben, wir", "It is raining; nevertheless we are staying at home."),
    wo("dt05", "Übung 5: Der Satz", "Bauen Sie den Satz.", ["Ich", "bin", "müde,", "deshalb", "gehe", "ich", "schlafen."], "deshalb + verb + subject.", "I am tired, therefore I am going to sleep."),
    wo("dt06", "Übung 6: Der Satz", "Bauen Sie den Satz.", ["Es", "regnet,", "trotzdem", "gehen", "wir", "spazieren."], "trotzdem + verb + subject.", "It is raining; nevertheless we are going for a walk."),
    listen("dt07", "Übung 7: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Der Kurs war schwer, trotzdem hat es Spaß gemacht.", ["The course was difficult; still, it was fun.", "The course was difficult because it was fun.", "The course was easy and fun."], 0, "trotzdem introduces the surprising result."),
    cards("dt08", "Übung 8: Verbinden", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Ich bin müde, deshalb gehe ich schlafen.", back: "I am tired, therefore I am going to sleep." }, { front: "Es regnet, trotzdem gehen wir spazieren.", back: "It is raining; nevertheless we are going for a walk." }, { front: "Ich habe wenig Zeit, trotzdem lerne ich.", back: "I have little time; still, I am studying." }]),
  ],
};
