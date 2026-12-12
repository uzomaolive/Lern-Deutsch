import type { Lesson } from "../../../schema";

export const adjektivendungenNominativ: Lesson = {
  id: "adjektivendungen-nominativ",
  title: "Adjektivendungen: Nominativ",
  summary:
    "Adjective endings in the nominative after der-words, ein-words, and no article, with a simple signal system instead of blind memorisation.",
  status: "ready",
  sections: [
    {
      heading: "Warum Endungen?",
      blocks: [
        {
          type: "paragraph",
          text: "An adjective before a noun carries the gender signal that the article may not show. Das gute Kind: the article das already marks neuter, so the adjective only needs -e. Ein gutes Kind: ein does not show neuter clearly, so the adjective takes the strong ending -es. The adjective helps the reader see the gender.",
        },
        {
          type: "tip",
          text: "Ask: does the article already show the gender clearly? If yes, the adjective takes a weak ending (-e or -en). If no, the adjective takes the strong ending that the definite article would have.",
        },
      ],
    },
    {
      heading: "Nach der- und dieser-Wörtern",
      blocks: [
        {
          type: "table",
          caption: "Schwache Endungen im Nominativ",
          head: ["Genus", "Beispiel", "Endung"],
          rows: [
            ["maskulin", "der gute Mann", "-e"],
            ["feminin", "die gute Frau", "-e"],
            ["neutrum", "das gute Kind", "-e"],
            ["Plural", "die guten Kinder", "-en"],
          ],
        },
        {
          type: "paragraph",
          text: "After der, die, das, dieser, diese, dieses, and the other der-words, the nominative adjective is -e in the singular and -en in the plural. The article carries the case, so the adjective stays weak.",
        },
      ],
    },
    {
      heading: "Nach ein- und kein-Wörtern",
      blocks: [
        {
          type: "table",
          caption: "Gemischte Endungen im Nominativ",
          head: ["Genus", "Beispiel", "Endung"],
          rows: [
            ["maskulin", "ein guter Mann", "-er"],
            ["feminin", "eine gute Frau", "-e"],
            ["neutrum", "ein gutes Kind", "-es"],
            ["Plural", "keine guten Kinder", "-en"],
          ],
        },
        {
          type: "paragraph",
          text: "The masculine and neuter articles ein and kein do not show the gender, so the adjective takes the strong ending: ein guter Mann, ein gutes Kind. Feminine eine already shows -e, so the adjective also takes -e. The plural kein- has no article signal, but the adjective takes -en.",
        },
      ],
    },
    {
      heading: "Ohne Artikel",
      blocks: [
        {
          type: "table",
          caption: "Starke Endungen im Nominativ",
          head: ["Genus", "Beispiel", "Endung"],
          rows: [
            ["maskulin", "guter Wein", "-er"],
            ["feminin", "gute Milch", "-e"],
            ["neutrum", "gutes Brot", "-es"],
            ["Plural", "gute Äpfel", "-e"],
          ],
        },
        {
          type: "paragraph",
          text: "Without an article, the adjective does the whole job. The endings look like the definite article: -er for masculine, -e for feminine, -es for neuter, -e for plural.",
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
            ["Der gute Mann (correct)", "Der gute Mann", "After der, the adjective is -e."],
            ["Ein gute Mann", "Ein guter Mann", "ein does not show masculine, so -er."],
            ["Ein gutes Kind (correct)", "Ein gutes Kind", "Neuter after ein takes -es."],
            ["Die guten Kinder (correct)", "Die guten Kinder", "Plural after der-words takes -en."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "gut", de: "gut", en: "good", part: "adjective", audio: true },
    { id: "freundlich", de: "freundlich", en: "friendly", part: "adjective", audio: true },
    { id: "klein", de: "klein", en: "small", part: "adjective", audio: true },
    { id: "gross", de: "groß", en: "big", part: "adjective", audio: true },
    { id: "neu", de: "neu", en: "new", part: "adjective", audio: true },
    { id: "alt", de: "alt", en: "old", part: "adjective", audio: true },
    { id: "der-mann", de: "der Mann", en: "the man", part: "noun m.", plural: "die Männer", audio: true },
    { id: "die-frau", de: "die Frau", en: "the woman", part: "noun f.", plural: "die Frauen", audio: true },
    { id: "das-kind", de: "das Kind", en: "the child", part: "noun n.", plural: "die Kinder", audio: true },
    { id: "die-kinder", de: "die Kinder", en: "the children", part: "noun pl.", audio: true },
    { id: "der-wein", de: "der Wein", en: "the wine", part: "noun m.", plural: "die Weine", audio: true },
    { id: "das-brot", de: "das Brot", en: "the bread", part: "noun n.", plural: "die Brote", audio: true },
  ],
  exercises: [
    {
      id: "an01",
      type: "multiple-choice",
      title: "Übung 1: Nach der",
      instruction: "Wählen Sie die richtige Endung.",
      prompt: "Der gut___ Mann arbeitet hier.",
      options: ["-e", "-er", "-en"],
      correctIndex: 0,
      explain: "After der in the nominative, the adjective takes -e: der gute Mann.",
    },
    {
      id: "an02",
      type: "multiple-choice",
      title: "Übung 2: Nach ein",
      instruction: "Wählen Sie die richtige Endung.",
      prompt: "Ein gut___ Mann arbeitet hier.",
      options: ["-e", "-er", "-es"],
      correctIndex: 1,
      explain: "ein does not show masculine, so the adjective takes -er.",
    },
    {
      id: "an03",
      type: "fill-blank",
      title: "Übung 3: Das Kind",
      instruction: "Ergänzen Sie die Endung.",
      sentence: "Das klein___ Kind spielt.",
      translation: "The small child is playing.",
      blanks: [{ answers: ["kleine"], hint: "das + adjective" }],
      explain: "After das, the adjective takes -e: das kleine Kind.",
    },
    {
      id: "an04",
      type: "fill-blank",
      title: "Übung 4: Ein Kind",
      instruction: "Ergänzen Sie die Endung.",
      sentence: "Ein klein___ Kind spielt.",
      translation: "A small child is playing.",
      blanks: [{ answers: ["kleines"], hint: "ein + neuter" }],
      explain: "ein does not show neuter, so the adjective takes -es.",
    },
    {
      id: "an05",
      type: "matching",
      title: "Übung 5: Endungen",
      instruction: "Verbinden Sie den Ausdruck mit der richtigen Endung.",
      pairs: [
        ["der gute Mann", "-e"],
        ["ein guter Mann", "-er"],
        ["ein gutes Kind", "-es"],
        ["die guten Kinder", "-en"],
      ],
    },
    {
      id: "an06",
      type: "word-order",
      title: "Übung 6: Der Satz",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Der", "neue", "Computer", "ist", "schnell."],
      translation: "The new computer is fast.",
      explain: "Masculine nominative after der: der neue Computer.",
    },
    {
      id: "an07",
      type: "word-order",
      title: "Übung 7: Der Satz",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Ein", "freundlicher", "Kollege", "hilft", "mir."],
      translation: "A friendly colleague helps me.",
      explain: "ein + masculine nominative adjective: ein freundlicher Kollege.",
    },
    {
      id: "an08",
      type: "listening",
      title: "Übung 8: Hören",
      instruction: "Hören Sie den Satz und wählen Sie die richtige Form.",
      prompt: "Das neue Buch ist interessant.",
      options: ["Das neue Buch", "Das neuer Buch", "Das neuen Buch"],
      correctIndex: 0,
      explain: "Neuter nominative after das: das neue Buch.",
    },
    {
      id: "an09",
      type: "multiple-choice",
      title: "Übung 9: Ohne Artikel",
      instruction: "Wählen Sie die richtige Endung.",
      prompt: "___ Wein ist teuer.",
      options: ["Guter", "Gute", "Gutes"],
      correctIndex: 0,
      explain: "No article, masculine nominative: guter Wein.",
    },
    {
      id: "an10",
      type: "flashcard",
      title: "Übung 10: Endungen lernen",
      instruction: "Sagen Sie den Ausdruck laut, dann drehen Sie die Karte um.",
      items: [
        { front: "der gute Mann", back: "the good man", frontAudio: true },
        { front: "ein guter Mann", back: "a good man", frontAudio: true },
        { front: "das gute Kind", back: "the good child", frontAudio: true },
        { front: "ein gutes Kind", back: "a good child", frontAudio: true },
      ],
    },
  ],
};
