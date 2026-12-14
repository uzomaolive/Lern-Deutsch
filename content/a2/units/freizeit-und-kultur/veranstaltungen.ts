import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const veranstaltungen: Lesson = {
  id: "veranstaltungen",
  title: "Veranstaltungen",
  summary:
    "Talk about concerts, cinema, museums, and theatre, ask for times and prices, and make recommendations.",
  status: "ready",
  sections: [
    {
      heading: "Kultur in der Stadt",
      blocks: [
        {
          type: "paragraph",
          text: "Cities offer many events: concerts, theatre plays, films, and exhibitions in museums. Use gehen + in with a venue in the accusative: ins Kino gehen, ins Theater gehen, ins Museum gehen, ins Konzert gehen. The contraction ins stands for in das. A cultural event is die Veranstaltung.",
        },
        {
          type: "table",
          caption: "Orte und Veranstaltungen",
          head: ["Ort", "Veranstaltung", "Beispiel"],
          rows: [
            ["das Kino", "der Film", "Wir gehen heute ins Kino."],
            ["das Theater", "die Vorstellung", "Im Theater gibt es heute eine Vorstellung."],
            ["das Museum", "die Ausstellung", "Im Museum gibt es eine neue Ausstellung."],
            ["das Konzert", "die Musik", "Das Konzert findet im Stadtpark statt."],
          ],
        },
        {
          type: "example",
          de: "Am Freitag gehen wir ins Konzert.",
          en: "On Friday we are going to a concert.",
        },
        {
          type: "example",
          de: "Am Samstag besuchen wir das Museum.",
          en: "On Saturday we are visiting the museum.",
        },
        {
          type: "tip",
          text: "Use ins with Kino, Theater, and Museum: ins Kino, ins Theater, ins Museum. With Konzert you can say ins Konzert or auf ein Konzert. Both are correct in everyday German.",
        },
      ],
    },
    {
      heading: "Nach Zeit und Ort fragen",
      blocks: [
        {
          type: "paragraph",
          text: "To ask about an event, use question words: Wann? (when), Wo? (where), Wie viel? (how much), and Wie lange? (how long). The question word comes first and the verb in position two: Wann beginnt die Veranstaltung? In yes/no questions, the verb comes first: Gibt es noch Karten?",
        },
        {
          type: "table",
          caption: "Fragen und Antworten",
          head: ["Frage", "Antwort"],
          rows: [
            ["Wann beginnt die Veranstaltung?", "Sie beginnt um neunzehn Uhr."],
            ["Wann fängt der Film an?", "Der Film fängt um zwanzig Uhr an."],
            ["Wo findet das Konzert statt?", "Es findet in der Stadthalle statt."],
            ["Wie viel kostet eine Eintrittskarte?", "Sie kostet fünfzehn Euro."],
            ["Gibt es noch Karten?", "Ja, an der Kasse gibt es noch Karten."],
          ],
        },
        {
          type: "example",
          de: "Wann beginnt die Vorstellung?",
          en: "When does the performance begin?",
        },
        {
          type: "example",
          de: "Was kostet der Eintritt?",
          en: "How much is admission?",
        },
        {
          type: "tip",
          text: "beginnen and enden are not separable: Wann beginnt das Konzert? The verb anfangen is separable: Wann fängt das Konzert an? Do not mix the two forms.",
        },
      ],
    },
    {
      heading: "Tickets kaufen und reservieren",
      blocks: [
        {
          type: "paragraph",
          text: "You can buy tickets at the Kasse (ticket office) or online. At the Kasse or on the phone, use polite questions with möchte or können: Ich möchte zwei Karten für das Konzert. Kann ich die Karten reservieren? Sind noch Plätze frei? If the event is sold out, the answer is: Die Vorstellung ist leider ausverkauft.",
        },
        {
          type: "table",
          caption: "An der Kasse",
          head: ["Situation", "Satz"],
          rows: [
            ["Wunsch", "Ich möchte zwei Eintrittskarten für das Theater."],
            ["Frage", "Kann ich telefonisch reservieren?"],
            ["Preis", "Was kostet eine Eintrittskarte?"],
            ["Antwort", "Die Vorstellung ist leider ausverkauft."],
          ],
        },
        {
          type: "example",
          de: "Ich möchte zwei Karten für das Konzert am Samstag.",
          en: "I would like two tickets for the concert on Saturday.",
        },
        {
          type: "example",
          de: "Kann ich die Karten an der Kasse abholen?",
          en: "Can I pick up the tickets at the box office?",
        },
        {
          type: "example",
          de: "Sind noch Plätze frei?",
          en: "Are there still seats available?",
        },
        {
          type: "tip",
          text: "After für, use the accusative: für das Konzert, für die Vorstellung, für zwei Personen. Use am + day for a date: am Samstag, am Freitagabend.",
        },
      ],
    },
    {
      heading: "Small Talk und Empfehlungen",
      blocks: [
        {
          type: "paragraph",
          text: "After a film, a concert, or a visit to a museum, people often ask for opinions and make recommendations. Use Wie fandest du ...? (How did you find ...?) or Wie hat es dir gefallen? (How did you like it?). To recommend something, say Ich kann dir ... empfehlen or Du solltest ... .",
        },
        {
          type: "table",
          caption: "Meinungen und Empfehlungen",
          head: ["Deutsch", "Englisch"],
          rows: [
            ["Wie fandest du den Film?", "How did you find the film?"],
            ["Der Film hat mir sehr gut gefallen.", "I liked the film very much."],
            ["Ich kann dir das Museum empfehlen.", "I can recommend the museum to you."],
            ["Hast du Lust, ins Theater zu gehen?", "Do you feel like going to the theatre?"],
            ["Das Konzert war leider ausverkauft.", "The concert was unfortunately sold out."],
          ],
        },
        {
          type: "example",
          de: "Ich kann dir das neue Museum empfehlen.",
          en: "I can recommend the new museum to you.",
        },
        {
          type: "example",
          de: "Wie hat dir die Vorstellung gefallen?",
          en: "How did you like the performance?",
        },
        {
          type: "tip",
          text: "gefallen takes the dative: Der Film hat mir gefallen. Das Konzert hat uns sehr gut gefallen. Use dir for you (informal) and Ihnen for you (formal).",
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
              "Wann beginnt das Konzert an?",
              "Wann beginnt das Konzert?",
              "beginnen is not separable. With the separable verb anfangen you say: Wann fängt das Konzert an?",
            ],
            [
              "Wie viel kosten die Eintrittskarte?",
              "Wie viel kostet die Eintrittskarte?",
              "Subject and verb must agree in number: die Eintrittskarte kostet, die Eintrittskarten kosten.",
            ],
            [
              "Hast du Lust, ins Theater gehen?",
              "Hast du Lust, ins Theater zu gehen?",
              "Use zu + infinitive after Lust haben: Lust haben, etwas zu tun.",
            ],
            [
              "Ich empfehle dir das Museum, weil es ist sehr interessant.",
              "Ich empfehle dir das Museum, weil es sehr interessant ist.",
              "In a weil clause, the conjugated verb goes to the end.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-veranstaltung", de: "die Veranstaltung", en: "the event", part: "noun f.", plural: "die Veranstaltungen", audio: true },
    { id: "das-konzert", de: "das Konzert", en: "the concert", part: "noun n.", plural: "die Konzerte", audio: true },
    { id: "das-kino", de: "das Kino", en: "the cinema", part: "noun n.", plural: "die Kinos", audio: true },
    { id: "das-theater", de: "das Theater", en: "the theatre", part: "noun n.", plural: "die Theater", audio: true },
    { id: "das-museum", de: "das Museum", en: "the museum", part: "noun n.", plural: "die Museen", audio: true },
    { id: "die-eintrittskarte", de: "die Eintrittskarte", en: "the admission ticket", part: "noun f.", plural: "die Eintrittskarten", audio: true },
    { id: "die-vorstellung", de: "die Vorstellung", en: "the show, the performance", part: "noun f.", plural: "die Vorstellungen", audio: true },
    { id: "die-kasse", de: "die Kasse", en: "the ticket office, the cash desk", part: "noun f.", plural: "die Kassen", audio: true },
    { id: "stattfinden", de: "stattfinden", en: "to take place", part: "verb", audio: true },
    { id: "reservieren", de: "reservieren", en: "to reserve", part: "verb", audio: true },
    { id: "empfehlen", de: "empfehlen", en: "to recommend", part: "verb", audio: true },
    { id: "ausverkauft", de: "ausverkauft", en: "sold out", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "ve01",
      "Übung 1: Wann beginnt es?",
      "Wählen Sie die richtige Form.",
      "Wann ___ die Vorstellung?",
      ["beginnt", "beginnt an", "anfängt"],
      0,
      "beginnen is not separable: Wann beginnt die Vorstellung? With anfangen, the separable prefix stands at the end: Wann fängt die Vorstellung an?",
    ),
    mc(
      "ve02",
      "Übung 2: Der Preis",
      "Wählen Sie die richtige Verbform.",
      "Was ___ der Eintritt?",
      ["kostet", "kosten", "kostest"],
      0,
      "der Eintritt is singular, so the verb is kostet: Was kostet der Eintritt?",
    ),
    fill1(
      "ve03",
      "Übung 3: Reservieren",
      "Ergänzen Sie das Verb.",
      "Ich möchte zwei Karten für das Konzert ___.",
      "reservieren",
      "After möchte, the infinitive comes at the end: Ich möchte zwei Karten für das Konzert reservieren.",
      "to reserve",
      "I would like to reserve two tickets for the concert.",
    ),
    fill1(
      "ve04",
      "Übung 4: Keine Karten mehr",
      "Ergänzen Sie das Adjektiv.",
      "Die Vorstellung ist leider ___.",
      "ausverkauft",
      "ausverkauft means sold out. There are no tickets left.",
      "sold out",
      "The show is unfortunately sold out.",
    ),
    wo(
      "ve05",
      "Übung 5: Eine Empfehlung",
      "Bauen Sie den Satz.",
      ["Ich", "empfehle", "dir", "das", "Museum,", "weil", "es", "sehr", "interessant", "ist."],
      "In a weil clause, the conjugated verb ist stands at the end: ... weil es sehr interessant ist.",
      "I recommend the museum to you because it is very interesting.",
    ),
    wo(
      "ve06",
      "Übung 6: Lust auf Kultur",
      "Bauen Sie den Satz.",
      ["Hast", "du", "Lust,", "ins", "Kino", "zu", "gehen?"],
      "Use zu + infinitive after Lust haben: Hast du Lust, ins Kino zu gehen?",
      "Do you feel like going to the cinema?",
    ),
    {
      ...match(
        "ve07",
        "Übung 7: Fragen bei Veranstaltungen",
        "Verbinden Sie die deutsche Frage mit der englischen Übersetzung.",
        [
          ["Wann beginnt das Konzert?", "When does the concert begin?"],
          ["Wie viel kostet die Eintrittskarte?", "How much does the ticket cost?"],
          ["Wo findet die Veranstaltung statt?", "Where does the event take place?"],
          ["Sind noch Karten frei?", "Are there still tickets available?"],
        ],
      ),
      explain: "Wann asks about time, wie viel about price, and wo about place. frei means available, so Sind noch Karten frei? asks whether tickets are still available.",
    },
    listen(
      "ve08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Das Konzert am Samstag ist leider ausverkauft.",
      [
        "The concert on Saturday is unfortunately sold out.",
        "The concert on Saturday starts unfortunately late.",
        "The concert on Saturday is unfortunately cancelled.",
      ],
      0,
      "ausverkauft means sold out and leider means unfortunately.",
    ),
  ],
};
