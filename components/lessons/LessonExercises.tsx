"use client";

import { useState } from "react";
import Link from "next/link";
import { ExerciseHost } from "@/components/exercises/ExerciseHost";
import { Stars } from "@/components/exercises/feedback";
import { useProgress } from "@/components/progress/ProgressProvider";
import { isLessonCompleted } from "@/lib/progress/reducer";
import { starsForScore } from "@/lib/progress/scoring";
import { useMounted } from "@/hooks/useMounted";
import { repository } from "@/content";
import type { Exercise, LessonStatus, LevelId } from "@/content/schema";

export interface NextLesson {
  href: string;
  title: string;
}

const PRACTICE_SET_SIZE = 8;

function buildPracticeSets(
  exercises: Exercise[],
): Array<Array<{ exercise: Exercise; index: number }>> {
  const sets: Array<Array<{ exercise: Exercise; index: number }>> = [];
  for (let start = 0; start < exercises.length; start += PRACTICE_SET_SIZE) {
    sets.push(
      exercises.slice(start, start + PRACTICE_SET_SIZE).map((exercise, offset) => ({
        exercise,
        index: start + offset,
      })),
    );
  }
  return sets;
}

interface LessonExercisesProps {
  levelId: LevelId;
  unitId: string;
  lessonId: string;
  exercises: Exercise[];
  nextLesson: NextLesson | null;
  lessonStatus: LessonStatus;
}

export function LessonExercises({
  levelId,
  unitId,
  lessonId,
  exercises,
  nextLesson,
  lessonStatus,
}: LessonExercisesProps) {
  const { state, recordExercise, recordFlashcard } = useProgress();
  const mounted = useMounted();
  const [activeSet, setActiveSet] = useState(0);

  const keys = exercises.map((exercise) =>
    repository.exerciseKey(levelId, unitId, lessonId, exercise.id),
  );
  const completed = isLessonCompleted(state, keys);
  const practiceSets = buildPracticeSets(exercises);
  const safeSetIndex = Math.min(activeSet, Math.max(0, practiceSets.length - 1));
  const currentSet = practiceSets[safeSetIndex] ?? [];
  const hasMultipleSets = practiceSets.length > 1;
  const answeredInSet = mounted
    ? currentSet.filter(({ exercise }) =>
        Boolean(
          state.exercises[
            repository.exerciseKey(levelId, unitId, lessonId, exercise.id)
          ],
        ),
      ).length
    : 0;

  return (
    <>
      {hasMultipleSets ? (
        <nav
          aria-label="Practice sets"
          className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-stone-800">
              Practice set {safeSetIndex + 1} of {practiceSets.length}
            </p>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
              {mounted
                ? `${answeredInSet} of ${currentSet.length} answered in this set`
                : `${currentSet.length} exercises in this set`}
            </p>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={safeSetIndex === 0}
              onClick={() => setActiveSet(Math.max(0, safeSetIndex - 1))}
              className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-stone-300 disabled:hover:text-stone-700"
            >
              Previous set
            </button>
            {practiceSets.length <= 10 ? (
              practiceSets.map((_, setIndex) => {
                const isActive = setIndex === safeSetIndex;
                return (
                  <button
                    key={setIndex}
                    type="button"
                    aria-label={`Practice set ${setIndex + 1}`}
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => setActiveSet(setIndex)}
                    className={`h-9 min-w-9 rounded-lg border px-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                      isActive
                        ? "border-amber-600 bg-amber-600 text-white"
                        : "border-stone-300 bg-white text-stone-700 hover:border-amber-500 hover:text-amber-700"
                    }`}
                  >
                    {setIndex + 1}
                  </button>
                );
              })
            ) : (
              <label className="flex items-center gap-2 text-sm text-stone-600">
                <span>Jump to set</span>
                <select
                  aria-label="Jump to practice set"
                  value={safeSetIndex}
                  onChange={(event) => setActiveSet(Number(event.target.value))}
                  className="rounded-lg border border-stone-300 bg-white px-2 py-2 text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                >
                  {practiceSets.map((_, setIndex) => (
                    <option key={setIndex} value={setIndex}>
                      Set {setIndex + 1} of {practiceSets.length}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <button
              type="button"
              disabled={safeSetIndex === practiceSets.length - 1}
              onClick={() =>
                setActiveSet(Math.min(practiceSets.length - 1, safeSetIndex + 1))
              }
              className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-stone-300 disabled:hover:text-stone-700"
            >
              Next set
            </button>
          </div>
        </nav>
      ) : null}

      {currentSet.map(({ exercise, index }) => {
        const exerciseKey = repository.exerciseKey(
          levelId,
          unitId,
          lessonId,
          exercise.id,
        );
        const record = state.exercises[exerciseKey];
        const savedAnswer = mounted ? record?.answer : undefined;
        return (
          <div
            key={exercise.id}
            className="rounded-xl border border-stone-200 bg-stone-50 p-5"
          >
            <div className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-wide text-stone-500">
              <span>Exercise {index + 1}</span>
              {mounted && record ? (
                <Stars count={starsForScore(record.best)} />
              ) : null}
            </div>
            <ExerciseHost
              key={savedAnswer !== undefined ? `answered:${exercise.id}` : `fresh:${exercise.id}`}
              exercise={exercise}
              exerciseKey={exerciseKey}
              savedAnswer={savedAnswer}
              onResult={(percent, answer) =>
                recordExercise(exerciseKey, percent, answer)
              }
              onFlashcardResult={(itemIndex, correct) =>
                recordFlashcard(`${exerciseKey}:${itemIndex}`, correct)
              }
            />
          </div>
        );
      })}

      {mounted && lessonStatus === "ready" && completed ? (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-5">
          <p className="text-lg font-semibold text-emerald-900">
            Lesson complete! Alle Übungen geschafft.
          </p>
          <p className="mt-1 text-sm text-emerald-800">
            Every exercise in this lesson is done. Come back tomorrow to keep
            your streak alive.
          </p>
          {nextLesson ? (
            <Link
              href={nextLesson.href}
              className="mt-3 inline-block rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              Next lesson: {nextLesson.title}
            </Link>
          ) : null}
        </div>
      ) : null}
    </>
  );
}