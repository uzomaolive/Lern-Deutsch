import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const telefonieren: Lesson = {
  id: "telefonieren",
  title: "Telefonieren",
  summary:
    "Handle phone calls in formal and informal German: introduce yourself, ask for someone, ask for repetition, spell names, and leave a message.",
  status: "ready",
  sections: [
    {
      heading: "Das Telefonat beginnen",
      blocks: [
        {
          type: "paragraph",
          text: "At the start of a phone call, you say who you are and ask who is calling. In informal calls, use Hallo, hier ist Anna. Wer ist da? In formal calls, give your name and the company: Guten Tag, hier ist Anna Weber von der Firma Müller. On the phone, hier ist ... is the normal way to introduce yourself.",
        },
        {
          type: "table",
          caption: "Informell und formell am Telefon",
          head: ["Situation", "Informell", "Formell"],
          rows: [
            ["Abheben", "Hallo?", "Firma Müller, guten Tag."],
            ["Sich vorstellen", "Hier ist Anna.", "Mein Name ist Anna Weber."],
            ["Nach dem Gesprächspartner fragen", "Ist Max da?", "Kann ich bitte mit Herrn Schmidt sprechen?"],
            ["Wer ist am Telefon?", "Wer ist da?", "Mit wem spreche ich?"],
          ],
        },
        {
          type: "example",
          de: "Hallo, hier ist Tom. Wer ist da?",
          en: "Hello, this is Tom. Who is calling?",
        },
        {
          type: "example",
          de: "Guten Tag, hier ist Petra Schmidt von der Firma Müller.",
          en: "Good day, this is Petra Schmidt from Müller Company.",
        },
        {
          type: "tip",
          text: "On the phone, say Hier ist Anna, not Ich bin Anna. The phrase Hier ist ... is fixed in telephone German.",
        },
      ],
    },
    {
      heading: "Um Wiederholung bitten und buchstabieren",
      blocks: [
        {
          type: "paragraph",
          text: "Phone quality is not always good, so you often need to ask for repetition. Useful phrases are Entschuldigung, wie war das? and Können Sie das bitte wiederholen? If you do not know how a name or email address is written, ask Wie schreibt man das? or Buchstabieren Sie das bitte.",
        },
        {
          type: "table",
          caption: "Hilfreiche Sätze am Telefon",
          head: ["Situation", "Formell", "Informell"],
          rows: [
            ["Nicht verstanden", "Können Sie das bitte wiederholen?", "Wie war das?"],
            ["Langsamer sprechen", "Können Sie bitte langsamer sprechen?", "Bitte langsamer."],
            ["Namen schreiben", "Wie schreibt man Ihren Namen?", "Wie schreibt man das?"],
            ["Buchstabieren", "Buchstabieren Sie das bitte.", "Kannst du das buchstabieren?"],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, können Sie das bitte wiederholen?",
          en: "Excuse me, can you repeat that, please?",
        },
        {
          type: "example",
          de: "Mein Name ist Meier: M wie Martha, E wie Emil, I wie Ida, E wie Emil, R wie Richard.",
          en: "My name is Meier: M as in Martha, E as in Emil, I as in Ida, E as in Emil, R as in Richard.",
        },
        {
          type: "tip",
          text: "When you spell a name, use a word for each letter: A wie Anton, B wie Berta, M wie Martha. This makes the letter clear on the phone.",
        },
      ],
    },
    {
      heading: "Nachrichten und Bitten",
      blocks: [
        {
          type: "paragraph",
          text: "If the person you want is not there, you can leave a message or ask for a callback. Use Kann ich bitte mit ... sprechen? to ask for someone. Use Kann ich eine Nachricht hinterlassen? to leave a message. For a callback, say Ich rufe später zurück or Kann er mich zurückrufen?",
        },
        {
          type: "table",
          caption: "Bitten und Nachrichten",
          head: ["Anliegen", "Formell", "Informell"],
          rows: [
            ["Nachricht ausrichten", "Kann ich eine Nachricht ausrichten?", "Kann ich etwas ausrichten?"],
            ["Rückruf bitten", "Kann er mich bitte zurückrufen?", "Kann er mich zurückrufen?"],
            ["Nummer geben", "Meine Nummer ist 0176 123456.", "Meine Nummer ist 0176 123456."],
            ["Später anrufen", "Ich rufe später wieder an.", "Ich rufe dich später an."],
            ["Nachfragen", "Wann ist sie erreichbar?", "Wann ist sie da?"],
          ],
        },
        {
          type: "example",
          de: "Guten Tag, kann ich bitte mit Frau Becker sprechen?",
          en: "Good day, can I speak to Ms. Becker, please?",
        },
        {
          type: "example",
          de: "Sie ist gerade nicht im Büro. Kann ich eine Nachricht ausrichten?",
          en: "She is not in the office right now. Can I pass on a message?",
        },
        {
          type: "example",
          de: "Ja, bitte. Er kann mich unter 0176 123456 zurückrufen.",
          en: "Yes, please. He can call me back at 0176 123456.",
        },
        {
          type: "tip",
          text: "Use zurückrufen as a separable verb: Ich rufe später zurück. In the main clause, zurück goes to the end.",
        },
      ],
    },
    {
      heading: "Ein Telefongespräch: formell und informell",
      blocks: [
        {
          type: "paragraph",
          text: "Formal phone calls use Sie, a greeting with the company name, and the goodbye Auf Wiederhören. Informal calls use du, Hallo, and Tschüss. Read the two short dialogues and notice the difference in tone.",
        },
        {
          type: "example",
          de: "Guten Tag, Firma Weber. Was kann ich für Sie tun?",
          en: "Good day, Weber Company. What can I do for you? (formal)",
        },
        {
          type: "example",
          de: "Guten Tag, hier ist Anna Klein. Kann ich bitte mit Herrn Weber sprechen?",
          en: "Good day, this is Anna Klein. Can I speak to Mr. Weber, please? (formal)",
        },
        {
          type: "example",
          de: "Er ist gerade in einer Besprechung. Kann ich eine Nachricht ausrichten?",
          en: "He is in a meeting right now. Can I pass on a message? (formal)",
        },
        {
          type: "example",
          de: "Hallo, hier ist Lisa. Bist du das, Max?",
          en: "Hello, this is Lisa. Is that you, Max? (informal)",
        },
        {
          type: "example",
          de: "Ja! Ich kann gerade nicht sprechen. Ich rufe dich später zurück.",
          en: "Yes! I cannot talk right now. I will call you back later. (informal)",
        },
        {
          type: "tip",
          text: "End a formal phone call with Auf Wiederhören. Auf Wiedersehen is for a face-to-face goodbye, not for the phone.",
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
              "Ich bin Anna am Telefon.",
              "Hier ist Anna.",
              "On the phone, introduce yourself with Hier ist ... or Mein Name ist ... Do not say Ich bin ...",
            ],
            [
              "Kann ich mit Herr Schmidt sprechen?",
              "Kann ich mit Herrn Schmidt sprechen?",
              "mit takes the dative: mit Herrn Schmidt.",
            ],
            [
              "Auf Wiedersehen!",
              "Auf Wiederhören!",
              "On the phone, use Auf Wiederhören, not Auf Wiedersehen.",
            ],
            [
              "Können Sie wiederholen das?",
              "Können Sie das bitte wiederholen?",
              "With a modal verb, the infinitive wiederholen stands at the end, and the object das comes before it.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-telefonat", de: "das Telefonat", en: "the phone call", part: "noun n.", plural: "die Telefonate", audio: true },
    { id: "die-nachricht", de: "die Nachricht", en: "the message", part: "noun f.", plural: "die Nachrichten", audio: true },
    { id: "die-nummer", de: "die Nummer", en: "the number", part: "noun f.", plural: "die Nummern", audio: true },
    { id: "die-firma", de: "die Firma", en: "the company", part: "noun f.", plural: "die Firmen", audio: true },
    { id: "der-herr", de: "der Herr", en: "the gentleman, Mr.", part: "noun m.", plural: "die Herren", audio: true },
    { id: "der-anruf", de: "der Anruf", en: "the (phone) call", part: "noun m.", plural: "die Anrufe", audio: true },
    { id: "anrufen", de: "anrufen", en: "to call (someone)", part: "verb", audio: true },
    { id: "zurueckrufen", de: "zurückrufen", en: "to call back", part: "verb", audio: true },
    { id: "buchstabieren", de: "buchstabieren", en: "to spell", part: "verb", audio: true },
    { id: "wiederholen", de: "wiederholen", en: "to repeat", part: "verb", audio: true },
    { id: "erreichbar", de: "erreichbar", en: "reachable, available", part: "adjective", audio: true },
    { id: "auf-wiederhoeren", de: "auf Wiederhören", en: "goodbye (on the phone)", part: "phrase", phrase: true, audio: true },
  ],
  exercises: [
    mc(
      "tel01",
      "Übung 1: Am Telefon begrüßen",
      "Wählen Sie das richtige Wort.",
      "Guten Tag, Firma Weber. Was kann ich für Sie ___?",
      ["tun", "machen", "sagen"],
      0,
      "The fixed phrase is Was kann ich für Sie tun? It means How can I help you?",
    ),
    mc(
      "tel02",
      "Übung 2: Das Gespräch beenden",
      "Wählen Sie den richtigen Abschied.",
      "Am Ende eines formellen Telefonats sagt man: ___",
      ["Auf Wiederhören!", "Auf Wiedersehen!", "Guten Appetit!"],
      0,
      "On the phone, the formal goodbye is Auf Wiederhören. Auf Wiedersehen is used when people leave in person.",
    ),
    fill1(
      "tel03",
      "Übung 3: Um Wiederholung bitten",
      "Ergänzen Sie das Verb.",
      "Entschuldigung, können Sie das bitte ___?",
      "wiederholen",
      "With the modal verb können, the infinitive wiederholen stands at the end of the sentence.",
      "repeat",
      "Excuse me, can you repeat that, please?",
    ),
    fill1(
      "tel04",
      "Übung 4: Zurückrufen",
      "Ergänzen Sie das trennbare Verb.",
      "Ich rufe Sie morgen ___.",
      "zurück",
      "zurückrufen is separable. In the main clause, the prefix zurück goes to the end.",
      "zurückrufen",
      "I will call you back tomorrow.",
    ),
    wo(
      "tel05",
      "Übung 5: Eine Nachricht",
      "Bauen Sie den Satz.",
      ["Kann", "ich", "bitte", "eine", "Nachricht", "hinterlassen?"],
      "With the modal verb kann, the infinitive hinterlassen stands at the end. The question begins with Kann, then ich, bitte, and the object eine Nachricht.",
      "Can I leave a message, please?",
    ),
    wo(
      "tel06",
      "Übung 6: Sich vorstellen",
      "Bauen Sie den Satz.",
      ["Hier", "ist", "Anna", "Weber", "von", "der", "Firma", "Müller."],
      "The fixed phone phrase is Hier ist ... The verb ist is in position two, and the company name follows with von der Firma Müller.",
      "This is Anna Weber from Müller Company.",
    ),
    {
      ...match(
        "tel07",
        "Übung 7: Telefonsätze",
        "Verbinden Sie den deutschen Satz mit der englischen Bedeutung.",
        [
          ["Wer ist da?", "Who is calling?"],
          ["Können Sie das bitte wiederholen?", "Can you repeat that, please?"],
          ["Ich rufe später zurück.", "I will call back later."],
          ["Auf Wiederhören!", "Goodbye (on the phone)!"],
        ],
      ),
      explain:
        "These are standard phone phrases. Wer ist da? asks who is calling, and Auf Wiederhören is the polite way to end a call.",
    },
    listen(
      "tel08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Guten Tag, hier ist Anna Weber. Kann ich bitte mit Herrn Schmidt sprechen?",
      ["Anna asks to speak to Mr. Schmidt.", "Anna asks Mr. Schmidt to call her back.", "Anna leaves a message for Ms. Weber."],
      0,
      "The phrase Kann ich bitte mit Herrn Schmidt sprechen? means Can I speak to Mr. Schmidt, please?",
    ),
  ],
};
