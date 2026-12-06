import type { Lesson } from "../../../schema";
import { karten, listen, zuordnen } from "./factories";

/**
 * Goethe-Zertifikat A1: the exam itself. Format, timing, scoring, and the
 * strategies that save points, with short drills for the instructions and
 * phrases learners hear on exam day.
 */

export const goetheGuide: Lesson = {
  id: "goethe-a1-pruefung-guide",
  title: "Goethe A1 Prüfung: Format, Punkte und Strategie",
  summary:
    "The whole exam in one lesson: the four parts, timing, 100 points, the pass mark, and the strategy for each part. Includes drills for the instructions you hear on exam day.",
  status: "ready",
  sections: [
    {
      heading: "Die Prüfung auf einen Blick",
      blocks: [
        {
          type: "paragraph",
          text: "Die Goethe-Zertifikat A1 Prüfung, auch Start Deutsch 1 genannt, hat vier Teile: Hören, Lesen, Schreiben und Sprechen. Sie machen alle vier Teile an einem Tag. Die Prüfung ist zusammen etwa 80 Minuten lang, plus die Zeit für die Sprechprüfung in der Gruppe.",
        },
        {
          type: "table",
          caption: "Die vier Teile",
          head: ["Teil", "Zeit", "Aufgaben", "Was Sie tun"],
          rows: [
            ["Hören", "circa 20 Minuten", "15 Aufgaben in 3 Teilen", "Gespräche und Ansagen verstehen"],
            ["Lesen", "25 Minuten", "15 Aufgaben in 3 Teilen", "Texte, Anzeigen und Schilder verstehen"],
            ["Schreiben", "20 Minuten", "2 Aufgaben", "Formular ausfüllen und kurze Mitteilung schreiben"],
            ["Sprechen", "circa 15 Minuten", "3 Teile", "sich vorstellen, fragen, bitten und reagieren"],
          ],
        },
        {
          type: "tip",
          text: "Insgesamt gibt es 100 Punkte. Zum Bestehen brauchen Sie 60 Punkte. Jeder Teil zählt, deshalb dürfen Sie keinen Teil ganz auslassen.",
        },
      ],
    },
    {
      heading: "Hören: Strategie",
      blocks: [
        {
          type: "paragraph",
          text: "Im Hörteil hören Sie kurze Gespräche, Durchsagen und Telefonansagen. In Teil 1 und Teil 3 hören Sie jeden Text zweimal, in Teil 2 die Durchsagen nur einmal. Lesen Sie die Aufgabe und die Antworten, bevor der Text beginnt. Unterstreichen Sie Zahlen, Uhrzeiten, Orte und Namen.",
        },
        {
          type: "table",
          caption: "Hören in drei Teilen",
          head: ["Teil", "Aufgaben", "Format", "Tipp"],
          rows: [
            ["Teil 1", "1 bis 6", "kurze Gespräche, a/b/c", "Achten Sie auf Ort, Zeit und Preis"],
            ["Teil 2", "7 bis 10", "Durchsagen, richtig/falsch", "Sie hören den Text nur einmal"],
            ["Teil 3", "11 bis 15", "Telefonansagen, a/b/c", "Achten Sie auf den Grund des Anrufs"],
          ],
        },
        {
          type: "tip",
          text: "Wenn Sie ein Wort nicht verstehen, bleiben Sie ruhig. Warten Sie auf den nächsten Satz. Die Lösung steht fast immer in den letzten Sätzen.",
        },
      ],
    },
    {
      heading: "Lesen: Strategie",
      blocks: [
        {
          type: "paragraph",
          text: "Im Leseteil lesen Sie kurze Briefe, Anzeigen und Schilder. Lesen Sie zuerst die Aufgaben, dann den Text. Suchen Sie die Schlüsselwörter: Namen, Zeiten, Preise und Orte. Sie müssen nicht jedes Wort verstehen.",
        },
        {
          type: "table",
          caption: "Lesen in drei Teilen",
          head: ["Teil", "Aufgaben", "Format", "Tipp"],
          rows: [
            ["Teil 1", "1 bis 5", "zwei Texte, richtig/falsch", "Vergleichen Sie die Aussage mit dem Text"],
            ["Teil 2", "6 bis 10", "zwei Anzeigen, a/b", "Fragen Sie: Welche Anzeige passt?"],
            ["Teil 3", "11 bis 15", "Schilder, richtig/falsch", "Achten Sie auf verboten, nicht und nur"],
          ],
        },
        {
          type: "tip",
          text: "Vorsicht bei kleinen Wörtern: nicht, kein, nur, immer, nie und verboten ändern die Antwort. Lesen Sie die Aussage zweimal, bevor Sie ankreuzen.",
        },
      ],
    },
    {
      heading: "Schreiben: Strategie",
      blocks: [
        {
          type: "paragraph",
          text: "Der Schreibteil hat zwei Aufgaben. In Teil 1 füllen Sie ein Formular aus: Name, Adresse, Telefonnummer, Geburtsdatum. In Teil 2 schreiben Sie eine kurze Mitteilung, etwa 30 Wörter, mit Anrede und Gruß.",
        },
        {
          type: "table",
          caption: "Die zwei Schreibaufgaben",
          head: ["Teil", "Aufgabe", "Was wichtig ist"],
          rows: [
            ["Teil 1", "Formular ausfüllen", "Lesen Sie die Felder genau: Vorname oder Nachname? PLZ oder Ort?"],
            ["Teil 2", "kurze Mitteilung", "Beantworten Sie alle drei Punkte, Anrede und Gruß nicht vergessen"],
          ],
        },
        {
          type: "tip",
          text: "Zählen Sie die Punkte in der Aufgabe. Für jeden Punkt schreiben Sie einen Satz. Drei Punkte, drei Sätze, dazu Anrede und Gruß: Das sind schon etwa 30 Wörter.",
        },
      ],
    },
    {
      heading: "Sprechen: Strategie",
      blocks: [
        {
          type: "paragraph",
          text: "Der Sprechteil hat drei Teile. In Teil 1 stellen Sie sich vor: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby. In Teil 2 fragen Sie nach Informationen und antworten. In Teil 3 formulieren Sie Bitten und reagieren darauf.",
        },
        {
          type: "table",
          caption: "Sprechen in drei Teilen",
          head: ["Teil", "Aufgabe", "Nützliche Sätze"],
          rows: [
            ["Teil 1", "sich vorstellen", "Mein Name ist ... Ich komme aus ... Ich wohne in ..."],
            ["Teil 2", "fragen und antworten", "Wo ...? Wann ...? Wie viel ...? Was kostet ...?"],
            ["Teil 3", "Bitten und reagieren", "Können Sie mir bitte ...? Ja, gern. Tut mir leid, das geht nicht."],
          ],
        },
        {
          type: "tip",
          text: "Sprechen Sie laut und deutlich. Ein kurzer Satz mit einem Fehler ist besser als Schweigen. Die Prüfer wollen hören, dass Sie kommunizieren können.",
        },
      ],
    },
    {
      heading: "Der Tag der Prüfung",
      blocks: [
        {
          type: "paragraph",
          text: "Kommen Sie 30 Minuten früher. Bringen Sie Ihren Ausweis und die Anmeldebestätigung mit. Wörterbücher und Handys sind nicht erlaubt. Hören und Lesen machen Sie zuerst, dann Schreiben, danach Sprechen in der Gruppe.",
        },
        {
          type: "table",
          caption: "Ein möglicher Ablauf",
          head: ["Zeit", "Was"],
          rows: [
            ["vor der Prüfung", "Ausweis zeigen, Platz suchen, tief durchatmen"],
            ["Hören", "20 Minuten, danach Antworten auf den Antwortbogen"],
            ["Lesen", "25 Minuten, Uhr im Blick behalten"],
            ["Schreiben", "20 Minuten, Formular und Mitteilung"],
            ["Sprechen", "15 Minuten in der Gruppe"],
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
          head: ["Fehler", "Besser"],
          rows: [
            ["Antworten leer lassen", "Raten Sie. Eine leere Antwort ist immer falsch."],
            ["Zu lange bei einer Aufgabe bleiben", "Weitergehen. Eine Aufgabe ist nur ein Punkt."],
            ["Die Anrede im Brief vergessen", "Liebe Frau ..., / Sehr geehrte Frau ...,"],
            ["Nur einen Punkt im Schreiben beantworten", "Alle drei Punkte beantworten."],
            ["Im Sprechen flüstern", "Laut und deutlich sprechen."],
          ],
        },
        {
          type: "tip",
          text: "Am Ende bleibt Zeit zum Prüfen. Kontrollieren Sie, ob Sie alle Aufgaben beantwortet haben und ob der Antwortbogen vollständig ist.",
        },
      ],
    },
  ],
  vocab: [
    { id: "die-pruefung", de: "die Prüfung", en: "the exam", part: "noun f.", plural: "die Prüfungen", audio: true },
    { id: "der-pruefungsteil", de: "der Prüfungsteil", en: "the exam part", part: "noun m.", plural: "die Prüfungsteile", audio: true },
    { id: "die-aufgabe", de: "die Aufgabe", en: "the task", part: "noun f.", plural: "die Aufgaben", audio: true },
    { id: "die-loesung", de: "die Lösung", en: "the answer", part: "noun f.", plural: "die Lösungen", audio: true },
    { id: "der-antwortbogen", de: "der Antwortbogen", en: "the answer sheet", part: "noun m.", plural: "die Antwortbögen", audio: true },
    { id: "der-punkt", de: "der Punkt", en: "the point", part: "noun m.", plural: "die Punkte", audio: true },
    { id: "bestehen", de: "bestehen", en: "to pass", part: "verb", audio: true },
    { id: "wiederholen", de: "wiederholen", en: "to repeat", part: "verb", audio: true },
    { id: "der-pruefer", de: "der Prüfer", en: "the examiner", part: "noun m.", plural: "die Prüfer", audio: true },
    { id: "die-anmeldung", de: "die Anmeldung", en: "the registration", part: "noun f.", plural: "die Anmeldungen", audio: true },
    { id: "der-termin", de: "der Termin", en: "the appointment", part: "noun m.", plural: "die Termine", audio: true },
    { id: "die-pause", de: "die Pause", en: "the break", part: "noun f.", plural: "die Pausen", audio: true },
    { id: "die-strategie", de: "die Strategie", en: "the strategy", part: "noun f.", plural: "die Strategien", audio: true },
    { id: "deutlich", de: "deutlich", en: "clear, distinct", part: "adjective", audio: true },
    { id: "rechtzeitig", de: "rechtzeitig", en: "on time", part: "adjective", audio: true },
    { id: "der-ausweis", de: "der Ausweis", en: "the ID card", part: "noun m.", plural: "die Ausweise", audio: true },
  ],
  exercises: [
    {
      id: "g01",
      type: "multiple-choice",
      title: "Übung 1: Der Aufbau",
      instruction: "Wie viele Teile hat die Goethe-A1-Prüfung?",
      prompt: "Die Prüfung hat ___ Teile.",
      options: ["drei", "vier", "fünf"],
      correctIndex: 1,
      explain: "Die Prüfung hat vier Teile: Hören, Lesen, Schreiben und Sprechen.",
    },
    {
      id: "g02",
      type: "multiple-choice",
      title: "Übung 2: Die Zeit",
      instruction: "Wie lange dauert der Hörteil?",
      prompt: "Der Hörteil dauert circa ___.",
      options: ["10 Minuten", "20 Minuten", "40 Minuten"],
      correctIndex: 1,
      explain: "Der Hörteil dauert circa 20 Minuten und hat 15 Aufgaben.",
    },
    {
      id: "g03",
      type: "multiple-choice",
      title: "Übung 3: Die Aufgaben",
      instruction: "Wie viele Aufgaben hat der Leseteil?",
      prompt: "Im Leseteil gibt es ___ Aufgaben.",
      options: ["10", "15", "20"],
      correctIndex: 1,
      explain: "Lesen hat 15 Aufgaben in drei Teilen, genau wie Hören.",
    },
    {
      id: "g04",
      type: "multiple-choice",
      title: "Übung 4: Die Punkte",
      instruction: "Wie viele Punkte braucht man zum Bestehen?",
      prompt: "Man braucht ___ Punkte.",
      options: ["50", "60", "80"],
      correctIndex: 1,
      explain: "Von 100 Punkten brauchen Sie 60 zum Bestehen.",
    },
    {
      id: "g05",
      type: "multiple-choice",
      title: "Übung 5: Schreiben",
      instruction: "Was macht man in Schreiben Teil 1?",
      prompt: "In Schreiben Teil 1 ___.",
      options: ["füllt man ein Formular aus", "schreibt man eine Geschichte", "beschreibt man ein Bild"],
      correctIndex: 0,
      explain: "Teil 1 ist ein Formular: Name, Adresse, Telefonnummer, Geburtsdatum.",
    },
    {
      id: "g06",
      type: "multiple-choice",
      title: "Übung 6: Sprechen",
      instruction: "Was macht man in Sprechen Teil 3?",
      prompt: "In Sprechen Teil 3 ___.",
      options: ["stellt man sich vor", "formuliert man Bitten", "liest man einen Text"],
      correctIndex: 1,
      explain: "Teil 3 sind Bitten und Reaktionen: Können Sie mir bitte ...?",
    },
    zuordnen(1, "Verbinden Sie den Prüfungsteil mit seiner Aufgabe.", [
      ["Hören", "Gespräche und Ansagen verstehen"],
      ["Lesen", "Anzeigen und Schilder verstehen"],
      ["Schreiben", "Formular und Mitteilung schreiben"],
      ["Sprechen", "sich vorstellen und Fragen stellen"],
    ]),
    {
      id: "g08",
      type: "word-order",
      title: "Übung 8: Im Prüfungsraum",
      instruction: "Bauen Sie die höfliche Bitte.",
      chunks: ["Können", "Sie", "das", "bitte", "wiederholen?"],
      translation: "Can you please repeat that?",
      explain: "Eine höfliche Bitte beginnt mit Können Sie ...? und endet mit dem Infinitiv.",
    },
    {
      id: "g09",
      type: "word-order",
      title: "Übung 9: Am Schalter",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Ich", "möchte", "einen", "Termin", "machen."],
      translation: "I would like to make an appointment.",
      explain: "Ich möchte + Akkusativ: einen Termin. Das Verb steht an Position zwei.",
    },
    listen(
      10,
      "Was hören Sie? Wählen Sie den Satz.",
      "Wie bitte? Können Sie das bitte wiederholen?",
      ["Können Sie das bitte wiederholen?", "Wie heißen Sie?", "Wo wohnen Sie?"],
      0,
      "Der Satz bittet um Wiederholung: Können Sie das bitte wiederholen?",
    ),
    karten(11, [
      { front: "Wie bitte?", back: "Sorry, what did you say?" },
      { front: "Können Sie das bitte wiederholen?", back: "Can you please repeat that?" },
      { front: "Ich möchte einen Termin machen.", back: "I would like to make an appointment." },
      { front: "Wann beginnt die Prüfung?", back: "When does the exam start?" },
      { front: "Vielen Dank für Ihre Hilfe.", back: "Thank you very much for your help." },
    ]),
  ],
};
