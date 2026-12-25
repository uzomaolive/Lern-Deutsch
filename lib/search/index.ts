import { repository } from "@/content";
import type { LevelId } from "@/content/schema";
import { englishFor } from "@/lib/i18n/headings";

export type SearchFilter = "all" | "lessons" | "vocabulary" | "grammar";
export type SearchResultType = "lesson" | "vocabulary" | "grammar";
export type LevelLabel = "A1" | "A2" | "B1" | "B2";

export interface LessonHeading {
  heading: string;
  headingEn: string | null;
  anchor: string;
}

export interface SearchContext {
  level: LevelId;
  levelLabel: LevelLabel;
  unitId: string;
  unitTitle: string;
  unitTitleEn: string | null;
  lessonId: string;
  lessonTitle: string;
  lessonTitleEn: string | null;
  url: string;
}

interface SearchResultBase {
  id: string;
  type: SearchResultType;
  title: string;
  titleEn: string | null;
  snippet: string;
  url: string;
  level: LevelId;
  levelLabel: LevelLabel;
  unitId: string;
  unitTitle: string;
  unitTitleEn: string | null;
  lessonId: string;
  lessonTitle: string;
  lessonTitleEn: string | null;
}

export interface LessonSearchResult extends SearchResultBase {
  type: "lesson";
  summary: string;
  headings: LessonHeading[];
}

export type VocabularyContext = SearchContext;

export interface VocabularySearchResult extends SearchResultBase {
  type: "vocabulary";
  de: string;
  en: string;
  part?: string;
  plural?: string;
  tip?: string;
  contexts: VocabularyContext[];
}

export interface GrammarSearchResult extends SearchResultBase {
  type: "grammar";
  sectionId?: string;
  sectionAnchor?: string;
}

export type SearchResultItem =
  | LessonSearchResult
  | VocabularySearchResult
  | GrammarSearchResult;

export interface SearchCounts {
  all: number;
  lessons: number;
  vocabulary: number;
  grammar: number;
}

export interface SearchResponse {
  query: string;
  filter: SearchFilter;
  counts: SearchCounts;
  total: number;
  items: SearchResultItem[];
}

export interface LevelSearchStats {
  lessons: number;
  vocabulary: number;
  grammar: number;
}

export interface SearchIndexStats {
  lessons: number;
  vocabulary: number;
  grammar: number;
  total: number;
  rawVocabulary: number;
  duplicateVocabulary: number;
  byLevel: Record<LevelId, LevelSearchStats>;
}

interface IndexedEntry {
  item: SearchResultItem;
  snippetSource: string;
  searchText: string;
}

interface BuiltIndex {
  entries: IndexedEntry[];
  stats: SearchIndexStats;
}

