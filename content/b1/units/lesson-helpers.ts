import type { Exercise } from "../../schema";

/** Compact exercise factories for B1 lessons with bilingual feedback built in. */

export function mc(
  id: string,
  title: string,
  instruction: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  explainEn: string,
  explainDe: string,
): Exercise {
  return {
    id,
    type: "multiple-choice",
    title,
    instruction,
    prompt,
    options,
    correctIndex,
    explainEn,
    explainDe,
  };
}

export function fill1(
  id: string,
  title: string,
  instruction: string,
  sentence: string,
  answer: string,
  explainEn: string,
  explainDe: string,
  hint?: string,
  translation?: string,
): Exercise {
  return {
    id,
    type: "fill-blank",
    title,
    instruction,
    sentence,
    translation,
    blanks: [{ answers: [answer], hint }],
    explainEn,
    explainDe,
  };
}

export function wo(
  id: string,
  title: string,
  instruction: string,
  chunks: string[],
  explainEn: string,
  explainDe: string,
  translation?: string,
): Exercise {
  return {
    id,
    type: "word-order",
    title,
    instruction,
    chunks,
    translation,
    explainEn,
    explainDe,
  };
}

export function match(
  id: string,
  title: string,
  instruction: string,
  pairs: [string, string][],
  explainEn?: string,
  explainDe?: string,
): Exercise {
  return {
    id,
    type: "matching",
    title,
    instruction,
    pairs,
    ...(explainEn ? { explainEn } : {}),
    ...(explainDe ? { explainDe } : {}),
  };
}

export function listen(
  id: string,
  title: string,
  instruction: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  explainEn: string,
  explainDe: string,
): Exercise {
  return {
    id,
    type: "listening",
    title,
    instruction,
    prompt,
    options,
    correctIndex,
    explainEn,
    explainDe,
  };
}

export function cards(
  id: string,
  title: string,
  instruction: string,
  items: { front: string; back: string }[],
): Exercise {
  return {
    id,
    type: "flashcard",
    title,
    instruction,
    items: items.map((item) => ({ ...item, frontAudio: true })),
  };
}

export function write(
  id: string,
  title: string,
  instruction: string,
  prompt: string,
  points: string[],
  modelAnswer: string,
  explainEn: string,
  explainDe: string,
  wordCount = "circa 60 Wörter",
): Exercise {
  return {
    id,
    type: "writing",
    title,
    instruction,
    prompt,
    points,
    modelAnswer,
    wordCount,
    explainEn,
    explainDe,
  };
}
