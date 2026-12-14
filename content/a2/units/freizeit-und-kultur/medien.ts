import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const medien: Lesson = {
  id: "medien",
  title: "Medien: Radio, Fernsehen, Internet",
  summary:
    "Talk about radio, television, and the internet, say how often you use them, and give your opinion with Ich finde, dass ...",
  status: "ready",
  sections: [
    {
      heading: "Medien in unserem Alltag",
      blocks: [
        {
          type: "paragraph",
          text: "Medien sind überall: We listen to the radio in the morning, watch television in the evening, and read news on the internet. In German, most media words have a fixed article, so learn the article together with the noun: das Radio, der Fernseher, die Zeitschrift. Some verbs are also useful: senden (to broadcast), informieren (to inform), and lesen (to read).",
        },
        {
          type: "table",
          caption: "Wichtige Medien",
          head: ["Medium", "Artikel", "Plural", "Beispiel"],
          rows: [
            ["Radio", "das", "die Radios", "Ich höre morgens Radio."],
            ["Fernseher", "der", "die Fernseher", "Der Fernseher ist kaputt."],
            ["Sendung", "die", "die Sendungen", "Die Sendung beginnt um acht Uhr."],
            ["Zeitschrift", "die", "die Zeitschriften", "Ich lese eine Zeitschrift."],
            ["Nachricht", "die", "die Nachrichten", "Die Nachrichten kommen um zwanzig Uhr."],
            ["Webseite", "die", "die Webseiten", "Diese Webseite gefällt mir."],
          ],
        },
        {
          type: "example",
          de: "Ich höre morgens gern Radio.",
          en: "I like listening to the radio in the morning.",
        },
        {
          type: "example",
          de: "Am Abend sehe ich oft fern.",
          en: "In the evening I often watch television.",
        },
        {
          type: "example",
          de: "Viele Menschen informieren sich jeden Tag im Internet.",
          en: "Many people get information on the internet every day.",
        },
        {
          type: "tip",
          text: "Radio hören works without an article: Ich höre Radio. The verb fernsehen is separable: Ich sehe fern. The prefix fern goes to the end of the sentence.",
        },
      ],
    },
    {
      heading: "Gewohnheiten: Was macht man wie oft?",
      blocks: [
        {
          type: "paragraph",
          text: "Use frequency adverbs to say how often you use a medium. Common adverbs are immer (always), meistens (mostly), oft (often), manchmal (sometimes), selten (rarely), and nie (never). The adverb usually stands in the middle of the sentence, after the conjugated verb: Ich sehe oft Filme.",
        },
        {
          type: "table",
          caption: "Häufigkeit",
          head: ["Adverb", "Bedeutung", "Beispiel"],
          rows: [
            ["immer", "always", "Ich lese immer die Nachrichten."],
            ["oft", "often", "Er hört oft Radio."],
            ["manchmal", "sometimes", "Wir sehen manchmal Filme."],
            ["selten", "rarely", "Sie liest selten Zeitschriften."],
            ["nie", "never", "Ich sehe nie fern."],
          ],
        },
        {
          type: "example",
          de: "Meine Schwester hört jeden Morgen Radio.",
          en: "My sister listens to the radio every morning.",
        },
        {
          type: "example",
          de: "Meine Eltern sehen abends fern.",
          en: "My parents watch television in the evening.",
        },
        {
          type: "tip",
          text: "Time expressions such as morgens, abends, jeden Tag, and einmal pro Woche can start the sentence or stand in the middle. If a time expression starts the sentence, the verb comes next: Am Abend sehe ich fern.",
        },
      ],
    },
    {
      heading: "Meinung sagen: Ich finde, dass ...",
      blocks: [
        {
          type: "paragraph",
          text: "Give your opinion with Ich finde, dass ... (I think that ...), Ich denke, dass ..., or Meiner Meinung nach ... . A dass clause is a subordinate clause, so the conjugated verb goes to the end: Ich finde, dass das Internet nützlich ist.",
        },
        {
          type: "table",
          caption: "Meinungen ausdrücken",
          head: ["Ausdruck", "Beispiel"],
          rows: [
            ["Ich finde, dass ...", "Ich finde, dass die Sendung spannend ist."],
            ["Ich denke, dass ...", "Ich denke, dass Filme im Kino besser sind."],
            ["Meiner Meinung nach ...", "Meiner Meinung nach sind die Nachrichten wichtig."],
            ["Ich finde ... + Adjektiv", "Ich finde das Video langweilig."],
          ],
        },
        {
          type: "example",
          de: "Ich finde, dass das Internet sehr nützlich ist.",
          en: "I think that the internet is very useful.",
        },
        {
          type: "example",
          de: "Meiner Meinung nach sind die Nachrichten wichtig.",
          en: "In my opinion the news are important.",
        },
        {
          type: "example",
          de: "Ich finde die Sendung spannend.",
          en: "I find the programme exciting.",
        },
        {
          type: "tip",
          text: "Do not forget the comma before dass. The verb of the dass clause stands at the end: Ich finde, dass das Internet nützlich ist. After Meiner Meinung nach, the verb stays in position two: Meiner Meinung nach ist das Radio gut.",
        },
      ],
    },
    {
      heading: "Vorteile und Nachteile",
      blocks: [
        {
          type: "paragraph",
          text: "When you talk about media, you often compare advantages and disadvantages. Useful phrases are Ein Vorteil ist, dass ..., Ein Nachteil ist, dass ..., and Ich finde ... gut, weil ... . Both dass and weil send the conjugated verb to the end of the clause.",
        },
        {
          type: "table",
          caption: "Vor- und Nachteile von Medien",
          head: ["Medium", "Vorteil", "Nachteil"],
          rows: [
            ["Internet", "Man findet schnell Informationen.", "Es gibt viel Werbung und falsche Nachrichten."],
            ["Fernsehen", "Man kann Filme und Sendungen sehen.", "Viele Sendungen sind langweilig."],
            ["Radio", "Man hört Musik und Nachrichten.", "Manchmal gibt es zu viel Werbung."],
            ["Zeitschriften", "Man kann in Ruhe lesen.", "Sie kosten Geld und sind oft nicht aktuell."],
          ],
        },
        {
          type: "example",
          de: "Ein Vorteil des Internets ist, dass man schnell Informationen findet.",
          en: "One advantage of the internet is that you find information quickly.",
        },
        {
          type: "example",
          de: "Ein Nachteil des Fernsehens ist, dass viele Sendungen langweilig sind.",
          en: "One disadvantage of television is that many programmes are boring.",
        },
        {
          type: "example",
          de: "Ich finde das Radio gut, weil es kostenlos ist.",
          en: "I like the radio because it is free.",
        },
        {
          type: "tip",
          text: "You can give a reason with weil or with denn. With weil, the verb goes to the end: Ich lese gern Zeitschriften, weil die Artikel aktuell sind. With denn, the word order stays normal: Ich lese gern Zeitschriften, denn die Artikel sind aktuell.",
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
              "Ich finde, dass das Internet ist nützlich.",
              "Ich finde, dass das Internet nützlich ist.",
              "In a dass clause, the conjugated verb goes to the end.",
            ],
            [
              "Am Abend ich sehe gern fern.",
              "Am Abend sehe ich gern fern.",
              "After the fronted time expression, the verb stays in position two and the subject follows.",
            ],
            [
              "Ich sehe gern fernsehen.",
              "Ich sehe gern fern.",
              "fernsehen is separable. Use the conjugated verb sehen in position two and the prefix fern at the end.",
            ],
            [
              "Ich höre gern Radio, weil ich finde es spannend.",
              "Ich höre gern Radio, weil ich es spannend finde.",
              "In a weil clause, the conjugated verb goes to the end.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-radio", de: "das Radio", en: "the radio", part: "noun n.", plural: "die Radios", audio: true },
    { id: "der-fernseher", de: "der Fernseher", en: "the television set", part: "noun m.", plural: "die Fernseher", audio: true },
    { id: "die-sendung", de: "die Sendung", en: "the programme, the broadcast", part: "noun f.", plural: "die Sendungen", audio: true },
    { id: "der-film", de: "der Film", en: "the film, the movie", part: "noun m.", plural: "die Filme", audio: true },
    { id: "die-nachricht", de: "die Nachricht", en: "the news item, the message", part: "noun f.", plural: "die Nachrichten", audio: true },
    { id: "die-zeitschrift", de: "die Zeitschrift", en: "the magazine", part: "noun f.", plural: "die Zeitschriften", audio: true },
    { id: "die-webseite", de: "die Webseite", en: "the website", part: "noun f.", plural: "die Webseiten", audio: true },
    { id: "das-video", de: "das Video", en: "the video", part: "noun n.", plural: "die Videos", audio: true },
    { id: "informieren", de: "informieren", en: "to inform, to find out", part: "verb", audio: true },
    { id: "senden", de: "senden", en: "to broadcast", part: "verb", audio: true },
    { id: "aktuell", de: "aktuell", en: "current, up to date", part: "adjective", audio: true },
    { id: "langweilig", de: "langweilig", en: "boring", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "me01",
      "Übung 1: Ich finde",
      "Wählen Sie das richtige Wort.",
      "___ finde, dass das Internet nützlich ist.",
      ["Ich", "Mich", "Mir"],
      0,
      "Use the subject pronoun ich: Ich finde, dass ... . Mich and mir are not subjects.",
    ),
    mc(
      "me02",
      "Übung 2: Der dass-Satz",
      "Wählen Sie die richtige Verbform.",
      "Ich finde, dass das Fernsehen langweilig ___.",
      ["ist", "sein", "bin"],
      0,
      "In a dass clause, the conjugated verb goes to the end: ... dass das Fernsehen langweilig ist.",
    ),
    fill1(
      "me03",
      "Übung 3: Radio hören",
      "Ergänzen Sie das Verb.",
      "Ich ___ gern Radio.",
      "höre",
      "hören → ich höre. Radio hören means to listen to the radio.",
      "hören, ich",
      "I like listening to the radio.",
    ),
    fill1(
      "me04",
      "Übung 4: Filme sehen",
      "Ergänzen Sie das Verb.",
      "Am Abend ___ ich gern Filme.",
      "sehe",
      "sehen → ich sehe. After Am Abend, the verb comes first: Am Abend sehe ich gern Filme.",
      "sehen, ich",
      "In the evening I like watching films.",
    ),
    wo(
      "me05",
      "Übung 5: Im Internet",
      "Bauen Sie den Satz.",
      ["Im", "Internet", "surfe", "ich", "jeden", "Tag."],
      "The adverbial Im Internet comes first, so the verb surfe is in position two and the subject ich follows.",
      "I surf the internet every day.",
    ),
    wo(
      "me06",
      "Übung 6: Zu viel fernsehen",
      "Bauen Sie den Satz.",
      ["Ich", "finde,", "dass", "ich", "zu", "viel", "fernsehe."],
      "dass sends the conjugated verb to the end: ... dass ich zu viel fernsehe. The separable verb fernsehen appears as one word in the subordinate clause.",
      "I think that I watch too much television.",
    ),
    {
      ...match(
        "me07",
        "Übung 7: Wortschatz",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        [
          ["das Radio", "the radio"],
          ["der Fernseher", "the television set"],
          ["die Sendung", "the programme"],
          ["die Zeitschrift", "the magazine"],
          ["die Nachricht", "the news item"],
        ],
      ),
      explain: "These are the key media words of this lesson: das Radio, der Fernseher, die Sendung, die Zeitschrift, and die Nachricht.",
    },
    listen(
      "me08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Ich sehe gern Filme, aber ich finde Werbung langweilig.",
      [
        "I like watching films, but I find advertising boring.",
        "I like advertising, but I find films boring.",
        "I watch films only when there is no advertising.",
      ],
      0,
      "gern means that you like doing something, aber means but, and langweilig means boring.",
    ),
  ],
};
