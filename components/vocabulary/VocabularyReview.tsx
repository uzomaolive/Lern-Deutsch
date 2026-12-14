"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { useProgress } from "@/components/progress/ProgressProvider";
import { useMounted } from "@/hooks/useMounted";
import { todayKey } from "@/lib/progress/streak";
import type { CatalogueWord } from "@/lib/vocabulary/catalogue";
import {
  buildReviewQueue,
  isDue,
  vocabularyStats,
  type ReviewMode,
} from "@/lib/vocabulary/review-queue";

interface VocabularyReviewProps {
  words: CatalogueWord[];
}

const MODES: { id: ReviewMode; label: string }[] = [
  { id: "due", label: "Due today" },
  { id: "all", label: "All words" },
  { id: "favorites", label: "Favourites" },
  { id: "difficult", label: "Difficult" },
  { id: "a1", label: "A1" },
  { id: "a2", label: "A2" },
];

function matchesQuery(word: CatalogueWord, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [word.de, word.en, word.article ?? "", word.plural ?? "", word.topic]
    .join(" ")
    .toLowerCase()
    .includes(needle);
}

export function VocabularyReview({ words }: VocabularyReviewProps) {
  const { state, toggleFavorite, toggleDifficult, reviewVocab } = useProgress();
  const mounted = useMounted();
  const day = todayKey();
  const [view, setView] = useState<"review" | "library">("review");
  const [mode, setMode] = useState<ReviewMode>("due");
  const [query, setQuery] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [reviewedKeys, setReviewedKeys] = useState<string[]>([]);

  function resetSession() {
    setRevealed(false);
    setReviewedKeys([]);
  }

  const stats = useMemo(
    () => vocabularyStats(words, state, day),
    [words, state, day],
  );
  const queue = useMemo(() => {
    const base = buildReviewQueue(words, state, mode, day);
    return base.filter((word) => matchesQuery(word, query));
  }, [words, state, mode, day, query]);

  const pending = queue.filter((word) => !reviewedKeys.includes(word.key));
  const active = pending[0] ?? null;
  const libraryAll = useMemo(
    () => words.filter((word) => matchesQuery(word, query)),
    [words, query],
  );
  const libraryWords = libraryAll.slice(0, 200);

  if (!mounted) {
    return (
      <div className="rounded-xl border border-stone-200 bg-white p-6 text-stone-600" aria-busy="true">
        Loading vocabulary…
      </div>
    );
  }

  function rate(rating: "again" | "hard" | "good" | "easy") {
    if (!active) return;
    reviewVocab(active.key, rating);
    setReviewedKeys((keys) => [...keys, active.key]);
    setRevealed(false);
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          ["Total words", stats.total],
          ["Learned", stats.learned],
          ["Due today", stats.due],
          ["Favourites", stats.favorites],
          ["Difficult", stats.difficult],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-stone-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              {label}
            </p>
            <p className="mt-1 text-2xl font-bold text-stone-900">{value}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setView("review")}
          aria-pressed={view === "review"}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            view === "review"
              ? "bg-amber-600 text-stone-950"
              : "border border-stone-300 bg-white text-stone-700 hover:border-amber-500"
          }`}
        >
          Daily review
        </button>
        <button
          type="button"
          onClick={() => setView("library")}
          aria-pressed={view === "library"}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            view === "library"
              ? "bg-amber-600 text-stone-950"
              : "border border-stone-300 bg-white text-stone-700 hover:border-amber-500"
          }`}
        >
          Word bank
        </button>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-4">
        <label htmlFor="vocab-search" className="text-sm font-medium text-stone-700">
          Search the vocabulary
        </label>
        <input
          id="vocab-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            resetSession();
          }}
          placeholder="German or English word, topic…"
          className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setMode(item.id);
                resetSession();
              }}
              aria-pressed={mode === item.id}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                mode === item.id
                  ? "bg-amber-600 text-stone-950"
                  : "border border-stone-300 text-stone-700 hover:border-amber-500"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {view === "review" ? (
        active ? (
          <section className="rounded-2xl border border-stone-200 bg-white p-6" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium uppercase tracking-wide text-stone-500">
              <span>
                {mode === "due" ? "Due review" : "Vocabulary review"} ·{" "}
                {pending.length} remaining
              </span>
              <span>{active.level.toUpperCase()} · {active.difficulty}</span>
            </div>
            <div className="mt-6 text-center">
              <div className="flex items-center justify-center gap-2">
                {active.article ? (
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
                    {active.article}
                  </span>
                ) : null}
                <h2 className="text-3xl font-bold text-stone-900">{active.word}</h2>
                <SpeakButton text={active.de} />
              </div>
              {active.part ? (
                <p className="mt-1 text-xs text-stone-500">{active.part}</p>
              ) : null}
              {!revealed ? (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="mt-6 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-stone-950 hover:bg-amber-500"
                >
                  Show translation and example
                </button>
              ) : (
                <div className="mx-auto mt-6 max-w-xl space-y-3 text-left">
                  <div className="rounded-xl bg-stone-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                      English
                    </p>
                    <p className="mt-1 text-lg font-medium text-stone-900">{active.en}</p>
                    {active.plural ? (
                      <p className="mt-1 text-sm text-stone-600">
                        Plural: <span className="font-medium">{active.plural}</span>
                      </p>
                    ) : null}
                  </div>
                  {active.example ? (
                    <div className="rounded-xl border border-stone-200 p-4">
                      <div className="flex items-start gap-2">
                        <p className="flex-1 text-sm text-stone-800">{active.example}</p>
                        <SpeakButton text={active.example} />
                      </div>
                      {active.exampleEn ? (
                        <p className="mt-1 text-sm italic text-stone-500">{active.exampleEn}</p>
                      ) : null}
                    </div>
                  ) : null}
                  {active.tip ? (
                    <p className="text-sm text-stone-600">Tip: {active.tip}</p>
                  ) : null}
                </div>
              )}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleFavorite(active.key)}
                  aria-pressed={state.favorites.includes(active.key)}
                  className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-700 hover:border-amber-500"
                >
                  {state.favorites.includes(active.key) ? "★ Favourite" : "☆ Save favourite"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleDifficult(active.key)}
                  aria-pressed={state.difficult.includes(active.key)}
                  className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-700 hover:border-amber-500"
                >
                  {state.difficult.includes(active.key) ? "Marked difficult" : "Mark difficult"}
                </button>
              </div>
            </div>
            {revealed ? (
              <div className="mt-6 grid gap-2 sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() => rate("again")}
                  className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-800"
                >
                  Again
                </button>
                <button
                  type="button"
                  onClick={() => rate("hard")}
                  className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900"
                >
                  Hard
                </button>
                <button
                  type="button"
                  onClick={() => rate("good")}
                  className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800"
                >
                  Good
                </button>
                <button
                  type="button"
                  onClick={() => rate("easy")}
                  className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white"
                >
                  Easy
                </button>
              </div>
            ) : null}
            <p className="mt-4 text-center text-xs text-stone-500">
              Reviewed {reviewedKeys.length} card{reviewedKeys.length === 1 ? "" : "s"} in this session.
            </p>
          </section>
        ) : (
          <section className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
            <h2 className="text-xl font-semibold text-stone-900">
              {queue.length === 0 && mode === "due"
                ? "No cards due right now"
                : "Session complete"}
            </h2>
            <p className="mt-2 text-stone-600">
              {mode === "due" && queue.length === 0
                ? "Come back later or choose another filter to keep practising."
                : "You reviewed every card in this queue. Try another filter or word bank."}
            </p>
            <button
              type="button"
              onClick={() => {
                setReviewedKeys([]);
                setRevealed(false);
              }}
              className="mt-4 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500"
            >
              Review again
            </button>
          </section>
        )
      ) : (
        <section className="space-y-3">
          <p className="text-sm text-stone-500">
            Showing {libraryWords.length} of {libraryAll.length} matching words.
          </p>
          {libraryWords.map((word) => (
            <article
              key={word.key}
              className="rounded-xl border border-stone-200 bg-white p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-stone-900">
                      {word.article ? `${word.article} ` : ""}
                      {word.word}
                    </h2>
                    <SpeakButton text={word.de} />
                    <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600">
                      {word.level.toUpperCase()} · {word.part ?? "word"}
                    </span>
                    {!isDue(state, word.key, day) ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-800">
                        scheduled
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-sm text-stone-700">{word.en}</p>
                  {word.plural ? (
                    <p className="text-xs text-stone-500">Plural: {word.plural}</p>
                  ) : null}
                  {word.example ? (
                    <p className="mt-2 text-sm text-stone-600">
                      {word.example}
                      {word.exampleEn ? (
                        <span className="block text-xs italic text-stone-500">
                          {word.exampleEn}
                        </span>
                      ) : null}
                    </p>
                  ) : null}
                  <Link
                    href={`/l/${word.key.split("/").slice(0, 3).join("/")}`}
                    className="mt-2 inline-block text-xs font-medium text-amber-700 hover:underline"
                  >
                    From: {word.lessonTitle}
                  </Link>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(word.key)}
                    aria-pressed={state.favorites.includes(word.key)}
                    aria-label={`Toggle favourite for ${word.de}`}
                    className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-amber-500"
                  >
                    {state.favorites.includes(word.key) ? "★" : "☆"}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleDifficult(word.key)}
                    aria-pressed={state.difficult.includes(word.key)}
                    aria-label={`Mark ${word.de} as difficult`}
                    className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-amber-500"
                  >
                    {state.difficult.includes(word.key) ? "Difficult" : "Mark hard"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
