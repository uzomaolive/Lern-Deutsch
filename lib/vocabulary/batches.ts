import { readFileSync } from "node:fs";
import { repository } from "@/content";
import { shuffleWithSeed } from "@/lib/exercises/shuffle";
import type { VocabItem } from "@/content/schema";

/**
 * Vocabulary test data for the A1 word list. The page groups the words into
 * batches of 30 and builds two multiple-choice sets per batch: English to
 * German and German to English.
 */

export type VocabularyDirection = "en-de" | "de-en";

export interface VocabularyQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  answer: string;
  example?: string;
}

export interface VocabularyBatch {
  id: number;
  range: string;
  questions: Record<VocabularyDirection, VocabularyQuestion[]>;
}

interface RawEntry {
  de: string;
  example?: string;
}

const WORDS_PER_BATCH = 30;

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[,;].*$/, "")
    .replace(/^(der|die|das|ein|eine)\s+/, "")
    .replace(/\s*\(.*?\)\s*/g, "")
    .replace(/-$/, "")
    .trim();
}

function exampleMap(): Map<string, string> {
  const raw = JSON.parse(
    readFileSync(
      "content/a1/units/wortschatz/goethe-wortliste-entries.json",
      "utf8",
    ),
  ) as RawEntry[];
  const map = new Map<string, string>();
  for (const entry of raw) {
    if (!entry.example) continue;
    const key = normalize(entry.de);
    const example = entry.example.replace(/\s+/g, " ").trim();
    if (key && example && !map.has(key)) map.set(key, example);
  }
  return map;
}

function wordList(): VocabItem[] {
  const unit = repository.getUnit("a1", "wortschatz");
  if (!unit) return [];
  const seen = new Set<string>();
  const words: VocabItem[] = [];
  for (const lesson of unit.lessons) {
    for (const item of lesson.vocab) {
      const key = normalize(item.de);
      if (!key || !item.en.trim() || seen.has(key)) continue;
      seen.add(key);
      words.push(item);
    }
  }
  return words.sort((a, b) => normalize(a.de).localeCompare(normalize(b.de), "de"));
}

function samePart(a: VocabItem, b: VocabItem): boolean {
  if (!a.part || !b.part) return false;
  return a.part.split(" ")[0] === b.part.split(" ")[0];
}

function optionsFor(
  word: VocabItem,
  pool: VocabItem[],
  direction: VocabularyDirection,
): VocabularyQuestion {
  const correct = direction === "en-de" ? word.de : word.en;
  const candidates = pool
    .filter(
      (candidate) =>
        candidate.de !== word.de &&
        (direction === "en-de" ? candidate.de : candidate.en) !== correct,
    )
    .sort((a, b) => {
      const aPart = samePart(a, word) ? 0 : 1;
      const bPart = samePart(b, word) ? 0 : 1;
      return aPart - bPart;
    });
  const distractors: string[] = [];
  for (const candidate of candidates) {
    const option = direction === "en-de" ? candidate.de : candidate.en;
    if (!option || option === correct || distractors.includes(option)) continue;
    distractors.push(option);
    if (distractors.length === 3) break;
  }
  const { items, order } = shuffleWithSeed(
    [correct, ...distractors],
    `vocab:${direction}:${word.de}`,
  );
  return {
    prompt: direction === "en-de" ? word.en : word.de,
    options: items,
    correctIndex: order.indexOf(0),
    answer: correct,
  };
}

function buildBatch(
  id: number,
  words: VocabItem[],
  pool: VocabItem[],
  examples: Map<string, string>,
): VocabularyBatch {
  const first = words[0]?.de ?? "";
  const last = words.at(-1)?.de ?? "";
  return {
    id,
    range: words.length > 0 ? `${first} – ${last}` : "",
    questions: {
      "en-de": words.map((word) => ({
        ...optionsFor(word, pool, "en-de"),
        example: examples.get(normalize(word.de)),
      })),
      "de-en": words.map((word) => ({
        ...optionsFor(word, pool, "de-en"),
        example: examples.get(normalize(word.de)),
      })),
    },
  };
}

export function buildVocabularyBatches(): VocabularyBatch[] {
  const words = wordList();
  const examples = exampleMap();
  const batches: VocabularyBatch[] = [];
  for (let start = 0, id = 1; start < words.length; start += WORDS_PER_BATCH, id++) {
    batches.push(
      buildBatch(id, words.slice(start, start + WORDS_PER_BATCH), words, examples),
    );
  }
  return batches;
}

export const vocabularyBatches = buildVocabularyBatches();

export function getVocabularyBatch(id: number): VocabularyBatch | undefined {
  return vocabularyBatches.find((batch) => batch.id === id);
}
