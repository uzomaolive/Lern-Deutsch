import type { ContentSection, Exercise } from "../../../schema";
import { translationForSentence, translationForChunks } from "./translations";

/**
 * Compact factories for authoring complete Goethe A1 exam papers in the
 * authentic format. Each exam paper has four parts:
 *
 *   Hören    Teil 1: 6 x a/b/c short dialogues (heard twice)
 *            Teil 2: 4 x Richtig/Falsch announcements (heard once)
 *            Teil 3: 5 x a/b/c phone messages (heard twice)
 *   Lesen    Teil 1: 5 x Richtig/Falsch on two short texts
 *            Teil 2: 5 x a/b notices and small ads
 *            Teil 3: 5 x Richtig/Falsch public signs
 *   Schreiben Teil 1: form with five missing fields (fill-blank)
 *            Teil 2: short message (~30 words) built from chunks
 *   Sprechen Teil 1: introduce yourself (word order)
 *            Teil 2: ask for and give information (matching)
 *            Teil 3: formulate requests and react (multiple choice)
 */

export function listen(
  n: number,
  question: string,
  prompt: string,
  options: [string, string, string],
  correct: number,
  explain: string,
): Exercise {
  return {
    id: `h${String(n).padStart(2, "0")}`,
    type: "listening",
    title: `Hören, Aufgabe ${n}`,
    instruction: question,
    prompt,
    options: [...options],
    correctIndex: correct,
    explain,
  };
}

export function listenRF(
  n: number,
  prompt: string,
  correct: boolean,
  explain: string,
): Exercise {
  return {
    id: `h${String(n).padStart(2, "0")}`,
    type: "listening",
    title: `Hören, Aufgabe ${n}`,
    instruction: "Richtig oder falsch? Sie hören den Text einmal.",
    prompt,
    options: ["Richtig", "Falsch"],
    correctIndex: correct ? 0 : 1,
    explain,
  };
}

export function readRF(
  n: number,
  statement: string,
  correct: boolean,
  explain: string,
): Exercise {
  return {
    id: `l${String(n).padStart(2, "0")}`,
    type: "multiple-choice",
    title: `Lesen, Aufgabe ${n}`,
    instruction: "Richtig oder falsch? Lesen Sie den Text und kreuzen Sie an.",
    prompt: statement,
    options: ["Richtig", "Falsch"],
    correctIndex: correct ? 0 : 1,
    explain,
  };
}

export function readAB(
  n: number,
  question: string,
  optionA: string,
  optionB: string,
  correct: 0 | 1,
  explain: string,
): Exercise {
  return {
    id: `l${String(n).padStart(2, "0")}`,
    type: "multiple-choice",
    title: `Lesen, Aufgabe ${n}`,
    instruction: question,
    prompt: "Welche Anzeige passt? Kreuzen Sie a oder b an.",
    options: [optionA, optionB],
    correctIndex: correct,
    explain,
  };
}

export function schreibForm(
  n: number,
  sentence: string,
  blanks: { answers: string[]; hint?: string }[],
  hint = "Schreiben Sie die fehlenden Informationen.",
): Exercise {
  return {
    id: `s${String(n).padStart(2, "0")}`,
    type: "fill-blank",
    title: `Schreiben, Aufgabe ${n}`,
    instruction: hint,
    sentence,
    translation: translationForSentence(sentence),
    blanks,
  };
}

export function schreibSatz(
  n: number,
  instruction: string,
  chunks: string[],
  explain: string,
): Exercise {
  return {
    id: `s${String(n).padStart(2, "0")}`,
    type: "word-order",
    title: `Schreiben, Aufgabe ${n}`,
    instruction,
    chunks,
    translation: translationForChunks(chunks),
    explain,
  };
}

export function sprechenSatz(
  n: number,
  teil: number,
  instruction: string,
  chunks: string[],
  explain: string,
): Exercise {
  return {
    id: `sp${String(n).padStart(2, "0")}`,
    type: "word-order",
    title: `Sprechen, Teil ${teil}`,
    instruction,
    chunks,
    translation: translationForChunks(chunks),
    explain,
  };
}

