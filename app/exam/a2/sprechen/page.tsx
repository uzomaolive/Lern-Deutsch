import type { Metadata } from "next";
import Link from "next/link";
import { SpeakingExam } from "@/components/exam/SpeakingExam";
import { a2SpeakingExam } from "@/content/practice/exam-a2";

export const metadata: Metadata = {
  title: "Goethe A2 Sprechen üben",
  description:
    "A three-part Goethe A2 speaking simulation with timers, local recording, transcript, and a rubric for task, fluency, vocabulary, and grammar.",
};

export default function A2SpeakingExamPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/exam/a2" className="hover:text-amber-700">
          Prüfungstraining
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Sprechen</span>
      </nav>
      <div className="mt-3">
        <SpeakingExam
          parts={a2SpeakingExam}
          level="a2"
          examLabel="Goethe A2 Sprechen"
          levelLabel="A2"
        />
      </div>
      <p className="mt-6 text-sm text-stone-500">
        Für freies Sprechtraining mit wechselnden Themen:{" "}
        <Link href="/practice" className="text-amber-700 hover:underline">
          Sprechen üben
        </Link>
        .
      </p>
    </div>
  );
}
