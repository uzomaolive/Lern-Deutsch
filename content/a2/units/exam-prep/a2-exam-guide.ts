import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const a2ExamGuide: Lesson = {
  id: "goethe-a2-pruefung-guide",
  title: "A2 Prüfung: Leitfaden",
  summary:
    "Learn the A2 exam format, timing, scoring, and the best strategy for Hören, Lesen, Schreiben, and Sprechen.",
  status: "ready",
  sections: [
    {
      heading: "Format und Zeitplan",
      blocks: [
        {
          type: "paragraph",
          text: "The A2 exam tests four skills: Hören, Lesen, Schreiben, and Sprechen. The written parts usually run together without a long break. Hören takes about 30 minutes, Lesen about 30 minutes, and Schreiben about 30 minutes. Sprechen is a short group exam of about 15 minutes. You need 60 percent in each part to pass.",
        },
        {
          type: "table",
          caption: "Die vier Teile",
          head: ["Teil", "Zeit", "Aufgaben", "Punkte"],
          rows: [
            ["Hören", "circa 30 Min.", "kurze Gespräche, Ansagen, Radiobeiträge", "15"],
            ["Lesen", "circa 30 Min.", "Texte, Anzeigen, Hinweise", "15"],
            ["Schreiben", "circa 30 Min.", "SMS und halbformeller Brief", "20"],
            ["Sprechen", "circa 15 Min.", "vorstellen, Thema, gemeinsam planen", "25"],
          ],
        },
        {
          type: "tip",
          text: "Read every task before the audio starts. Underline names, times, prices, and places. You do not need every word to answer correctly.",
        },
      ],
    },
    {
      heading: "Hören: Schlüsselwörter erkennen",
      blocks: [
        {
          type: "paragraph",
          text: "The listening part uses conversations, announcements, and short radio pieces. The correct answer is often a paraphrase, not the same word. If you hear Termin am Donnerstag, the answer may say the meeting is on Thursday. Watch for negation: nicht, kein, leider, geschlossen.",
        },
        {
          type: "table",
          caption: "Signalwörter",
          head: ["Signal", "Bedeutung", "Beispiel"],
          rows: [
            ["leider", "something is not possible", "Leider ist der Kurs voll."],
            ["verschoben", "changed to another time", "Der Termin ist verschoben."],
            ["statt", "instead of", "Wir treffen uns im Café statt im Park."],
            ["nur bis", "ends at this time", "Geöffnet nur bis 16 Uhr."],
          ],
        },
      ],
    },
    {
      heading: "Lesen: Text und Aufgabe verbinden",
      blocks: [
        {
          type: "paragraph",
          text: "Read the question first, then scan the text for the relevant line. In matching tasks, look for synonyms and paraphrases. In notice tasks, pay attention to small words: nur, nicht, ab, bis, außer, kostenlos.",
        },
        {
          type: "example",
          de: "Der Kurs findet ab Montag im Raum 204 statt.",
          en: "The course takes place from Monday in room 204.",
        },
        {
          type: "tip",
          text: "Do not spend too long on one question. Mark the difficult ones and return to them at the end.",
        },
      ],
    },
    {
      heading: "Schreiben: zwei Texte, drei Punkte",
      blocks: [
        {
          type: "paragraph",
          text: "In Teil 1 write a short SMS of about 30 words to a friend. In Teil 2 write a semi-formal letter or email of about 60 words to an organisation. Cover all three content points. Use the correct greeting and closing, and keep the Sie form in the semi-formal letter.",
        },
        {
          type: "table",
          caption: "Aufbau",
          head: ["Teil", "Anrede", "Schluss", "Ton"],
          rows: [
            ["SMS", "Hallo Anna, / Liebe Nina,", "Viele Grüße / Bis bald", "informal, du"],
            ["Halbformeller Brief", "Sehr geehrte Damen und Herren, / Guten Tag Frau Berger,", "Mit freundlichen Grüßen", "formal, Sie"],
          ],
        },
        {
          type: "example",
          de: "Könnten Sie mir bitte mitteilen, ob noch ein Platz frei ist?",
          en: "Could you please let me know whether a place is still available?",
        },
      ],
    },
    {
      heading: "Sprechen: drei Teile",
      blocks: [
        {
          type: "table",
          caption: "Ablauf",
          head: ["Teil", "Aufgabe", "Redemittel"],
          rows: [
            ["Teil 1", "sich vorstellen und Fragen beantworten", "Mein Name ist ... Ich arbeite als ..."],
            ["Teil 2", "über ein Thema sprechen und Meinung sagen", "Ich finde, dass ... Meiner Meinung nach ..."],
            ["Teil 3", "gemeinsam etwas planen", "Wie wäre es, wenn wir ...? Wollen wir ...?"],
          ],
        },
        {
          type: "tip",
          text: "Speak in full sentences and ask your partner a question. In Teil 3, react to your partner and agree on a final plan: Wann, wo, was, wer.",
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
            ["Nur ein oder zwei Punkte bearbeiten", "Alle drei Punkte ausdrücklich bearbeiten", "Each content point gives points."],
            ["Du in einem halbformellen Brief", "Sie in einem halbformellen Brief", "Formal letters use the polite Sie form."],
            ["Beim Schreiben zu viele Nebensätze", "Kurze, klare Sätze", "Simple correct sentences score better than long broken ones."],
            ["Im Hörteil auf jedes Wort warten", "Vorher die Aufgabe lesen und Schlüsselwörter hören", "You only need the information in the question."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-pruefung", de: "die Prüfung", en: "the exam", part: "noun f.", plural: "die Prüfungen", audio: true },
    { id: "der-pruefungsteil", de: "der Prüfungsteil", en: "the exam part", part: "noun m.", plural: "die Prüfungsteile", audio: true },
    { id: "die-aufgabe", de: "die Aufgabe", en: "the task", part: "noun f.", plural: "die Aufgaben", audio: true },
    { id: "die-loesung", de: "die Lösung", en: "the solution", part: "noun f.", plural: "die Lösungen", audio: true },
    { id: "die-punkte", de: "die Punkte", en: "the points", part: "noun pl.", audio: true },
    { id: "die-zeit", de: "die Zeit", en: "the time", part: "noun f.", audio: true },
    { id: "die-antwort", de: "die Antwort", en: "the answer", part: "noun f.", plural: "die Antworten", audio: true },
    { id: "die-anrede", de: "die Anrede", en: "the salutation", part: "noun f.", plural: "die Anreden", audio: true },
    { id: "der-schluss", de: "der Schluss", en: "the closing", part: "noun m.", plural: "die Schlüsse", audio: true },
    { id: "die-meinung", de: "die Meinung", en: "the opinion", part: "noun f.", plural: "die Meinungen", audio: true },
    { id: "der-vorschlag", de: "der Vorschlag", en: "the suggestion", part: "noun m.", plural: "die Vorschläge", audio: true },
    { id: "der-antwortbogen", de: "der Antwortbogen", en: "the answer sheet", part: "noun m.", plural: "die Antwortbögen", audio: true },
  ],
  exercises: [
    mc("gd01", "Übung 1: Prüfungsteile", "Welcher Teil gehört nicht zu den vier Prüfungsteilen?", "Hören, Lesen, Schreiben und ...", ["Sprechen", "Rechnen", "Lesen"], 1, "The A2 exam has four parts: Hören, Lesen, Schreiben, and Sprechen."),
    mc("gd02", "Übung 2: Bestehensgrenze", "Wie viel Prozent braucht man in jedem Teil?", "In jedem Teil braucht man etwa ...", ["40 Prozent", "50 Prozent", "60 Prozent"], 2, "You need about 60 percent in each part to pass."),
    fill1("gd03", "Übung 3: Schreiben", "Ergänzen Sie den Gruß für einen halbformellen Brief.", "Mit freundlichen ___", "Grüßen", "The standard formal closing is Mit freundlichen Grüßen.", "Mit freundlichen ___", "With kind regards"),
    fill1("gd04", "Übung 4: Anrede", "Ergänzen Sie die formale Anrede.", "Sehr geehrte Damen und ___", "Herren", "The formal opening is Sehr geehrte Damen und Herren.", "Sehr geehrte Damen und ___", "Dear Sir or Madam"),
    wo("gd05", "Übung 5: Meinung", "Bauen Sie den Satz.", ["Ich", "finde,", "dass", "der", "Kurs", "gut", "ist."], "dass sends the verb to the end.", "I think that the course is good."),
    wo("gd06", "Übung 6: Vorschlag", "Bauen Sie den Satz.", ["Wie", "wäre", "es", "mit", "einem", "Spaziergang?"], "Wie wäre es mit + Dativ.", "How about a walk?"),
    match("gd07", "Übung 7: Redemittel", "Verbinden Sie die Situation mit dem Satz.", [["Meinung", "Ich denke, dass ..."], ["Vorschlag", "Wie wäre es mit ...?"], ["Bitte", "Könnten Sie mir bitte helfen?"], ["Abschluss", "Mit freundlichen Grüßen"]]),
    listen("gd08", "Übung 8: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Leider ist der Kurs schon voll.", ["Unfortunately the course is already full.", "The course has free places.", "The course starts today."], 0, "leider ... schon voll means unfortunately already full."),
    cards("gd09", "Übung 9: Prüfungswörter", "Sagen Sie das Wort laut, dann drehen Sie die Karte um.", [{ front: "die Aufgabe", back: "the task" }, { front: "die Lösung", back: "the solution" }, { front: "der Prüfungsteil", back: "the exam part" }]),
    mc("gd10", "Übung 10: Strategie", "Was sollten Sie vor dem Hörteil tun?", "Vor dem Hören sollten Sie ...", ["Die Aufgaben lesen", "Alles laut wiederholen", "Das Wörterbuch öffnen"], 0, "Read the tasks first so you know what information to listen for."),
  ],
};
