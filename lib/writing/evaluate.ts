import type { WritingExercise } from "@/content/schema";
import { commonGrammarIssues } from "@/lib/language/grammar";

/**
 * Local writing feedback for the A1 and A2 writing tasks. It is a rubric,
 * not an examiner: it checks length, greeting and closing, the content
 * points, and a short list of common grammar traps. The learner still
 * compares with the model answer.
 */

const STOPWORDS = new Set([
  "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem",
  "einer", "eines", "und", "oder", "aber", "denn", "weil", "dass", "ich",
  "du", "er", "sie", "es", "wir", "ihr", "mich", "dich", "uns", "euch",
  "mir", "dir", "ihm", "ihnen", "mein", "meine", "meinen", "meinem", "meiner",
  "dein", "deine", "deinen", "deinem", "deiner", "sein", "seine", "seinen",
  "seinem", "seiner", "ihre", "ihren", "ihrem", "ihrer", "unser", "unsere",
  "mit", "von", "zu", "zum", "zur", "in", "im", "am", "an", "auf", "für",
  "über", "unter", "vor", "nach", "bei", "aus", "um", "ist", "sind", "bin",
  "bist", "seid", "habe", "hast", "hat", "haben", "habt", "werde", "wirst",
  "wird", "werden", "werdet", "kann", "kannst", "können", "muss", "musst",
  "müssen", "möchte", "möchtest", "möchten", "soll", "sollst", "sollen",
  "darf", "darfst", "dürfen", "will", "wollst", "wollen", "auch", "noch",
  "nur", "schon", "sehr", "bitte", "danke", "hier", "da", "dort", "jetzt",
  "dann", "mal", "so", "wenn", "wie", "was", "wer", "wo", "wann", "warum",
  "sagen", "nennen", "fragen", "schreiben", "geben", "bringen", "sich",
]);

const CONNECTORS = [
  "und", "oder", "aber", "denn", "weil", "dann", "danach", "deshalb",
  "trotzdem", "zuerst", "zum schluss",
];

const GREETING_RE = /^(liebe|lieber|sehr geehrte|hallo|guten tag)/i;
const CLOSING_RE = /(viele grüße|liebe grüße|herzliche grüße|freundliche grüße|mit freundlichen grüßen|bis bald)/i;

export interface WritingCriterion {
  id: "task" | "length" | "structure" | "language";
  label: string;
  score: number;
  feedback: string;
}

export interface WritingEvaluation {
  wordCount: number;
  targetWords: number;
  coveredPoints: number[];
  missingPoints: number[];
  issues: string[];
  criteria: WritingCriterion[];
  overall: number;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:„"“”()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function contentWords(text: string): string[] {
  return normalize(text)
    .split(" ")
    .filter((word) => word.length >= 4 && !STOPWORDS.has(word));
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}

function countSentences(text: string): number {
  return text
    .split(/[.!?]+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0).length;
}

function targetWordCount(exercise: WritingExercise): number {
  const match = exercise.wordCount?.match(/(\d+)/);
  return match ? Number(match[1]) : 30;
}

