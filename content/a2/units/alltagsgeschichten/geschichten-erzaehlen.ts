import type { Lesson } from "../../../schema";
import { fill1, match, mc, wo, write } from "../lesson-helpers";

export const geschichtenErzaehlen: Lesson = {
  id: "geschichten-erzaehlen",
  title: "Geschichten erzählen",
  summary:
    "Sequence past events with zuerst, dann, danach, plötzlich, and am Ende, and choose between the Perfekt and war or hatte.",
  status: "ready",
  sections: [
    {
      heading: "Eine Geschichte ordnen",
      blocks: [
        {
          type: "paragraph",
          text: "When we tell a story, we put the events in order. Common connectors are zuerst (first), dann (then), danach (after that), plötzlich (suddenly), schließlich (finally), and am Ende (at the end). These words stand at the beginning of a sentence or after the verb and make the order clear.",
        },
        {
          type: "table",
          caption: "Reihenfolge und Verbindung",
          head: ["Wort", "Bedeutung", "Beispiel"],
          rows: [
            ["zuerst", "first", "Zuerst bin ich aufgestanden."],
            ["dann", "then", "Dann habe ich gefrühstückt."],
            ["danach", "after that", "Danach bin ich zur Arbeit gefahren."],
            ["plötzlich", "suddenly", "Plötzlich hat es geregnet."],
            ["schließlich", "finally", "Schließlich sind wir zu Hause angekommen."],
            ["am Ende", "at the end", "Am Ende bin ich müde ins Bett gegangen."],
          ],
        },
        {
          type: "example",
          de: "Plötzlich hat es geregnet.",
          en: "Suddenly it rained.",
        },
        {
          type: "tip",
          text: "zuerst, dann, danach, plötzlich, and schließlich are adverbs. If they come first, the verb is in position two: Dann habe ich gefrühstückt.",
        },
      ],
    },
    {
      heading: "Zuerst, dann, danach: der Ablauf",
      blocks: [
        {
          type: "paragraph",
          text: "Use zuerst for the first step, dann or danach for the next steps, and am Ende for the last step. The connector takes position one and the conjugated verb takes position two. The subject follows the verb.",
        },
        {
          type: "table",
          caption: "Ein Tag in Reihenfolge",
          head: ["Schritt", "Satz"],
          rows: [
            ["1", "Zuerst bin ich um sechs Uhr aufgestanden."],
            ["2", "Dann habe ich gefrühstückt."],
            ["3", "Danach bin ich mit dem Bus zur Arbeit gefahren."],
            ["4", "Plötzlich hat mein Chef angerufen."],
            ["5", "Am Ende bin ich müde nach Hause gegangen."],
          ],
        },
        {
          type: "example",
          de: "Zuerst haben wir die Tickets gekauft, dann sind wir ins Kino gegangen.",
          en: "First we bought the tickets, then we went to the cinema.",
        },
        {
          type: "example",
          de: "Danach haben wir ein Eis gegessen.",
          en: "After that we ate an ice cream.",
        },
        {
          type: "tip",
          text: "Do not put the subject before the verb after a connector. Say Dann habe ich gefrühstückt, not Dann ich habe gefrühstückt.",
        },
      ],
    },
    {
      heading: "Perfekt, war und hatte kombinieren",
      blocks: [
        {
          type: "paragraph",
          text: "A good story mixes background and events. Use war and hatte for the situation at the beginning, for example Das Wetter war schön or Ich hatte Hunger. Use the Perfekt for the actions that happen one after another.",
        },
        {
          type: "table",
          caption: "Hintergrund und Handlung",
          head: ["Teil der Geschichte", "Zeitform", "Beispiel"],
          rows: [
            ["Hintergrund", "war / hatte", "Am Samstag war das Wetter schön."],
            ["Hintergrund", "war / hatte", "Wir hatten Zeit."],
            ["Handlung", "Perfekt mit haben", "Wir haben ein Eis gegessen."],
            ["Handlung", "Perfekt mit sein", "Wir sind in den Park gegangen."],
          ],
        },
        {
          type: "example",
          de: "Am Samstag war das Wetter schön. Zuerst sind wir in den Park gegangen. Dann haben wir Fußball gespielt.",
          en: "On Saturday the weather was nice. First we went to the park. Then we played football.",
        },
        {
          type: "example",
          de: "Ich hatte Hunger. Danach habe ich ein Brot gekauft.",
          en: "I was hungry. After that I bought a loaf of bread.",
        },
        {
          type: "tip",
          text: "Start with the time and the background, then tell the events in order. Check each verb: states use war or hatte, actions use the Perfekt.",
        },
      ],
    },
    {
      heading: "Eine Geschichte Schritt für Schritt",
      blocks: [
        {
          type: "paragraph",
          text: "Every short story has a clear structure: when and where, what happened first, what happened next, and how it ended. The same connectors work in spoken and written German. Keep the sentences short and put the participle at the end.",
        },
        {
          type: "example",
          de: "Letzten Freitag war ich mit meiner Freundin im Kino.",
          en: "Last Friday I was at the cinema with my girlfriend.",
        },
        {
          type: "example",
          de: "Zuerst haben wir die Tickets gekauft. Dann sind wir in den Saal gegangen.",
          en: "First we bought the tickets. Then we went into the hall.",
        },
        {
          type: "example",
          de: "Plötzlich war der Film zu Ende. Am Ende sind wir nach Hause gefahren.",
          en: "Suddenly the film was over. At the end we drove home.",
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
              "Zuerst ich bin aufgestanden.",
              "Zuerst bin ich aufgestanden.",
              "After the connector zuerst, the verb comes second and the subject follows.",
            ],
            [
              "Gestern ich habe einen Film gesehen.",
              "Gestern habe ich einen Film gesehen.",
              "A fronted time word takes position one, so the verb habe comes next.",
            ],
            [
              "Wir haben nach Hause gegangen.",
              "Wir sind nach Hause gegangen.",
              "gehen is a verb of movement, so the Perfekt uses sein.",
            ],
            [
              "Ich bin aufgestanden um sechs Uhr.",
              "Ich bin um sechs Uhr aufgestanden.",
              "The participle stands at the end. The time phrase comes before it.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "zuerst", de: "zuerst", en: "first", part: "adverb", audio: true },
    { id: "dann", de: "dann", en: "then", part: "adverb", audio: true },
    { id: "danach", de: "danach", en: "after that", part: "adverb", audio: true },
    { id: "ploetzlich", de: "plötzlich", en: "suddenly", part: "adverb", audio: true },
    { id: "am-ende", de: "am Ende", en: "at the end", part: "phrase", phrase: true, audio: true },
    { id: "schliesslich", de: "schließlich", en: "finally", part: "adverb", audio: true },
    { id: "die-geschichte", de: "die Geschichte", en: "the story", part: "noun f.", plural: "die Geschichten", audio: true },
    { id: "der-anfang", de: "der Anfang", en: "the beginning", part: "noun m.", plural: "die Anfänge", audio: true },
    { id: "erzaehlen", de: "erzählen", en: "to tell", part: "verb", audio: true },
    { id: "passieren", de: "passieren", en: "to happen", part: "verb", audio: true },
    { id: "der-freund", de: "der Freund", en: "the friend", part: "noun m.", plural: "die Freunde", audio: true },
    { id: "das-wochenende", de: "das Wochenende", en: "the weekend", part: "noun n.", plural: "die Wochenenden", audio: true },
  ],
  exercises: [
    mc(
      "ge01",
      "Übung 1: Der Anfang",
      "Wählen Sie das richtige Wort.",
      "___ bin ich aufgestanden.",
      ["Zuerst", "Dann", "Plötzlich"],
      0,
      "The story begins with the first action, so use zuerst. The verb bin comes directly after the connector.",
    ),
    mc(
      "ge02",
      "Übung 2: Der nächste Schritt",
      "Wählen Sie das richtige Wort.",
      "Ich hatte Hunger. ___ habe ich ein Brot gekauft.",
      ["Zuerst", "Danach", "Am Ende"],
      1,
      "After the background Ich hatte Hunger, the next action follows with danach. Zuerst would start the story, and am Ende would close it.",
    ),
    fill1(
      "ge03",
      "Übung 3: Überraschung",
      "Ergänzen Sie das Wort.",
      "___ hat es geregnet.",
      "Plötzlich",
      "plötzlich describes a surprising event in the middle of a story. The verb hat comes next.",
      "suddenly",
      "Suddenly it rained.",
    ),
    fill1(
      "ge04",
      "Übung 4: Das Ende",
      "Ergänzen Sie das Wort.",
      "Am ___ sind wir nach Hause gegangen.",
      "Ende",
      "The fixed phrase am Ende means at the end. After the fronted phrase, the verb sind comes before wir.",
      "end",
      "At the end we went home.",
    ),
    wo(
      "ge05",
      "Übung 5: Zuerst",
      "Bauen Sie den Satz.",
      ["Zuerst", "bin", "ich", "früh", "aufgestanden."],
      "After zuerst, the verb bin takes position two and the subject ich follows. The separable participle aufgestanden stands at the end.",
      "First I got up early.",
    ),
    wo(
      "ge06",
      "Übung 6: Plötzlich",
      "Bauen Sie den Satz.",
      ["Plötzlich", "hat", "mein", "Chef", "angerufen."],
      "Plötzlich is in position one, so the verb hat comes next and the subject mein Chef follows. The participle angerufen is at the end.",
      "Suddenly my boss called.",
    ),
    {
      ...match(
        "ge07",
        "Übung 7: Verbindungswörter",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        [
          ["zuerst", "first"],
          ["dann", "then"],
          ["plötzlich", "suddenly"],
          ["am Ende", "at the end"],
        ],
      ),
      explain:
        "These connectors and time expressions guide the reader through a story from the first event to the last.",
    },
    write(
      "ge08",
      "Übung 8: Ihre Geschichte",
      "Schreiben Sie eine kurze Geschichte über Ihren letzten Samstag.",
      "Schreiben Sie eine Geschichte über Ihren letzten Samstag.",
      [
        "Beginnen Sie mit dem Datum und dem Hintergrund.",
        "Erzählen Sie, was Sie zuerst gemacht haben.",
        "Erzählen Sie, was dann passiert ist.",
        "Beenden Sie die Geschichte mit am Ende.",
      ],
      "Letzten Samstag war das Wetter schön. Zuerst bin ich früh aufgestanden und habe gefrühstückt. Dann bin ich mit dem Fahrrad in den Park gefahren. Plötzlich hat es geregnet. Am Ende bin ich schnell nach Hause gefahren.",
      "circa 40 Wörter",
    ),
  ],
};
