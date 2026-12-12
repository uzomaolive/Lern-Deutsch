import type { Lesson } from "../../../schema";

export const nebensaetzeWeil: Lesson = {
  id: "nebensaetze-weil",
  title: "Sätze mit weil",
  summary:
    "Give reasons with weil, keep the conjugated verb at the end, and choose between weil and denn.",
  status: "ready",
  sections: [
    {
      heading: "Die Regel: das Verb am Ende",
      blocks: [
        {
          type: "paragraph",
          text: "A weil clause gives a reason and sends the conjugated verb to the end. The main clause keeps normal word order. Ich bleibe zu Hause, weil ich krank bin. The verb bin is the last word in the weil clause.",
        },
        {
          type: "table",
          caption: "Hauptsatz + Nebensatz",
          head: ["Hauptsatz", "weil", "Verb am Ende"],
          rows: [
            ["Ich bleibe zu Hause,", "weil", "ich krank bin."],
            ["Wir lernen Deutsch,", "weil", "wir in Berlin leben."],
            ["Sie kommt nicht,", "weil", "sie arbeiten muss."],
            ["Er ist müde,", "weil", "er früh aufsteht."],
          ],
        },
      ],
    },
    {
      heading: "weil am Anfang",
      blocks: [
        {
          type: "paragraph",
          text: "A weil clause can come first. Then the main clause starts with the conjugated verb, because the whole weil clause is position 1. Weil ich krank bin, bleibe ich zu Hause. The main clause has verb before subject.",
        },
        {
          type: "example",
          de: "Weil ich krank bin, bleibe ich zu Hause.",
          en: "Because I am sick, I am staying at home.",
        },
        {
          type: "example",
          de: "Weil der Kurs um neun beginnt, stehe ich früh auf.",
          en: "Because the course starts at nine, I get up early.",
        },
      ],
    },
    {
      heading: "weil oder denn?",
      blocks: [
        {
          type: "paragraph",
          text: "Both give a reason. weil sends the verb to the end. denn keeps normal word order with the verb in position 2. Compare: Ich bleibe zu Hause, weil ich krank bin. Ich bleibe zu Hause, denn ich bin krank.",
        },
        {
          type: "table",
          caption: "Der Unterschied",
          head: ["Wort", "Wortstellung", "Beispiel"],
          rows: [
            ["weil", "Verb am Ende", "..., weil ich krank bin."],
            ["denn", "Verb Position 2", "..., denn ich bin krank."],
          ],
        },
        {
          type: "tip",
          text: "If you are unsure in speech, denn is easier because the word order stays normal. In writing, weil is more common.",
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
            ["..., weil ich bin krank.", "..., weil ich krank bin.", "The verb goes to the end."],
            ["..., weil ich krank bin, ich bleibe zu Hause.", "Weil ich krank bin, bleibe ich zu Hause.", "After a fronted weil clause, the main verb comes first."],
            ["..., weil ich krank bin. Ich bleibe zu Hause.", "Ich bleibe zu Hause, weil ich krank bin.", "The comma joins the clauses."],
            ["..., denn ich krank bin.", "..., denn ich bin krank.", "denn keeps normal word order."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "weil", de: "weil", en: "because", part: "conjunction", audio: true },
    { id: "denn", de: "denn", en: "because", part: "conjunction", audio: true },
    { id: "der-grund", de: "der Grund", en: "the reason", part: "noun m.", plural: "die Gründe", audio: true },
    { id: "krank", de: "krank", en: "sick", part: "adjective", audio: true },
    { id: "muuede", de: "müde", en: "tired", part: "adjective", audio: true },
    { id: "arbeiten", de: "arbeiten", en: "to work", part: "verb", audio: true },
    { id: "bleiben", de: "bleiben", en: "to stay", part: "verb", audio: true },
    { id: "der-kurs", de: "der Kurs", en: "the course", part: "noun m.", plural: "die Kurse", audio: true },
    { id: "frueh", de: "früh", en: "early", part: "adverb", audio: true },
    { id: "zu-hause", de: "zu Hause", en: "at home", part: "phrase", audio: true },
    { id: "die-arbeit", de: "die Arbeit", en: "the work", part: "noun f.", audio: true },
    { id: "der-termin", de: "der Termin", en: "the appointment", part: "noun m.", plural: "die Termine", audio: true },
  ],
  exercises: [
    {
      id: "w01",
      type: "multiple-choice",
      title: "Übung 1: Die Wortstellung",
      instruction: "Welcher Satz ist richtig?",
      prompt: "Ich bleibe zu Hause, ...",
      options: ["weil ich krank bin.", "weil ich bin krank.", "weil bin ich krank."],
      correctIndex: 0,
      explain: "In a weil clause the conjugated verb goes to the end.",
    },
    {
      id: "w02",
      type: "fill-blank",
      title: "Übung 2: Das Verb am Ende",
      instruction: "Ergänzen Sie das Verb in der richtigen Form.",
      sentence: "Wir lernen Deutsch, weil wir in Berlin ___.",
      translation: "We are learning German because we live in Berlin.",
      blanks: [{ answers: ["leben"], hint: "leben, wir" }],
      explain: "leben goes to the end of the weil clause.",
    },
    {
      id: "w03",
      type: "multiple-choice",
      title: "Übung 3: weil oder denn?",
      instruction: "Welches Wort passt?",
      prompt: "Ich komme nicht, ___ ich keine Zeit habe.",
      options: ["denn", "weil", "aber"],
      correctIndex: 1,
      explain: "habe is at the end, so the clause uses weil.",
    },
    {
      id: "w04",
      type: "multiple-choice",
      title: "Übung 4: weil oder denn?",
      instruction: "Welches Wort passt?",
      prompt: "Ich komme nicht, ___ ich habe keine Zeit.",
      options: ["weil", "denn", "dass"],
      correctIndex: 1,
      explain: "Normal word order after the conjunction means denn.",
    },
    {
      id: "w05",
      type: "word-order",
      title: "Übung 5: Der Grund",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Ich", "bleibe", "zu", "Hause,", "weil", "ich", "krank", "bin."],
      translation: "I am staying at home because I am sick.",
      explain: "Main clause, weil, subject, adjective, verb at the end.",
    },
    {
      id: "w06",
      type: "word-order",
      title: "Übung 6: weil am Anfang",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Weil", "das", "Wetter", "schlecht", "ist,", "bleibe", "ich", "zu", "Hause."],
      translation: "Because the weather is bad, I am staying at home.",
      explain: "Fronted weil clause, then the main verb, then the subject.",
    },
    {
      id: "w07",
      type: "fill-blank",
      title: "Übung 7: Der Grund",
      instruction: "Ergänzen Sie das Verb.",
      sentence: "Sie kommt nicht, weil sie arbeiten ___.",
      translation: "She is not coming because she has to work.",
      blanks: [{ answers: ["muss"], hint: "müssen, sie" }],
      explain: "The modal verb goes to the end: muss.",
    },
    {
      id: "w08",
      type: "matching",
      title: "Übung 8: Sätze verbinden",
      instruction: "Verbinden Sie den Grund mit dem passenden Satz.",
      pairs: [
        ["Ich bin krank.", "Ich bleibe zu Hause."],
        ["Wir leben in Berlin.", "Wir lernen Deutsch."],
        ["Der Kurs beginnt früh.", "Ich stehe früh auf."],
        ["Sie hat keine Zeit.", "Sie kommt nicht."],
      ],
    },
    {
      id: "w09",
      type: "listening",
      title: "Übung 9: Hören",
      instruction: "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      prompt: "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
      options: [
        "I am learning German because I want to work in Germany.",
        "I am working in Germany because I learn German.",
        "I want to learn German in Germany.",
      ],
      correctIndex: 0,
      explain: "weil gives the reason: I want to work in Germany.",
    },
    {
      id: "w10",
      type: "writing",
      title: "Übung 10: Eine Absage mit Grund",
      instruction:
        "Schreiben Sie eine kurze Absage. Prüfen Sie danach die Punkte und vergleichen Sie mit der Musterlösung.",
      prompt:
        "Sie können nicht zur Party Ihrer Freundin kommen. Schreiben Sie eine Nachricht.",
      points: [
        "Entschuldigen Sie sich.",
        "Nennen Sie den Grund mit weil.",
        "Fragen Sie nach einem anderen Termin.",
      ],
      modelAnswer:
        "Liebe Nina, leider kann ich nicht zur Party kommen, weil ich am Samstag arbeiten muss. Können wir uns nächste Woche treffen? Viele Grüße, Anna",
      wordCount: "circa 30 Wörter",
    },
    {
      id: "w11",
      type: "flashcard",
      title: "Übung 11: Konnektoren",
      instruction: "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      items: [
        { front: "weil ich krank bin", back: "because I am sick", frontAudio: true },
        { front: "denn ich bin krank", back: "because I am sick (normal word order)", frontAudio: true },
        { front: "Ich bleibe zu Hause.", back: "I am staying at home.", frontAudio: true },
      ],
    },
    {
      id: "w12",
      type: "multiple-choice",
      title: "Übung 12: Der ganze Satz",
      instruction: "Welcher Satz ist richtig?",
      prompt: "Wählen Sie den richtigen Satz.",
      options: [
        "Weil ich müde bin, gehe ich früh ins Bett.",
        "Weil ich müde bin, ich gehe früh ins Bett.",
        "Weil ich bin müde, gehe ich früh ins Bett.",
      ],
      correctIndex: 0,
      explain: "The weil clause has the verb at the end, and the main clause starts with its verb.",
    },
  ],
};
