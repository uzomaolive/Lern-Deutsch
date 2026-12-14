import type { Lesson } from "../../../schema";
import { cards, fill1, listen, mc, wo } from "../lesson-helpers";

export const infinitivMitZu: Lesson = {
  id: "infinitiv-mit-zu",
  title: "Infinitiv mit zu",
  summary:
    "Use zu + infinitive after verbs like versuchen, beginnen, vergessen, and phrases like es ist wichtig.",
  status: "ready",
  sections: [
    {
      heading: "Die Form: zu + Infinitiv",
      blocks: [
        {
          type: "paragraph",
          text: "Many verbs and expressions take a second verb in the infinitive with zu. The infinitive goes to the end of the sentence. Ich versuche, Deutsch zu lernen. The zu stands directly before the infinitive.",
        },
        {
          type: "table",
          caption: "Typische Verben",
          head: ["Verb", "Beispiel"],
          rows: [
            ["versuchen", "Ich versuche, den Bus zu nehmen."],
            ["beginnen", "Wir beginnen, das Buch zu lesen."],
            ["vergessen", "Er vergisst, die Tür zu schließen."],
            ["hoffen", "Ich hoffe, dich bald zu sehen."],
            ["planen", "Wir planen, im Juli zu reisen."],
            ["aufhören", "Sie hört auf, zu rauchen."],
          ],
        },
      ],
    },
    {
      heading: "Es ist wichtig, ... zu ...",
      blocks: [
        {
          type: "paragraph",
          text: "Adjective phrases also take zu + infinitive: Es ist wichtig, pünktlich zu sein. Es ist schön, dich zu sehen. Es ist schwer, Deutsch zu lernen. The subject of the infinitive is usually the same as the subject of the main clause.",
        },
        {
          type: "example",
          de: "Es ist wichtig, jeden Tag zu üben.",
          en: "It is important to practise every day.",
        },
        {
          type: "example",
          de: "Ich habe keine Zeit, ins Kino zu gehen.",
          en: "I do not have time to go to the cinema.",
        },
      ],
    },
    {
      heading: "Trennbare Verben",
      blocks: [
        {
          type: "paragraph",
          text: "With separable verbs, zu goes between the prefix and the stem: aufstehen → aufzustehen, einkaufen → einzukaufen, anrufen → anzurufen. Ich versuche, früh aufzustehen.",
        },
        {
          type: "table",
          caption: "zu im trennbaren Verb",
          head: ["Infinitiv", "mit zu"],
          rows: [
            ["aufstehen", "aufzustehen"],
            ["einkaufen", "einzukaufen"],
            ["anrufen", "anzurufen"],
            ["zumachen", "zuzumachen"],
          ],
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
            ["Ich versuche Deutsch lernen.", "Ich versuche, Deutsch zu lernen.", "versuchen takes zu + infinitive."],
            ["Ich versuche zu früh aufstehen.", "Ich versuche, früh aufzustehen.", "zu goes inside the separable verb."],
            ["Es ist wichtig pünktlich sein.", "Es ist wichtig, pünktlich zu sein.", "The infinitive needs zu."],
            ["Ich habe keine Zeit zu ins Kino gehen.", "Ich habe keine Zeit, ins Kino zu gehen.", "zu comes directly before the infinitive."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "versuchen", de: "versuchen", en: "to try", part: "verb", audio: true },
    { id: "beginnen", de: "beginnen", en: "to begin", part: "verb", audio: true },
    { id: "vergessen", de: "vergessen", en: "to forget", part: "verb", audio: true },
    { id: "hoffen", de: "hoffen", en: "to hope", part: "verb", audio: true },
    { id: "planen", de: "planen", en: "to plan", part: "verb", audio: true },
    { id: "aufhoeren", de: "aufhören", en: "to stop", part: "verb", audio: true },
    { id: "wichtig", de: "wichtig", en: "important", part: "adjective", audio: true },
    { id: "schwer", de: "schwer", en: "difficult, heavy", part: "adjective", audio: true },
    { id: "die-zeit", de: "die Zeit", en: "the time", part: "noun f.", audio: true },
    { id: "puenktlich", de: "pünktlich", en: "on time", part: "adjective", audio: true },
  ],
  exercises: [
    mc("iz01", "Übung 1: versuchen", "Welcher Satz ist richtig?", "Ich versuche, ...", ["Deutsch zu lernen.", "zu Deutsch lernen.", "Deutsch lernen zu."], 0, "zu stands directly before the infinitive at the end."),
    fill1("iz02", "Übung 2: Es ist wichtig", "Ergänzen Sie zu + Infinitiv.", "Es ist wichtig, pünktlich ___ sein.", "zu", "The infinitive needs zu.", "zu + infinitive", "It is important to be on time."),
    fill1("iz03", "Übung 3: aufstehen", "Ergänzen Sie das trennbare Verb mit zu.", "Ich versuche, früh ___.", "aufzustehen", "zu goes between auf and stehen.", "auf + zu + stehen", "I try to get up early."),
    wo("iz04", "Übung 4: Der Satz", "Bauen Sie den Satz.", ["Ich", "versuche,", "den", "Bus", "zu", "nehmen."], "zu + infinitive at the end.", "I try to take the bus."),
    wo("iz05", "Übung 5: Der Satz", "Bauen Sie den Satz.", ["Wir", "planen,", "im", "Juli", "zu", "reisen."], "planen takes zu + infinitive.", "We plan to travel in July."),
    mc("iz06", "Übung 6: Das trennbare Verb", "Welche Form ist richtig?", "Ich versuche, das Buch ___.", ["zuzumachen", "zu zumachen", "zumachen zu"], 0, "zumachen → zuzumachen."),
    listen("iz07", "Übung 7: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Ich habe keine Zeit, ins Kino zu gehen.", ["I do not have time to go to the cinema.", "I have time to go to the cinema.", "I want to go to the cinema."], 0, "keine Zeit, ... zu ... = no time to ..."),
    cards("iz08", "Übung 8: Sätze lernen", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Ich versuche, Deutsch zu lernen.", back: "I am trying to learn German." }, { front: "Es ist wichtig, jeden Tag zu üben.", back: "It is important to practise every day." }, { front: "Ich versuche, früh aufzustehen.", back: "I am trying to get up early." }]),
  ],
};
