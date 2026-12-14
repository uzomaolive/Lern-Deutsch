import type { Metadata } from "next";
import Link from "next/link";
import { PlacementTest } from "@/components/placement/PlacementTest";

export const metadata: Metadata = {
  title: "German Placement Test",
  description:
    "Check your German level with a short A1 and A2 placement test covering grammar, vocabulary, and reading, with instant explanations.",
};

export default function PlacementPage() {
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
        <span>Placement test</span>
      </nav>

      <header className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Einstufungstest
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
          German placement test
        </h1>
        <p className="mt-2 max-w-3xl text-stone-600">
          24 questions on A1 and A2 grammar, vocabulary, and short reading
          texts. Answer at your own pace, read the explanation after each
          question, and get a recommendation for where to start in the course.
        </p>
        <div className="mt-4 max-w-3xl rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-semibold">A guide, not an official exam</p>
          <p className="mt-1">
            This placement test is a learning guide for choosing a starting
            point in Lern Deutsch. It is not an official exam and does not
            produce a certificate or a formal level.
          </p>
        </div>
      </header>

      <section id="placement-test" className="mt-8" aria-label="Placement test">
        <PlacementTest />
      </section>
    </div>
  );
}
