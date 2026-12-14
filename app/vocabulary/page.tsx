import type { Metadata } from "next";
import Link from "next/link";
import { vocabularyBatches } from "@/lib/vocabulary/batches";

export const metadata: Metadata = {
  title: "A1 Vocabulary Test",
  description:
    "Practise the Goethe A1 word list in batches of 30 with English to German and German to English multiple choice.",
};

export default function VocabularyPage() {
  const words = vocabularyBatches.reduce(
    (sum, batch) => sum + batch.questions["en-de"].length,
    0,
  );
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">
          Course
        </Link>
        <span aria-hidden="true"> / </span>
        <Link
          href="/resources/word-categories"
          className="hover:text-amber-700"
        >
          Word lists
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Vocabulary test</span>
      </nav>

      <header className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">
          A1 Vocabulary Test
        </h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Test the Goethe A1 word list in batches of 30. Each question gives
          four options, an example sentence where available, and instant
          feedback. Switch between English → German and German → English.
        </p>
        <p className="mt-2 text-sm text-stone-500">
          {vocabularyBatches.length} batches · {words} words · keyboard 1–4
        </p>
        <p className="mt-2 text-sm text-stone-500">
          Also available:{" "}
          <Link href="/vocabulary/a2" className="text-amber-700 hover:underline">
            A2 Vocabulary Test
          </Link>{" "}
          and{" "}
          <Link href="/review" className="text-amber-700 hover:underline">
            smart vocabulary review
          </Link>
          .
        </p>
      </header>

      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
              Start here
            </p>
            <p className="mt-1 text-lg font-semibold text-amber-950">
              Batch 1: {vocabularyBatches[0]?.range}
            </p>
          </div>
          <Link
            href="/vocabulary/1"
            className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            Batch 1 starten
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {vocabularyBatches.map((batch) => (
          <Link
            key={batch.id}
            href={`/vocabulary/${batch.id}`}
            className="rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-stone-900">
                Batch {batch.id}
              </h2>
              <span className="text-xs text-stone-500">
                {batch.questions["en-de"].length} words
              </span>
            </div>
            <p className="mt-1 text-sm text-stone-600">{batch.range}</p>
            <p className="mt-3 text-xs font-medium text-amber-700">
              Test starten →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
