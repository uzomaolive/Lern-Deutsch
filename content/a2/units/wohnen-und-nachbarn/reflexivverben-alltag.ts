import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const reflexivverbenAlltag: Lesson = {
  id: "reflexivverben-alltag",
  title: "Reflexivverben im Alltag",
  summary:
    "Use everyday reflexive verbs such as sich waschen, sich anziehen, sich beeilen, sich erholen, and sich interessieren, including dative reflexive pronouns with body parts.",
  status: "ready",
  sections: [
    {
      heading: "Was sind reflexive Verben?",
      blocks: [
        {
          type: "paragraph",
          text: "A reflexive verb has a reflexive pronoun that refers back to the subject: Ich wasche mich. The infinitive is listed with sich: sich waschen. Learn each verb together with its pronoun and any preposition it takes, because some verbs are reflexive in German but not in English.",
        },
        {
          type: "table",
          caption: "Typische reflexive Verben",
          head: ["Verb", "Englisch", "Beispiel"],
          rows: [
            ["sich waschen", "to wash oneself", "Ich wasche mich am Morgen."],
            ["sich anziehen", "to get dressed", "Ich ziehe mich schnell an."],
            ["sich beeilen", "to hurry", "Wir beeilen uns."],
            ["sich erholen", "to rest, to recover", "Er erholt sich am Abend."],
            ["sich interessieren", "to be interested", "Ich interessiere mich für Musik."],
            ["sich treffen", "to meet", "Wir treffen uns um acht."],
            ["sich freuen", "to be happy", "Ich freue mich auf den Urlaub."],
          ],
        },
        {
          type: "example",
          de: "Ich wasche mich am Morgen.",
          en: "I wash myself in the morning.",
        },
        {
          type: "example",
          de: "Wir beeilen uns, der Bus kommt gleich.",
          en: "We are hurrying, the bus is coming soon.",
        },
        {
          type: "tip",
          text: "Some verbs are reflexive in German but not in English: sich beeilen means to hurry, and sich erholen means to recover. Learn the whole phrase, not just the verb.",
        },
      ],
    },
    {
      heading: "Die reflexiven Pronomen",
      blocks: [
        {
          type: "paragraph",
          text: "The reflexive pronoun usually stands directly after the conjugated verb when the subject starts the sentence: Ich wasche mich. With a modal verb, the pronoun stays in the middle and the infinitive goes to the end: Ich muss mich beeilen. With a separable verb, the prefix goes to the end: Ich ziehe mich an.",
        },
        {
          type: "table",
          caption: "Reflexivpronomen im Akkusativ",
          head: ["Person", "Pronomen", "Beispiel"],
          rows: [
            ["ich", "mich", "Ich wasche mich."],
            ["du", "dich", "Du beeilst dich."],
            ["er/sie/es", "sich", "Sie freut sich."],
            ["wir", "uns", "Wir treffen uns."],
            ["ihr", "euch", "Beeilt ihr euch?"],
            ["sie/Sie", "sich", "Sie erholen sich."],
          ],
        },
        {
          type: "example",
          de: "Ich muss mich beeilen.",
          en: "I have to hurry.",
        },
        {
          type: "example",
          de: "Am Abend erhole ich mich.",
          en: "In the evening I rest.",
        },
        {
          type: "tip",
          text: "Do not use mich with du: Du wäschst dich, not Du wäschst mich. The pronoun must match the subject of the sentence.",
        },
      ],
    },
    {
      heading: "Reflexive Verben mit Dativ",
      blocks: [
        {
          type: "paragraph",
          text: "When the sentence already has an accusative object, often a body part or a piece of clothing, the reflexive pronoun is in the dative. die Hände is the accusative object, so the person is dative: Ich wasche mir die Hände. For er/sie/es and sie/Sie, sich looks the same in the dative and accusative. You can see the difference in ich, du, wir, and ihr.",
        },
        {
          type: "table",
          caption: "Reflexivpronomen im Dativ",
          head: ["Person", "Pronomen", "Beispiel"],
          rows: [
            ["ich", "mir", "Ich wasche mir die Hände."],
            ["du", "dir", "Du putzt dir die Zähne."],
            ["er/sie/es", "sich", "Er wäscht sich die Hände."],
            ["wir", "uns", "Wir waschen uns die Hände."],
            ["ihr", "euch", "Ihr putzt euch die Zähne."],
            ["sie/Sie", "sich", "Sie waschen sich die Hände."],
          ],
        },
        {
          type: "example",
          de: "Ich wasche mir die Hände.",
          en: "I wash my hands.",
        },
        {
          type: "example",
          de: "Nach dem Sport wasche ich mir das Gesicht.",
          en: "After sports I wash my face.",
        },
        {
          type: "tip",
          text: "Ask yourself: is there already an accusative object? If yes, the reflexive pronoun is dative: Ich wasche mir die Hände. Without an accusative object, it is accusative: Ich wasche mich.",
        },
      ],
    },
    {
      heading: "Trennbare und untrennbare reflexive Verben",
      blocks: [
        {
          type: "paragraph",
          text: "Some reflexive verbs are separable, for example anziehen and umziehen. With separable verbs, the prefix goes to the end: Ich ziehe mich schnell an. Other reflexive verbs such as erholen and interessieren are not separable. sich interessieren always takes für + accusative: Ich interessiere mich für Musik.",
        },
        {
          type: "table",
          caption: "Satzbau mit reflexiven Verben",
          head: ["Verb", "Beispiel", "Regel"],
          rows: [
            ["sich anziehen", "Ich ziehe mich an.", "prefix an at the end"],
            ["sich beeilen", "Ich muss mich beeilen.", "infinitive at the end after a modal verb"],
            ["sich interessieren", "Ich interessiere mich für Sport.", "für + accusative"],
            ["sich erholen", "Am Abend erhole ich mich.", "conjugated verb in position 2"],
          ],
        },
        {
          type: "example",
          de: "Morgen ziehe ich mich schnell an.",
          en: "Tomorrow I will get dressed quickly.",
        },
        {
          type: "example",
          de: "Ich interessiere mich für Musik.",
          en: "I am interested in music.",
        },
        {
          type: "tip",
          text: "sich interessieren uses für + accusative: Ich interessiere mich für Musik. Use mich for ich and dich for du.",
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
              "Ich wasche mich die Hände.",
              "Ich wasche mir die Hände.",
              "With a body part as the accusative object, the reflexive pronoun is dative: mir.",
            ],
            [
              "Ich beeile jeden Morgen.",
              "Ich beeile mich jeden Morgen.",
              "Reflexive verbs need a reflexive pronoun: mich.",
            ],
            [
              "Ich anziehe mich schnell.",
              "Ich ziehe mich schnell an.",
              "Trennbare Verben like anziehen split: the prefix an goes to the end.",
            ],
            [
              "Ich interessiere mich in Musik.",
              "Ich interessiere mich für Musik.",
              "sich interessieren uses the preposition für + accusative.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "sich-waschen", de: "sich waschen", en: "to wash oneself", part: "verb", audio: true },
    { id: "sich-anziehen", de: "sich anziehen", en: "to get dressed", part: "verb", audio: true },
    { id: "sich-beeilen", de: "sich beeilen", en: "to hurry", part: "verb", audio: true },
    { id: "sich-erholen", de: "sich erholen", en: "to rest, to recover", part: "verb", audio: true },
    { id: "sich-interessieren", de: "sich interessieren", en: "to be interested", part: "verb", audio: true },
    { id: "sich-treffen", de: "sich treffen", en: "to meet", part: "verb", audio: true },
    { id: "sich-freuen", de: "sich freuen", en: "to be happy, to look forward", part: "verb", audio: true },
    { id: "die-hand", de: "die Hand", en: "the hand", part: "noun f.", plural: "die Hände", audio: true },
    { id: "der-zahn", de: "der Zahn", en: "the tooth", part: "noun m.", plural: "die Zähne", audio: true },
    { id: "das-gesicht", de: "das Gesicht", en: "the face", part: "noun n.", plural: "die Gesichter", audio: true },
    { id: "die-seife", de: "die Seife", en: "the soap", part: "noun f.", plural: "die Seifen", audio: true },
    { id: "der-morgen", de: "der Morgen", en: "the morning", part: "noun m.", plural: "die Morgen", audio: true },
  ],
  exercises: [
    mc(
      "ra01",
      "Übung 1: sich waschen",
      "Wählen Sie die richtige Form.",
      "Ich ___ jeden Morgen mit kaltem Wasser.",
      ["wasche mich", "waschen mich", "wasche mir"],
      0,
      "Here sich waschen has no accusative object, so the reflexive pronoun is accusative. For ich, the form is mich: Ich wasche mich.",
    ),
    mc(
      "ra02",
      "Übung 2: sich interessieren",
      "Wählen Sie die richtige Form.",
      "Wir ___ für Musik.",
      ["interessieren uns", "interessieren wir", "interessiert uns"],
      0,
      "sich interessieren takes für + accusative. For wir, the reflexive pronoun is uns: Wir interessieren uns für Musik.",
    ),
    fill1(
      "ra03",
      "Übung 3: Die Hände",
      "Ergänzen Sie das Reflexivpronomen.",
      "Ich wasche ___ die Hände.",
      "mir",
      "die Hände is the accusative object, so the reflexive pronoun is dative. For ich, the dative form is mir: Ich wasche mir die Hände.",
      "Dativ, ich",
      "I wash my hands.",
    ),
    fill1(
      "ra04",
      "Übung 4: sich beeilen",
      "Ergänzen Sie das Reflexivpronomen.",
      "Du musst ___ beeilen, der Bus kommt gleich!",
      "dich",
      "sich beeilen needs a reflexive pronoun. For du, the accusative form is dich: Du musst dich beeilen.",
      "Akkusativ, du",
      "You have to hurry, the bus is coming soon!",
    ),
    wo(
      "ra05",
      "Übung 5: Der Morgen",
      "Bauen Sie den Satz.",
      ["Ich", "ziehe", "mich", "morgens", "schnell", "an."],
      "anziehen is separable. The conjugated verb ziehe is in position 2, the reflexive pronoun mich follows, and the prefix an goes to the end.",
      "I get dressed quickly in the morning.",
    ),
    {
      ...match(
        "ra06",
        "Übung 6: Reflexive Verben verbinden",
        "Verbinden Sie den deutschen Ausdruck mit der englischen Bedeutung.",
        [
          ["sich beeilen", "to hurry"],
          ["sich erholen", "to rest, to recover"],
          ["sich die Zähne putzen", "to brush one's teeth"],
          ["sich für etwas interessieren", "to be interested in something"],
        ],
      ),
      explain:
        "Each phrase is reflexive. With body parts such as die Zähne, the reflexive pronoun is dative: Ich putze mir die Zähne.",
    },
    listen(
      "ra07",
      "Übung 7: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Morgens wasche ich mir das Gesicht und ziehe mich an.",
      [
        "In the morning I wash my face and get dressed.",
        "In the morning I wash my hands and go to work.",
        "In the morning I get up and wash my face.",
      ],
      0,
      "sich das Gesicht waschen means to wash one's face, and sich anziehen means to get dressed.",
    ),
    cards(
      "ra08",
      "Übung 8: Reflexive Sätze",
      "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      [
        { front: "Ich wasche mich.", back: "I wash myself." },
        { front: "Ich wasche mir die Hände.", back: "I wash my hands." },
        { front: "Wir beeilen uns.", back: "We are hurrying." },
        { front: "Er interessiert sich für Sport.", back: "He is interested in sports." },
      ],
    ),
  ],
};
