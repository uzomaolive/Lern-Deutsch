import type { ContentSection, Exercise, Lesson, VocabItem } from "../../../schema";

export interface A2ListenItem {
  question: string;
  text: string;
  options: string[];
  correct: number;
  explain: string;
}

export interface A2ReadItem {
  prompt: string;
  options: string[];
  correct: number;
  explain: string;
}

export interface A2WritingTask {
  prompt: string;
  points: string[];
  modelAnswer: string;
  wordCount?: string;
}

export interface A2SpeakingData {
  wo1: { instruction: string; chunks: string[]; explain: string; translation?: string };
  choice: {
    instruction: string;
    prompt: string;
    options: string[];
    correct: number;
    explain: string;
  };
  match: { instruction: string; pairs: [string, string][] };
  wo2: { instruction: string; chunks: string[]; explain: string; translation?: string };
}

export interface A2ZusatzData {
  listen: A2ListenItem;
  read: A2ReadItem;
  write: A2WritingTask;
  wo: { instruction: string; chunks: string[]; explain: string; translation?: string };
  choice: {
    instruction: string;
    prompt: string;
    options: string[];
    correct: number;
    explain: string;
  };
  fill: {
    instruction: string;
    sentence: string;
    answer: string;
    explain: string;
    hint?: string;
    translation?: string;
  };
}

export interface A2PaperData {
  id: string;
  title: string;
  summary: string;
  texts: {
    textA: string;
    textB: string;
    signs: [string, string, string, string, string];
  };
  listening: A2ListenItem[];
  reading: A2ReadItem[];
  writing: {
    sms: A2WritingTask;
    letter: A2WritingTask;
  };
  speaking: A2SpeakingData;
  zusatz: A2ZusatzData;
}

const examVocab: VocabItem[] = [
  { id: "die-pruefung", de: "die Prüfung", en: "the exam", part: "noun f.", plural: "die Prüfungen", audio: true },
  { id: "die-aufgabe", de: "die Aufgabe", en: "the task", part: "noun f.", plural: "die Aufgaben", audio: true },
  { id: "die-loesung", de: "die Lösung", en: "the solution", part: "noun f.", plural: "die Lösungen", audio: true },
  { id: "die-antwort", de: "die Antwort", en: "the answer", part: "noun f.", plural: "die Antworten", audio: true },
  { id: "der-text", de: "der Text", en: "the text", part: "noun m.", plural: "die Texte", audio: true },
  { id: "das-gespraech", de: "das Gespräch", en: "the conversation", part: "noun n.", plural: "die Gespräche", audio: true },
  { id: "die-meinung", de: "die Meinung", en: "the opinion", part: "noun f.", plural: "die Meinungen", audio: true },
  { id: "der-vorschlag", de: "der Vorschlag", en: "the suggestion", part: "noun m.", plural: "die Vorschläge", audio: true },
  { id: "der-termin", de: "der Termin", en: "the appointment", part: "noun m.", plural: "die Termine", audio: true },
  { id: "der-brief", de: "der Brief", en: "the letter", part: "noun m.", plural: "die Briefe", audio: true },
  { id: "die-nachricht", de: "die Nachricht", en: "the message", part: "noun f.", plural: "die Nachrichten", audio: true },
  { id: "das-beispiel", de: "das Beispiel", en: "the example", part: "noun n.", plural: "die Beispiele", audio: true },
];

function asExercise<T extends { id: string; title: string; instruction: string }>(
  exercise: T,
): Exercise {
  return exercise as unknown as Exercise;
}

function listening(n: number, item: A2ListenItem, extra = false): Exercise {
  return asExercise({
    id: extra ? "x-h1" : `h${String(n).padStart(2, "0")}`,
    type: "listening",
    title: extra ? "Zusatz: Hören" : `Hören, Aufgabe ${n}`,
    instruction: item.question,
    prompt: item.text,
    options: item.options,
    correctIndex: item.correct,
    explain: item.explain,
  });
}