export function sprechenMatch(
  n: number,
  teil: number,
  instruction: string,
  pairs: [string, string][],
): Exercise {
  return {
    id: `sp${String(n).padStart(2, "0")}`,
    type: "matching",
    title: `Sprechen, Teil ${teil}`,
    instruction,
    pairs,
  };
}

export function sprechenChoose(
  n: number,
  teil: number,
  instruction: string,
  prompt: string,
  options: [string, string, string],
  correct: number,
  explain: string,
): Exercise {
  return {
    id: `sp${String(n).padStart(2, "0")}`,
    type: "multiple-choice",
    title: `Sprechen, Teil ${teil}`,
    instruction,
    prompt,
    options: [...options],
    correctIndex: correct,
    explain,
  };
}

/** Sentence building drill, e.g. for letter and message sentences. */
export function bauen(
  n: number,
  instruction: string,
  chunks: string[],
  explain: string,
): Exercise {
  return {
    id: `b${String(n).padStart(2, "0")}`,
    type: "word-order",
    title: `Sätze bauen ${n}`,
    instruction,
    chunks,
    translation: translationForChunks(chunks),
    explain,
  };
}

/** Pairing drill, e.g. formal and informal letter phrases. */
export function zuordnen(
  n: number,
  instruction: string,
  pairs: [string, string][],
): Exercise {
  return {
    id: `z${String(n).padStart(2, "0")}`,
    type: "matching",
    title: `Zuordnen ${n}`,
    instruction,
    pairs,
  };
}

/** Phrase choice for a writing situation. */
export function schreibWahl(
  n: number,
  instruction: string,
  prompt: string,
  options: [string, string, string],
  correct: number,
  explain: string,
): Exercise {
  return {
    id: `s${String(n).padStart(2, "0")}`,
    type: "multiple-choice",
    title: `Wortwahl ${n}`,
    instruction,
    prompt,
    options: [...options],
    correctIndex: correct,
    explain,
  };
}

/** Free writing task with a checklist and a model answer. */
export function schreibFrei(
  n: number,
  prompt: string,
  points: string[],
  modelAnswer: string,
  wordCount = "circa 30 Wörter",
  explain?: string,
): Exercise {
  return {
    id: `w${String(n).padStart(2, "0")}`,
    type: "writing",
    title: `Freies Schreiben ${n}`,
    instruction:
      "Schreiben Sie auf Deutsch. Prüfen Sie danach die Punkte und vergleichen Sie mit der Musterlösung.",
    prompt,
    points,
    modelAnswer,
    wordCount,
    explain,
  };
}

/**
 * Reading section for a complete paper. Teil 1 carries the two short texts
 * that the five true/false statements refer to. Teil 3 carries the five
 * signs or notices in the order of the Auswahl questions.
 */
export function lesenTexte(textA: string, textB: string, signs: string[]): ContentSection[] {
  return [
    {
      heading: "Lesen, Teil 1: Text A und Text B",
      blocks: [
        { type: "paragraph", text: "Lesen Sie die zwei Texte. Beantworten Sie danach die Aufgaben 1 bis 5." },
        { type: "paragraph", text: `Text A: ${textA}` },
        { type: "paragraph", text: `Text B: ${textB}` },
      ],
    },
    {
      heading: "Lesen, Teil 3: Schilder und Hinweise",
      blocks: [
        { type: "paragraph", text: "Lesen Sie die Schilder. Beantworten Sie danach die Aufgaben 11 bis 15." },
        {
          type: "table",
          caption: "Schilder",
          head: ["Schild", "Text"],
          rows: signs.map((sign, index) => [`${index + 1}`, sign]),
        },
      ],
    },
  ];
}

/** Vocabulary cards for writing lessons. */
export function karten(n: number, items: { front: string; back: string }[]): Exercise {
  return {
    id: `f${String(n).padStart(2, "0")}`,
    type: "flashcard",
    title: "Karteikarten",
    instruction: "Sagen Sie das Wort laut, dann drehen Sie die Karte um.",
    items: items.map((item) => ({ ...item, frontAudio: true })),
  };
}