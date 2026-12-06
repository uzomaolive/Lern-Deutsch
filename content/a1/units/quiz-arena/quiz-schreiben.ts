import type { Lesson } from "../../../schema";
import { schreibForm, schreibSatz, schreibFrei } from "../exams/factories";

export const quizSchreiben: Lesson = {
  id: "quiz-schreiben",
  title: "Quiz: Schreiben wie in der Prüfung",
  summary:
    "Forms, short messages, and three complete writing tasks with checklists and model answers.",
  status: "ready",
  sections: [
    {
      heading: "Formular und kurze Mitteilung",
      blocks: [
        {
          type: "paragraph",
          text: "Schreiben Teil 1 ist ein Formular: Name, Adresse, Telefon, E-Mail und Geburtsdatum. Schreiben Teil 2 ist eine kurze Mitteilung mit etwa 30 Wörtern. Beantworten Sie jeden Punkt, und vergessen Sie Anrede und Gruß nicht.",
        },
        {
          type: "table",
          caption: "Die drei Punkte einer Mitteilung",
          head: ["Teil", "Was", "Beispiel"],
          rows: [
            ["Anrede", "Liebe ..., / Sehr geehrte ...", "Liebe Frau Berger,"],
            ["Inhalt", "Grund, Zeit, Ort, Frage", "Leider kann ich nicht kommen."],
            ["Gruß", "Viele Grüße, / Mit freundlichen Grüßen", "Viele Grüße, Anna"],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-formular", de: "das Formular", en: "the form", part: "noun n.", plural: "die Formulare", audio: true },
    { id: "die-anrede", de: "die Anrede", en: "the salutation", part: "noun f.", plural: "die Anreden", audio: true },
    { id: "der-gruss", de: "der Gruß", en: "the greeting / closing", part: "noun m.", plural: "die Grüße", audio: true },
    { id: "die-mitteilung", de: "die Mitteilung", en: "the message", part: "noun f.", plural: "die Mitteilungen", audio: true },
    { id: "der-vorname", de: "der Vorname", en: "the first name", part: "noun m.", plural: "die Vornamen", audio: true },
    { id: "der-nachname", de: "der Nachname", en: "the surname", part: "noun m.", plural: "die Nachnamen", audio: true },
    { id: "die-strasse", de: "die Straße", en: "the street", part: "noun f.", plural: "die Straßen", audio: true },
    { id: "die-postleitzahl", de: "die Postleitzahl", en: "the postcode", part: "noun f.", plural: "die Postleitzahlen", audio: true },
    { id: "die-email", de: "die E-Mail", en: "the email", part: "noun f.", plural: "die E-Mails", audio: true },
    { id: "die-unterschrift", de: "die Unterschrift", en: "the signature", part: "noun f.", plural: "die Unterschriften", audio: true },
  ],
  exercises: [
    schreibForm(
      1,
      "Anmeldung: Familienname: ___. Vorname: ___. Straße, Hausnummer: ___. PLZ, Ort: ___. Telefon: ___.",
      [
        { answers: ["Weber"], hint: "Familienname" },
        { answers: ["Anna"], hint: "Vorname" },
        { answers: ["Hauptstraße 12"], hint: "Straße und Hausnummer" },
        { answers: ["10115 Berlin"], hint: "PLZ und Ort" },
        { answers: ["0176 55 20 91"], hint: "Telefonnummer" },
      ],
    ),
    schreibForm(
      2,
      "Kursanmeldung: Name: ___. E-Mail: ___. Kurs: ___. Beginn: ___. Niveau: ___.",
      [
        { answers: ["Anna Weber"], hint: "Name" },
        { answers: ["anna.weber@example.com"], hint: "E-Mail" },
        { answers: ["Deutsch A1"], hint: "Kurs" },
        { answers: ["3. Oktober", "Montag", "01.10."], hint: "Beginn" },
        { answers: ["A1"], hint: "Niveau" },
      ],
    ),
    schreibSatz(3, "Bauen Sie die Bitte.", ["Ich", "möchte", "einen", "Termin", "machen."], "Ich möchte + Akkusativ."),
    schreibSatz(4, "Bauen Sie die höfliche Frage.", ["Können", "Sie", "mir", "bitte", "helfen?"], "Können Sie mir bitte helfen?"),
    schreibSatz(5, "Bauen Sie den Satz.", ["Ich", "komme", "am", "Montag", "um", "neun", "Uhr."], "am + Tag, um + Uhrzeit."),
    schreibFrei(
      1,
      "Sie laden eine Freundin zu Ihrer Geburtstagsfeier ein. Schreiben Sie eine E-Mail.",
      [
        "Nennen Sie den Anlass.",
        "Nennen Sie Datum und Uhrzeit.",
        "Fragen Sie, ob sie kommt.",
      ],
      "Liebe Nina, ich feiere am Samstag meinen Geburtstag. Die Party beginnt um 19 Uhr bei mir zu Hause. Kommst du auch? Viele Grüße, Anna",
    ),
    schreibFrei(
      2,
      "Sie können nicht zum Deutschkurs kommen. Schreiben Sie eine E-Mail an Ihre Lehrerin Frau Berger.",
      [
        "Sagen Sie, dass Sie nicht kommen können.",
        "Nennen Sie den Grund.",
        "Fragen Sie nach den Hausaufgaben.",
      ],
      "Liebe Frau Berger, leider kann ich am Montag nicht zum Kurs kommen. Ich muss arbeiten. Können Sie mir die Hausaufgaben schicken? Viele Grüße, Anna Weber",
    ),
    schreibFrei(
      3,
      "Sie möchten ein Zimmer im Hotel Sonne buchen. Schreiben Sie eine E-Mail.",
      [
        "Nennen Sie die Nächte.",
        "Nennen Sie Anreise und Abreise.",
        "Fragen Sie nach dem Frühstück.",
      ],
      "Guten Tag, ich möchte ein Einzelzimmer für zwei Nächte buchen. Ich komme am Freitag und fahre am Sonntag. Ist das Frühstück im Preis enthalten? Viele Grüße, Anna Weber",
    ),
    {
      id: "s09",
      type: "multiple-choice",
      title: "Aufgabe 9: Die Anrede",
      instruction: "Welche Anrede passt in eine formelle E-Mail?",
      prompt: "___ Frau Berger,",
      options: ["Liebe", "Sehr geehrte", "Hallo"],
      correctIndex: 1,
      explain: "Formell: Sehr geehrte Frau Berger,",
    },
    {
      id: "s10",
      type: "multiple-choice",
      title: "Aufgabe 10: Der Gruß",
      instruction: "Welcher Gruß passt in eine formelle E-Mail?",
      prompt: "___",
      options: ["Tschüss, Anna", "Mit freundlichen Grüßen, Anna Weber", "Bis bald, Anna"],
      correctIndex: 1,
      explain: "Formell schließt man mit Mit freundlichen Grüßen.",
    },
    {
      id: "s11",
      type: "fill-blank",
      title: "Aufgabe 11: Der Abschied",
      instruction: "Ergänzen Sie den Gruß.",
      sentence: "Viele ___ , Anna",
      translation: "Kind regards, Anna",
      blanks: [{ answers: ["Grüße"], hint: "informell" }],
      explain: "Viele Grüße ist der übliche informelle Gruß.",
    },
    {
      id: "s12",
      type: "fill-blank",
      title: "Aufgabe 12: Die Absage",
      instruction: "Ergänzen Sie das Modalverb.",
      sentence: "Liebe Frau Berger, ich ___ leider nicht kommen.",
      translation: "Dear Mrs Berger, unfortunately I cannot come.",
      blanks: [{ answers: ["kann"], hint: "können, ich" }],
      explain: "ich kann nicht kommen.",
    },
  ],
};