function clamp(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

/**
 * Content-point cues for the ideas A1 and A2 prompts usually ask for. The
 * point text is an instruction ("Nennen Sie den Grund"), so the learner
 * often expresses the idea with different words. These cues keep the
 * checklist useful instead of demanding the instruction's exact nouns.
 */
function pointMatches(point: string, normalized: string): boolean {
  const text = point.toLowerCase();
  if (text.includes("grund")) {
    if (/\b(weil|denn|muss|krank|arbeit|termin|keine zeit|verhindert)\b/.test(normalized)) {
      return true;
    }
  }
  if (text.includes("datum") || text.includes("wann")) {
    if (/\b(am|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|\d{1,2}\.)\b/.test(normalized)) {
      return true;
    }
  }
  if (text.includes("uhrzeit")) {
    if (/\b(um\s+\d|uhr|halb|viertel)\b/.test(normalized)) return true;
  }
  if (text.includes("entschuldig")) {
    if (/\b(leider|entschuldigung|tut mir leid)\b/.test(normalized)) return true;
  }
  if (text.includes("frage") || text.includes("fragen")) {
    if (normalized.includes("?")) return true;
  }
  if (text.includes("anrede") || text.includes("begrüßung")) {
    if (GREETING_RE.test(normalized)) return true;
  }
  if (text.includes("gruß") || text.includes("verabschied")) {
    if (CLOSING_RE.test(normalized)) return true;
  }
  if (text.includes("meinung")) {
    if (/\b(ich finde|meiner meinung|ich denke|ich glaube|finde ich)\b/.test(normalized)) {
      return true;
    }
  }
  if (text.includes("vorteil") || text.includes("nachteil")) {
    if (/\b(vorteil|nachteil|positiv|negativ|praktisch|günstig|teuer|zeit)\b/.test(normalized)) {
      return true;
    }
  }
  if (text.includes("vorschlag") || text.includes("alternativ")) {
    if (/\b(wie wäre|wir könnten|wollen wir|vorschlag|stattdessen|vielleicht)\b/.test(normalized)) {
      return true;
    }
  }
  if (text.includes("erfahrung")) {
    if (/\b(erfahrung|früher|einmal|letztes jahr|schon mal)\b/.test(normalized)) return true;
  }
  return false;
}

function grammarIssues(text: string): string[] {
  const issues = commonGrammarIssues(text);
  if (text.includes("  ")) {
    issues.push("Doppelte Leerzeichen entfernen.");
  }
  return issues;
}

export function evaluateWriting(
  text: string,
  exercise: WritingExercise,
): WritingEvaluation {
  const words = countWords(text);
  const target = targetWordCount(exercise);
  const normalized = normalize(text);
  const modelWords = [...new Set(contentWords(exercise.modelAnswer))];
  const overlap =
    modelWords.length === 0
      ? 0
      : modelWords.filter((word) => normalized.includes(word)).length / modelWords.length;

  const coveredPoints: number[] = [];
  const missingPoints: number[] = [];
  exercise.points.forEach((point, index) => {
    const keywords = [...new Set(contentWords(point))];
    const hit =
      pointMatches(point, normalized) ||
      (keywords.length > 0 &&
        keywords.some((keyword) => normalized.includes(keyword)));
    if (hit) coveredPoints.push(index);
    else missingPoints.push(index);
  });

  const pointScore =
    exercise.points.length === 0
      ? 0
      : (coveredPoints.length / exercise.points.length) * 100;
  const taskScore = clamp(pointScore * 0.7 + overlap * 100 * 0.3);

  const lengthRatio = target > 0 ? words / target : 1;
  const lengthScore = clamp(
    lengthRatio < 0.5
      ? lengthRatio * 120
      : lengthRatio > 1.5
        ? 100 - (lengthRatio - 1.5) * 80
        : 100,
  );

  const hasGreeting = GREETING_RE.test(text.trim());
  const hasClosing = CLOSING_RE.test(text);
  const sentences = countSentences(text);
  const structureScore = clamp(
    (hasGreeting ? 30 : 0) + (hasClosing ? 30 : 0) + Math.min(40, sentences * 10),
  );

  const usedConnectors = CONNECTORS.filter((connector) =>
    normalized.includes(connector),
  );
  const issues = grammarIssues(text);
  const languageScore = clamp(
    (usedConnectors.length > 0 ? 40 : 0) +
      Math.min(30, sentences * 8) +
      (issues.length === 0 ? 30 : Math.max(0, 30 - issues.length * 10)),
  );

  const criteria: WritingCriterion[] = [
    {
      id: "task",
      label: "Aufgabe",
      score: taskScore,
      feedback:
        missingPoints.length === 0
          ? "Alle Inhaltspunkte sind erkennbar."
          : `Prüfen Sie noch Punkt ${missingPoints.map((index) => index + 1).join(", ")}.`,
    },
    {
      id: "length",
      label: "Umfang",
      score: lengthScore,
      feedback:
        words === 0
          ? "Schreiben Sie einen Text."
          : `${words} Wörter, Ziel sind etwa ${target}.`,
    },
    {
      id: "structure",
      label: "Struktur",
      score: structureScore,
      feedback:
        hasGreeting && hasClosing
          ? "Anrede und Gruß sind da."
          : "Ergänzen Sie Anrede und Gruß.",
    },
    {
      id: "language",
      label: "Sprache",
      score: languageScore,
      feedback:
        issues.length > 0
          ? issues[0]
          : usedConnectors.length === 0
            ? "Verbinden Sie Sätze mit und, aber, denn oder weil."
            : "Keine typischen Fehler erkannt.",
    },
  ];

  const overall = clamp(
    criteria[0].score * 0.35 +
      criteria[1].score * 0.15 +
      criteria[2].score * 0.25 +
      criteria[3].score * 0.25,
  );

  return {
    wordCount: words,
    targetWords: target,
    coveredPoints,
    missingPoints,
    issues,
    criteria,
    overall,
  };
}
