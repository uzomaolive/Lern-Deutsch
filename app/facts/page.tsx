import type { Metadata } from "next";
import Link from "next/link";
import { FactExplorer } from "@/components/facts/FactExplorer";
import { didYouKnowFacts } from "@/content/facts";

export const metadata: Metadata = {
  title: "Did You Know? German Facts",
  description:
    "Bite-sized facts about the German language, Germany, everyday culture, and learning German, with English and German explanations.",
};

export default function FactsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">
          Course
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Did you know?</span>
      </nav>
      <header className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Did you know?
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
          German facts worth remembering
        </h1>
        <p className="mt-2 max-w-3xl text-stone-600">
          {didYouKnowFacts.length} short facts about the German language,
          Germany, everyday culture, and learning German. Each fact is written
          in English and German, with an example sentence to listen to and
          repeat.
        </p>
      </header>
      <div className="mt-6">
        <FactExplorer />
      </div>
    </div>
  );
}
