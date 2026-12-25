"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import {
  searchIndexStats,
  searchSite,
  type LessonSearchResult,
  type SearchFilter,
  type SearchResultItem,
  type SearchResultType,
} from "@/lib/search";

const FILTERS: Array<{ id: SearchFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "lessons", label: "Lessons" },
  { id: "vocabulary", label: "Vocabulary" },
  { id: "grammar", label: "Grammar" },
];

const SUGGESTIONS = [
  "Satzanalyse",
  "Wettervorhersage",
  "Perfekt",
  "Dativ",
  "Akkusativ",
  "Bewerbung",
  "Kühlschrank",
  "die Übung",
];

const TYPE_LABEL: Record<SearchResultType, string> = {
  lesson: "Lesson",
  vocabulary: "Vocabulary",
  grammar: "Grammar",
};

const TYPE_BADGE: Record<SearchResultType, string> = {
  lesson: "border-amber-300 bg-amber-50 text-amber-900",
  vocabulary: "border-stone-300 bg-stone-100 text-stone-700",
  grammar: "border-amber-500 bg-amber-100 text-amber-950",
};

const LEVEL_BADGE: Record<"A1" | "A2" | "B1" | "B2", string> = {
  A1: "border-amber-300 bg-amber-100 text-amber-950",
  A2: "border-stone-800 bg-stone-800 text-stone-50",
  B1: "border-amber-300 bg-amber-50 text-amber-900",
  B2: "border-stone-300 bg-stone-100 text-stone-700",
};

const PAGE_SIZE = 40;

function LessonFields({ item }: { item: LessonSearchResult }) {
  return (
    <>
      <h3 className="text-lg font-semibold text-stone-900 group-hover:text-amber-800">
        {item.title}
      </h3>
      {item.titleEn ? (
        <p className="mt-0.5 text-sm text-stone-500">{item.titleEn}</p>
      ) : null}
      {item.headings.length > 0 ? (
        <p className="mt-2 text-xs text-stone-500">
          Sections: {item.headings.map((heading) => heading.heading).join(" · ")}
        </p>
      ) : null}
    </>
  );
}

function ResultCard({ item }: { item: SearchResultItem }) {
  return (
    <Link
      href={item.url}
      className="group block rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-500 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${LEVEL_BADGE[item.levelLabel]}`}
        >
          {item.levelLabel}
        </span>
        <span
          className={`rounded-full border px-2 py-0.5 text-xs font-medium ${TYPE_BADGE[item.type]}`}
        >
          {TYPE_LABEL[item.type]}
        </span>
        <span className="text-xs text-stone-500">
          {item.unitTitle}
          {item.unitTitleEn ? ` (${item.unitTitleEn})` : ""}
        </span>
      </div>

      <div className="mt-3">
        {item.type === "lesson" ? <LessonFields item={item} /> : null}
        {item.type === "vocabulary" ? (
          <>
            <h3 className="text-lg font-semibold text-stone-900 group-hover:text-amber-800">
              {item.de}
            </h3>
            <p className="mt-0.5 text-sm text-stone-600">{item.en}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-stone-500">
              {item.part ? (
                <span className="rounded bg-stone-100 px-2 py-0.5">
                  {item.part}
                </span>
              ) : null}
              {item.plural ? (
                <span className="rounded bg-stone-100 px-2 py-0.5">
                  Plural: {item.plural}
                </span>
              ) : null}
              <span>{item.lessonTitle}</span>
              {item.contexts.length > 1 ? (
                <span>
                  Also in {item.contexts.length - 1} more{" "}
                  {item.contexts.length - 1 === 1 ? "lesson" : "lessons"}
                </span>
              ) : null}
            </div>
          </>
        ) : null}
        {item.type === "grammar" ? (
          <>
            <h3 className="text-lg font-semibold text-stone-900 group-hover:text-amber-800">
              {item.title}
            </h3>
            {item.titleEn ? (
              <p className="mt-0.5 text-sm text-stone-500">{item.titleEn}</p>
            ) : null}
          </>
        ) : null}
      </div>

      <p className="mt-2 line-clamp-3 text-sm text-stone-600">{item.snippet}</p>

      <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-amber-700">
        {item.type === "vocabulary"
          ? "View vocabulary"
          : item.type === "grammar" && item.sectionId
            ? "Open section"
            : "Open lesson"}
        <span
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </p>
    </Link>
  );
}

