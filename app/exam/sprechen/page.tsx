import type { Metadata } from "next";
import Link from "next/link";
import { SpeakingExam } from "@/components/exam/SpeakingExam";
import { a1SpeakingExam } from "@/content/practice/exam-a1";

export const metadata: Metadata = {
  title: "Goethe A1 Sprechen üben",
  description:
    "A three-part Goethe A1 speaking simulation with timers, local recording, transcript, and a rubric for task, fluency, vocabulary, and grammar.",
};

export default function SpeakingExamPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/exam" className="hover:text-amber-700">
          Prüfungstraining
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Sprechen</span>
      </nav>
      <div className="mt-3">
        <SpeakingExam
          parts={a1SpeakingExam}
          level="a1"
          examLabel="Goethe A1 Sprechen"
          levelLabel="A1"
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
