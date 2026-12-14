import type { Metadata } from "next";
import Link from "next/link";
import { SearchExperience } from "@/components/search/SearchExperience";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search every A1 and A2 lesson, vocabulary word, and grammar topic with instant results, English glosses, and links to the exact section.",
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">
          Course
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Search</span>
      </nav>

      <header className="mt-4 mb-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Find anything
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
          Search the course
        </h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Look up lessons, vocabulary, and grammar topics across A1 and A2.
          Results update as you type, include English glosses, and link
          straight to the lesson or section you need.
        </p>
      </header>

      <SearchExperience />
    </div>
  );
}
