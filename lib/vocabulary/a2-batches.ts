import { repository } from "@/content";
import { shuffleWithSeed } from "@/lib/exercises/shuffle";
import type { VocabItem } from "@/content/schema";
import type {
  VocabularyBatch,
  VocabularyDirection,
  VocabularyQuestion,
} from "./batches";

/**
 * Vocabulary test data for A2 course vocabulary. The page groups the words
 * into batches of 30 and builds two multiple-choice sets per batch: English
 * to German and German to English.
 */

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

function a2WordList(): VocabItem[] {
  const level = repository.getLevel("a2");
  if (!level) return [];
  const seen = new Set<string>();
  const words: VocabItem[] = [];
  for (const unit of level.units) {
    if (unit.id === "exam-prep") continue;
    for (const lesson of unit.lessons) {
      if (lesson.status !== "ready") continue;
      for (const item of lesson.vocab) {
        const key = normalize(item.de);
        if (!key || !item.en.trim() || seen.has(key)) continue;
        seen.add(key);
        words.push(item);
      }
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
    `a2-vocab:${direction}:${word.de}`,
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
): VocabularyBatch {
  const first = words[0]?.de ?? "";
  const last = words.at(-1)?.de ?? "";
  return {
    id,
    range: words.length > 0 ? `${first} bis ${last}` : "",
    questions: {
      "en-de": words.map((word) => optionsFor(word, pool, "en-de")),
      "de-en": words.map((word) => optionsFor(word, pool, "de-en")),
    },
  };
}

export function buildA2VocabularyBatches(): VocabularyBatch[] {
  const words = a2WordList();
  const batches: VocabularyBatch[] = [];
  for (let start = 0, id = 1; start < words.length; start += WORDS_PER_BATCH, id++) {
    batches.push(buildBatch(id, words.slice(start, start + WORDS_PER_BATCH), words));
  }
  return batches;
}

export const a2VocabularyBatches = buildA2VocabularyBatches();

export function getA2VocabularyBatch(id: number): VocabularyBatch | undefined {
  return a2VocabularyBatches.find((batch) => batch.id === id);
}
