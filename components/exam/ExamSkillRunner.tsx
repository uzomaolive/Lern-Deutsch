"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { ContentSection, Exercise, LevelId } from "@/content/schema";
import { repository } from "@/content";
import { useProgress } from "@/components/progress/ProgressProvider";
import { useMounted } from "@/hooks/useMounted";
import { ContentBlocks } from "@/components/lessons/blocks";
import { ExerciseHost } from "@/components/exercises/ExerciseHost";
import { EXERCISE_COMPLETED_THRESHOLD } from "@/lib/progress/scoring";
import { formatCountdown } from "@/lib/practice/timing";

interface ExamSkillRunnerProps {
  title: string;
  skillLabel: string;
  durationMinutes: number;
  sections: ContentSection[];
  exercises: Exercise[];
  unitId: string;
  lessonId: string;
  level?: LevelId;
  backHref?: string;
}

/**
 * A timed, skill-specific slice of a mock paper: reading texts plus the 15
 * Lesen tasks, or the 15 Hören tasks. Progress is recorded under the original
 * exam paper, so the exam hub and the paper itself stay in sync.
 */
export function ExamSkillRunner({
  title,
  skillLabel,
  durationMinutes,
  sections,
  exercises,
  unitId,
  lessonId,
  level = "a1",
  backHref = "/exam",
}: ExamSkillRunnerProps) {
  const { state, recordExercise } = useProgress();
  const mounted = useMounted();
  const [started, setStarted] = useState(false);
  const [remaining, setRemaining] = useState(durationMinutes * 60);

  useEffect(() => {
    if (!started || remaining <= 0) return;
    const id = setTimeout(() => setRemaining((value) => value - 1), 1000);
    return () => clearTimeout(id);
  }, [started, remaining]);

  const keys = useMemo(
    () =>
      exercises.map((exercise) =>
        repository.exerciseKey(level, unitId, lessonId, exercise.id),
      ),
    [exercises, level, unitId, lessonId],
  );

  const done = mounted
    ? keys.filter(
        (key) => (state.exercises[key]?.best ?? 0) >= EXERCISE_COMPLETED_THRESHOLD,
      ).length
    : 0;
  const attemptedScores = mounted
    ? keys
        .map((key) => state.exercises[key]?.best)
        .filter((score): score is number => score !== undefined)
    : [];
  const average =
    attemptedScores.length === 0
      ? 0
      : Math.round(
          attemptedScores.reduce((sum, score) => sum + score, 0) /
            attemptedScores.length,
        );

  if (!started) {
    return (
      <div className="rounded-xl border border-stone-200 bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          {skillLabel} · Prüfungstraining
        </p>
        <h2 className="mt-1 text-xl font-semibold text-stone-900">{title}</h2>
        <p className="mt-2 text-stone-600">
          {exercises.length} Aufgaben, {durationMinutes} Minuten. Die Aufgaben
          geben sofort Feedback. Der Timer läuft wie in der Prüfung.
        </p>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-5 w-full rounded-lg bg-amber-600 px-4 py-3 text-base font-semibold text-stone-950 transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Test starten
        </button>
        <Link
          href={backHref}
          className="mt-3 block text-center text-sm text-stone-500 hover:text-amber-700"
        >
          Zurück zum Prüfungsportal
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="sticky top-0 z-10 rounded-xl border border-stone-200 bg-white/95 p-4 shadow-sm backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
              {skillLabel}
            </p>
            <h2 className="text-lg font-semibold text-stone-900">{title}</h2>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-stone-500">
              {done}/{exercises.length} geschafft
            </span>
            <span className="text-stone-500">Ø {average}%</span>
            <span
              aria-live="polite"
              className={`rounded-lg px-3 py-1 font-semibold tabular-nums ${
                remaining <= 60
                  ? "bg-rose-50 text-rose-700"
                  : "bg-stone-100 text-stone-800"
              }`}
            >
              {formatCountdown(remaining)}
            </span>
          </div>
        </div>
        {remaining <= 0 ? (
          <p className="mt-2 rounded-lg bg-amber-50 p-2 text-xs text-amber-900">
            Die Prüfungszeit ist vorbei. Sie können die Aufgaben weiter
            besprechen.
          </p>
        ) : null}
      </div>

      {sections.map((section) => (
        <section
          key={section.heading}
          className="rounded-xl border border-stone-200 bg-white p-5"
        >
          <h3 className="mb-3 text-lg font-semibold text-stone-900">
            {section.heading}
          </h3>
          <ContentBlocks blocks={section.blocks} />
        </section>
      ))}

      <div className="space-y-4">
        {exercises.map((exercise, index) => {
          const key = keys[index];
          const record = state.exercises[key];
          const savedAnswer = mounted ? record?.answer : undefined;
          return (
            <div
              key={exercise.id}
              className="rounded-xl border border-stone-200 bg-stone-50 p-5"
            >
              <div className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-wide text-stone-500">
                <span>Aufgabe {index + 1}</span>
                {mounted && record ? <span>Best {record.best}%</span> : null}
              </div>
              <ExerciseHost
                key={savedAnswer !== undefined ? `answered:${exercise.id}` : `fresh:${exercise.id}`}
                exercise={exercise}
                exerciseKey={key}
                savedAnswer={savedAnswer}
                onResult={(percent, answer) =>
                  recordExercise(key, percent, answer)
                }
              />
            </div>
          );
        })}
      </div>

      <Link
        href={backHref}
        className="block rounded-lg border border-stone-300 bg-white px-4 py-3 text-center text-sm font-medium text-stone-700 hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
      >
        Zurück zum Prüfungsportal
      </Link>
    </div>
  );
}
