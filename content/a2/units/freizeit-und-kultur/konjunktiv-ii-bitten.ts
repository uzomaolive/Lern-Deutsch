import type { Lesson } from "../../../schema";
import { cards, fill1, listen, mc, wo } from "../lesson-helpers";

export const konjunktivIIBitten: Lesson = {
  id: "konjunktiv-ii-bitten",
  title: "Könnte, hätte, wäre",
  summary:
    "Make polite requests and wishes with könnte, hätte, wäre, and würde in Konjunktiv II.",
  status: "ready",
  sections: [
    {
      heading: "Höfliche Bitten mit könnte",
      blocks: [
        {
          type: "paragraph",
          text: "Use könnte (could) to ask politely for help or permission. Könnten Sie mir bitte helfen? is softer than Können Sie mir helfen? The word bitte makes the request polite, and a question mark keeps it friendly.",
        },
        {
          type: "table",
          caption: "Bitten mit könnte",
          head: ["Form", "Beispiel", "Situation"],
          rows: [
            ["Könnten Sie ...?", "Könnten Sie mir bitte helfen?", "asking for help"],
            ["Könnte ich ...?", "Könnte ich ein Glas Wasser bekommen?", "asking for something"],
            ["Könnten wir ...?", "Könnten wir das Fenster öffnen?", "suggesting an action"],
          ],
        },
      ],
    },
    {
      heading: "hätte und wäre",
      blocks: [
        {
          type: "paragraph",
          text: "hätte is the Konjunktiv II of haben and is used for polite wishes or requests: Ich hätte eine Frage. Hätten Sie einen Moment? wäre is the Konjunktiv II of sein: Wäre es möglich, ...? Ich wäre dir sehr dankbar.",
        },
        {
          type: "example",
          de: "Hätten Sie kurz Zeit?",
          en: "Would you have a moment?",
        },
        {
          type: "example",
          de: "Wäre es möglich, den Termin zu verschieben?",
          en: "Would it be possible to move the appointment?",
        },
      ],
    },
    {
      heading: "würde + Infinitiv",
      blocks: [
        {
          type: "paragraph",
          text: "Use würde + infinitive for polite requests and wishes with most verbs: Ich würde gern einen Kaffee trinken. Würden Sie bitte langsamer sprechen? This form is very common in everyday German.",
        },
        {
          type: "table",
          caption: "würde + Infinitiv",
          head: ["Person", "Form", "Beispiel"],
          rows: [
            ["ich", "würde", "Ich würde gern bezahlen."],
            ["du", "würdest", "Würdest du mir helfen?"],
            ["er/sie/es", "würde", "Er würde gern mitkommen."],
            ["wir", "würden", "Wir würden gern reservieren."],
            ["ihr", "würdet", "Würdet ihr warten?"],
            ["sie/Sie", "würden", "Würden Sie bitte unterschreiben?"],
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
          head: ["Fehler", "Besser", "Warum"],
          rows: [
            ["Können Sie mir bitte helfen? (less polite)", "Könnten Sie mir bitte helfen?", "The umlaut makes it more polite."],
            ["Ich hätte gern ein Kaffee.", "Ich hätte gern einen Kaffee.", "Use the accusative form einen."],
            ["Ich würde gern zu bezahlen.", "Ich würde gern bezahlen.", "No zu after würde + infinitive."],
            ["Wäre es möglich dass ich komme?", "Wäre es möglich, dass ich komme?", "Use a comma before dass."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "koennten", de: "könnten", en: "could (polite)", part: "modal verb", audio: true },
    { id: "haetten", de: "hätten", en: "would have (polite)", part: "verb", audio: true },
    { id: "waere", de: "wäre", en: "would be", part: "verb", audio: true },
    { id: "wuerde", de: "würde", en: "would", part: "verb", audio: true },
    { id: "bitte", de: "bitte", en: "please", part: "particle", audio: true },
    { id: "die-bitte", de: "die Bitte", en: "the request", part: "noun f.", plural: "die Bitten", audio: true },
    { id: "hoeflich", de: "höflich", en: "polite", part: "adjective", audio: true },
    { id: "der-moment", de: "der Moment", en: "the moment", part: "noun m.", plural: "die Momente", audio: true },
    { id: "die-frage", de: "die Frage", en: "the question", part: "noun f.", plural: "die Fragen", audio: true },
    { id: "verschieben", de: "verschieben", en: "to postpone, to move", part: "verb", audio: true },
  ],
  exercises: [
    mc("kb01", "Übung 1: Höflich bitten", "Welcher Satz ist höflicher?", "Sie möchten um Hilfe bitten.", ["Können Sie mir helfen?", "Könnten Sie mir bitte helfen?", "Helfen Sie mir!"], 1, "Könnten ... bitte is the polite form."),
    mc("kb02", "Übung 2: hätte oder wäre?", "Wählen Sie die richtige Form.", "___ Sie einen Moment?", ["Hätten", "Wären", "Würden"], 0, "Hätten Sie ...? is the polite request with haben."),
    fill1("kb03", "Übung 3: hätte", "Ergänzen Sie die Konjunktiv-II-Form.", "Ich ___ eine Frage.", "hätte", "haben → hätte.", "haben, ich", "I have a question."),
    fill1("kb04", "Übung 4: wäre", "Ergänzen Sie die Konjunktiv-II-Form.", "___ es möglich, den Termin zu verschieben?", "Wäre", "sein → wäre.", "sein, es", "Would it be possible to move the appointment?"),
    wo("kb05", "Übung 5: Der Satz", "Bauen Sie den Satz.", ["Würden", "Sie", "bitte", "langsamer", "sprechen?"], "würde + infinitive at the end.", "Would you please speak more slowly?"),
    wo("kb06", "Übung 6: Der Satz", "Bauen Sie den Satz.", ["Ich", "würde", "gern", "einen", "Kaffee", "trinken."], "gern + infinitive at the end.", "I would like to drink a coffee."),
    listen("kb07", "Übung 7: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Könnten Sie mir bitte helfen?", ["Could you please help me?", "Can you help me right now?", "You must help me."], 0, "Könnten ... bitte is a polite request."),
    cards("kb08", "Übung 8: Bitten", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Könnten Sie mir bitte helfen?", back: "Could you please help me?" }, { front: "Ich hätte eine Frage.", back: "I have a question." }, { front: "Wäre es möglich, den Termin zu verschieben?", back: "Would it be possible to move the appointment?" }]),
  ],
};
