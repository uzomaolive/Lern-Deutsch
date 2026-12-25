"use client";

import { useMemo, useState } from "react";
import {
  VOCAB_IMPORTANCE_COPY,
  VOCAB_IMPORTANCE_ORDER,
  type ResolvedVocabItem,
} from "@/lib/content/vocabulary";
import type { VocabImportance } from "@/content/schema";
import { VocabularyCard } from "@/components/vocabulary/VocabularyCard";

function matchesQuery(item: ResolvedVocabItem, query: string): boolean {
  if (!query) return true;
  return [
    item.de,
    item.en,
    item.part,
    item.plural,
    item.tip,
    item.example,
    item.exampleEn,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(query);
}

function VocabularyTier({
  importance,
  items,
  showEnglish,
}: {
  importance: VocabImportance;
  items: ResolvedVocabItem[];
  showEnglish: boolean;
}) {
  if (items.length === 0) return null;
  const copy = VOCAB_IMPORTANCE_COPY[importance];
  return (
    <section aria-label={`${copy.label} vocabulary`}>
      <div className="mb-3">
        <h3 className="text-base font-semibold text-stone-900">
          {copy.label}{" "}
          <span className="text-sm font-normal text-stone-500">
            ({items.length})
          </span>
        </h3>
        <p className="mt-0.5 text-sm text-stone-600">{copy.description}</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <VocabularyCard item={item} showEnglish={showEnglish} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LessonVocabulary({ items }: { items: ResolvedVocabItem[] }) {
  const [query, setQuery] = useState("");
  const [showEnglish, setShowEnglish] = useState(true);
  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = useMemo(
    () => items.filter((item) => matchesQuery(item, normalizedQuery)),
    [items, normalizedQuery],
  );
  const byImportance = useMemo(() => {
    const buckets: Record<VocabImportance, ResolvedVocabItem[]> = {
      essential: [],
      useful: [],
      additional: [],
    };
    for (const item of filteredItems) buckets[item.importance].push(item);
    return buckets;
  }, [filteredItems]);

  return (
    <div>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block flex-1">
          <span className="sr-only">Search vocabulary</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search words, translations, or examples"
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          />
        </label>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-xs text-stone-500">
            {filteredItems.length} of {items.length} words
          </span>
          <button
            type="button"
            aria-pressed={showEnglish}
            onClick={() => setShowEnglish((show) => !show)}
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            {showEnglish ? "Hide English" : "Show English"}
          </button>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <p
          role="status"
          className="rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-600"
        >
          No words match &ldquo;{query.trim()}&rdquo;.
        </p>
      ) : (
        <div className="space-y-8">
          {VOCAB_IMPORTANCE_ORDER.filter(
            (importance) => importance !== "additional",
          ).map((importance) => (
            <VocabularyTier
              key={importance}
              importance={importance}
              items={byImportance[importance]}
              showEnglish={showEnglish}
            />
          ))}

          {byImportance.additional.length > 0 ? (
            normalizedQuery ? (
              <VocabularyTier
                importance="additional"
                items={byImportance.additional}
                showEnglish={showEnglish}
              />
            ) : (
              <details className="group rounded-xl border border-stone-200 bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600">
                  <span>
                    Additional vocabulary ({byImportance.additional.length})
                    <span className="mt-0.5 block text-xs font-normal text-stone-500">
                      {VOCAB_IMPORTANCE_COPY.additional.description}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-stone-500 transition-transform group-open:rotate-90"
                  >
                    ▸
                  </span>
                </summary>
                <div className="border-t border-stone-200 p-4">
                  <VocabularyTier
                    importance="additional"
                    items={byImportance.additional}
                    showEnglish={showEnglish}
                  />
                </div>
              </details>
            )
          ) : null}
        </div>
      )}
    </div>
  );
}
