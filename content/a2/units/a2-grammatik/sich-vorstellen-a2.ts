import type { Lesson } from "../../../schema";

export const sichVorstellenA2: Lesson = {
  id: "sich-vorstellen-a2",
  title: "Sich vorstellen: A2",
  summary:
    "Introduce yourself in the Goethe A2 speaking exam: personal details, work, family, languages, hobbies, and a short story about your life.",
  status: "ready",
  sections: [
    {
      heading: "A1 oder A2?",
      blocks: [
        {
          type: "paragraph",
          text: "At A1 you give short facts: Ich heiße Anna. Ich komme aus Polen. At A2 you connect the facts and add a little detail: Ich wohne seit zwei Jahren in Berlin und arbeite als Verkäuferin. I am learning German because I want to study here. The examiner wants to hear full sentences and a little story, not a list of words.",
        },
        {
          type: "table",
          caption: "Vom Fakt zur Geschichte",
          head: ["A1", "A2"],
          rows: [
            ["Ich heiße Anna.", "Mein Name ist Anna Weber."],
            ["Ich komme aus Polen.", "Ich komme aus Polen und wohne seit zwei Jahren in Berlin."],
            ["Ich bin Verkäuferin.", "Ich arbeite als Verkäuferin in einem Supermarkt."],
            ["Ich lerne Deutsch.", "Ich lerne Deutsch, weil ich hier studieren möchte."],
          ],
        },
      ],
    },
    {
      heading: "Die sieben Prüfungspunkte",
      blocks: [
        {
          type: "table",
          caption: "Was die Prüfer hören wollen",
          head: ["Punkt", "Frage", "Beispiel"],
          rows: [
            ["Name", "Wie heißen Sie?", "Mein Name ist Anna Weber."],
            ["Alter", "Wie alt sind Sie?", "Ich bin 25 Jahre alt."],
            ["Herkunft", "Woher kommen Sie?", "Ich komme aus Polen."],
            ["Wohnort", "Wo wohnen Sie?", "Ich wohne in Berlin."],
            ["Sprachen", "Welche Sprachen sprechen Sie?", "Ich spreche Polnisch, Englisch und ein bisschen Deutsch."],
            ["Beruf", "Was machen Sie beruflich?", "Ich arbeite als Verkäuferin."],
            ["Hobby", "Was sind Ihre Hobbys?", "In meiner Freizeit lese ich gern und treffe Freunde."],
          ],
        },
      ],
    },
    {
      heading: "Ein kurzer Text über mich",
      blocks: [
        {
          type: "example",
          de: "Mein Name ist Anna Weber. Ich bin 25 Jahre alt und komme aus Polen. Ich wohne seit zwei Jahren in Berlin und arbeite als Verkäuferin. Ich spreche Polnisch, Englisch und ein bisschen Deutsch. In meiner Freizeit lese ich gern und treffe Freunde.",
          en: "My name is Anna Weber. I am 25 years old and come from Poland. I have lived in Berlin for two years and work as a saleswoman. I speak Polish, English and a little German. In my free time I like reading and meeting friends.",
        },
        {
          type: "tip",
          text: "Five sentences are enough for a strong A2 introduction. Add one detail to each fact: since when, where, with whom, or why.",
        },
      ],
    },
    {
      heading: "Nachfragen und Details",
      blocks: [
        {
          type: "table",
          caption: "Nützliche Nachfragen",
          head: ["Frage", "Antwort"],
          rows: [
            ["Seit wann wohnen Sie in Berlin?", "Seit zwei Jahren."],
            ["Wo arbeiten Sie genau?", "In einem Supermarkt im Zentrum."],
            ["Was machen Sie in Ihrer Freizeit?", "Ich gehe oft schwimmen."],
            ["Warum lernen Sie Deutsch?", "Weil ich hier studieren möchte."],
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
            ["Ich bin 25 Jahre.", "Ich bin 25 Jahre alt.", "German needs alt after the age."],
            ["Ich wohne in Berlin seit zwei Jahre.", "Ich wohne seit zwei Jahren in Berlin.", "seit takes the dative and usually comes before the place."],
            ["Ich arbeite wie Verkäuferin.", "Ich arbeite als Verkäuferin.", "Use als for a role or profession."],
            ["Ich komme von Polen.", "Ich komme aus Polen.", "Origin uses aus."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-herkunft", de: "die Herkunft", en: "the origin", part: "noun f.", audio: true },
    { id: "der-wohnort", de: "der Wohnort", en: "the place of residence", part: "noun m.", plural: "die Wohnorte", audio: true },
    { id: "der-beruf", de: "der Beruf", en: "the profession", part: "noun m.", plural: "die Berufe", audio: true },
    { id: "die-sprache", de: "die Sprache", en: "the language", part: "noun f.", plural: "die Sprachen", audio: true },
    { id: "die-freizeit", de: "die Freizeit", en: "the free time", part: "noun f.", audio: true },
    { id: "seit", de: "seit", en: "since, for", part: "preposition", audio: true },
    { id: "als", de: "als", en: "as (a role)", part: "conjunction", audio: true },
    { id: "studieren", de: "studieren", en: "to study at university", part: "verb", audio: true },
    { id: "arbeiten", de: "arbeiten", en: "to work", part: "verb", audio: true },
    { id: "vorstellen", de: "sich vorstellen", en: "to introduce oneself", part: "verb", audio: true },
    { id: "die-erfahrung", de: "die Erfahrung", en: "the experience", part: "noun f.", plural: "die Erfahrungen", audio: true },
    { id: "genau", de: "genau", en: "exactly", part: "adverb", audio: true },
  ],
  exercises: [
    {
      id: "sv01",
      type: "multiple-choice",
      title: "Übung 1: Der Beruf",
      instruction: "Welche Form ist richtig?",
      prompt: "Ich arbeite ___ Verkäuferin.",
      options: ["wie", "als", "für"],
      correctIndex: 1,
      explain: "Use als for a profession or role: als Verkäuferin.",
    },
    {
      id: "sv02",
      type: "fill-blank",
      title: "Übung 2: Die Herkunft",
      instruction: "Ergänzen Sie die Präposition.",
      sentence: "Ich komme ___ Polen.",
      translation: "I come from Poland.",
      blanks: [{ answers: ["aus"], hint: "origin" }],
      explain: "Origin uses aus: aus Polen.",
    },
    {
      id: "sv03",
      type: "fill-blank",
      title: "Übung 3: seit",
      instruction: "Ergänzen Sie die Präposition.",
      sentence: "Ich wohne ___ zwei Jahren in Berlin.",
      translation: "I have lived in Berlin for two years.",
      blanks: [{ answers: ["seit"], hint: "since, for" }],
      explain: "seit + dative: seit zwei Jahren.",
    },
    {
      id: "sv04",
      type: "multiple-choice",
      title: "Übung 4: Das Alter",
      instruction: "Welcher Satz ist richtig?",
      prompt: "Ich bin 25 ___.",
      options: ["Jahre", "Jahre alt", "alt Jahre"],
      correctIndex: 1,
      explain: "Ich bin 25 Jahre alt.",
    },
    {
      id: "sv05",
      type: "matching",
      title: "Übung 5: Fragen und Antworten",
      instruction: "Verbinden Sie die Frage mit der passenden Antwort.",
      pairs: [
        ["Woher kommen Sie?", "Aus Polen."],
        ["Wo wohnen Sie?", "In Berlin."],
        ["Was machen Sie beruflich?", "Ich bin Verkäuferin."],
        ["Was sind Ihre Hobbys?", "Lesen und Schwimmen."],
      ],
    },
    {
      id: "sv06",
      type: "word-order",
      title: "Übung 6: Die Vorstellung",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Ich", "wohne", "seit", "zwei", "Jahren", "in", "Berlin."],
      translation: "I have lived in Berlin for two years.",
      explain: "seit + dative, then the place.",
    },
    {
      id: "sv07",
      type: "listening",
      title: "Übung 7: Hören",
      instruction: "Hören Sie den Satz und wählen Sie die richtige Information.",
      prompt: "Ich arbeite als Verkäuferin in einem Supermarkt.",
      options: ["Sie arbeitet im Supermarkt.", "Sie studiert in Berlin.", "Sie arbeitet im Büro."],
      correctIndex: 0,
      explain: "The sentence says she works as a saleswoman in a supermarket.",
    },
    {
      id: "sv08",
      type: "writing",
      title: "Übung 8: Über mich",
      instruction:
        "Schreiben Sie eine kurze Vorstellung. Prüfen Sie danach die Punkte und vergleichen Sie mit der Musterlösung.",
      prompt:
        "Stellen Sie sich in fünf Sätzen vor: Name, Alter, Herkunft, Wohnort, Beruf oder Studium, Hobby.",
      points: [
        "Nennen Sie Name und Alter.",
        "Nennen Sie Herkunft und Wohnort.",
        "Nennen Sie Beruf oder Studium und ein Hobby.",
      ],
      modelAnswer:
        "Mein Name ist Anna Weber. Ich bin 25 Jahre alt und komme aus Polen. Ich wohne seit zwei Jahren in Berlin. Ich arbeite als Verkäuferin. In meiner Freizeit lese ich gern.",
      wordCount: "circa 35 Wörter",
    },
    {
      id: "sv09",
      type: "multiple-choice",
      title: "Übung 9: Die Nachfrage",
      instruction: "Welche Antwort passt?",
      prompt: "Seit wann wohnen Sie in Berlin?",
      options: ["Seit zwei Jahren.", "In einem Supermarkt.", "Aus Polen."],
      correctIndex: 0,
      explain: "Seit wann asks for a duration: seit zwei Jahren.",
    },
    {
      id: "sv10",
      type: "word-order",
      title: "Übung 10: Der Grund",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Ich", "lerne", "Deutsch,", "weil", "ich", "hier", "studieren", "möchte."],
      translation: "I am learning German because I want to study here.",
      explain: "weil sends the modal verb to the end.",
    },
    {
      id: "sv11",
      type: "flashcard",
      title: "Übung 11: Vorstellung",
      instruction: "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      items: [
        { front: "Ich komme aus Polen.", back: "I come from Poland.", frontAudio: true },
        { front: "Ich wohne seit zwei Jahren in Berlin.", back: "I have lived in Berlin for two years.", frontAudio: true },
        { front: "Ich arbeite als Verkäuferin.", back: "I work as a saleswoman.", frontAudio: true },
        { front: "In meiner Freizeit lese ich gern.", back: "In my free time I like reading.", frontAudio: true },
      ],
    },
  ],
};