export function SearchExperience() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchFilter>("all");
  const [showState, setShowState] = useState({ key: "", limit: PAGE_SIZE });
  const inputId = useId();
  const hintId = useId();
  const suggestionsId = useId();
  const statusId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const stats = useMemo(() => searchIndexStats(), []);
  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery.length > 0;
  const results = useMemo(() => searchSite(query, filter), [query, filter]);
  const counts = hasQuery
    ? results.counts
    : {
        all: stats.total,
        lessons: stats.lessons,
        vocabulary: stats.vocabulary,
        grammar: stats.grammar,
      };

  const activeFilterLabel =
    FILTERS.find((option) => option.id === filter)?.label ?? "All";
  const listKey = `${filter}|${trimmedQuery}`;
  const visibleLimit =
    showState.key === listKey ? showState.limit : PAGE_SIZE;
  const visibleItems = results.items.slice(0, visibleLimit);

  function clearQuery() {
    setQuery("");
    inputRef.current?.focus();
  }

  function chooseSuggestion(suggestion: string) {
    setQuery(suggestion);
    inputRef.current?.focus();
  }

  function showMore() {
    setShowState({ key: listKey, limit: visibleLimit + PAGE_SIZE });
  }

  return (
    <div>
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-stone-900"
        >
          Search lessons, vocabulary, and grammar
        </label>
        <div className="relative mt-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            id={inputId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Wettervorhersage, Dativ, or die Übung"
            aria-describedby={hintId}
            autoComplete="off"
            className="w-full rounded-xl border border-stone-300 bg-white py-3 pl-11 pr-24 text-base text-stone-900 shadow-sm placeholder:text-stone-400 focus:border-amber-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query ? (
            <button
              type="button"
              onClick={clearQuery}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:border-amber-500 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              Clear
            </button>
          ) : null}
        </div>
        <p id={hintId} className="mt-2 text-sm text-stone-500">
          Search as you type. Umlauts and transliterations match, so{" "}
          <span lang="de">uebung</span> also finds{" "}
          <span lang="de">Übung</span>.
        </p>
      </form>

      <div
        role="group"
        aria-label="Filter results by type"
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        {FILTERS.map((option) => {
          const active = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                active
                  ? "border-amber-500 bg-amber-100 text-amber-950"
                  : "border-stone-300 bg-white text-stone-700 hover:border-amber-500 hover:text-amber-800"
              }`}
            >
              {option.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs tabular-nums ${
                  active
                    ? "bg-amber-200 text-amber-950"
                    : "bg-stone-100 text-stone-600"
                }`}
              >
                {counts[option.id]}
              </span>
            </button>
          );
        })}
      </div>

      {!hasQuery ? (
        <section
          aria-labelledby={suggestionsId}
          className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
        >
          <h2
            id={suggestionsId}
            className="text-lg font-semibold text-stone-900"
          >
            Start with a suggestion
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Search across {stats.lessons} lessons, {stats.vocabulary} vocabulary
            entries, and {stats.grammar} grammar topics from A1 and A2. Pick a
            topic below or type your own German or English word.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => chooseSuggestion(suggestion)}
                className="rounded-full border border-stone-300 bg-stone-50 px-3.5 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:bg-amber-50 hover:text-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                {suggestion}
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-stone-500">
            Every result links straight to the lesson, vocabulary table, or
            section. Try English glosses too, such as &quot;five questions&quot;
            or &quot;weather forecast&quot;.
          </p>
        </section>
      ) : (
        <div className="mt-6">
          <p
            id={statusId}
            role="status"
            aria-live="polite"
            className="text-sm text-stone-600"
          >
            {results.items.length === 0 ? (
              <>
                No{" "}
                {filter === "all"
                  ? ""
                  : `${activeFilterLabel.toLowerCase()} `}
                results for{" "}
                <span className="font-semibold text-stone-900">
                  &ldquo;{trimmedQuery}&rdquo;
                </span>
                .
              </>
            ) : (
              <>
                {results.items.length}{" "}
                {results.items.length === 1 ? "result" : "results"} for{" "}
                <span className="font-semibold text-stone-900">
                  &ldquo;{trimmedQuery}&rdquo;
                </span>
                {filter === "all"
                  ? ""
                  : ` in ${activeFilterLabel.toLowerCase()}`}
                {filter !== "all" && results.counts.all !== results.items.length
                  ? ` of ${results.counts.all} total`
                  : ""}
                .
              </>
            )}
          </p>

          {results.items.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <p className="text-base font-semibold text-stone-900">
                No matches yet
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Check the spelling, try an English gloss, or choose a different
                filter. Umlauts match their transliterations, so{" "}
                <span lang="de">Uebung</span> also finds{" "}
                <span lang="de">Übung</span>.
              </p>
              {filter !== "all" && results.counts.all > 0 ? (
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-950 transition-colors hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                >
                  Show all {results.counts.all} results
                </button>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
                {SUGGESTIONS.slice(0, 4).map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => chooseSuggestion(suggestion)}
                    className="rounded-full border border-stone-300 bg-stone-50 px-3.5 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:bg-amber-50 hover:text-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <ul className="mt-4 space-y-3">
                {visibleItems.map((item) => (
                  <li key={item.id}>
                    <ResultCard item={item} />
                  </li>
                ))}
              </ul>
              {visibleItems.length < results.items.length ? (
                <div className="mt-5 flex flex-col items-center gap-2">
                  <p className="text-sm text-stone-500">
                    Showing {visibleItems.length} of {results.items.length}{" "}
                    results
                  </p>
                  <button
                    type="button"
                    onClick={showMore}
                    className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                  >
                    Show more results
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      )}
    </div>
  );
}
