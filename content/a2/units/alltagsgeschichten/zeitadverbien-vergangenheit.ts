import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const zeitadverbienVergangenheit: Lesson = {
  id: "zeitadverbien-vergangenheit",
  title: "Gestern, letzte Woche, vor zwei Tagen",
  summary:
    "Use past time markers such as gestern, letzte Woche, and vor zwei Tagen, and place them correctly in the sentence.",
  status: "ready",
  sections: [
    {
      heading: "Gestern, heute, morgen",
      blocks: [
        {
          type: "paragraph",
          text: "Time adverbs help us place an action in time. Gestern means yesterday, heute means today, and morgen means tomorrow. Vorgestern is the day before yesterday, and übermorgen is the day after tomorrow.",
        },
        {
          type: "table",
          caption: "Vergangenheit, Gegenwart, Zukunft",
          head: ["Vergangenheit", "Gegenwart", "Zukunft"],
          rows: [
            ["gestern", "heute", "morgen"],
            ["vorgestern", "heute", "übermorgen"],
            ["gestern Abend", "heute Abend", "morgen Abend"],
            ["gestern Vormittag", "heute Vormittag", "morgen Vormittag"],
          ],
        },
        {
          type: "example",
          de: "Gestern war ich krank.",
          en: "Yesterday I was ill.",
        },
        {
          type: "example",
          de: "Heute habe ich viel zu tun.",
          en: "Today I have a lot to do.",
        },
        {
          type: "example",
          de: "Morgen besuche ich meine Freundin.",
          en: "Tomorrow I am visiting my friend.",
        },
        {
          type: "tip",
          text: "Use time phrases like gestern Abend, heute Morgen, and morgen früh as fixed blocks in the sentence: Gestern Abend habe ich einen Film gesehen.",
        },
      ],
    },
    {
      heading: "Letzte Woche, letzten Monat, letztes Jahr",
      blocks: [
        {
          type: "paragraph",
          text: "The words letzte (last) and nächste (next) stand before a time noun. Their ending depends on the gender of the noun: letzte Woche (feminine), letzten Monat (masculine), letztes Jahr (neuter). The same pattern works for nächste Woche, nächsten Monat, and nächstes Jahr.",
        },
        {
          type: "table",
          caption: "Vergangenheit und Zukunft",
          head: ["Zeitwort", "Vergangenheit", "Zukunft"],
          rows: [
            ["die Woche (fem.)", "letzte Woche", "nächste Woche"],
            ["der Monat (mask.)", "letzten Monat", "nächsten Monat"],
            ["das Jahr (neut.)", "letztes Jahr", "nächstes Jahr"],
            ["das Wochenende (neut.)", "letztes Wochenende", "nächstes Wochenende"],
          ],
        },
        {
          type: "example",
          de: "Letzte Woche waren wir in Berlin.",
          en: "Last week we were in Berlin.",
        },
        {
          type: "example",
          de: "Nächsten Monat fahre ich in den Urlaub.",
          en: "Next month I am going on vacation.",
        },
        {
          type: "tip",
          text: "Do not use a preposition with letzte Woche or nächsten Monat. Say letzte Woche, not in letzter Woche.",
        },
      ],
    },
    {
      heading: "vor + Dativ: vor zwei Tagen",
      blocks: [
        {
          type: "paragraph",
          text: "Use vor plus dative to say how long ago something happened. The question is Wann? and the answer is a point in the past: vor zwei Tagen, vor einer Woche, vor einem Monat, vor einem Jahr. The phrase can start the sentence or stand in the middle.",
        },
        {
          type: "table",
          caption: "vor + Dativ",
          head: ["Zeitangabe", "Beispiel"],
          rows: [
            ["vor zwei Tagen", "Vor zwei Tagen habe ich Anna getroffen."],
            ["vor einer Woche", "Vor einer Woche waren wir im Kino."],
            ["vor einem Monat", "Vor einem Monat hat er die Prüfung gemacht."],
            ["vor einem Jahr", "Vor einem Jahr habe ich in Wien gewohnt."],
          ],
        },
        {
          type: "example",
          de: "Vor drei Stunden hat meine Mutter angerufen.",
          en: "My mother called three hours ago.",
        },
        {
          type: "example",
          de: "Ich habe sie vor einer Woche gesehen.",
          en: "I saw her a week ago.",
        },
        {
          type: "tip",
          text: "vor takes the dative: vor einem Jahr, vor einer Woche, vor zwei Tagen. For the future, use in: in zwei Tagen means in two days.",
        },
      ],
    },
    {
      heading: "Die Position im Satz",
      blocks: [
        {
          type: "paragraph",
          text: "A time expression can stand in position one, at the start of the sentence, or later after the verb. If it starts the sentence, the verb stays in position two and the subject follows the verb: Gestern war ich zu Hause. In the middle, the time expression usually comes after the conjugated verb: Ich war gestern zu Hause.",
        },
        {
          type: "table",
          caption: "Position 1 und Mittelfeld",
          head: ["Position 1", "Verb", "Subjekt", "Mittelfeld"],
          rows: [
            ["Gestern", "war", "ich", "zu Hause."],
            ["Letzte Woche", "haben", "wir", "in Berlin gewohnt."],
            ["Vor zwei Tagen", "hat", "sie", "angerufen."],
            ["Heute", "muss", "ich", "arbeiten."],
          ],
        },
        {
          type: "example",
          de: "Letzte Woche habe ich viel gearbeitet.",
          en: "Last week I worked a lot.",
        },
        {
          type: "example",
          de: "Ich habe letzte Woche viel gearbeitet.",
          en: "I worked a lot last week.",
        },
        {
          type: "tip",
          text: "If the time expression comes first, do not put the subject before the verb. Say Gestern war ich müde, not Gestern ich war müde.",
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
              "In letzter Woche war ich krank.",
              "Letzte Woche war ich krank.",
              "Time phrases with letzte Woche take no preposition.",
            ],
            [
              "Vor zwei Tage habe ich sie gesehen.",
              "Vor zwei Tagen habe ich sie gesehen.",
              "vor takes the dative. The dative plural of Tag is Tagen.",
            ],
            [
              "Gestern ich war im Kino.",
              "Gestern war ich im Kino.",
              "When a time word comes first, the verb comes next and the subject follows.",
            ],
            [
              "Letzte Monat war ich in Rom.",
              "Letzten Monat war ich in Rom.",
              "Monat is masculine, so the ending is -en: letzten Monat.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "gestern", de: "gestern", en: "yesterday", part: "adverb", audio: true },
    { id: "heute", de: "heute", en: "today", part: "adverb", audio: true },
    { id: "morgen", de: "morgen", en: "tomorrow", part: "adverb", audio: true },
    { id: "vorgestern", de: "vorgestern", en: "the day before yesterday", part: "adverb", audio: true },
    { id: "uebermorgen", de: "übermorgen", en: "the day after tomorrow", part: "adverb", audio: true },
    { id: "letzte-woche", de: "letzte Woche", en: "last week", part: "phrase", phrase: true, audio: true },
    { id: "naechste-woche", de: "nächste Woche", en: "next week", part: "phrase", phrase: true, audio: true },
    { id: "vor", de: "vor", en: "ago, before", part: "preposition", audio: true },
    { id: "der-tag", de: "der Tag", en: "the day", part: "noun m.", plural: "die Tage", audio: true },
    { id: "die-woche", de: "die Woche", en: "the week", part: "noun f.", plural: "die Wochen", audio: true },
    { id: "der-monat", de: "der Monat", en: "the month", part: "noun m.", plural: "die Monate", audio: true },
    { id: "das-jahr", de: "das Jahr", en: "the year", part: "noun n.", plural: "die Jahre", audio: true },
  ],
  exercises: [
    mc(
      "zv01",
      "Übung 1: Letzte Woche",
      "Wählen Sie die richtige Endung.",
      "___ Woche war ich krank.",
      ["Letzte", "Letzten", "Letztes"],
      0,
      "Woche is feminine: die Woche, so the form is letzte Woche.",
    ),
    mc(
      "zv02",
      "Übung 2: Vor zwei Tagen",
      "Wählen Sie die richtige Form.",
      "Vor zwei ___ habe ich sie gesehen.",
      ["Tage", "Tagen", "Tag"],
      1,
      "vor takes the dative. The dative plural of Tag is Tagen: vor zwei Tagen.",
    ),
    fill1(
      "zv03",
      "Übung 3: Vor einer Woche",
      "Ergänzen Sie das Wort.",
      "___ einer Woche sind wir nach Berlin gefahren.",
      "Vor",
      "vor + Dativ marks a point in the past: vor einer Woche.",
      "ago",
      "A week ago we went to Berlin.",
    ),
    fill1(
      "zv04",
      "Übung 4: Letzten Monat",
      "Ergänzen Sie das Wort.",
      "___ Monat hatte ich viel Arbeit.",
      "Letzten",
      "Monat is masculine, so last month is letzten Monat.",
      "der Monat",
      "Last month I had a lot of work.",
    ),
    wo(
      "zv05",
      "Übung 5: Gestern Abend",
      "Bauen Sie den Satz.",
      ["Gestern", "Abend", "habe", "ich", "einen", "Film", "gesehen."],
      "Gestern Abend is in position one, so the verb habe comes next and the subject ich follows. The participle gesehen stands at the end.",
      "Yesterday evening I watched a film.",
    ),
    wo(
      "zv06",
      "Übung 6: Vor zwei Tagen",
      "Bauen Sie den Satz.",
      ["Vor", "zwei", "Tagen", "war", "ich", "in", "Hamburg."],
      "vor + dative plural: vor zwei Tagen. The fronted time phrase is position one, so the verb war comes before ich.",
      "Two days ago I was in Hamburg.",
    ),
    {
      ...match(
        "zv07",
        "Übung 7: Zeitangaben",
        "Verbinden Sie die deutsche Zeitangabe mit der englischen Bedeutung.",
        [
          ["gestern", "yesterday"],
          ["vorgestern", "the day before yesterday"],
          ["letzte Woche", "last week"],
          ["vor drei Tagen", "three days ago"],
        ],
      ),
      explain:
        "gestern and vorgestern are single time adverbs. letzte Woche takes no preposition, and vor drei Tagen uses the dative plural.",
    },
    listen(
      "zv08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Nächste Woche fahre ich in den Urlaub.",
      ["Next week I am going on vacation.", "Last week I went on vacation.", "Tomorrow I am going on vacation."],
      0,
      "nächste Woche means next week. fahre is present tense with a future meaning here.",
    ),
  ],
};
