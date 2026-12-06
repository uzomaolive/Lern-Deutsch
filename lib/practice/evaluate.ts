import { coreWord, normalizeTranscript } from "./coverage";
import { countWords } from "./timing";
import { commonGrammarIssues } from "@/lib/language/grammar";

/**
 * Local speaking rubric. It scores what a transcript can honestly show:
 * task coverage, fluency as words per minute, vocabulary range, and a short
 * list of common grammar traps. Pronunciation needs a human or an audio
 * model, so the report says so instead of pretending.
 */

const STOPWORDS = new Set([
  "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem",
  "einer", "und", "oder", "aber", "denn", "weil", "dass", "ich", "du", "er",
  "sie", "es", "wir", "ihr", "mich", "dich", "uns", "euch", "mir", "dir",
  "ihm", "ihnen", "mein", "meine", "dein", "deine", "sein", "seine", "ihre",
  "mit", "von", "zu", "zum", "zur", "in", "im", "am", "an", "auf", "für",
  "über", "unter", "vor", "nach", "bei", "aus", "um", "ist", "sind", "bin",
  "bist", "seid", "habe", "hast", "hat", "haben", "habt", "kann", "kannst",
  "können", "muss", "musst", "müssen", "möchte", "möchtest", "möchten",
  "auch", "noch", "nur", "schon", "sehr", "bitte", "hier", "da", "dort",
  "jetzt", "dann", "mal", "so", "wenn", "wie", "was", "wer", "wo", "wann",
  "warum", "ja", "nein", "doch",
]);

const FILLERS = ["äh", "ähm", "hm", "halt", "irgendwie", "also"];

export interface SpeakingCriterion {
  id: "task" | "fluency" | "vocabulary" | "grammar";
  label: string;
  score: number;
  feedback: string;
}

export interface SpeakingEvaluation {
  wordCount: number;
  wordsPerMinute: number;
  coveredItems: string[];
  missedItems: string[];
  criteria: SpeakingCriterion[];
  overall: number;
  strengths: string[];
  improvements: string[];
}

function clamp(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function itemHit(item: string, transcript: string): boolean {
  const normalized = normalizeTranscript(item);
  if (normalized.length === 0) return false;
  if (transcript.includes(normalized)) return true;
  const core = coreWord(item);
  return core.length > 2 && transcript.includes(core);
}

function countSentences(text: string): number {
  return text
    .split(/[.!?]+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0).length;
}

export function evaluateSpeaking(
  transcript: string,
  seconds: number,
  checklist: readonly string[],
): SpeakingEvaluation {
  const normalized = normalizeTranscript(transcript);
  const words = countWords(transcript);
  const minutes = Math.max(seconds, 1) / 60;
  const wpm = Math.round(words / minutes);

  const coveredItems = checklist.filter((item) => itemHit(item, normalized));
  const missedItems = checklist.filter((item) => !coveredItems.includes(item));
  const taskScore =
    checklist.length === 0
      ? 0
      : clamp((coveredItems.length / checklist.length) * 100);

  const fluencyScore = clamp(
    wpm === 0
      ? 0
      : wpm < 50
        ? (wpm / 50) * 100
        : wpm <= 100
          ? 100
          : Math.max(50, 100 - (wpm - 100) * 0.7),
  );

  const wordList = normalized.split(" ").filter(Boolean);
  const content = wordList.filter((word) => word.length >= 4 && !STOPWORDS.has(word));
  const uniqueContent = new Set(content);
  const vocabularyScore = clamp(
    wordList.length === 0
      ? 0
      : (uniqueContent.size / Math.max(1, content.length)) * 140,
  );

  const sentences = countSentences(transcript);
  const fillers = FILLERS.filter((filler) =>
    new RegExp(`\\b${filler}\\b`, "i").test(transcript),
  );
  const issues = commonGrammarIssues(transcript);
  const grammarScore =
    words === 0
      ? 0
      : clamp(
          Math.min(40, sentences * 12) +
            (issues.length === 0 ? 30 : Math.max(0, 30 - issues.length * 10)) -
            fillers.length * 8,
        );

  const criteria: SpeakingCriterion[] = [
    {
      id: "task",
      label: "Aufgabe",
      score: taskScore,
      feedback:
        missedItems.length === 0
          ? "Alle Vorgaben sind vorgekommen."
          : `Noch verwenden: ${missedItems.slice(0, 3).join(", ")}.`,
    },
    {
      id: "fluency",
      label: "Flüssigkeit",
      score: fluencyScore,
      feedback: `${words} Wörter in ${seconds} Sekunden, etwa ${wpm} Wörter pro Minute.`,
    },
    {
      id: "vocabulary",
      label: "Wortschatz",
      score: vocabularyScore,
      feedback: `${uniqueContent.size} verschiedene inhaltliche Wörter.`,
    },
    {
      id: "grammar",
      label: "Grammatik",
      score: grammarScore,
      feedback:
        words === 0
          ? "Noch kein Transkript erkannt. Sprechen Sie mit Mikrofon oder nutzen Sie den Timer."
          : issues.length === 0
            ? fillers.length === 0
              ? "Keine typischen A1-Fehler erkannt."
              : `Füllwörter reduzieren: ${fillers.join(", ")}.`
            : issues[0],
    },
  ];

  const overall = clamp(
    criteria[0].score * 0.35 +
      criteria[1].score * 0.2 +
      criteria[2].score * 0.2 +
      criteria[3].score * 0.25,
  );

  const strengths: string[] = [];
  if (taskScore >= 70) strengths.push("Sie haben die Aufgabe gut abgedeckt.");
  if (wpm >= 60) strengths.push("Ihr Sprechtempo ist angemessen.");
  if (uniqueContent.size >= 15) strengths.push("Sie benutzen einen breiten Wortschatz.");
  if (issues.length === 0 && words > 20) strengths.push("Die Sätze sind überwiegend klar.");

  const improvements: string[] = [];
  if (taskScore < 60) improvements.push("Sprechen Sie mehr Punkte aus der Aufgabenkarte an.");
  if (wpm < 50 && words > 0) improvements.push("Sprechen Sie etwas schneller und in ganzen Sätzen.");
  if (wpm === 0) improvements.push("Nehmen Sie mit dem Mikrofon auf oder sprechen Sie laut mit Timer.");
  if (fillers.length > 0) improvements.push("Ersetzen Sie Füllwörter durch kurze Pausen.");
  if (issues.length > 0) improvements.push(issues[0]);
  if (improvements.length === 0) improvements.push("Wiederholen Sie die Aufgabe und variieren Sie die Sätze.");

  return {
    wordCount: words,
    wordsPerMinute: wpm,
    coveredItems,
    missedItems,
    criteria,
    overall,
    strengths,
    improvements,
  };
}
