import type {
  ContentSection,
  VocabImportance,
  VocabItem,
  VocabMeta,
} from "@/content/schema";

export const VOCAB_IMPORTANCE_ORDER: readonly VocabImportance[] = [
  "essential",
  "useful",
  "additional",
];

export const VOCAB_IMPORTANCE_COPY: Record<
  VocabImportance,
  { label: string; description: string }
> = {
  essential: {
    label: "Essential",
    description: "Must-know words and phrases for this lesson.",
  },
  useful: {
    label: "Useful",
    description: "Common expressions for everyday conversations.",
  },
  additional: {
    label: "Additional",
    description: "Regional expressions and extra phrases to explore later.",
  },
};

export interface ResolvedVocabItem extends VocabItem {
  importance: VocabImportance;
  article?: string;
  gender?: "Masculine" | "Feminine" | "Neuter";
  example?: string;
  exampleEn?: string;
  pronunciation?: string;
}

const REGIONAL_PATTERN =
  /northern germany|southern germany|austria|switzerland|bavaria|regional|dialect|slang|rare|dated/i;

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/^(der|die|das|ein|eine)\s+/, "")
    .replace(/[.,!?;:]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function collectExamplePairs(sections: ContentSection[]): Array<[string, string]> {
  const pairs: Array<[string, string]> = [];
  for (const section of sections) {
    for (const block of section.blocks) {
      if (block.type === "example" || block.type === "gloss") {
        pairs.push([block.de, block.en]);
      }
    }
  }
  return pairs;
}

function findExample(
  item: VocabItem,
  pairs: Array<[string, string]>,
): { example: string; exampleEn?: string } | null {
  const stem = normalize(item.de.replace(/\.\.\./g, ""));
  if (stem.length >= 2) {
    const direct = pairs.find(([de]) => normalize(de) === stem);
    if (direct) return { example: direct[0], exampleEn: direct[1] };
    const contained = pairs.find(([de]) =>
      de.toLowerCase().includes(item.de.replace(/[.!?…]/g, "").toLowerCase()),
    );
    if (contained) {
      return { example: contained[0], exampleEn: contained[1] };
    }
  }
  const part = (item.part ?? "").toLowerCase();
  const articleMatch = /^(der|die|das)\s+/.exec(item.de);
  if (part.startsWith("noun") && articleMatch && !part.includes("pl.")) {
    const primaryEn = item.en.split(/[,;(]/)[0]?.trim() || item.en;
    return {
      example: `Das ist ${item.de}.`,
      exampleEn: `That is ${primaryEn}.`,
    };
  }
  return null;
}

export function classifyVocabImportance(item: VocabItem): VocabImportance {
  const context = `${item.en} ${item.tip ?? ""}`.toLowerCase();
  if (REGIONAL_PATTERN.test(context)) return "additional";
  const wordCount = item.de
    .replace(/\.\.\./g, "")
    .split(/\s+/)
    .filter(Boolean).length;
  if (item.phrase && wordCount > 6) return "additional";
  const part = (item.part ?? "").toLowerCase();
  if (
    part.startsWith("noun") ||
    part.startsWith("verb") ||
    part.startsWith("adjective") ||
    part.startsWith("adverb") ||
    part.startsWith("interjection") ||
    part.startsWith("numeral") ||
    wordCount <= 2
  ) {
    return "essential";
  }
  return "useful";
}

function articleAndGender(
  item: VocabItem,
): { article?: string; gender?: "Masculine" | "Feminine" | "Neuter" } {
  const match = /^(der|die|das)\s+/.exec(item.de);
  if (!match) return {};
  const article = match[1].toLowerCase();
  const gender =
    article === "der"
      ? "Masculine"
      : article === "die"
        ? "Feminine"
        : "Neuter";
  return { article, gender };
}

export function resolveLessonVocabulary(
  items: VocabItem[],
  metadata: Record<string, VocabMeta> = {},
  sections: ContentSection[] = [],
): ResolvedVocabItem[] {
  const examplePairs = collectExamplePairs(sections);
  return items.map((item) => {
    const meta = metadata[item.id];
    const importance =
      meta?.importance ??
      item.importance ??
      classifyVocabImportance(item);
    const explicitExample = meta?.example ?? item.example;
    const fallbackExample = explicitExample
      ? null
      : findExample(item, examplePairs);
    const example = explicitExample ?? fallbackExample?.example;
    const exampleEn =
      meta?.exampleEn ?? item.exampleEn ?? fallbackExample?.exampleEn;
    const { article, gender } = articleAndGender(item);

    return {
      ...item,
      importance,
      ...(article ? { article } : {}),
      ...(gender ? { gender } : {}),
      ...(example ? { example } : {}),
      ...(exampleEn ? { exampleEn } : {}),
      ...(meta?.pronunciation || item.pronunciation
        ? { pronunciation: meta?.pronunciation ?? item.pronunciation }
        : {}),
    };
  });
}

export function countVocabImportance(
  items: ReadonlyArray<ResolvedVocabItem>,
): Record<VocabImportance, number> {
  const counts: Record<VocabImportance, number> = {
    essential: 0,
    useful: 0,
    additional: 0,
  };
  for (const item of items) counts[item.importance] += 1;
  return counts;
}
