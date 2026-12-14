import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const dienstleistungen: Lesson = {
  id: "dienstleistungen",
  title: "Post, Bank, Friseur",
  summary:
    "Handle everyday services: send parcels at the post office, run bank errands, make a hairdresser appointment, understand opening hours, and use polite dialogue phrases.",
  status: "ready",
  sections: [
    {
      heading: "Die Post: Pakete und Briefe",
      blocks: [
        {
          type: "paragraph",
          text: "At the post office you can buy stamps, send letters and parcels, and pick up packages. For a parcel, you need the address of the recipient and your own address as the sender. If you miss a delivery, you often get a notification and can collect the parcel later.",
        },
        {
          type: "table",
          caption: "Wörter rund um die Post",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["das Paket", "parcel, package", "Ich möchte dieses Paket nach Spanien schicken."],
            ["der Brief", "letter", "Ich schicke einen Brief."],
            ["die Briefmarke", "stamp", "Ich brauche eine Briefmarke."],
            ["das Einschreiben", "registered mail", "Was kostet ein Einschreiben?"],
            ["die Sendungsnummer", "tracking number", "Hier ist die Sendungsnummer."],
            ["abholen", "to collect, to pick up", "Ich hole das Paket morgen ab."],
            ["die Postfiliale", "post office branch", "Die Postfiliale öffnet um 9 Uhr."],
          ],
        },
        {
          type: "example",
          de: "Ich möchte dieses Paket nach Spanien schicken.",
          en: "I would like to send this parcel to Spain.",
        },
        {
          type: "example",
          de: "Das Paket ist angekommen. Ich kann es abholen.",
          en: "The parcel has arrived. I can pick it up.",
        },
        {
          type: "tip",
          text: "Say Ich möchte ... schicken for sending something. The verb schicken goes to the end after möchte.",
        },
      ],
    },
    {
      heading: "Die Bank: Konto, Karte und Geld",
      blocks: [
        {
          type: "paragraph",
          text: "At the bank you can open an account, transfer money, and ask about fees. You can withdraw money at an ATM with your bank card and PIN. In Germany, many shops still accept only cash, so it is useful to carry some cash.",
        },
        {
          type: "table",
          caption: "Wörter rund um die Bank",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["das Konto", "bank account", "Ich möchte ein Konto eröffnen."],
            ["die Bankkarte", "bank card", "Meine Bankkarte funktioniert nicht."],
            ["die PIN", "PIN", "Bitte geben Sie Ihre PIN ein."],
            ["der Geldautomat", "ATM", "Ich hebe Geld am Geldautomaten ab."],
            ["abheben", "to withdraw", "Wo kann ich Geld abheben?"],
            ["einzahlen", "to deposit", "Ich möchte Geld einzahlen."],
            ["überweisen", "to transfer", "Ich möchte die Miete überweisen."],
          ],
        },
        {
          type: "example",
          de: "Ich möchte ein Konto eröffnen.",
          en: "I would like to open an account.",
        },
        {
          type: "example",
          de: "Wo kann ich Geld abheben?",
          en: "Where can I withdraw money?",
        },
        {
          type: "tip",
          text: "Use eröffnen for opening a bank account: ein Konto eröffnen. Use abheben for taking money out: Geld abheben.",
        },
      ],
    },
    {
      heading: "Der Friseur: Termin und Wünsche",
      blocks: [
        {
          type: "paragraph",
          text: "You usually need an appointment at the hairdresser's. Say when you have time and describe what you want: a haircut, shorter hair, or wash and cut. Ask for the price before the haircut if you are not sure.",
        },
        {
          type: "table",
          caption: "Beim Friseur",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["der Friseur", "hairdresser", "Ich habe einen Termin beim Friseur."],
            ["der Termin", "appointment", "Ich hätte gern einen Termin."],
            ["der Haarschnitt", "haircut", "Der Haarschnitt kostet 25 Euro."],
            ["schneiden", "to cut", "Bitte nur die Spitzen schneiden."],
            ["waschen", "to wash", "Bitte waschen und föhnen."],
            ["föhnen", "to blow-dry", "Bitte waschen und föhnen."],
            ["kurz", "short", "Bitte etwas kürzer."],
          ],
        },
        {
          type: "example",
          de: "Ich hätte gern einen Termin beim Friseur.",
          en: "I would like an appointment at the hairdresser's.",
        },
        {
          type: "example",
          de: "Haben Sie am Freitag um 15 Uhr Zeit?",
          en: "Do you have time on Friday at 3 p.m.?",
        },
        {
          type: "tip",
          text: "Start with Ich hätte gern einen Termin beim Friseur. Then ask: Haben Sie am Freitag um 15 Uhr Zeit?",
        },
      ],
    },
    {
      heading: "Öffnungszeiten und höfliche Dialoge",
      blocks: [
        {
          type: "paragraph",
          text: "Opening hours tell you when a shop or service is open. Use von ... bis ... for times and am for days: am Montag, von 9 bis 18 Uhr. geschlossen means closed and geöffnet means open. On Sundays most shops and many services in Germany are closed.",
        },
        {
          type: "table",
          caption: "Öffnungszeiten und Fragen",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["die Öffnungszeiten", "opening hours", "Montag bis Freitag von 9 bis 18 Uhr."],
            ["geöffnet", "open", "Am Samstag ist die Bank geöffnet."],
            ["geschlossen", "closed", "Am Sonntag ist das Geschäft geschlossen."],
            ["die Mittagspause", "lunch break", "Von 13 bis 14 Uhr ist Mittagspause."],
            ["Wie lange dauert das?", "How long does it take?", "Wie lange dauert ein Haarschnitt?"],
            ["Bis wann haben Sie geöffnet?", "Until what time are you open?", "Bis wann haben Sie heute geöffnet?"],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, bis wann haben Sie heute geöffnet?",
          en: "Excuse me, until what time are you open today?",
        },
        {
          type: "example",
          de: "Am Samstag haben wir von 9 bis 13 Uhr geöffnet.",
          en: "On Saturday we are open from 9 a.m. to 1 p.m.",
        },
        {
          type: "tip",
          text: "Use Bis wann ...? or Könnten Sie mir bitte sagen, ...? for polite questions about opening hours, prices, and waiting times.",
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
              "Ich möchte ein Konto öffnen.",
              "Ich möchte ein Konto eröffnen.",
              "Use eröffnen for opening a bank account.",
            ],
            [
              "Ich mache einen Termin mit dem Friseur.",
              "Ich mache einen Termin beim Friseur.",
              "Use beim Friseur (bei + dem) for the hairdresser's.",
            ],
            [
              "Ich möchte abheben Geld.",
              "Ich möchte Geld abheben.",
              "The object stays before the infinitive at the end: Geld abheben.",
            ],
            [
              "Am Montag die Bank ist geschlossen.",
              "Am Montag ist die Bank geschlossen.",
              "When the time phrase comes first, the verb stays in position 2.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-paket", de: "das Paket", en: "the parcel, the package", part: "noun n.", plural: "die Pakete", audio: true },
    { id: "der-brief", de: "der Brief", en: "the letter", part: "noun m.", plural: "die Briefe", audio: true },
    { id: "die-briefmarke", de: "die Briefmarke", en: "the stamp", part: "noun f.", plural: "die Briefmarken", audio: true },
    { id: "die-postfiliale", de: "die Postfiliale", en: "the post office branch", part: "noun f.", plural: "die Postfilialen", audio: true },
    { id: "das-konto", de: "das Konto", en: "the bank account", part: "noun n.", plural: "die Konten", audio: true },
    { id: "die-bankkarte", de: "die Bankkarte", en: "the bank card", part: "noun f.", plural: "die Bankkarten", audio: true },
    { id: "abheben", de: "abheben", en: "to withdraw", part: "verb", audio: true },
    { id: "ueberweisen", de: "überweisen", en: "to transfer", part: "verb", audio: true },
    { id: "der-friseur", de: "der Friseur", en: "the hairdresser", part: "noun m.", plural: "die Friseure", audio: true },
    { id: "der-termin", de: "der Termin", en: "the appointment", part: "noun m.", plural: "die Termine", audio: true },
    { id: "die-oeffnungszeiten", de: "die Öffnungszeiten", en: "the opening hours", part: "noun pl.", plural: "die Öffnungszeiten", audio: true },
    { id: "geschlossen", de: "geschlossen", en: "closed", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "dl01",
      "Übung 1: Geld abheben",
      "Wählen Sie den richtigen Satz.",
      "Sie möchten Geld am Automaten holen. Was sagen Sie?",
      ["Wo kann ich Geld abheben?", "Wo kann ich Geld abgeben?", "Wo kann ich ein Konto schließen?"],
      0,
      "Geld abheben means to withdraw money. abgeben means to hand something in.",
    ),
    mc(
      "dl02",
      "Übung 2: Beim Friseur",
      "Wählen Sie die richtige Verbform.",
      "Ich ___ einen Termin beim Friseur.",
      ["mache", "macht", "machen"],
      0,
      "The subject ich takes the verb form mache. einen Termin machen means to make an appointment.",
    ),
    fill1(
      "dl03",
      "Übung 3: Ein Paket schicken",
      "Ergänzen Sie das Verb.",
      "Ich möchte ein Paket nach Berlin ___.",
      "schicken",
      "With möchte, the infinitive schicken goes to the end of the sentence.",
      "send",
      "I would like to send a parcel to Berlin.",
    ),
    fill1(
      "dl04",
      "Übung 4: Öffnungszeiten",
      "Ergänzen Sie das Partizip.",
      "Entschuldigung, bis wann haben Sie ___?",
      "geöffnet",
      "geöffnet means open. Bis wann haben Sie geöffnet? asks when the shop or service closes.",
      "open (Partizip II)",
      "Excuse me, until what time are you open?",
    ),
    wo(
      "dl05",
      "Übung 5: Am Automaten",
      "Bauen Sie den Satz.",
      ["Ich", "möchte", "Geld", "am", "Automaten", "abheben."],
      "möchte is in position 2. The object Geld stays before the infinitive abheben at the end.",
      "I would like to withdraw money at the ATM.",
    ),
    {
      ...match(
        "dl06",
        "Übung 6: Dienstleistungen verbinden",
        "Verbinden Sie den deutschen Ausdruck mit der englischen Bedeutung.",
        [
          ["das Paket", "the parcel"],
          ["Geld abheben", "to withdraw money"],
          ["einen Termin machen", "to make an appointment"],
          ["die Öffnungszeiten", "the opening hours"],
        ],
      ),
      explain:
        "These phrases are useful for errands at the post office, the bank, and the hairdresser's.",
    },
    listen(
      "dl07",
      "Übung 7: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Guten Tag, ich hätte gern einen Termin beim Friseur am Freitag um 15 Uhr.",
      [
        "Good day, I would like an appointment at the hairdresser's on Friday at 3 p.m.",
        "Good day, I would like an appointment at the bank on Friday at 3 p.m.",
        "Good day, I would like to buy a parcel on Friday at 3 p.m.",
      ],
      0,
      "beim Friseur means at the hairdresser's, and am Freitag um 15 Uhr means on Friday at 3 p.m.",
    ),
    cards(
      "dl08",
      "Übung 8: Service-Sätze",
      "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      [
        { front: "Ich möchte ein Paket schicken.", back: "I would like to send a parcel." },
        { front: "Wo kann ich Geld abheben?", back: "Where can I withdraw money?" },
        { front: "Ich hätte gern einen Termin beim Friseur.", back: "I would like an appointment at the hairdresser's." },
        { front: "Bis wann haben Sie geöffnet?", back: "Until what time are you open?" },
      ],
    ),
  ],
};