function reading(n: number, item: A2ReadItem): Exercise {
  return asExercise({
    id: `l${String(n).padStart(2, "0")}`,
    type: "multiple-choice",
    title: `Lesen, Aufgabe ${n}`,
    instruction: item.prompt,
    prompt: "Wählen Sie die richtige Antwort.",
    options: item.options,
    correctIndex: item.correct,
    explain: item.explain,
  });
}

function writing(
  id: string,
  title: string,
  instruction: string,
  task: A2WritingTask,
  defaultWordCount: string,
): Exercise {
  return asExercise({
    id,
    type: "writing",
    title,
    instruction,
    prompt: task.prompt,
    points: task.points,
    modelAnswer: task.modelAnswer,
    wordCount: task.wordCount ?? defaultWordCount,
  });
}

function paperSections(texts: A2PaperData["texts"]): ContentSection[] {
  return [
    {
      heading: "So ist die Prüfung aufgebaut",
      blocks: [
        {
          type: "paragraph",
          text: "Die A2-Prüfung hat vier Teile: Hören, Lesen, Schreiben und Sprechen. Bearbeiten Sie alle Aufgaben. Wörterbücher sind nicht erlaubt. Schreiben Sie am Ende Ihre Antworten auf den Antwortbogen.",
        },
        {
          type: "table",
          caption: "Die vier Prüfungsteile",
          head: ["Teil", "Dauer", "Was prüft er?"],
          rows: [
            ["Hören", "circa 30 Min.", "Gespräche, Ansagen, Radiobeiträge"],
            ["Lesen", "circa 30 Min.", "Texte, Anzeigen und Hinweise"],
            ["Schreiben", "circa 30 Min.", "SMS und halbformeller Brief"],
            ["Sprechen", "circa 15 Min.", "sich vorstellen, über ein Thema sprechen, gemeinsam planen"],
          ],
        },
        {
          type: "tip",
          text: "Lesen Sie zuerst die Aufgaben. Hören oder lesen Sie danach den Text. Sie müssen nicht jedes Wort verstehen, um die richtige Antwort zu finden.",
        },
      ],
    },
    {
      heading: "Hören: Anleitung",
      blocks: [
        {
          type: "paragraph",
          text: "Sie hören kurze Gespräche, Ansagen und Nachrichten. Zu jedem Text gibt es eine Aufgabe. Lesen Sie die Aufgabe vor dem Hören und achten Sie auf Namen, Zeiten, Orte und Preise.",
        },
      ],
    },
    {
      heading: "Lesen, Teil 1: Text A",
      blocks: [
        { type: "paragraph", text: "Lesen Sie den Text und beantworten Sie die Aufgaben 1 bis 5." },
        { type: "paragraph", text: `Text A: ${texts.textA}` },
      ],
    },
    {
      heading: "Lesen, Teil 2: Text B",
      blocks: [
        { type: "paragraph", text: "Lesen Sie den Text und beantworten Sie die Aufgaben 6 bis 10." },
        { type: "paragraph", text: `Text B: ${texts.textB}` },
      ],
    },
    {
      heading: "Lesen, Teil 3: Anzeigen und Hinweise",
      blocks: [
        { type: "paragraph", text: "Lesen Sie die Anzeigen und Hinweise. Beantworten Sie danach die Aufgaben 11 bis 15." },
        {
          type: "table",
          caption: "Anzeigen und Hinweise",
          head: ["Nr.", "Text"],
          rows: texts.signs.map((sign, index) => [String(index + 1), sign]),
        },
      ],
    },
    {
      heading: "Schreiben: Anleitung",
      blocks: [
        {
          type: "paragraph",
          text: "Teil 1: Schreiben Sie eine SMS an eine bekannte Person. Teil 2: Schreiben Sie einen halbformellen Brief oder eine E-Mail an eine Organisation. Bearbeiten Sie alle drei Punkte und achten Sie auf Anrede und Gruß.",
        },
      ],
    },
    {
      heading: "Sprechen: Anleitung",
      blocks: [
        {
          type: "paragraph",
          text: "Teil 1: Stellen Sie sich vor und beantworten Sie Fragen. Teil 2: Sprechen Sie über ein Thema und sagen Sie Ihre Meinung. Teil 3: Planen Sie gemeinsam mit Ihrem Partner eine Aktivität.",
        },
      ],
    },
  ];
}

