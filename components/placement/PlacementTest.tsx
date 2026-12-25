"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useProgress } from "@/components/progress/ProgressProvider";
import { useMounted } from "@/hooks/useMounted";
import {
  placementQuestions,
  type PlacementSkill,
} from "@/content/placement";
import type { LevelId } from "@/content/schema";
import {
  A1_FUNDAMENTALS_MIN_PERCENT,
  countPlacementQuestions,
  scorePlacement,
  type PlacementAnswers,
  type PlacementResult,
} from "@/lib/placement/score";

const TOTAL_QUESTIONS = countPlacementQuestions();

const levelLabels: Record<LevelId, string> = {
  a1: "A1",
  a2: "A2",
  b1: "B1",
  b2: "B2",
};

const skillLabels: Record<PlacementSkill, string> = {
  grammar: "Grammar",
  vocabulary: "Vocabulary",
  reading: "Reading",
};

const primaryButtonClass =
  "rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600";

const secondaryButtonClass =
  "rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600";

function recommendationCopy(result: PlacementResult): {
  badge: string;
  title: string;
  body: string;
} {
  if (result.recommendation === "a2") {
    return {
      badge: "Recommendation: A2",
      title: "Start with A2",
      body: "Your A1 foundations are solid and you already handled several A2 questions. Begin with the A2 course and return to A1 lessons whenever you want to review a topic.",
    };
  }
  if (result.a1.percent < A1_FUNDAMENTALS_MIN_PERCENT) {
    return {
      badge: "Recommendation: A1",
      title: "Build your A1 foundations",
      body: "Your A1 score suggests that the basics need more practice. Start with A1, work through the early units, and retake this test when you feel more confident.",
    };
  }
  return {
    badge: "Recommendation: A1",
    title: "Start with A1, then move to A2",
    body: "You have a useful base in A1, but the A2 material is not the best fit yet. Complete the A1 units and review the grammar you missed before moving on.",
  };
}

