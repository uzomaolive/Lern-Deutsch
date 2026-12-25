"use client";

import Link from "next/link";
import { useProgress } from "@/components/progress/ProgressProvider";
import { useMounted } from "@/hooks/useMounted";
import { useVisitedSections } from "@/lib/lessons/section-visits";
import {
  computeLessonSummary,
  type LessonSummaryExercise,
} from "@/lib/lessons/summary";

interface LessonSummaryProps {
  lessonKey: string;
  totalSections: number;
  exerciseItems: LessonSummaryExercise[];
  flashcardKeys: string[];
  nextLesson: { href: string; title: string } | null;
}

export function LessonSummary({
  lessonKey,
  totalSections,
  exerciseItems,
  flashcardKeys,
  nextLesson,
}: LessonSummaryProps) {
  const { state } = useProgress();
  const mounted = useMounted();
  const visitedSections = useVisitedSections(lessonKey);

  if (!mounted) {
    return (
      <section
        id="summary"
        aria-label="Lesson summary"
        className="mt-10 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6"
        aria-busy="true"
      >
        <p className="text-sm text-stone-600">Loading lesson summary…</p>
      </section>
    );
  }

  const summary = computeLessonSummary(
    {
      exerciseItems,
      flashcardKeys,
      visitedSectionIds: visitedSections,
      totalSections,
    },
    state,
  );

  const metrics: Array<{ label: string; value: string; hint?: string }> = [
    {
      label: "Sections viewed",
      value: `${summary.sectionsViewed} / ${summary.sectionsTotal}`,
    },
    {
      label: "Exercises attempted",
      value: `${summary.exercisesAttempted} / ${summary.exercisesTotal}`,
    },
    {
      label: "Exercises correct",
      value: `${summary.exercisesCorrect} / ${summary.exercisesTotal}`,
      hint: "60% or higher",
    },
    {
      label: "Accuracy",
      value: `${summary.accuracyPercent}%`,
      hint: "average best score",
    },
  ];

  if (summary.vocabularyTotal > 0) {
    metrics.push(
      {
        label: "Vocabulary practised",
        value: `${summary.vocabularyPractised} / ${summary.vocabularyTotal}`,
        hint: "lesson flashcards",
      },
      {
        label: "Vocabulary mastered",
        value: `${summary.vocabularyMastered} / ${summary.vocabularyTotal}`,
        hint: "after repeated practice",
      },
    );
  }

  return (
    <section
      id="summary"
      aria-labelledby="lesson-summary-heading"
      className="mt-10 scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-700">
            Lesson summary
          </p>
          <h2
            id="lesson-summary-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-stone-900"
          >
            {summary.completed
              ? "You completed this lesson"
              : "Your progress so far"}
          </h2>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
            summary.completed
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-amber-200 bg-amber-50 text-amber-900"
          }`}
        >
          {summary.completed ? "Lesson complete" : "In progress"}
        </span>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        {summary.completed
          ? "Every exercise reached the completion threshold. Review any weak areas below, then keep the vocabulary fresh with a short review session."
          : "Viewing every section is a good start, but a lesson counts as complete only when each exercise reaches at least 60%. Keep practising until every exercise is done."}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-stone-200 bg-stone-50 p-3"
          >
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
              {metric.label}
            </dt>
            <dd className="mt-1 text-xl font-bold text-stone-900">
              {metric.value}
            </dd>
            {metric.hint ? (
              <dd className="mt-0.5 text-[11px] text-stone-500">
                {metric.hint}
              </dd>
            ) : null}
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 p-4">
          <h3 className="text-sm font-semibold text-stone-900">
            Areas to review
          </h3>
          {summary.weakExercises.length > 0 ? (
            <ul className="mt-2 space-y-2 text-sm text-stone-700">
              {summary.weakExercises.slice(0, 5).map((item) => (
                <li
                  key={item.key}
                  className="flex items-start justify-between gap-3"
                >
                  <span>{item.title}</span>
                  <span className="shrink-0 text-xs font-semibold text-amber-700">
                    {item.best}%
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-stone-600">
              {summary.exercisesAttempted === 0
                ? "Complete a few exercises to see which phrases need more practice."
                : "No weak areas right now. Your best scores are 80% or higher."}
            </p>
          )}
        </div>

        <div className="rounded-xl border border-stone-200 p-4">
          <h3 className="text-sm font-semibold text-stone-900">
            Recommended revision
          </h3>
          <ul className="mt-2 space-y-2 text-sm">
            <li>
              <Link
                href="#lesson-reader"
                className="font-medium text-amber-700 hover:underline"
              >
                Practise the lesson sections again
              </Link>
            </li>
            <li>
              <Link
                href="/review"
                className="font-medium text-amber-700 hover:underline"
              >
                Review due vocabulary
              </Link>
            </li>
            <li>
              <Link
                href="#notes-heading"
                className="font-medium text-amber-700 hover:underline"
              >
                Write a personal note
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {summary.completed && nextLesson ? (
        <div className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Next lesson recommendation
          </p>
          <Link
            href={nextLesson.href}
            className="mt-1 inline-flex items-center gap-2 text-base font-semibold text-emerald-900 hover:underline"
          >
            Continue to {nextLesson.title}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : null}
    </section>
  );
}
