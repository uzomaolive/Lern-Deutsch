import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const praeteritumWarHatte: Lesson = {
  id: "praeteritum-war-hatte",
  title: "Präteritum: war und hatte",
  summary:
    "Use the simple past forms war and hatte to describe past states, feelings, and background, and contrast them with the Perfekt.",
  status: "ready",
  sections: [
    {
      heading: "Die Formen von sein und haben",
      blocks: [
        {
          type: "paragraph",
          text: "The Präteritum is the simple past. For sein and haben, the Präteritum is short and very common. Use war for sein and hatte for haben. Both have their own endings and do not use an auxiliary.",
        },
        {
          type: "table",
          caption: "Präteritum: sein und haben",
          head: ["Person", "sein", "haben"],
          rows: [
            ["ich", "war", "hatte"],
            ["du", "warst", "hattest"],
            ["er, sie, es", "war", "hatte"],
            ["wir", "waren", "hatten"],
            ["ihr", "wart", "hattet"],
            ["sie, Sie", "waren", "hatten"],
          ],
        },
        {
          type: "example",
          de: "Ich war gestern zu Hause.",
          en: "I was at home yesterday.",
        },
        {
          type: "example",
          de: "Wir hatten am Wochenende viel Zeit.",
          en: "We had a lot of time at the weekend.",
        },
        {
          type: "tip",
          text: "Remember the first and third person singular: ich war, er war, ich hatte, sie hatte. They have no ending in the singular.",
        },
      ],
    },
    {
      heading: "Zustände und Hintergründe beschreiben",
      blocks: [
        {
          type: "paragraph",
          text: "Use war and hatte to describe states, feelings, possession, and background information in the past. The question is often Wie war es? or Was hattest du? War and hatte do not describe an action; they describe how something was.",
        },
        {
          type: "table",
          caption: "Typische Ausdrücke mit war und hatte",
          head: ["Ausdruck", "Beispiel"],
          rows: [
            ["krank sein", "Ich war letzte Woche krank."],
            ["müde sein", "Die Kinder waren sehr müde."],
            ["Zeit haben", "Wir hatten gestern keine Zeit."],
            ["Hunger haben", "Hattest du heute Morgen Hunger?"],
            ["eine Frage haben", "Er hatte eine Frage."],
          ],
        },
        {
          type: "example",
          de: "Früher war unsere Wohnung sehr klein.",
          en: "Our apartment used to be very small.",
        },
        {
          type: "example",
          de: "Ich hatte als Kind einen Hund.",
          en: "I had a dog as a child.",
        },
        {
          type: "tip",
          text: "Do not confuse sein and haben. You are tired: Ich war müde. You have time: Ich hatte Zeit.",
        },
      ],
    },
    {
      heading: "Hintergrund und Ereignis in Geschichten",
      blocks: [
        {
          type: "paragraph",
          text: "In a story, war and hatte often set the background. The events themselves then follow in the Perfekt. First describe the situation with war or hatte, then say what happened.",
        },
        {
          type: "table",
          caption: "Hintergrund und Ereignis",
          head: ["Hintergrund (war, hatte)", "Ereignis (Perfekt)"],
          rows: [
            ["Es war Samstag.", "Wir sind in den Park gegangen."],
            ["Das Wetter war schön.", "Die Kinder haben gespielt."],
            ["Ich hatte Hunger.", "Ich habe ein Brot gekauft."],
            ["Wir waren müde.", "Wir sind früh nach Hause gegangen."],
          ],
        },
        {
          type: "example",
          de: "Am Samstag war das Wetter schön. Wir hatten Zeit und sind in den Park gegangen.",
          en: "On Saturday the weather was nice. We had time and went to the park.",
        },
        {
          type: "example",
          de: "Ich war müde, deshalb bin ich früh ins Bett gegangen.",
          en: "I was tired, so I went to bed early.",
        },
        {
          type: "tip",
          text: "Use war and hatte for background information and Perfekt for actions. This mix makes stories clear and natural.",
        },
      ],
    },
    {
      heading: "war und hatte oder Perfekt?",
      blocks: [
        {
          type: "paragraph",
          text: "In spoken German, war and hatte are normal for past states and possessions. We usually say Ich war krank and Ich hatte keine Zeit, not Ich bin krank gewesen or Ich habe keine Zeit gehabt. For actions, spoken German prefers the Perfekt: Ich habe gearbeitet, Ich bin gefahren.",
        },
        {
          type: "table",
          caption: "Zustand oder Handlung",
          head: ["Satz", "Zeitform", "Grund"],
          rows: [
            ["Ich war müde.", "Präteritum (war)", "state"],
            ["Ich hatte eine Frage.", "Präteritum (hatte)", "possession"],
            ["Ich habe gearbeitet.", "Perfekt", "action"],
            ["Wir sind nach Berlin gefahren.", "Perfekt", "movement"],
          ],
        },
        {
          type: "example",
          de: "Gestern war ich müde, aber ich habe trotzdem gearbeitet.",
          en: "Yesterday I was tired, but I worked anyway.",
        },
        {
          type: "example",
          de: "Wir hatten kein Geld, deshalb sind wir zu Hause geblieben.",
          en: "We had no money, so we stayed at home.",
        },
        {
          type: "tip",
          text: "Ask yourself: is it a state or a possession? Use war or hatte. Is it an action? Use the Perfekt in everyday speech.",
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
              "Wir waren nicht genug Zeit.",
              "Wir hatten nicht genug Zeit.",
              "Zeit haben uses hatte: Wir hatten Zeit.",
            ],
            [
              "Ich hatte gestern krank.",
              "Ich war gestern krank.",
              "krank sein uses war: Ich war krank.",
            ],
            [
              "Gestern ich hatte keine Zeit.",
              "Gestern hatte ich keine Zeit.",
              "When gestern comes first, the verb hatte comes next and the subject ich follows.",
            ],
            [
              "Ich habe gestern krank gewesen.",
              "Ich war gestern krank.",
              "The verb sein takes sein as its auxiliary, never haben. For a past state, use war.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "sein", de: "sein", en: "to be", part: "verb", audio: true },
    { id: "haben", de: "haben", en: "to have", part: "verb", audio: true },
    { id: "war", de: "war", en: "was (simple past of sein)", part: "verb", audio: true },
    { id: "hatte", de: "hatte", en: "had (simple past of haben)", part: "verb", audio: true },
    { id: "krank", de: "krank", en: "ill, sick", part: "adjective", audio: true },
    { id: "muede", de: "müde", en: "tired", part: "adjective", audio: true },
    { id: "frueher", de: "früher", en: "earlier, in the past", part: "adverb", audio: true },
    { id: "die-zeit", de: "die Zeit", en: "the time", part: "noun f.", plural: "die Zeiten", audio: true },
    { id: "das-kind", de: "das Kind", en: "the child", part: "noun n.", plural: "die Kinder", audio: true },
    { id: "die-schule", de: "die Schule", en: "the school", part: "noun f.", plural: "die Schulen", audio: true },
    { id: "der-garten", de: "der Garten", en: "the garden", part: "noun m.", plural: "die Gärten", audio: true },
    { id: "die-wohnung", de: "die Wohnung", en: "the apartment", part: "noun f.", plural: "die Wohnungen", audio: true },
  ],
  exercises: [
    mc(
      "pw01",
      "Übung 1: war oder hatte?",
      "Wählen Sie die richtige Form.",
      "Ich ___ gestern sehr müde.",
      ["war", "hatte", "bin"],
      0,
      "müde sein uses the Präteritum war: Ich war müde.",
    ),
    mc(
      "pw02",
      "Übung 2: Zeit haben",
      "Wählen Sie die richtige Form.",
      "Wir ___ am Samstag keine Zeit.",
      ["waren", "hatten", "sind"],
      1,
      "Zeit haben uses hatte: Wir hatten keine Zeit.",
    ),
    fill1(
      "pw03",
      "Übung 3: In Hamburg",
      "Ergänzen Sie das Verb.",
      "Meine Schwester ___ früher in Hamburg.",
      "war",
      "The Präteritum of sein for sie is war: Meine Schwester war in Hamburg.",
      "sein, sie",
      "My sister used to live in Hamburg.",
    ),
    fill1(
      "pw04",
      "Übung 4: Hunger",
      "Ergänzen Sie das Verb.",
      "Die Kinder ___ Hunger.",
      "hatten",
      "Hunger haben uses hatte: Die Kinder hatten Hunger.",
      "haben, die Kinder",
      "The children were hungry.",
    ),
    wo(
      "pw05",
      "Übung 5: Keine Zeit",
      "Bauen Sie den Satz.",
      ["Gestern", "hatte", "ich", "keine", "Zeit."],
      "The time word gestern is in position one, so the verb hatte comes next and the subject ich follows.",
      "Yesterday I had no time.",
    ),
    wo(
      "pw06",
      "Übung 6: Als Kind",
      "Bauen Sie den Satz.",
      ["Als", "Kind", "war", "ich", "sehr", "schüchtern."],
      "A fronted time phrase counts as position one, so war comes before ich. The state uses war.",
      "As a child I was very shy.",
    ),
    {
      ...match(
        "pw07",
        "Übung 7: war und hatte erkennen",
        "Verbinden Sie den deutschen Satz mit der englischen Übersetzung.",
        [
          ["Ich war müde.", "I was tired."],
          ["Wir hatten Hunger.", "We were hungry."],
          ["Das Wetter war schön.", "The weather was nice."],
          ["Sie hatte keine Zeit.", "She had no time."],
        ],
      ),
      explain:
        "war is the Präteritum of sein and describes a state. hatte is the Präteritum of haben and describes possession or experience.",
    },
    listen(
      "pw08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Am Samstag war das Wetter schön.",
      ["The weather was nice on Saturday.", "The weather was bad on Saturday.", "The weather will be nice on Saturday."],
      0,
      "war is the simple past of sein. The sentence describes the weather in the past.",
    ),
  ],
};
