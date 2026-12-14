import type { Metadata } from "next";
import Link from "next/link";
import { VocabularyReview } from "@/components/vocabulary/VocabularyReview";
import { getVocabularyCatalogue } from "@/lib/vocabulary/catalogue";

export const metadata: Metadata = {
  title: "Vocabulary Review",
  description:
    "Daily vocabulary review with audio, articles, plurals, example sentences, favourites, difficult words, and spaced repetition.",
};

export default function ReviewPage() {
  const words = getVocabularyCatalogue();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">
          Course
        </Link>
        <span aria-hidden="true"> / </span>
        <Link href="/dashboard" className="hover:text-amber-700">
          Dashboard
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Vocabulary review</span>
      </nav>
      <header className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Smart revision
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
          Vocabulary review
        </h1>
        <p className="mt-2 max-w-3xl text-stone-600">
          Review words with spaced repetition. Each card shows the article,
          plural, audio, example sentence, and difficulty. Save favourites,
          mark difficult words, and come back to due cards every day.
        </p>
      </header>
      <div className="mt-6">
        <VocabularyReview words={words} />
      </div>
    </div>
  );
}