export function buildA2Paper(data: A2PaperData): Lesson {
  const exercises: Exercise[] = [
    ...data.listening.map((item, index) => listening(index + 1, item)),
    ...data.reading.map((item, index) => reading(index + 1, item)),
    writing("w01", "Schreiben, Teil 1: SMS", "Schreiben Sie eine SMS. Decken Sie alle drei Punkte ab.", data.writing.sms, "circa 30 Wörter"),
    writing(
      "w02",
      "Schreiben, Teil 2: Halbformeller Brief",
      "Schreiben Sie einen halbformellen Brief. Decken Sie alle drei Punkte ab.",
      data.writing.letter,
      "circa 60 Wörter",
    ),
    asExercise({
      id: "sp01",
      type: "word-order",
      title: "Sprechen, Teil 1: Über sich sprechen",
      instruction: data.speaking.wo1.instruction,
      chunks: data.speaking.wo1.chunks,
      translation: data.speaking.wo1.translation,
      explain: data.speaking.wo1.explain,
    }),
    asExercise({
      id: "sp02",
      type: "multiple-choice",
      title: "Sprechen, Teil 2: Meinung und Alltag",
      instruction: data.speaking.choice.instruction,
      prompt: data.speaking.choice.prompt,
      options: data.speaking.choice.options,
      correctIndex: data.speaking.choice.correct,
      explain: data.speaking.choice.explain,
    }),
    asExercise({
      id: "sp03",
      type: "matching",
      title: "Sprechen, Teil 2: Redemittel",
      instruction: data.speaking.match.instruction,
      pairs: data.speaking.match.pairs,
    }),
    asExercise({
      id: "sp04",
      type: "word-order",
      title: "Sprechen, Teil 3: Gemeinsam planen",
      instruction: data.speaking.wo2.instruction,
      chunks: data.speaking.wo2.chunks,
      translation: data.speaking.wo2.translation,
      explain: data.speaking.wo2.explain,
    }),
    listening(0, data.zusatz.listen, true),
    asExercise({
      id: "x-r1",
      type: "multiple-choice",
      title: "Zusatz: Lesen",
      instruction: data.zusatz.read.prompt,
      prompt: "Welche Antwort passt?",
      options: data.zusatz.read.options,
      correctIndex: data.zusatz.read.correct,
      explain: data.zusatz.read.explain,
    }),
    writing("x-w1", "Zusatz: Schreiben 1", "Schreiben Sie auf Deutsch und decken Sie alle Punkte ab.", data.zusatz.write, "circa 40 Wörter"),
    asExercise({
      id: "x-s1",
      type: "word-order",
      title: "Zusatz: Sprechen 1",
      instruction: data.zusatz.wo.instruction,
      chunks: data.zusatz.wo.chunks,
      translation: data.zusatz.wo.translation,
      explain: data.zusatz.wo.explain,
    }),
    asExercise({
      id: "x-s2",
      type: "multiple-choice",
      title: "Zusatz: Sprechen 2",
      instruction: data.zusatz.choice.instruction,
      prompt: data.zusatz.choice.prompt,
      options: data.zusatz.choice.options,
      correctIndex: data.zusatz.choice.correct,
      explain: data.zusatz.choice.explain,
    }),
    asExercise({
      id: "x-w2",
      type: "fill-blank",
      title: "Zusatz: Schreiben 2",
      instruction: data.zusatz.fill.instruction,
      sentence: data.zusatz.fill.sentence,
      translation: data.zusatz.fill.translation,
      blanks: [{ answers: [data.zusatz.fill.answer], hint: data.zusatz.fill.hint }],
      explain: data.zusatz.fill.explain,
    }),
  ];

  return {
    id: data.id,
    title: data.title,
    summary: data.summary,
    status: "ready",
    sections: paperSections(data.texts),
    vocab: examVocab,
    exercises,
  };
}
