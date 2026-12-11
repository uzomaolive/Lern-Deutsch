import type { Lesson } from "../../../schema";

export const ausspracheUndIntonation: Lesson = {
  id: "aussprache-und-intonation",
  title: "Aussprache und Intonation",
  summary:
    "Word stress, final sounds, the two ch sounds, and the melody of statements, W-questions, and yes/no questions.",
  status: "ready",
  sections: [
    {
      heading: "Wortakzent",
      blocks: [
        {
          type: "paragraph",
          text: "Most German words stress the first syllable: ÁRbeit, LÉHrer, MÚtter. Separable prefixes are stressed and stay at the front: ÁUFstehen, ÁNrufen, EÍNkaufen. Inseparable prefixes are unstressed: verSTÉHen, beKÓMMen, erZÄHlen.",
        },
        {
          type: "table",
          caption: "Stress patterns",
          head: ["Wort", "Betonung", "Regel"],
          rows: [
            ["Arbeit", "ÁR-beit", "first syllable"],
            ["Lehrer", "LÉH-rer", "first syllable"],
            ["aufstehen", "ÁUF-ste-hen", "separable prefix is stressed"],
            ["verstehen", "ver-STÉ-hen", "inseparable prefix is unstressed"],
          ],
        },
      ],
    },
    {
      heading: "Endungen und Endlaute",
      blocks: [
        {
          type: "paragraph",
          text: "The ending -en is often reduced to a soft -n: machen → machn, kommen → kommn, lernen → lernn. The ending -er often sounds like a short -a: Lehrer → Lehra, Vater → Vata. Do not pronounce every letter separately.",
        },
        {
          type: "table",
          caption: "So klingt das Ende",
          head: ["Schreibung", "Alltagslaut", "Beispiel"],
          rows: [
            ["-en", "soft -n", "machen, kommen, lernen"],
            ["-er", "short -a", "Lehrer, Vater, Kinder"],
            ["-e", "short -e", "bitte, keine, diese"],
          ],
        },
      ],
    },
    {
      heading: "Die zwei ch-Laute",
      blocks: [
        {
          type: "paragraph",
          text: "After a, o, u, au, the ch is deep and raspy: ach, Buch, Nacht, auch. After e, i, ä, ö, ü and after consonants, it is soft: ich, nicht, Milch, Mädchen. The soft ch is the sound in ich; the deep ch is the sound in ach.",
        },
        {
          type: "table",
          caption: "ch nach Vokal",
          head: ["Laut", "Beispiele"],
          rows: [
            ["ach-Laut (deep)", "ach, Buch, Nacht, auch, kochen"],
            ["ich-Laut (soft)", "ich, nicht, Milch, Mädchen, Bücher"],
          ],
        },
      ],
    },
    {
      heading: "Satzmelodie",
      blocks: [
        {
          type: "paragraph",
          text: "Statements fall at the end: Ich lerne Deutsch. W-questions also fall: Wo wohnst du? Yes/no questions rise at the end: Lernst du Deutsch? The rising melody is the signal that the answer is ja or nein.",
        },
        {
          type: "table",
          caption: "Melodie",
          head: ["Satztyp", "Melodie", "Beispiel"],
          rows: [
            ["Aussage", "fallend", "Ich lerne Deutsch."],
            ["W-Frage", "fallend", "Wo wohnst du?"],
            ["Ja/Nein-Frage", "steigend", "Lernst du Deutsch?"],
            ["Bitte", "fallend, freundlich", "Kommen Sie bitte herein."],
          ],
        },
        {
          type: "tip",
          text: "Contrastive stress changes the meaning: ICH lerne Deutsch (not she), ich LERNE Deutsch (not teach), ich lerne DEUTSCH (not English).",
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
            ["Every syllable equally strong", "Stress the first syllable", "German rhythm is not syllable-timed."],
            ["Lehrer with a full -er", "Lehra with a soft -a", "Final -er is reduced."],
            ["ich with a deep ch", "ich with a soft ch", "After i, ch is soft."],
            ["Yes/no question with falling melody", "Rising melody", "The rise signals a yes/no question."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-aussprache", de: "die Aussprache", en: "the pronunciation", part: "noun f.", audio: true },
    { id: "die-intonation", de: "die Intonation", en: "the intonation", part: "noun f.", audio: true },
    { id: "der-wortakzent", de: "der Wortakzent", en: "the word stress", part: "noun m.", plural: "die Wortakzente", audio: true },
    { id: "die-silbe", de: "die Silbe", en: "the syllable", part: "noun f.", plural: "die Silben", audio: true },
    { id: "betonen", de: "betonen", en: "to stress", part: "verb", audio: true },
    { id: "steigend", de: "steigend", en: "rising", part: "adjective", audio: true },
    { id: "fallend", de: "fallend", en: "falling", part: "adjective", audio: true },
    { id: "der-ach-laut", de: "der ach-Laut", en: "the deep ch sound", part: "noun m.", audio: true },
    { id: "der-ich-laut", de: "der ich-Laut", en: "the soft ch sound", part: "noun m.", audio: true },
    { id: "die-melodie", de: "die Melodie", en: "the melody", part: "noun f.", plural: "die Melodien", audio: true },
  ],
  exercises: [
    {
      id: "a01",
      type: "multiple-choice",
      title: "Übung 1: Wortakzent",
      instruction: "Welche Silbe ist betont?",
      prompt: "Arbeit",
      options: ["AR-beit", "Ar-BEIT"],
      correctIndex: 0,
      explain: "Most German words stress the first syllable: ÁRbeit.",
    },
    {
      id: "a02",
      type: "multiple-choice",
      title: "Übung 2: Trennbar",
      instruction: "Welche Silbe ist betont?",
      prompt: "aufstehen",
      options: ["AUF-ste-hen", "auf-STE-hen", "auf-ste-HEN"],
      correctIndex: 0,
      explain: "The separable prefix is stressed: ÁUFstehen.",
    },
    {
      id: "a03",
      type: "multiple-choice",
      title: "Übung 3: Untrennbar",
      instruction: "Welche Silbe ist betont?",
      prompt: "verstehen",
      options: ["VER-ste-hen", "ver-STE-hen", "ver-ste-HEN"],
      correctIndex: 1,
      explain: "Inseparable prefixes are unstressed: verSTÉHen.",
    },
    {
      id: "a04",
      type: "multiple-choice",
      title: "Übung 4: ch",
      instruction: "Welcher ch-Laut steht in Buch?",
      prompt: "Buch",
      options: ["ach-Laut (deep)", "ich-Laut (soft)"],
      correctIndex: 0,
      explain: "After u, ch is deep: Buch.",
    },
    {
      id: "a05",
      type: "multiple-choice",
      title: "Übung 5: ch",
      instruction: "Welcher ch-Laut steht in ich?",
      prompt: "ich",
      options: ["ach-Laut (deep)", "ich-Laut (soft)"],
      correctIndex: 1,
      explain: "After i, ch is soft: ich.",
    },
    {
      id: "a06",
      type: "multiple-choice",
      title: "Übung 6: Satzmelodie",
      instruction: "Wie endet eine Ja/Nein-Frage?",
      prompt: "Lernst du Deutsch?",
      options: ["steigend", "fallend", "gleichbleibend"],
      correctIndex: 0,
      explain: "Yes/no questions rise at the end.",
    },
    {
      id: "a07",
      type: "multiple-choice",
      title: "Übung 7: Satzmelodie",
      instruction: "Wie endet eine W-Frage?",
      prompt: "Wo wohnst du?",
      options: ["steigend", "fallend", "gleichbleibend"],
      correctIndex: 1,
      explain: "W-questions fall at the end.",
    },
    {
      id: "a08",
      type: "listening",
      title: "Übung 8: Hören",
      instruction: "Hören Sie den Satz. Ist es eine Aussage oder eine Frage?",
      prompt: "Lernst du Deutsch?",
      options: ["Frage", "Aussage", "Bitte"],
      correctIndex: 0,
      explain: "The rising melody and verb-first order signal a yes/no question.",
    },
    {
      id: "a09",
      type: "matching",
      title: "Übung 9: Laute",
      instruction: "Verbinden Sie den Laut mit dem Beispiel.",
      pairs: [
        ["ach-Laut", "Buch"],
        ["ich-Laut", "ich"],
        ["weiches -en", "machen"],
        ["weiches -er", "Lehrer"],
      ],
    },
    {
      id: "a10",
      type: "word-order",
      title: "Übung 10: Die Frage",
      instruction: "Bauen Sie die Frage mit steigender Melodie.",
      chunks: ["Lernst", "du", "Deutsch?"],
      translation: "Do you learn German?",
      explain: "Verb first, subject second. The voice rises at the end.",
    },
    {
      id: "a11",
      type: "flashcard",
      title: "Übung 11: Aussprache",
      instruction: "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      items: [
        { front: "Ich lerne Deutsch.", back: "Statement: falling melody", frontAudio: true },
        { front: "Wo wohnst du?", back: "W-question: falling melody", frontAudio: true },
        { front: "Lernst du Deutsch?", back: "Yes/no question: rising melody", frontAudio: true },
      ],
    },
  ],
};
