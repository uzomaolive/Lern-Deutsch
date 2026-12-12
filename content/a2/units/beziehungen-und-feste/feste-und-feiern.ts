import type { Lesson } from "../../../schema";

export const festeUndFeiern: Lesson = {
  id: "feste-und-feiern",
  title: "Feste und Feiern",
  summary:
    "Talk about celebrations, give wishes, and describe a past celebration with the Perfekt.",
  status: "ready",
  sections: [
    {
      heading: "Feste im Jahreslauf",
      blocks: [
        {
          type: "paragraph",
          text: "German celebrations follow the calendar. Weihnachten is the big family holiday in December, Ostern is in spring, and Silvester is 31 December. A Geburtstag is personal, a Hochzeit is a wedding, and Karneval is the loud season before Lent, especially in the Rhineland.",
        },
        {
          type: "table",
          caption: "Die wichtigsten Feste",
          head: ["Fest", "Wann", "Was man sagt"],
          rows: [
            ["Weihnachten", "24. bis 26. Dezember", "Frohe Weihnachten!"],
            ["Ostern", "März oder April", "Frohe Ostern!"],
            ["Silvester", "31. Dezember", "Guten Rutsch!"],
            ["Neujahr", "1. Januar", "Frohes neues Jahr!"],
            ["Geburtstag", "persönliches Datum", "Herzlichen Glückwunsch!"],
            ["Hochzeit", "persönliches Datum", "Herzlichen Glückwunsch!"],
          ],
        },
      ],
    },
    {
      heading: "Glückwünsche",
      blocks: [
        {
          type: "paragraph",
          text: "Wishes are fixed phrases. Learn them as chunks. Für den Geburtstag: Herzlichen Glückwunsch zum Geburtstag! Für Weihnachten: Frohe Weihnachten! Für Silvester: Guten Rutsch ins neue Jahr! Für eine Hochzeit: Alles Gute für euch!",
        },
        {
          type: "table",
          caption: "Wünsche und Anlässe",
          head: ["Wunsch", "Anlass"],
          rows: [
            ["Herzlichen Glückwunsch zum Geburtstag!", "Geburtstag"],
            ["Frohe Weihnachten!", "Weihnachten"],
            ["Frohe Ostern!", "Ostern"],
            ["Guten Rutsch ins neue Jahr!", "Silvester"],
            ["Alles Gute für euch!", "Hochzeit"],
            ["Gute Besserung!", "Krankheit"],
          ],
        },
      ],
    },
    {
      heading: "Über ein Fest sprechen",
      blocks: [
        {
          type: "paragraph",
          text: "At A2 you describe past celebrations with the Perfekt. The helping verb is haben for most verbs and sein for movement. The participle goes to the end.",
        },
        {
          type: "example",
          de: "Wir haben Weihnachten mit meiner Familie gefeiert.",
          en: "We celebrated Christmas with my family.",
        },
        {
          type: "example",
          de: "Ich bin zu einer Hochzeit nach Hamburg gefahren.",
          en: "I travelled to a wedding in Hamburg.",
        },
        {
          type: "example",
          de: "Meine Schwester hat Geburtstag gefeiert.",
          en: "My sister celebrated her birthday.",
        },
      ],
    },
    {
      heading: "Ein Fest beschreiben",
      blocks: [
        {
          type: "paragraph",
          text: "Use time expressions, place, people, and an opinion. Wann? Wo? Mit wem? Wie war es? Das Fest war schön. Die Musik war gut. Wir hatten viel Spaß.",
        },
        {
          type: "table",
          caption: "Nützliche Sätze",
          head: ["Frage", "Antwort"],
          rows: [
            ["Wann hast du gefeiert?", "Am Samstag."],
            ["Wo war das Fest?", "Im Restaurant Sonne."],
            ["Mit wem warst du dort?", "Mit meiner Familie."],
            ["Wie war es?", "Es war sehr schön."],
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
            ["Ich habe Weihnachten gefeiern.", "Ich habe Weihnachten gefeiert.", "The participle is gefeiert."],
            ["Ich bin Geburtstag gefeiert.", "Ich habe Geburtstag gefeiert.", "feiern uses haben."],
            ["Guten Rutsch! (am Geburtstag)", "Herzlichen Glückwunsch!", "Use the wish that matches the occasion."],
            ["Frohe Weihnachten! (im Juli)", "Schöne Ferien!", "Wishes are tied to the occasion."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-fest", de: "das Fest", en: "the celebration", part: "noun n.", plural: "die Feste", audio: true },
    { id: "die-feier", de: "die Feier", en: "the party, celebration", part: "noun f.", plural: "die Feiern", audio: true },
    { id: "weihnachten", de: "Weihnachten", en: "Christmas", part: "noun n.", audio: true },
    { id: "ostern", de: "Ostern", en: "Easter", part: "noun n.", audio: true },
    { id: "silvester", de: "Silvester", en: "New Year's Eve", part: "noun n.", audio: true },
    { id: "der-geburtstag", de: "der Geburtstag", en: "the birthday", part: "noun m.", plural: "die Geburtstage", audio: true },
    { id: "die-hochzeit", de: "die Hochzeit", en: "the wedding", part: "noun f.", plural: "die Hochzeiten", audio: true },
    { id: "der-glueckwunsch", de: "der Glückwunsch", en: "the congratulation", part: "noun m.", plural: "die Glückwünsche", audio: true },
    { id: "der-rutsch", de: "der Rutsch", en: "the slip (into the new year)", part: "noun m.", plural: "die Rutsche", audio: true },
    { id: "feiern", de: "feiern", en: "to celebrate", part: "verb", audio: true },
    { id: "schenken", de: "schenken", en: "to give a gift", part: "verb", audio: true },
    { id: "einladen", de: "einladen", en: "to invite", part: "verb", audio: true },
  ],
  exercises: [
    {
      id: "f01",
      type: "multiple-choice",
      title: "Übung 1: Der Wunsch",
      instruction: "Welcher Wunsch passt?",
      prompt: "Jemand hat Geburtstag.",
      options: ["Frohe Weihnachten!", "Herzlichen Glückwunsch zum Geburtstag!", "Gute Besserung!"],
      correctIndex: 1,
      explain: "Zum Geburtstag sagt man Herzlichen Glückwunsch.",
    },
    {
      id: "f02",
      type: "multiple-choice",
      title: "Übung 2: Silvester",
      instruction: "Welcher Wunsch passt?",
      prompt: "Es ist der 31. Dezember.",
      options: ["Frohe Ostern!", "Guten Rutsch ins neue Jahr!", "Frohe Weihnachten!"],
      correctIndex: 1,
      explain: "Am 31. Dezember wünscht man einen guten Rutsch.",
    },
    {
      id: "f03",
      type: "matching",
      title: "Übung 3: Feste und Wünsche",
      instruction: "Verbinden Sie das Fest mit dem passenden Wunsch.",
      pairs: [
        ["Weihnachten", "Frohe Weihnachten!"],
        ["Ostern", "Frohe Ostern!"],
        ["Geburtstag", "Herzlichen Glückwunsch!"],
        ["Silvester", "Guten Rutsch!"],
      ],
    },
    {
      id: "f04",
      type: "fill-blank",
      title: "Übung 4: Der Glückwunsch",
      instruction: "Ergänzen Sie den Wunsch.",
      sentence: "Herzlichen ___ zum Geburtstag!",
      translation: "Happy birthday!",
      blanks: [{ answers: ["Glückwunsch"], hint: "congratulation" }],
      explain: "Herzlichen Glückwunsch zum Geburtstag!",
    },
    {
      id: "f05",
      type: "fill-blank",
      title: "Übung 5: Silvester",
      instruction: "Ergänzen Sie den Wunsch.",
      sentence: "Guten ___ ins neue Jahr!",
      translation: "Happy New Year!",
      blanks: [{ answers: ["Rutsch"], hint: "slip" }],
      explain: "Guten Rutsch ins neue Jahr!",
    },
    {
      id: "f06",
      type: "word-order",
      title: "Übung 6: Das Perfekt",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Wir", "haben", "Weihnachten", "zu", "Hause", "gefeiert."],
      translation: "We celebrated Christmas at home.",
      explain: "haben in position 2, participle gefeiert at the end.",
    },
    {
      id: "f07",
      type: "listening",
      title: "Übung 7: Hören",
      instruction: "Hören Sie den Wunsch und wählen Sie den Anlass.",
      prompt: "Frohe Weihnachten!",
      options: ["Weihnachten", "Geburtstag", "Hochzeit"],
      correctIndex: 0,
      explain: "Frohe Weihnachten gehört zu Weihnachten.",
    },
    {
      id: "f08",
      type: "flashcard",
      title: "Übung 8: Feste lernen",
      instruction: "Sagen Sie das Fest laut, dann drehen Sie die Karte um.",
      items: [
        { front: "Weihnachten", back: "Christmas", frontAudio: true },
        { front: "Ostern", back: "Easter", frontAudio: true },
        { front: "Silvester", back: "New Year's Eve", frontAudio: true },
        { front: "die Hochzeit", back: "the wedding", frontAudio: true },
        { front: "der Geburtstag", back: "the birthday", frontAudio: true },
      ],
    },
    {
      id: "f09",
      type: "multiple-choice",
      title: "Übung 9: Das Perfekt",
      instruction: "Welcher Satz ist richtig?",
      prompt: "Wir ___ Weihnachten gefeiert.",
      options: ["sind", "haben", "waren"],
      correctIndex: 1,
      explain: "feiern uses haben in the Perfekt.",
    },
    {
      id: "f10",
      type: "writing",
      title: "Übung 10: Eine Einladung",
      instruction:
        "Schreiben Sie eine kurze Einladung. Prüfen Sie danach die Punkte und vergleichen Sie mit der Musterlösung.",
      prompt:
        "Sie feiern am Samstag Geburtstag. Schreiben Sie eine E-Mail an Ihre Freundin Nina.",
      points: [
        "Nennen Sie den Anlass.",
        "Nennen Sie Datum und Uhrzeit.",
        "Fragen Sie, ob Nina kommt.",
      ],
      modelAnswer:
        "Liebe Nina, ich feiere am Samstag meinen Geburtstag. Die Party beginnt um 19 Uhr bei mir zu Hause. Kommst du auch? Viele Grüße, Anna",
      wordCount: "circa 30 Wörter",
    },
    {
      id: "f11",
      type: "matching",
      title: "Übung 11: Anlässe",
      instruction: "Verbinden Sie den Satz mit dem Anlass.",
      pairs: [
        ["Wir haben mit der Familie gefeiert.", "Weihnachten"],
        ["Sie sind nach Hamburg gefahren.", "Hochzeit"],
        ["Er hat viele Geschenke bekommen.", "Geburtstag"],
        ["Wir haben um Mitternacht angestoßen.", "Silvester"],
      ],
    },
    {
      id: "f12",
      type: "multiple-choice",
      title: "Übung 12: Über ein Fest sprechen",
      instruction: "Welche Frage passt zur Antwort: Am Samstag.",
      prompt: "Antwort: Am Samstag.",
      options: ["Wo war das Fest?", "Wann hast du gefeiert?", "Mit wem warst du dort?"],
      correctIndex: 1,
      explain: "Am Samstag answers wann.",
    },
  ],
};
