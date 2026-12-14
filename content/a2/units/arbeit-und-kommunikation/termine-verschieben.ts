import type { Lesson } from "../../../schema";
import { cards, fill1, match, mc, wo } from "../lesson-helpers";

export const termineVerschieben: Lesson = {
  id: "termine-verschieben",
  title: "Termine verschieben",
  summary:
    "Arrange and change appointments politely: make suggestions, apologise, offer alternatives, and use time expressions correctly.",
  status: "ready",
  sections: [
    {
      heading: "Einen Termin vereinbaren",
      blocks: [
        {
          type: "paragraph",
          text: "To arrange an appointment, say what you want and ask for a time that works. Useful phrases are Ich möchte einen Termin vereinbaren. and Wann passt es Ihnen? You can suggest a day and a time: Haben Sie am Dienstag um zehn Uhr Zeit? or Passt Ihnen der Montag?",
        },
        {
          type: "table",
          caption: "Einen Termin vereinbaren",
          head: ["Situation", "Formell", "Informell"],
          rows: [
            ["Termin wünschen", "Ich möchte einen Termin vereinbaren.", "Ich brauche einen Termin."],
            ["Tag vorschlagen", "Passt Ihnen der Montag?", "Passt dir der Montag?"],
            ["Uhrzeit nennen", "Haben Sie am Dienstag um zehn Uhr Zeit?", "Hast du am Dienstag um zehn Uhr Zeit?"],
            ["Nach der Uhrzeit fragen", "Wann passt es Ihnen?", "Wann passt es dir?"],
          ],
        },
        {
          type: "example",
          de: "Guten Tag, ich möchte einen Termin mit Frau Becker vereinbaren.",
          en: "Good day, I would like to make an appointment with Ms. Becker.",
        },
        {
          type: "example",
          de: "Haben Sie am Dienstag um zehn Uhr Zeit?",
          en: "Do you have time on Tuesday at ten o'clock?",
        },
        {
          type: "example",
          de: "Mir passt der Donnerstag besser.",
          en: "Thursday suits me better.",
        },
        {
          type: "tip",
          text: "Use am for days and um for clock times: am Montag, um zehn Uhr.",
        },
      ],
    },
    {
      heading: "Einen Termin verschieben",
      blocks: [
        {
          type: "paragraph",
          text: "To change an appointment, say clearly that you need a new time and then suggest an alternative. Ich muss den Termin leider verschieben. Können wir den Termin auf Freitag verschieben? You can also ask Geht es auch am Freitag? or Passt Ihnen nächste Woche besser?",
        },
        {
          type: "table",
          caption: "Einen Termin verschieben",
          head: ["Situation", "Formell", "Informell"],
          rows: [
            ["Termin ändern", "Ich muss den Termin leider verschieben.", "Ich muss den Termin leider verschieben."],
            ["Neuen Vorschlag machen", "Können wir den Termin auf Freitag verschieben?", "Geht es auch am Freitag?"],
            ["Nachfragen", "Passt Ihnen nächste Woche besser?", "Passt dir nächste Woche besser?"],
            ["Grund nennen", "Mir ist etwas dazwischengekommen.", "Mir ist etwas dazwischengekommen."],
          ],
        },
        {
          type: "example",
          de: "Ich muss den Termin leider verschieben. Geht es auch am Freitag?",
          en: "Unfortunately I have to postpone the appointment. Does Friday work as well?",
        },
        {
          type: "example",
          de: "Können wir den Termin auf nächste Woche verschieben?",
          en: "Can we move the appointment to next week?",
        },
        {
          type: "example",
          de: "Es tut mir leid, aber ich schaffe es heute nicht.",
          en: "I am sorry, but I cannot make it today.",
        },
        {
          type: "tip",
          text: "Use leider to make a change sound polite and apologetic: Ich muss den Termin leider verschieben.",
        },
      ],
    },
    {
      heading: "Höflich absagen und Alternativen vorschlagen",
      blocks: [
        {
          type: "paragraph",
          text: "A polite cancellation starts with an apology and a short reason. Then offer a new time. Use Es tut mir leid, aber ... or Entschuldigung, ich kann am Montag leider nicht kommen. To suggest an alternative, ask Geht es auch am Mittwoch? or Wie wäre es mit Freitag? Always end with a clear agreement: Ja, das passt mir gut.",
        },
        {
          type: "table",
          caption: "Absagen und Alternativen vorschlagen",
          head: ["Funktion", "Satz"],
          rows: [
            ["Sich entschuldigen", "Es tut mir leid, aber ich kann am Montag nicht kommen."],
            ["Grund nennen", "Mir ist etwas dazwischengekommen."],
            ["Alternative vorschlagen", "Geht es auch am Mittwoch um 15 Uhr?"],
            ["Alternative vorschlagen", "Wie wäre es mit Freitag?"],
            ["Zustimmen", "Ja, das passt mir gut. Vielen Dank."],
          ],
        },
        {
          type: "example",
          de: "Es tut mir leid, aber ich kann am Montag nicht zum Termin kommen.",
          en: "I am sorry, but I cannot come to the appointment on Monday.",
        },
        {
          type: "example",
          de: "Geht es auch am Mittwoch um 15 Uhr?",
          en: "Would Wednesday at 3 p.m. also work?",
        },
        {
          type: "example",
          de: "Kein Problem, dann sehen wir uns am Mittwoch.",
          en: "No problem, then we will see each other on Wednesday.",
        },
        {
          type: "tip",
          text: "Wie wäre es mit ...? is a friendly way to suggest an alternative: Wie wäre es mit Freitag? After mit, the noun is in the dative.",
        },
      ],
    },
    {
      heading: "Zeitangaben für Termine",
      blocks: [
        {
          type: "paragraph",
          text: "Appointments need clear time expressions. Use am with days and dates, um with clock times, and von ... bis ... for a period. For months use im. Nächste Woche and nächsten Monat take no preposition.",
        },
        {
          type: "table",
          caption: "Zeitangaben bei Terminen",
          head: ["Ausdruck", "Beispiel"],
          rows: [
            ["am + Tag", "Der Termin ist am Dienstag."],
            ["um + Uhrzeit", "Der Termin ist um zehn Uhr."],
            ["am + Tag, um + Uhrzeit", "Haben Sie am Montag um 14 Uhr Zeit?"],
            ["von ... bis ...", "Ich bin von 9 bis 12 Uhr im Büro."],
            ["im + Monat", "Der Kurs beginnt im Mai."],
            ["ohne Präposition", "Nächste Woche habe ich Zeit."],
          ],
        },
        {
          type: "example",
          de: "Der Termin ist am Donnerstag um 16 Uhr.",
          en: "The appointment is on Thursday at 4 p.m.",
        },
        {
          type: "example",
          de: "Ich habe von zehn bis elf Uhr keine Zeit.",
          en: "I have no time from ten to eleven.",
        },
        {
          type: "tip",
          text: "Use am for days and um for clock times. Do not say in Montag or am Dienstag Uhr zehn.",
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
              "Ich möchte ein Termin vereinbaren.",
              "Ich möchte einen Termin vereinbaren.",
              "Termin is masculine. The accusative form is einen Termin.",
            ],
            [
              "Der Termin ist in Montag.",
              "Der Termin ist am Montag.",
              "Days use am, not in.",
            ],
            [
              "Können wir verschieben den Termin?",
              "Können wir den Termin verschieben?",
              "With a modal verb, the infinitive verschieben stands at the end, and the object comes before it.",
            ],
            [
              "Der Termin ist am Dienstag Uhr zehn.",
              "Der Termin ist am Dienstag um zehn Uhr.",
              "Clock times use um: um zehn Uhr.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "der-termin", de: "der Termin", en: "the appointment", part: "noun m.", plural: "die Termine", audio: true },
    { id: "das-buero", de: "das Büro", en: "the office", part: "noun n.", plural: "die Büros", audio: true },
    { id: "die-uhrzeit", de: "die Uhrzeit", en: "the clock time, the time of day", part: "noun f.", plural: "die Uhrzeiten", audio: true },
    { id: "die-alternative", de: "die Alternative", en: "the alternative", part: "noun f.", plural: "die Alternativen", audio: true },
    { id: "die-entschuldigung", de: "die Entschuldigung", en: "the apology", part: "noun f.", plural: "die Entschuldigungen", audio: true },
    { id: "vereinbaren", de: "vereinbaren", en: "to arrange, to make (an appointment)", part: "verb", audio: true },
    { id: "verschieben", de: "verschieben", en: "to postpone, to move", part: "verb", audio: true },
    { id: "absagen", de: "absagen", en: "to cancel", part: "verb", audio: true },
    { id: "vorschlagen", de: "vorschlagen", en: "to suggest", part: "verb", audio: true },
    { id: "passen", de: "passen", en: "to suit, to fit", part: "verb", audio: true },
    { id: "sich-entschuldigen", de: "sich entschuldigen", en: "to apologise", part: "verb", audio: true },
    { id: "leider", de: "leider", en: "unfortunately", part: "adverb", audio: true },
  ],
  exercises: [
    mc(
      "tv01",
      "Übung 1: Einen Termin vereinbaren",
      "Wählen Sie die richtige Form.",
      "Ich möchte ___ Termin vereinbaren.",
      ["einen", "ein", "einem"],
      0,
      "Termin is masculine. In the accusative, the indefinite article is einen: einen Termin.",
    ),
    mc(
      "tv02",
      "Übung 2: Uhrzeit",
      "Wählen Sie die richtige Präposition.",
      "Haben Sie am Dienstag ___ zehn Uhr Zeit?",
      ["um", "in", "an"],
      0,
      "Clock times use um: um zehn Uhr.",
    ),
    fill1(
      "tv03",
      "Übung 3: Den Termin ändern",
      "Ergänzen Sie das Verb.",
      "Ich muss den Termin leider ___.",
      "verschieben",
      "With the modal verb muss, the infinitive verschieben stands at the end of the sentence.",
      "postpone",
      "Unfortunately I have to postpone the appointment.",
    ),
    fill1(
      "tv04",
      "Übung 4: Sich entschuldigen",
      "Ergänzen Sie das Wort.",
      "Es tut mir ___, aber ich kann nicht kommen.",
      "leid",
      "The fixed apology is Es tut mir leid. leid is written with a lowercase l because it is part of the expression.",
      "Es tut mir ...",
      "I am sorry, but I cannot come.",
    ),
    wo(
      "tv05",
      "Übung 5: Auf Freitag verschieben",
      "Bauen Sie den Satz.",
      ["Können", "wir", "den", "Termin", "auf", "Freitag", "verschieben?"],
      "With the modal verb können, the infinitive verschieben stands at the end. The object den Termin and the phrase auf Freitag come before it.",
      "Can we postpone the appointment to Friday?",
    ),
    wo(
      "tv06",
      "Übung 6: Einen Termin vorschlagen",
      "Bauen Sie den Satz.",
      ["Ich", "schlage", "einen", "Termin", "am", "Freitag", "vor."],
      "vorschlagen is separable. The conjugated verb schlage is in position two, and the prefix vor stands at the end.",
      "I suggest an appointment on Friday.",
    ),
    {
      ...match(
        "tv07",
        "Übung 7: Termine und Höflichkeit",
        "Verbinden Sie den deutschen Ausdruck mit der englischen Bedeutung.",
        [
          ["einen Termin vereinbaren", "to make an appointment"],
          ["den Termin verschieben", "to postpone the appointment"],
          ["den Termin absagen", "to cancel the appointment"],
          ["Es tut mir leid.", "I am sorry."],
        ],
      ),
      explain:
        "vereinbaren means to arrange a new appointment, verschieben means to move it to a new time, and absagen means to cancel it.",
    },
    cards(
      "tv08",
      "Übung 8: Sätze am Telefon",
      "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      [
        { front: "Ich muss den Termin leider verschieben.", back: "Unfortunately I have to postpone the appointment." },
        { front: "Geht es auch am Freitag?", back: "Does Friday work as well?" },
        { front: "Passt Ihnen nächste Woche besser?", back: "Would next week suit you better?" },
        { front: "Es tut mir leid.", back: "I am sorry." },
      ],
    ),
  ],
};
