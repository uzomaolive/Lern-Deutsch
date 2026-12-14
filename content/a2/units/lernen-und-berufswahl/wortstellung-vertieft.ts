import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const wortstellungVertieft: Lesson = {
  id: "wortstellung-vertieft",
  title: "Wortstellung vertieft",
  summary:
    "Master German word order: verb in position two, time before manner before place, pronouns before nouns, and the sentence bracket.",
  status: "ready",
  sections: [
    {
      heading: "Das Verb bleibt an Position zwei",
      blocks: [
        {
          type: "paragraph",
          text: "In a German main clause, the conjugated verb always stands in position two. Position one can be the subject, a time expression, a place, or an object. When something other than the subject starts the sentence, the subject moves behind the verb. This is called inversion.",
        },
        {
          type: "table",
          caption: "Inversion",
          head: ["Position 1", "Verb (Position 2)", "Subjekt", "Rest"],
          rows: [
            ["Am Montag", "fahre", "ich", "nach Berlin."],
            ["Heute", "lerne", "ich", "Deutsch."],
            ["In der Stadt", "gibt", "es", "viele Cafés."],
            ["Den Film", "sehe", "ich", "heute Abend."],
          ],
        },
        {
          type: "example",
          de: "Am Wochenende besuche ich meine Familie.",
          en: "On the weekend I visit my family.",
        },
        {
          type: "example",
          de: "Morgen muss ich früh aufstehen.",
          en: "Tomorrow I have to get up early.",
        },
        {
          type: "tip",
          text: "Compare Am Montag fahre ich nach Berlin with Ich fahre am Montag nach Berlin. Both sentences are correct, and the verb is in position two in both. Only the subject moves.",
        },
      ],
    },
    {
      heading: "Zeit, Art und Ort",
      blocks: [
        {
          type: "paragraph",
          text: "When several adverbial phrases are in the middle of the sentence, German usually puts them in this order: time (Wann?), manner (Wie?), place (Wo? or Wohin?). A helpful memory word is TeKaMoLo: temporal, kausal, modal, lokal. At A2 level, focus on time before manner before place.",
        },
        {
          type: "table",
          caption: "Reihenfolge: Zeit, Art und Ort",
          head: ["Teil", "Frage", "Beispiel"],
          rows: [
            ["Zeit", "Wann?", "morgen, heute, am Montag, jeden Tag"],
            ["Art und Weise", "Wie?", "mit dem Bus, gern, schnell, allein"],
            ["Ort", "Wo? Wohin?", "zur Arbeit, ins Kino, nach Hause"],
          ],
        },
        {
          type: "example",
          de: "Ich fahre morgen mit dem Bus zur Arbeit.",
          en: "Tomorrow I am going to work by bus.",
        },
        {
          type: "example",
          de: "Wir gehen heute Abend gern ins Kino.",
          en: "We like going to the cinema this evening.",
        },
        {
          type: "example",
          de: "Sie wohnt seit zwei Jahren in einer kleinen Wohnung.",
          en: "She has been living in a small apartment for two years.",
        },
        {
          type: "tip",
          text: "Time usually comes before manner and place: Ich fahre morgen mit dem Bus zur Arbeit, not Ich fahre mit dem Bus morgen zur Arbeit. If the time expression starts the sentence, the verb comes next: Morgen fahre ich mit dem Bus zur Arbeit.",
        },
      ],
    },
    {
      heading: "Pronomen vor Nomen",
      blocks: [
        {
          type: "paragraph",
          text: "Pronoun objects come before noun objects. Say Ich gebe dir das Buch, not Ich gebe das Buch dir. The pronoun dir stays close to the verb. The same rule applies to mich, dich, ihn, sie, es, uns, euch, ihnen, and Ihnen. If both objects are pronouns, the accusative pronoun comes before the dative pronoun: Ich gebe es dir.",
        },
        {
          type: "table",
          caption: "Pronomen und Nomen",
          head: ["Regel", "Beispiel"],
          rows: [
            ["Pronomen vor Nomen (Dativ)", "Ich gebe dir das Buch."],
            ["Pronomen vor Nomen (Akkusativ)", "Ich sehe ihn jeden Tag."],
            ["Zwei Pronomen: Akkusativ vor Dativ", "Sie hat es mir gesagt."],
            ["Pronomen früh im Satz", "Ich habe es gestern gekauft."],
          ],
        },
        {
          type: "example",
          de: "Kannst du mir das Buch geben?",
          en: "Can you give me the book?",
        },
        {
          type: "example",
          de: "Ich kenne sie schon lange.",
          en: "I have known her for a long time.",
        },
        {
          type: "tip",
          text: "Do not put a noun object between the verb and a pronoun object. First the pronoun, then the noun: Er zeigt mir den Weg. With a pronoun and a noun in the same sentence, the pronoun comes first.",
        },
      ],
    },
    {
      heading: "Der Satzrahmen",
      blocks: [
        {
          type: "paragraph",
          text: "Many German sentences have a sentence bracket (Satzrahmen): the conjugated verb stays in position two, and a second part of the verb goes to the end. This happens in the Perfekt (haben or sein + Partizip II), with modal verbs (modal verb + infinitive), and with separable verbs (stem + prefix). Everything else stands inside the bracket.",
        },
        {
          type: "table",
          caption: "Der Satzrahmen",
          head: ["Struktur", "Position 2", "Ende", "Beispiel"],
          rows: [
            ["Perfekt", "habe", "gesehen", "Ich habe gestern einen Film gesehen."],
            ["Modalverb", "müssen", "arbeiten", "Wir müssen heute länger arbeiten."],
            ["Trennbares Verb", "stehe", "auf", "Ich stehe jeden Tag um sieben Uhr auf."],
            ["Trennbares Verb", "ruft", "an", "Er ruft dich morgen an."],
          ],
        },
        {
          type: "example",
          de: "Ich habe gestern meiner Schwester geholfen.",
          en: "Yesterday I helped my sister.",
        },
        {
          type: "example",
          de: "Am Samstag möchte ich ins Konzert gehen.",
          en: "On Saturday I would like to go to a concert.",
        },
        {
          type: "example",
          de: "Sie steht jeden Morgen um sechs Uhr auf.",
          en: "She gets up at six o'clock every morning.",
        },
        {
          type: "tip",
          text: "Check the end of the sentence first. In the Perfekt you need the participle (gesehen, gemacht, gearbeitet), with modal verbs the infinitive (arbeiten, kommen), and with separable verbs the prefix (auf, an, ein).",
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
              "Ich fahre mit dem Bus morgen zur Arbeit.",
              "Ich fahre morgen mit dem Bus zur Arbeit.",
              "Time (morgen) comes before manner (mit dem Bus) and place (zur Arbeit).",
            ],
            [
              "Ich gebe das Buch dir.",
              "Ich gebe dir das Buch.",
              "A pronoun object (dir) comes before a noun object (das Buch).",
            ],
            [
              "Ich habe gestern gesehen einen Film.",
              "Ich habe gestern einen Film gesehen.",
              "In the Perfekt, the participle gesehen stands at the end of the sentence.",
            ],
            [
              "Am Montag ich fahre nach Berlin.",
              "Am Montag fahre ich nach Berlin.",
              "The verb stays in position two. When Am Montag is first, the subject ich follows the verb.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-reihenfolge", de: "die Reihenfolge", en: "the order", part: "noun f.", plural: "die Reihenfolgen", audio: true },
    { id: "der-satz", de: "der Satz", en: "the sentence", part: "noun m.", plural: "die Sätze", audio: true },
    { id: "das-verb", de: "das Verb", en: "the verb", part: "noun n.", plural: "die Verben", audio: true },
    { id: "das-subjekt", de: "das Subjekt", en: "the subject", part: "noun n.", plural: "die Subjekte", audio: true },
    { id: "das-objekt", de: "das Objekt", en: "the object", part: "noun n.", plural: "die Objekte", audio: true },
    { id: "das-pronomen", de: "das Pronomen", en: "the pronoun", part: "noun n.", plural: "die Pronomen", audio: true },
    { id: "das-nomen", de: "das Nomen", en: "the noun", part: "noun n.", plural: "die Nomen", audio: true },
    { id: "die-position", de: "die Position", en: "the position", part: "noun f.", plural: "die Positionen", audio: true },
    { id: "das-partizip", de: "das Partizip", en: "the participle", part: "noun n.", plural: "die Partizipien", audio: true },
    { id: "das-modalverb", de: "das Modalverb", en: "the modal verb", part: "noun n.", plural: "die Modalverben", audio: true },
    { id: "das-wort", de: "das Wort", en: "the word", part: "noun n.", plural: "die Wörter", audio: true },
    { id: "trennbar", de: "trennbar", en: "separable", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "wv01",
      "Übung 1: Inversion",
      "Wählen Sie die richtige Verbform.",
      "Am Montag ___ ich nach Berlin.",
      ["fahre", "fährt", "fahren"],
      0,
      "With Am Montag in position one, the conjugated verb fahre stays in position two and the subject ich follows.",
    ),
    mc(
      "wv02",
      "Übung 2: Pronomen vor Nomen",
      "Wählen Sie das richtige Pronomen.",
      "Ich gebe ___ das Buch.",
      ["dir", "du", "dich"],
      0,
      "geben takes the dative: dir. The pronoun dir comes before the noun object das Buch.",
    ),
    fill1(
      "wv03",
      "Übung 3: Perfekt",
      "Ergänzen Sie das Partizip.",
      "Ich habe gestern einen Film ___.",
      "gesehen",
      "In the Perfekt, the participle gesehen stands at the end: Ich habe gestern einen Film gesehen.",
      "sehen, Partizip II",
      "I watched a film yesterday.",
    ),
    fill1(
      "wv04",
      "Übung 4: Zeit, Art und Ort",
      "Ergänzen Sie zu + der.",
      "Ich fahre morgen mit dem Bus ___ Arbeit.",
      "zur",
      "Use zur for zu + der: zur Arbeit. The order is time (morgen), manner (mit dem Bus), place (zur Arbeit).",
      "zu + der",
      "Tomorrow I am going to work by bus.",
    ),
    wo(
      "wv05",
      "Übung 5: Aufstehen",
      "Bauen Sie den Satz.",
      ["Ich", "stehe", "jeden", "Tag", "um", "sieben", "Uhr", "auf."],
      "aufstehen is a separable verb. The conjugated verb stehe is in position two and the prefix auf stands at the end.",
      "I get up every day at seven o'clock.",
    ),
    wo(
      "wv06",
      "Übung 6: Modalverb",
      "Bauen Sie den Satz.",
      ["Wir", "müssen", "heute", "länger", "arbeiten."],
      "With the modal verb müssen, the infinitive arbeiten stands at the end. The time adverb heute comes before länger.",
      "We have to work longer today.",
    ),
    {
      ...match(
        "wv07",
        "Übung 7: Strukturen erkennen",
        "Verbinden Sie die Struktur mit dem passenden Beispielsatz.",
        [
          ["Perfekt", "Ich habe den Brief geschrieben."],
          ["Modalverb", "Wir müssen heute kommen."],
          ["Trennbares Verb", "Er ruft dich morgen an."],
          ["Inversion", "Am Montag fahre ich nach Berlin."],
        ],
      ),
      explain: "Each example shows one structure: Perfekt with the participle at the end, a modal verb with the infinitive at the end, a separable verb with its prefix at the end, and inversion with the verb in position two after a fronted time expression.",
    },
    listen(
      "wv08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Am Samstag fahre ich mit dem Zug nach Hamburg.",
      [
        "On Saturday I am going to Hamburg by train.",
        "On Saturday I am going to Hamburg by car.",
        "On Sunday I am going to Hamburg by train.",
      ],
      0,
      "Am Samstag means on Saturday, mit dem Zug means by train, and nach Hamburg means to Hamburg. The order is time, manner, place.",
    ),
  ],
};