/**
 * Folds case, punctuation, and German umlauts onto one searchable form.
 * Umlauts and their transliterations share a spelling: ü and ue both become
 * ue, ä and ae become ae, ö and oe become oe, and ß and ss become ss.
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFC")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function levelLabelFor(levelId: LevelId): LevelLabel {
  switch (levelId) {
    case "a1":
      return "A1";
    case "a2":
      return "A2";
    case "b1":
      return "B1";
    case "b2":
      return "B2";
  }
}

function lessonUrl(
  levelId: LevelId,
  unitId: string,
  lessonId: string,
): string {
  return `/l/${levelId}/${unitId}/${lessonId}`;
}

function buildIndex(): BuiltIndex {
  const lessonItems: LessonSearchResult[] = [];
  const vocabularyByKey = new Map<string, VocabularySearchResult>();
  const grammarItems: GrammarSearchResult[] = [];
  let rawVocabulary = 0;

  for (const { level, unit, lesson } of repository.readyLessons()) {
    const levelLabel = levelLabelFor(level.id);
    const unitTitleEn = englishFor(unit.title);
    const lessonTitleEn = englishFor(lesson.title);
    const url = lessonUrl(level.id, unit.id, lesson.id);
    const headings: LessonHeading[] = lesson.sections.map(
      (section, index) => ({
        heading: section.heading,
        headingEn: englishFor(section.heading),
        anchor: `section-${index + 1}`,
      }),
    );

    lessonItems.push({
      id: `lesson:${level.id}/${unit.id}/${lesson.id}`,
      type: "lesson",
      title: lesson.title,
      titleEn: lessonTitleEn,
      summary: lesson.summary,
      headings,
      snippet: "",
      url,
      level: level.id,
      levelLabel,
      unitId: unit.id,
      unitTitle: unit.title,
      unitTitleEn,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      lessonTitleEn,
    });

    grammarItems.push({
      id: `grammar:${level.id}/${unit.id}/${lesson.id}:title`,
      type: "grammar",
      title: lesson.title,
      titleEn: lessonTitleEn,
      snippet: "",
      url,
      level: level.id,
      levelLabel,
      unitId: unit.id,
      unitTitle: unit.title,
      unitTitleEn,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      lessonTitleEn,
    });

    for (const heading of headings) {
      grammarItems.push({
        id: `grammar:${level.id}/${unit.id}/${lesson.id}:${heading.anchor}`,
        type: "grammar",
        title: heading.heading,
        titleEn: heading.headingEn,
        snippet: "",
        url: `${url}#${heading.anchor}`,
        level: level.id,
        levelLabel,
        unitId: unit.id,
        unitTitle: unit.title,
        unitTitleEn,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        lessonTitleEn,
        sectionId: heading.anchor,
        sectionAnchor: heading.anchor,
      });
    }

    for (const vocab of lesson.vocab) {
      rawVocabulary += 1;
      const key = `${normalizeSearchText(vocab.de)}|${normalizeSearchText(vocab.en)}`;
      const context: VocabularyContext = {
        level: level.id,
        levelLabel,
        unitId: unit.id,
        unitTitle: unit.title,
        unitTitleEn,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        lessonTitleEn,
        url: `${url}#vocabulary`,
      };

      const existing = vocabularyByKey.get(key);
      if (existing) {
        const alreadyListed = existing.contexts.some(
          (candidate) =>
            candidate.level === context.level &&
            candidate.unitId === context.unitId &&
            candidate.lessonId === context.lessonId,
        );
        if (!alreadyListed) existing.contexts.push(context);
        if (!existing.part && vocab.part) existing.part = vocab.part;
        if (!existing.plural && vocab.plural) existing.plural = vocab.plural;
        if (!existing.tip && vocab.tip) existing.tip = vocab.tip;
        continue;
      }

      vocabularyByKey.set(key, {
        id: `vocabulary:${key}`,
        type: "vocabulary",
        title: vocab.de,
        titleEn: vocab.en,
        de: vocab.de,
        en: vocab.en,
        part: vocab.part,
        plural: vocab.plural,
        tip: vocab.tip,
        contexts: [context],
        snippet: "",
        url: context.url,
        level: level.id,
        levelLabel,
        unitId: unit.id,
        unitTitle: unit.title,
        unitTitleEn,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        lessonTitleEn,
      });
    }
  }

  const entries: IndexedEntry[] = [];

  for (const item of lessonItems) {
    const searchText = normalizeSearchText(
      [
        item.title,
        item.titleEn ?? "",
        item.summary,
        item.unitTitle,
        item.unitTitleEn ?? "",
        item.levelLabel,
        ...item.headings.flatMap((heading) => [
          heading.heading,
          heading.headingEn ?? "",
        ]),
      ].join(" "),
    );
    entries.push({ item, snippetSource: item.summary, searchText });
  }

  for (const item of vocabularyByKey.values()) {
    const contextText = item.contexts
      .flatMap((context) => [
        context.lessonTitle,
        context.lessonTitleEn ?? "",
        context.unitTitle,
        context.unitTitleEn ?? "",
        context.levelLabel,
      ])
      .join(" ");
    const searchText = normalizeSearchText(
      [
        item.de,
        item.en,
        item.part ?? "",
        item.plural ?? "",
        item.tip ?? "",
        contextText,
        item.levelLabel,
      ].join(" "),
    );
    const contextLabel = `${item.levelLabel} ${item.unitTitle}${item.unitTitleEn ? ` (${item.unitTitleEn})` : ""} · ${item.lessonTitle}${item.lessonTitleEn ? ` (${item.lessonTitleEn})` : ""}`;
    const snippetParts = [contextLabel];
    if (item.part) {
      snippetParts.push(
        item.plural ? `${item.part}, plural ${item.plural}` : item.part,
      );
    } else if (item.plural) {
      snippetParts.push(`plural ${item.plural}`);
    }
    if (item.tip) snippetParts.push(item.tip);
    entries.push({
      item,
      snippetSource: snippetParts.join(" · "),
      searchText,
    });
  }

  for (const item of grammarItems) {
    const contextText = [
      item.lessonTitle,
      item.lessonTitleEn ?? "",
      item.unitTitle,
      item.unitTitleEn ?? "",
      item.levelLabel,
    ].join(" ");
    const searchText = normalizeSearchText(
      [item.title, item.titleEn ?? "", contextText].join(" "),
    );
    const snippetSource = `${item.levelLabel} ${item.unitTitle}${item.unitTitleEn ? ` (${item.unitTitleEn})` : ""} · ${item.lessonTitle}${item.lessonTitleEn ? ` (${item.lessonTitleEn})` : ""}`;
    entries.push({ item, snippetSource, searchText });
  }

  const stats: SearchIndexStats = {
    lessons: lessonItems.length,
    vocabulary: vocabularyByKey.size,
    grammar: grammarItems.length,
    total: entries.length,
    rawVocabulary,
    duplicateVocabulary: rawVocabulary - vocabularyByKey.size,
    byLevel: {
      a1: { lessons: 0, vocabulary: 0, grammar: 0 },
      a2: { lessons: 0, vocabulary: 0, grammar: 0 },
      b1: { lessons: 0, vocabulary: 0, grammar: 0 },
      b2: { lessons: 0, vocabulary: 0, grammar: 0 },
    },
  };

  for (const entry of entries) {
    const levelStats = stats.byLevel[entry.item.level];
    if (entry.item.type === "lesson") levelStats.lessons += 1;
    else if (entry.item.type === "vocabulary") levelStats.vocabulary += 1;
    else levelStats.grammar += 1;
  }

  return { entries, stats };
}

const SEARCH_INDEX = buildIndex();

export function searchIndexStats(): SearchIndexStats {
  return {
    ...SEARCH_INDEX.stats,
    byLevel: {
      a1: { ...SEARCH_INDEX.stats.byLevel.a1 },
      a2: { ...SEARCH_INDEX.stats.byLevel.a2 },
      b1: { ...SEARCH_INDEX.stats.byLevel.b1 },
      b2: { ...SEARCH_INDEX.stats.byLevel.b2 },
    },
  };
}

function typePriority(type: SearchResultType): number {
  if (type === "lesson") return 0;
  if (type === "grammar") return 1;
  return 2;
}

function scoreEntry(
  entry: IndexedEntry,
  normalizedQuery: string,
  tokens: string[],
): number | null {
  const { item, searchText } = entry;
  if (!tokens.every((token) => searchText.includes(token))) return null;

  const title = normalizeSearchText(item.title);
  const titleEn = item.titleEn ? normalizeSearchText(item.titleEn) : "";
  const en =
    item.type === "vocabulary" ? normalizeSearchText(item.en) : "";
  let score = 100;

  if (title === normalizedQuery) {
    score =
      item.type === "lesson" ? 1000 : item.type === "vocabulary" ? 940 : 900;
  } else if (item.type === "vocabulary" && en === normalizedQuery) {
    score = 920;
  } else if (titleEn && titleEn === normalizedQuery) {
    score = item.type === "lesson" ? 980 : 880;
  } else if (title.startsWith(normalizedQuery)) {
    score = 700;
  } else if (item.type === "vocabulary" && en.startsWith(normalizedQuery)) {
    score = 660;
  } else if (titleEn && titleEn.startsWith(normalizedQuery)) {
    score = 680;
  } else if (title.includes(normalizedQuery)) {
    score = 600;
  } else if (item.type === "vocabulary" && en.includes(normalizedQuery)) {
    score = 560;
  } else if (titleEn && titleEn.includes(normalizedQuery)) {
    score = 580;
  } else if (searchText.includes(normalizedQuery)) {
    score = 400;
  }

  if (searchText.includes(normalizedQuery)) score += 15;
  const titleWords = title.split(" ");
  if (
    titleWords.length > 0 &&
    tokens.every((token) => titleWords.some((word) => word.startsWith(token)))
  ) {
    score += 40;
  }
  if (titleWords.some((word) => tokens.includes(word))) score += 10;

  return score;
}

function buildSnippet(
  text: string,
  tokens: string[],
  maxLength = 160,
): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (cleaned.length <= maxLength) return cleaned;

  const words = cleaned.split(" ");
  let hitIndex = words.findIndex((word) => {
    const normalized = normalizeSearchText(word);
    return tokens.some((token) => normalized.includes(token));
  });
  if (hitIndex < 0) hitIndex = 0;

  const start = Math.max(0, hitIndex - 4);
  let end = start;
  let length = 0;
  while (end < words.length) {
    const addition = words[end].length + (end > start ? 1 : 0);
    if (length + addition > maxLength) break;
    length += addition;
    end += 1;
  }

  let snippet: string;
  if (end === start) {
    snippet = words[start].slice(0, maxLength);
    end = start + 1;
  } else {
    snippet = words.slice(start, end).join(" ");
  }
  const prefix = start > 0 ? "..." : "";
  const suffix = end < words.length ? "..." : "";
  return `${prefix}${snippet}${suffix}`;
}

export function searchSite(
  query: string,
  filter: SearchFilter = "all",
): SearchResponse {
  const trimmedQuery = query.trim();
  const normalizedQuery = normalizeSearchText(query);
  const activeFilter: SearchFilter =
    filter === "lessons" || filter === "vocabulary" || filter === "grammar"
      ? filter
      : "all";

  if (!normalizedQuery) {
    return {
      query: trimmedQuery,
      filter: activeFilter,
      counts: { all: 0, lessons: 0, vocabulary: 0, grammar: 0 },
      total: 0,
      items: [],
    };
  }

  const tokens = normalizedQuery.split(" ");
  const scored: Array<{ entry: IndexedEntry; score: number }> = [];
  for (const entry of SEARCH_INDEX.entries) {
    const score = scoreEntry(entry, normalizedQuery, tokens);
    if (score !== null) scored.push({ entry, score });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      typePriority(a.entry.item.type) - typePriority(b.entry.item.type) ||
      a.entry.item.title.length - b.entry.item.title.length ||
      a.entry.item.id.localeCompare(b.entry.item.id),
  );

  const counts: SearchCounts = {
    all: scored.length,
    lessons: 0,
    vocabulary: 0,
    grammar: 0,
  };
  for (const { entry } of scored) {
    if (entry.item.type === "lesson") counts.lessons += 1;
    else if (entry.item.type === "vocabulary") counts.vocabulary += 1;
    else counts.grammar += 1;
  }

  const filtered = scored.filter(({ entry }) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "lessons") return entry.item.type === "lesson";
    if (activeFilter === "vocabulary") return entry.item.type === "vocabulary";
    return entry.item.type === "grammar";
  });

  const items: SearchResultItem[] = filtered.map(({ entry }) => ({
    ...entry.item,
    snippet: buildSnippet(entry.snippetSource, tokens),
  }));

  return {
    query: trimmedQuery,
    filter: activeFilter,
    counts,
    total: counts.all,
    items,
  };
}