export function PlacementTest() {
  const { state, setPlacementLevel } = useProgress();
  const mounted = useMounted();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<PlacementAnswers>({});
  const [finished, setFinished] = useState(false);

  const question = placementQuestions[index];
  const answered = selected !== null;
  const progressPercent =
    TOTAL_QUESTIONS > 0
      ? Math.round(((index + (answered ? 1 : 0)) / TOTAL_QUESTIONS) * 100)
      : 0;

  const liveScore = useMemo(
    () =>
      placementQuestions.reduce(
        (count, item) =>
          count + (answers[item.id] === item.correctIndex ? 1 : 0),
        0,
      ),
    [answers],
  );

  const result = useMemo(
    () => (finished ? scorePlacement(answers) : null),
    [answers, finished],
  );

  const choose = useCallback(
    (optionIndex: number) => {
      if (answered || finished) return;
      if (optionIndex < 0 || optionIndex >= question.options.length) return;
      setSelected(optionIndex);
      setAnswers((previous) => ({ ...previous, [question.id]: optionIndex }));
    },
    [answered, finished, question],
  );

  const next = useCallback(() => {
    if (!answered) return;
    if (index + 1 >= TOTAL_QUESTIONS) {
      const placementResult = scorePlacement(answers);
      setFinished(true);
      if (mounted) {
        setPlacementLevel(placementResult.recommendation);
      }
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  }, [answered, answers, index, mounted, setPlacementLevel]);

  const restart = useCallback(() => {
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setFinished(false);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (finished || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (["INPUT", "TEXTAREA", "SELECT", "A"].includes(tag)) return;
      }
      if (["1", "2", "3", "4"].includes(event.key)) {
        choose(Number(event.key) - 1);
      } else if (event.key === "Enter" && answered) {
        event.preventDefault();
        next();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [answered, choose, finished, next]);

  if (finished && result) {
    const copy = recommendationCopy(result);
    const recommendedHref =
      result.recommendation === "a2" ? "/#level-a2" : "/#level-a1";
    const otherHref =
      result.recommendation === "a2" ? "/#level-a1" : "/#level-a2";

    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          {copy.badge}
        </p>
        <h2
          id="placement-result-heading"
          className="mt-1 text-2xl font-bold tracking-tight text-stone-900"
        >
          {copy.title}
        </h2>

        <div role="status" aria-live="polite" className="mt-4">
          <p className="text-4xl font-bold text-stone-900">
            {result.totalPercent}%
          </p>
          <p className="mt-1 text-stone-600">
            {result.totalCorrect} of {result.totalQuestions} questions correct
          </p>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">{copy.body}</p>
        </div>

        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              A1 foundations
            </dt>
            <dd className="mt-1 text-lg font-semibold text-stone-900">
              {result.a1.correct} / {result.a1.total} ({result.a1.percent}%)
            </dd>
          </div>
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              A2 questions
            </dt>
            <dd className="mt-1 text-lg font-semibold text-stone-900">
              {result.a2.correct} / {result.a2.total} ({result.a2.percent}%)
            </dd>
          </div>
        </dl>

        {mounted && state.placementLevel ? (
          <p className="mt-3 text-xs text-stone-500">
            Saved to your progress: {levelLabels[state.placementLevel]}.
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={recommendedHref} className={primaryButtonClass}>
            {result.recommendation === "a2"
              ? "Start A2 course"
              : "Start A1 course"}
          </Link>
          <Link href={otherHref} className={secondaryButtonClass}>
            {result.recommendation === "a2"
              ? "Review A1 course"
              : "Preview A2 course"}
          </Link>
          <Link href="/dashboard" className={secondaryButtonClass}>
            Open dashboard
          </Link>
          <button
            type="button"
            onClick={restart}
            className={secondaryButtonClass}
          >
            Retake test
          </button>
        </div>
      </div>
    );
  }

  const isCorrect = selected === question.correctIndex;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="font-semibold text-stone-900">
            Question {index + 1} of {TOTAL_QUESTIONS}
          </p>
          <p className="text-stone-500">Score: {liveScore}</p>
          {mounted && state.placementLevel ? (
            <p className="text-xs text-stone-500">
              Saved level: {levelLabels[state.placementLevel]}
            </p>
          ) : null}
        </div>
        <div
          role="progressbar"
          aria-label="Placement test progress"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-stone-200"
        >
          <div
            className="h-full rounded-full bg-amber-500 transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <section
        className="rounded-2xl border border-stone-200 bg-white p-6"
        aria-labelledby="placement-question-heading"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-900">
            {levelLabels[question.level]}
          </span>
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
            {skillLabels[question.skill]}
          </span>
        </div>

        <h2
          id="placement-question-heading"
          className="mt-3 whitespace-pre-line text-xl font-semibold leading-relaxed text-stone-900"
        >
          {question.prompt}
        </h2>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {question.options.map((option, optionIndex) => {
            const optionIsCorrect = optionIndex === question.correctIndex;
            const optionIsSelected = optionIndex === selected;
            return (
              <button
                key={option}
                type="button"
                onClick={() => choose(optionIndex)}
                aria-pressed={optionIsSelected}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  !answered
                    ? "border-stone-300 bg-white text-stone-800 hover:border-amber-500 hover:bg-amber-50"
                    : optionIsCorrect
                      ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                      : optionIsSelected
                        ? "border-rose-500 bg-rose-50 text-rose-950"
                        : "border-stone-200 bg-stone-50 text-stone-500"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                    !answered
                      ? "border-stone-300 text-stone-600"
                      : optionIsCorrect
                        ? "border-emerald-500 bg-emerald-600 text-white"
                        : optionIsSelected
                          ? "border-rose-500 bg-rose-600 text-white"
                          : "border-stone-200 text-stone-400"
                  }`}
                >
                  {optionIndex + 1}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        {answered ? (
          <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4">
            <div role="status" aria-live="polite">
              <p
                className={`text-sm font-semibold ${
                  isCorrect ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {isCorrect ? "Richtig!" : "Nicht ganz."}
              </p>
              <p className="mt-1 text-sm text-stone-700">
                Correct answer:{" "}
                <strong className="text-stone-900">
                  {question.options[question.correctIndex]}
                </strong>
              </p>
              <div className="mt-3 space-y-3 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Explanation in English
                  </p>
                  <p className="mt-1 text-stone-700">{question.explanationEn}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Erklärung auf Deutsch
                  </p>
                  <p className="mt-1 text-stone-700">{question.explanationDe}</p>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={next}
              className={`mt-4 ${primaryButtonClass}`}
            >
              {index + 1 >= TOTAL_QUESTIONS
                ? "See recommendation"
                : "Next question"}
            </button>
          </div>
        ) : (
          <p className="mt-4 text-xs text-stone-500">
            Tip: press 1 to 4 on the keyboard to answer.
          </p>
        )}
      </section>
    </div>
  );
}
