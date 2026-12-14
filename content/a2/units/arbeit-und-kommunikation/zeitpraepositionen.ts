import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const zeitpraepositionen: Lesson = {
  id: "zeitpraepositionen",
  title: "Zeitpräpositionen: für, seit, vor, nach, bis",
  summary:
    "Use temporal prepositions with the right case: für for a planned period, seit for something still going on, vor for the past, nach for after, and bis for an end point.",
  status: "ready",
  sections: [
    {
      heading: "für + Akkusativ: Wie lange?",
      blocks: [
        {
          type: "paragraph",
          text: "Use für plus accusative for a period of time, especially a planned or limited period. The question is Wie lange? (for how long?). The article shows the accusative: für einen Tag (masculine), für eine Woche (feminine), für ein Jahr (neuter), für zwei Stunden (plural).",
        },
        {
          type: "table",
          caption: "für + Akkusativ",
          head: ["Zeitangabe", "Genus", "Beispiel"],
          rows: [
            ["für einen Tag", "maskulin", "Ich bleibe für einen Tag in Hamburg."],
            ["für eine Woche", "feminin", "Wir fahren für eine Woche nach Italien."],
            ["für ein Jahr", "neutrum", "Er arbeitet für ein Jahr in Berlin."],
            ["für zwei Stunden", "Plural", "Wir bleiben für zwei Stunden im Café."],
          ],
        },
        {
          type: "example",
          de: "Ich fahre für eine Woche nach Berlin.",
          en: "I am going to Berlin for a week.",
        },
        {
          type: "example",
          de: "Wir bleiben für zwei Tage in Hamburg.",
          en: "We are staying in Hamburg for two days.",
        },
        {
          type: "tip",
          text: "Use für + accusative for a limited, planned period. With some time expressions, für is optional: Ich fahre eine Woche nach Berlin is also correct.",
        },
      ],
    },
    {
      heading: "seit + Dativ: Seit wann?",
      blocks: [
        {
          type: "paragraph",
          text: "Use seit plus dative when an action started in the past and continues now. The question is Seit wann? (since when? or for how long?). The verb is usually in the present tense because the action is still going on: Ich lerne seit einem Jahr Deutsch.",
        },
        {
          type: "table",
          caption: "seit + Dativ",
          head: ["Zeitangabe", "Beispiel"],
          rows: [
            ["seit einem Jahr", "Ich lerne seit einem Jahr Deutsch."],
            ["seit einer Woche", "Wir sind seit einer Woche im Urlaub."],
            ["seit einem Monat", "Er arbeitet seit einem Monat im Büro."],
            ["seit zwei Tagen", "Ich habe seit zwei Tagen Kopfschmerzen."],
            ["seit Montag", "Das Geschäft ist seit Montag offen."],
          ],
        },
        {
          type: "example",
          de: "Ich wohne seit drei Jahren in München.",
          en: "I have been living in Munich for three years.",
        },
        {
          type: "example",
          de: "Sie sind seit einer Woche im Urlaub.",
          en: "They have been on vacation for a week.",
        },
        {
          type: "tip",
          text: "For an action that continues from the past to now, use seit + dative: seit einem Jahr. Do not use für for this meaning.",
        },
      ],
    },
    {
      heading: "vor + Dativ: Wann in der Vergangenheit?",
      blocks: [
        {
          type: "paragraph",
          text: "Use vor plus dative for a point in the past, for example how long ago something happened. The question is Wann? (when?). Vor zwei Jahren means two years ago. The action is finished, unlike with seit.",
        },
        {
          type: "table",
          caption: "vor + Dativ",
          head: ["Zeitangabe", "Beispiel"],
          rows: [
            ["vor einem Jahr", "Vor einem Jahr habe ich in London gewohnt."],
            ["vor zwei Tagen", "Vor zwei Tagen hat sie angerufen."],
            ["vor einer Stunde", "Vor einer Stunde war er noch hier."],
            ["vor einer Woche", "Vor einer Woche waren wir im Kino."],
          ],
        },
        {
          type: "example",
          de: "Ich bin vor zwei Jahren nach Berlin gezogen.",
          en: "I moved to Berlin two years ago.",
        },
        {
          type: "example",
          de: "Ich wohne seit zwei Jahren in Berlin.",
          en: "I have been living in Berlin for two years.",
        },
        {
          type: "tip",
          text: "Compare vor and seit. vor einer Woche means a week ago and the action is finished. seit einer Woche means for a week and it is still going on.",
        },
      ],
    },
    {
      heading: "nach und bis",
      blocks: [
        {
          type: "paragraph",
          text: "Use nach plus dative to say that something happens after an event or a time: nach dem Essen, nach der Arbeit, nach dem Kurs, nach zwei Stunden. Use bis for the end point of a period: bis fünf Uhr, bis Montag, bis nächste Woche. Bis takes the accusative when an article or adjective shows the case: bis nächsten Montag.",
        },
        {
          type: "table",
          caption: "nach + Dativ und bis + Akkusativ",
          head: ["Präposition", "Kasus", "Beispiel"],
          rows: [
            ["nach", "Dativ", "Nach dem Essen gehe ich spazieren."],
            ["nach", "Dativ", "Nach der Arbeit fahre ich nach Hause."],
            ["bis", "Akkusativ", "Ich arbeite bis fünf Uhr."],
            ["bis", "Akkusativ", "Das Geschäft ist bis nächsten Montag geschlossen."],
          ],
        },
        {
          type: "example",
          de: "Nach dem Kurs trinken wir einen Kaffee.",
          en: "After the course we drink a coffee.",
        },
        {
          type: "example",
          de: "Ich habe bis zehn Uhr Zeit.",
          en: "I have time until ten o'clock.",
        },
        {
          type: "tip",
          text: "With bis, do not add um before a clock time: bis fünf Uhr, not bis um fünf Uhr.",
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
              "Ich lerne seit ein Jahr Deutsch.",
              "Ich lerne seit einem Jahr Deutsch.",
              "seit takes the dative: seit einem Jahr.",
            ],
            [
              "Ich fahre für einer Woche nach Berlin.",
              "Ich fahre für eine Woche nach Berlin.",
              "für takes the accusative: für eine Woche.",
            ],
            [
              "Nach dem Arbeit gehe ich nach Hause.",
              "Nach der Arbeit gehe ich nach Hause.",
              "die Arbeit is feminine. In the dative after nach, the article is der.",
            ],
            [
              "Ich arbeite bis um fünf Uhr.",
              "Ich arbeite bis fünf Uhr.",
              "With bis, do not add um before a clock time.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "fuer", de: "für", en: "for", part: "preposition", audio: true },
    { id: "seit", de: "seit", en: "since, for (continuing)", part: "preposition", audio: true },
    { id: "vor", de: "vor", en: "ago, before", part: "preposition", audio: true },
    { id: "nach", de: "nach", en: "after", part: "preposition", audio: true },
    { id: "bis", de: "bis", en: "until, up to", part: "preposition", audio: true },
    { id: "die-stunde", de: "die Stunde", en: "the hour", part: "noun f.", plural: "die Stunden", audio: true },
    { id: "der-urlaub", de: "der Urlaub", en: "the vacation", part: "noun m.", plural: "die Urlaube", audio: true },
    { id: "die-arbeit", de: "die Arbeit", en: "the work", part: "noun f.", plural: "die Arbeiten", audio: true },
    { id: "das-essen", de: "das Essen", en: "the meal, the food", part: "noun n.", plural: "die Essen", audio: true },
    { id: "wohnen", de: "wohnen", en: "to live", part: "verb", audio: true },
    { id: "lernen", de: "lernen", en: "to learn", part: "verb", audio: true },
    { id: "arbeiten", de: "arbeiten", en: "to work", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "zp01",
      "Übung 1: seit oder für?",
      "Wählen Sie die richtige Präposition.",
      "Ich lerne ___ einem Jahr Deutsch.",
      ["für", "seit", "vor"],
      1,
      "The action started in the past and continues now, so use seit + dative: seit einem Jahr.",
    ),
    mc(
      "zp02",
      "Übung 2: Eine geplante Zeit",
      "Wählen Sie die richtige Präposition.",
      "Wir fahren ___ eine Woche nach Italien.",
      ["für", "seit", "vor"],
      0,
      "A planned period uses für + accusative: für eine Woche.",
    ),
    fill1(
      "zp03",
      "Übung 3: In München",
      "Ergänzen Sie die Präposition.",
      "Ich wohne ___ zwei Jahren in München.",
      "seit",
      "The action continues in the present, so use seit + dative: seit zwei Jahren.",
      "since, for (continuing)",
      "I have been living in Munich for two years.",
    ),
    fill1(
      "zp04",
      "Übung 4: Nach dem Essen",
      "Ergänzen Sie die Präposition.",
      "___ dem Essen gehen wir spazieren.",
      "Nach",
      "nach + dative: nach dem Essen. The fronted phrase takes position one, so the verb gehen comes next.",
      "after",
      "After the meal we go for a walk.",
    ),
    wo(
      "zp05",
      "Übung 5: Bis fünf Uhr",
      "Bauen Sie den Satz.",
      ["Ich", "arbeite", "bis", "fünf", "Uhr."],
      "bis marks the end point of a time period: bis fünf Uhr. Do not add um after bis.",
      "I work until five o'clock.",
    ),
    wo(
      "zp06",
      "Übung 6: Nach dem Essen",
      "Bauen Sie den Satz.",
      ["Nach", "dem", "Essen", "trinke", "ich", "einen", "Kaffee."],
      "nach + dative: nach dem Essen. The fronted phrase is position one, so the verb trinke comes before ich.",
      "After the meal I drink a coffee.",
    ),
    {
      ...match(
        "zp07",
        "Übung 7: Zeitpräpositionen",
        "Verbinden Sie den deutschen Ausdruck mit der englischen Bedeutung.",
        [
          ["für eine Woche", "for a week"],
          ["seit einem Jahr", "for a year (and still going on)"],
          ["vor zwei Tagen", "two days ago"],
          ["bis Montag", "until Monday"],
        ],
      ),
      explain:
        "für takes the accusative and describes a planned period. seit and vor take the dative. seit is still going on, while vor lies in the past. bis marks the end point.",
    },
    listen(
      "zp08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Vor einer Stunde hat sie angerufen.",
      ["She called an hour ago.", "She has been calling for an hour.", "She will call in an hour."],
      0,
      "vor + dative marks a point in the past: vor einer Stunde means an hour ago.",
    ),
  ],
};
