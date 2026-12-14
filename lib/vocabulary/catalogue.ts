import { readFileSync } from "node:fs";
import { repository } from "@/content";
import type { LevelId, Lesson, VocabItem } from "@/content/schema";

export type WordDifficulty = "easy" | "medium";

export interface CatalogueWord {
  key: string;
  de: string;
  word: string;
  en: string;
  article: string | null;
  plural: string | null;
  part: string | null;
  audio: boolean;
  example: string | null;
  exampleEn: string | null;
  tip: string | null;
  level: LevelId;
  difficulty: WordDifficulty;
  unitId: string;
  unitTitle: string;
  lessonId: string;
  lessonTitle: string;
  topic: string;
}

interface RawExampleEntry {
  de: string;
  example?: string;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[,;.!?].*$/, "")
    .replace(/^(der|die|das|ein|eine)\s+/, "")
    .replace(/\s*\(.*?\)\s*/g, "")
    .trim();
}

function exampleMapFromWordList(): Map<string, string> {
  try {
    const raw = JSON.parse(
      readFileSync(
        "content/a1/units/wortschatz/goethe-wortliste-entries.json",
        "utf8",
      ),
    ) as RawExampleEntry[];
    const map = new Map<string, string>();
    for (const entry of raw) {
      if (!entry.example) continue;
      const key = normalize(entry.de);
      if (key && !map.has(key)) map.set(key, entry.example.replace(/\s+/g, " ").trim());
    }
    return map;
  } catch {
    return new Map();
  }
}

function examplePairsFromLesson(lesson: Lesson): Map<string, string> {
  const map = new Map<string, string>();
  for (const section of lesson.sections) {
    for (const block of section.blocks) {
      if (block.type === "example") {
        map.set(block.de, block.en);
      }
    }
  }
  return map;
}

function findExample(
  item: VocabItem,
  examples: Map<string, string>,
  pairs: Array<[string, string]>,
): { example: string | null; exampleEn: string | null } {
  const direct = examples.get(normalize(item.de));
  if (direct) {
    const en = pairs.find(([de]) => de === direct)?.[1] ?? null;
    return { example: direct, exampleEn: en };
  }
  const stem = normalize(item.de);
  if (stem.length < 3) return { example: null, exampleEn: null };
  for (const [de, en] of pairs) {
    if (de.toLowerCase().includes(stem)) {
      return { example: de, exampleEn: en };
    }
  }
  return { example: null, exampleEn: null };
}

function splitArticle(de: string): { article: string | null; word: string } {
  const match = de.match(/^(der|die|das)\s+(.+)$/i);
  if (!match) return { article: null, word: de };
  return { article: match[1].toLowerCase(), word: match[2] };
}

export function buildVocabularyCatalogue(): CatalogueWord[] {
  const wordListExamples = exampleMapFromWordList();
  const seen = new Set<string>();
  const words: CatalogueWord[] = [];

  for (const levelId of ["a1", "a2"] as const) {
    const level = repository.getLevel(levelId);
    if (!level) continue;
    for (const unit of level.units) {
      if (unit.id === "exam-prep") continue;
      if (
        levelId === "a1" &&
        unit.id !== "wortschatz" &&
        unit.id !== "a1-meisterklasse"
      ) {
        continue;
      }
      for (const lesson of unit.lessons) {
        if (lesson.status !== "ready") continue;
        if (lesson.id === "zahlen-ab-100") continue;
        const pairs = [...examplePairsFromLesson(lesson).entries()];
        for (const item of lesson.vocab) {
          const key = `${levelId}/${unit.id}/${lesson.id}:${item.id}`;
          const dedupeKey = `${normalize(item.de)}|${item.en.toLowerCase()}`;
          if (!normalize(item.de) || seen.has(dedupeKey)) continue;
          seen.add(dedupeKey);
          const { article, word } = splitArticle(item.de);
          const found = findExample(item, wordListExamples, pairs);
          const isPhrase = Boolean(item.phrase) || (item.de.includes(" ") && !article);
          let example = found.example;
          let exampleEn = found.exampleEn;
          const primaryEn = item.en.split(/[,;(]/)[0]?.trim() ?? item.en;
          if (!example && !isPhrase && /^[A-Za-zÄÖÜäöüß-]+$/.test(word)) {
            if (item.part === "numeral") {
              example = `Die Zahl ist ${word}.`;
              exampleEn = `The number is ${primaryEn}.`;
            } else if (item.part === "adjective") {
              example = `Das ist ${word}.`;
              exampleEn = `That is ${primaryEn}.`;
            } else if (item.part?.startsWith("noun") && !item.part.includes("pl.") && article) {
              example = `Das ist ${item.de}.`;
              exampleEn = `That is ${primaryEn}.`;
            }
          }
          words.push({
            key,
            de: item.de,
            word,
            en: item.en,
            article,
            plural: item.plural ?? null,
            part: item.part ?? null,
            audio: item.audio !== false,
            example,
            exampleEn,
            tip: item.tip ?? null,
            level: levelId,
            difficulty: levelId === "a1" && !isPhrase ? "easy" : "medium",
            unitId: unit.id,
            unitTitle: unit.title,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            topic: unit.title,
          });
        }
      }
    }
  }

  return words.sort((a, b) => {
    if (a.level !== b.level) return a.level === "a1" ? -1 : 1;
    return a.de.localeCompare(b.de, "de");
  });
}

let cached: CatalogueWord[] | null = null;

export function getVocabularyCatalogue(): CatalogueWord[] {
  if (!cached) cached = buildVocabularyCatalogue();
  return cached;
}
