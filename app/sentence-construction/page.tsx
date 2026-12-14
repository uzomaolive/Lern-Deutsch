import type { Metadata } from "next";
import Link from "next/link";
import { SentenceConstructionLab } from "@/components/sentence/SentenceConstructionLab";

export const metadata: Metadata = {
  title: "Sentence construction",
  description:
    "Learn German sentence construction step by step: word order, Vorfeld inversion, negation, modal and Perfekt brackets, subordinate clauses, questions, imperatives, and a rule-based sentence analyser.",
};

export default function SentenceConstructionPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">
          Course
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Sentence construction</span>
      </nav>

      <header className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Satzbau
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
          German Sentence Construction
        </h1>
        <p className="mt-2 max-w-3xl text-stone-600">
          Learn how German sentences fit together, one step at a time. Start
          with a subject and a verb, then add time, objects, negation, verb
          brackets, and subordinate clauses. Build practice sentences with word
          chips, listen to examples, and test any sentence in the rule-based
          analyser.
        </p>
      </header>

      <div className="mt-8">
        <SentenceConstructionLab />
      </div>
    </div>
  );
}
