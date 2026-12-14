"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useProgress } from "@/components/progress/ProgressProvider";
import { useMounted } from "@/hooks/useMounted";
import { todayKey } from "@/lib/progress/streak";
import {
  computeDashboardMetrics,
  type DashboardLevel,
} from "@/lib/dashboard/metrics";

interface DashboardViewProps {
  levels: DashboardLevel[];
}

function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2.5 w-full overflow-hidden rounded-full bg-stone-200"
    >
      <div className="h-full rounded-full bg-amber-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export function DashboardView({ levels }: DashboardViewProps) {
  const { state, setDailyGoal } = useProgress();
  const mounted = useMounted();
  const today = todayKey();
  const metrics = useMemo(
    () => computeDashboardMetrics(levels, state, today),
    [levels, state, today],
  );

  const lessonLookup = useMemo(() => {
    const map = new Map<string, { title: string; href: string }>();
    for (const level of levels) {
      for (const unit of level.units) {
        for (const lesson of unit.lessons) {
          map.set(lesson.key, {
            title: lesson.title,
            href: `/l/${level.id}/${unit.id}/${lesson.id}`,
          });
        }
      }
    }
    return map;
  }, [levels]);

  if (!mounted) {
    return (
      <div className="rounded-xl border border-stone-200 bg-white p-6 text-stone-600" aria-busy="true">
        Loading dashboard…
      </div>
    );
  }

  const notes = Object.entries(state.notes);

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-amber-200 bg-amber-50 p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
              Your learning dashboard
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-amber-950">
              Keep the streak alive
            </h1>
            <p className="mt-2 max-w-2xl text-amber-900">
              Track lessons, vocabulary, reviews, and weak topics. Your progress
              stays on this device.
            </p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold text-amber-950">{metrics.streak}</p>
            <p className="text-xs font-medium uppercase tracking-wide text-amber-700">
              Day streak
            </p>
          </div>
        </div>
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-amber-950">
            <span>
              Today: {metrics.todayExercises} exercises, {metrics.todayReviews} reviews
            </span>
            <span>{metrics.dailyPercent}% of daily goal</span>
          </div>
          <div className="mt-2">
            <ProgressBar value={metrics.dailyPercent} label="Daily goal progress" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-amber-950">
            <span>Daily goal:</span>
            {[10, 20, 30, 50].map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => setDailyGoal(goal)}
                aria-pressed={metrics.dailyGoal === goal}
                className={`rounded-full px-2.5 py-1 font-medium ${
                  metrics.dailyGoal === goal
                    ? "bg-amber-600 text-stone-950"
                    : "border border-amber-300 bg-white text-amber-900"
                }`}
              >
                {goal}
              </button>
            ))}
          </div>
        </div>
      </section>

      {metrics.placementLevel ? (
        <section className="rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-700">
          Placement recommendation:{" "}
          <Link
            href={`/#level-${metrics.placementLevel}`}
            className="font-semibold text-amber-700 hover:underline"
          >
            start with {metrics.placementLevel.toUpperCase()}
          </Link>{" "}
          or{" "}
          <Link href="/placement" className="text-amber-700 hover:underline">
            retake the placement test
          </Link>
          .
        </section>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2">
        {levels.map((level) => {
          const summary = metrics.levels[level.id];
          return (
            <div key={level.id} className="rounded-xl border border-stone-200 bg-white p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-xl font-semibold text-stone-900">
                  {level.title} completion
                </h2>
                <span className="text-2xl font-bold text-amber-700">
                  {summary.percent}%
                </span>
              </div>
              <div className="mt-3">
                <ProgressBar value={summary.percent} label={`${level.title} completion`} />
              </div>
              <p className="mt-2 text-sm text-stone-600">
                {summary.completed} of {summary.total} lessons completed · {summary.remaining} remaining
              </p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Lessons completed", metrics.lessonsCompleted],
          ["Lessons remaining", metrics.lessonsRemaining],
          ["Vocabulary learned", metrics.vocabularyLearned],
          ["Grammar topics mastered", metrics.grammarMastered],
          ["Quiz performance", `${metrics.quizPerformance}%`],
          ["Average exercise score", `${metrics.averageExerciseScore}%`],
          ["Reviewed cards", metrics.reviewedCards],
          ["Cards due", metrics.reviewDue],
          ["Favourites", metrics.favoritesCount],
          ["Difficult words", metrics.difficultCount],
          ["Personal notes", metrics.notesCount],
          ["Placement level", metrics.placementLevel?.toUpperCase() ?? "Not taken"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-stone-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              {label}
            </p>
            <p className="mt-1 text-2xl font-bold text-stone-900">{value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-semibold text-stone-900">Weakest topics</h2>
            <Link href="/review" className="text-xs font-medium text-amber-700 hover:underline">
              Review words
            </Link>
          </div>
          {metrics.weakestUnits.length === 0 ? (
            <p className="mt-2 text-sm text-stone-600">
              Complete a few exercises to see which topics need more practice.
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {metrics.weakestUnits.map((unit) => (
                <li key={`${unit.level}-${unit.unitId}`}>
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <Link href={unit.href} className="font-medium text-stone-800 hover:text-amber-700">
                      {unit.level.toUpperCase()} · {unit.title}
                    </Link>
                    <span className="text-stone-500">{unit.percent}%</span>
                  </div>
                  <div className="mt-1">
                    <ProgressBar value={unit.percent} label={`${unit.title} score`} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-stone-900">Personal notes</h2>
          {notes.length === 0 ? (
            <p className="mt-2 text-sm text-stone-600">
              Open a lesson and add a note at the bottom. It will appear here.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {notes.slice(0, 5).map(([key, note]) => {
                const lesson = lessonLookup.get(key);
                return (
                  <li key={key} className="rounded-lg bg-stone-50 p-3 text-sm">
                    {lesson ? (
                      <Link href={lesson.href} className="font-medium text-amber-700 hover:underline">
                        {lesson.title}
                      </Link>
                    ) : (
                      <p className="font-medium text-stone-800">{key}</p>
                    )}
                    <p className="mt-1 whitespace-pre-wrap text-stone-700">{note}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-stone-900">Quick links</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            ["/placement", "Placement test"],
            ["/review", "Vocabulary review"],
            ["/survival", "Survival phrases"],
            ["/sentence-construction", "Sentence construction"],
            ["/search", "Search"],
            ["/facts", "Did you know facts"],
            ["/exam", "A1 exam"],
            ["/exam/a2", "A2 exam"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:border-amber-500"
            >
              {label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
