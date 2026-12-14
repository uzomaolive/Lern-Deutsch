import type { Lesson } from "../../../schema";
import { fill1, mc, wo, write } from "../lesson-helpers";

export const konjunktivIIWuerde: Lesson = {
  id: "konjunktiv-ii-wuerde",
  title: "Höflich mit würde",
  summary:
    "Make polite wishes and requests with würde + infinitive, use würde gern and würden Sie bitte, and compare würde with können and möchten.",
  status: "ready",
  sections: [
    {
      heading: "Wofür brauchen wir würde?",
      blocks: [
        {
          type: "paragraph",
          text: "The Konjunktiv II with würde expresses wishes, polite requests, and hypothetical situations. It is formed with a form of würde (from werden) in position 2 and the infinitive at the end. In everyday German, würde is the most common way to make a request polite: Würden Sie mir bitte helfen? sounds softer than Helfen Sie mir.",
        },
        {
          type: "table",
          caption: "würde + Infinitiv",
          head: ["Person", "würden", "Beispiel"],
          rows: [
            ["ich", "würde", "Ich würde gern ein Zimmer buchen."],
            ["du", "würdest", "Würdest du mir bitte helfen?"],
            ["er/sie/es", "würde", "Er würde gern nach Italien fahren."],
            ["wir", "würden", "Wir würden gern draußen sitzen."],
            ["ihr", "würdet", "Würdet ihr bitte leiser sein?"],
            ["sie/Sie", "würden", "Würden Sie bitte das Fenster öffnen?"],
          ],
        },
        {
          type: "example",
          de: "Würden Sie mir bitte helfen?",
          en: "Would you please help me?",
        },
        {
          type: "example",
          de: "Ich würde gern einen Tisch am Fenster reservieren.",
          en: "I would like to reserve a table by the window.",
        },
        {
          type: "tip",
          text: "würde goes in position 2 and the infinitive goes to the end: Ich würde gern ein Zimmer buchen. In a yes/no question, the verb starts the sentence: Würden Sie bitte warten?",
        },
      ],
    },
    {
      heading: "Wünsche mit würde gern",
      blocks: [
        {
          type: "paragraph",
          text: "Use würde gern to say what you would like to do. gern softens the wish. Use würde lieber when you would rather do something. The infinitive at the end says what you want to do: Ich würde gern einen Kaffee bestellen. Ich würde lieber mit dem Zug fahren.",
        },
        {
          type: "table",
          caption: "Wünsche äußern",
          head: ["Situation", "Höflicher Satz", "Englisch"],
          rows: [
            ["Im Restaurant", "Ich würde gern die Speisekarte sehen.", "I would like to see the menu."],
            ["Im Hotel", "Ich würde gern ein ruhiges Zimmer nehmen.", "I would like to take a quiet room."],
            ["Beim Reisen", "Ich würde lieber am Morgen fahren.", "I would rather travel in the morning."],
            ["Im Geschäft", "Ich würde gern das blaue Hemd anprobieren.", "I would like to try on the blue shirt."],
          ],
        },
        {
          type: "example",
          de: "Ich würde gern einen Tisch für zwei Personen reservieren.",
          en: "I would like to reserve a table for two people.",
        },
        {
          type: "example",
          de: "Ich würde lieber zu Hause bleiben, weil es so kalt ist.",
          en: "I would rather stay at home because it is so cold.",
        },
        {
          type: "tip",
          text: "gern stands directly after würde: Ich würde gern ... lieber can replace gern: Ich würde lieber ...",
        },
      ],
    },
    {
      heading: "Höfliche Bitten mit Würden Sie bitte",
      blocks: [
        {
          type: "paragraph",
          text: "To ask someone politely, start with Würden Sie bitte ...? or Würdest du bitte ...? The infinitive goes at the end. This is very common with strangers, in shops, hotels, and offices. Compare a direct command with a polite request: Öffnen Sie das Fenster! becomes Würden Sie bitte das Fenster öffnen?",
        },
        {
          type: "table",
          caption: "Von direkt zu höflich",
          head: ["Direkt", "Höflich mit würde", "Englisch"],
          rows: [
            ["Wiederholen Sie das!", "Würden Sie das bitte wiederholen?", "Would you please repeat that?"],
            ["Warten Sie!", "Würden Sie bitte einen Moment warten?", "Would you please wait a moment?"],
            ["Gib mir das Buch!", "Würdest du mir bitte das Buch geben?", "Would you please give me the book?"],
            ["Sprechen Sie langsamer!", "Würden Sie bitte langsamer sprechen?", "Would you please speak more slowly?"],
          ],
        },
        {
          type: "example",
          de: "Würden Sie mir bitte den Koffer tragen?",
          en: "Would you please carry the suitcase for me?",
        },
        {
          type: "example",
          de: "Würden Sie bitte einen Moment warten?",
          en: "Would you please wait a moment?",
        },
        {
          type: "tip",
          text: "Put bitte after the pronoun: Würden Sie mir bitte helfen? The usual order is Würden + subject + object + bitte + information + infinitive.",
        },
      ],
    },
    {
      heading: "würde, können oder möchten?",
      blocks: [
        {
          type: "paragraph",
          text: "All three forms are polite, but they have different shades of meaning. können asks whether something is possible. könnten is more polite. möchten asks about a wish, and würde gern is a soft wish. For things, German often uses the chunk Ich hätte gern ... (hätte is the Konjunktiv II of haben): Ich hätte gern ein Glas Wasser, bitte.",
        },
        {
          type: "table",
          caption: "Höfliche Formen vergleichen",
          head: ["Ausdruck", "Funktion", "Beispiel"],
          rows: [
            ["Können Sie ...?", "asks if something is possible", "Können Sie mir helfen?"],
            ["Könnten Sie ...?", "more polite than können", "Könnten Sie mir bitte helfen?"],
            ["Möchten Sie ...?", "asks about wishes", "Möchten Sie einen Tee?"],
            ["Ich möchte ...", "direct but polite wish", "Ich möchte einen Tee, bitte."],
            ["Ich würde gern ...", "soft wish", "Ich würde gern einen Tee trinken."],
            ["Würden Sie bitte ...?", "polite request to someone", "Würden Sie bitte das Fenster öffnen?"],
          ],
        },
        {
          type: "example",
          de: "Könnten Sie mir bitte sagen, wo der Bahnhof ist?",
          en: "Could you please tell me where the station is?",
        },
        {
          type: "example",
          de: "Ich hätte gern ein Glas Wasser, bitte.",
          en: "I would like a glass of water, please.",
        },
        {
          type: "tip",
          text: "With sein, haben, and modal verbs, use the short Konjunktiv II forms instead of würde: wäre, hätte, könnte, müsste, dürfte. Say Ich wäre gern am Meer, not Ich würde gern am Meer sein.",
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
            ["Ich würde gern buche ein Zimmer.", "Ich würde gern ein Zimmer buchen.", "gern stays after würde, and the infinitive goes to the end."],
            ["Würden Sie mir bitte hilfst?", "Würden Sie mir bitte helfen?", "After würde, the main verb stays in the infinitive at the end."],
            ["Ich würde gern einen Kaffee, bitte.", "Ich möchte einen Kaffee, bitte.", "würde gern needs an infinitive, for example einen Kaffee trinken. Without an infinitive, use möchte."],
            ["Ich würde gern in Italien sein.", "Ich wäre gern in Italien.", "With sein, use the short form wäre instead of würde sein."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-bitte", de: "die Bitte", en: "the request", part: "noun f.", plural: "die Bitten", audio: true },
    { id: "die-frage", de: "die Frage", en: "the question", part: "noun f.", plural: "die Fragen", audio: true },
    { id: "der-wunsch", de: "der Wunsch", en: "the wish", part: "noun m.", plural: "die Wünsche", audio: true },
    { id: "das-fenster", de: "das Fenster", en: "the window", part: "noun n.", plural: "die Fenster", audio: true },
    { id: "der-tisch", de: "der Tisch", en: "the table", part: "noun m.", plural: "die Tische", audio: true },
    { id: "das-zimmer", de: "das Zimmer", en: "the room", part: "noun n.", plural: "die Zimmer", audio: true },
    { id: "warten", de: "warten", en: "to wait", part: "verb", audio: true },
    { id: "wiederholen", de: "wiederholen", en: "to repeat", part: "verb", audio: true },
    { id: "oeffnen", de: "öffnen", en: "to open", part: "verb", audio: true },
    { id: "geben", de: "geben", en: "to give", part: "verb", audio: true },
    { id: "sprechen", de: "sprechen", en: "to speak", part: "verb", audio: true },
    { id: "hoeflich", de: "höflich", en: "polite", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "kw01",
      "Übung 1: Höfliche Bitte",
      "Wählen Sie die höfliche Form.",
      "___ Sie mir bitte helfen?",
      ["Würden", "Werdet", "Wirst"],
      0,
      "Würden Sie ...? is a polite request with the Konjunktiv II form würden.",
    ),
    mc(
      "kw02",
      "Übung 2: Infinitiv am Ende",
      "Welche Form ist richtig?",
      "Ich würde gern ein Zimmer ___.",
      ["buchen", "buche", "gebucht"],
      0,
      "After würde + gern, the verb stays in the infinitive at the end: würde gern ... buchen.",
    ),
    fill1(
      "kw03",
      "Übung 3: würde",
      "Ergänzen Sie die richtige Form von würden.",
      "Ich ___ gern einen Tisch reservieren.",
      "würde",
      "The first person singular is ich würde: Ich würde gern einen Tisch reservieren.",
      "ich, würden",
      "I would like to reserve a table.",
    ),
    fill1(
      "kw04",
      "Übung 4: würde gern",
      "Ergänzen Sie die richtige Form von würden.",
      "Wir ___ gern am Fenster sitzen.",
      "würden",
      "The first person plural is wir würden: Wir würden gern am Fenster sitzen.",
      "wir, würden",
      "We would like to sit by the window.",
    ),
    fill1(
      "kw05",
      "Übung 5: Kurze Form",
      "Ergänzen Sie das Verb.",
      "Ich ___ gern ein Glas Wasser.",
      "hätte",
      "With a noun, use the short Konjunktiv II form hätte: Ich hätte gern ein Glas Wasser.",
      "haben, Konjunktiv II, ich",
      "I would like a glass of water.",
    ),
    wo(
      "kw06",
      "Übung 6: Die Bitte",
      "Bauen Sie den Satz.",
      ["Würden", "Sie", "bitte", "das", "Fenster", "öffnen?"],
      "In a polite request with würden, the verb comes first in the question and the infinitive öffnen stands at the end.",
      "Would you please open the window?",
    ),
    wo(
      "kw07",
      "Übung 7: Der Wunsch",
      "Bauen Sie den Satz.",
      ["Ich", "würde", "gern", "einen", "Kaffee", "trinken."],
      "würde is in position 2, gern follows, and the infinitive trinken is at the end.",
      "I would like to drink a coffee.",
    ),
    {
      ...write(
        "kw08",
        "Übung 8: Schreiben",
        "Schreiben Sie eine höfliche Bitte an ein Hotel.",
        "Sie möchten in einem Hotel ein ruhiges Zimmer und ein Frühstück am Sonntag. Schreiben Sie eine kurze Nachricht an die Rezeption.",
        [
          "Höfliche Bitte mit Würden Sie oder Ich würde gern",
          "Ein Wunsch zum Zimmer",
          "Eine Frage zum Frühstück",
          "Bedanken Sie sich",
        ],
        "Guten Tag, ich würde gern ein ruhiges Zimmer buchen. Würden Sie mir bitte ein Zimmer mit Balkon geben? Ich hätte gern Frühstück am Sonntag. Könnten Sie mir bitte die Frühstückszeit sagen? Vielen Dank für Ihre Hilfe.",
        "circa 40 Wörter",
      ),
      explain:
        "Polite requests with Würden Sie ..., Ich würde gern ..., Ich hätte gern ..., and Könnten Sie ...? sound friendly and clear. With würde and könnten, the infinitive stays at the end.",
    },
  ],
};
