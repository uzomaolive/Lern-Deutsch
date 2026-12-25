"use client";

import { useState } from "react";
import Link from "next/link";
import { ExerciseHost } from "@/components/exercises/ExerciseHost";
import { useProgress } from "@/components/progress/ProgressProvider";
import { isLessonCompleted } from "@/lib/progress/reducer";
import { useMounted } from "@/hooks/useMounted";
import { repository } from "@/content";
import type { Exercise, LessonStatus, LevelId } from "@/content/schema";
import { ExerciseCard } from "./ExerciseCard";
import { ExerciseFocusNav } from "./ExerciseFocusNav";
import {
  PracticeControls,
  type ExerciseDisplayMode,
} from "./PracticeControls";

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
  /** Keys for the whole lesson when this block only renders one practice group. */
  completionKeys?: string[];
  /** Hide the lesson completion banner for non-final practice groups. */
  showCompletion?: boolean;
  /** Practice groups default to focused, one-at-a-time work. */
  initialDisplayMode?: ExerciseDisplayMode;
}

export function LessonExercises({
  levelId,
  unitId,
  lessonId,
  exercises,
  nextLesson,
  lessonStatus,
  completionKeys,
  showCompletion = true,
  initialDisplayMode = "list",
}: LessonExercisesProps) {
  const { state, recordExercise, recordFlashcard } = useProgress();
  const mounted = useMounted();
  const [activeSet, setActiveSet] = useState(0);
  const [displayMode, setDisplayMode] =
    useState<ExerciseDisplayMode>(initialDisplayMode);
  const [focusIndex, setFocusIndex] = useState(0);

  const keys = exercises.map((exercise) =>
    repository.exerciseKey(levelId, unitId, lessonId, exercise.id),
  );
  const completed = isLessonCompleted(state, completionKeys ?? keys);
  const practiceSets = buildPracticeSets(exercises);
  const safeSetIndex = Math.min(activeSet, Math.max(0, practiceSets.length - 1));
  const currentSet = practiceSets[safeSetIndex] ?? [];
  const hasMultipleSets = practiceSets.length > 1;
  const safeFocusIndex = Math.min(focusIndex, Math.max(0, currentSet.length - 1));
  const currentFocusItem = currentSet[safeFocusIndex];
  const visibleItems =
    displayMode === "focus" && currentFocusItem
      ? [currentFocusItem]
      : currentSet;
  const answeredInSet = mounted
    ? currentSet.filter(({ exercise }) =>
        Boolean(
          state.exercises[
            repository.exerciseKey(levelId, unitId, lessonId, exercise.id)
          ],
        ),
      ).length
    : 0;

  function selectSet(index: number) {
    setActiveSet(index);
    setFocusIndex(0);
  }

  return (
    <>
      {exercises.length > 1 ? (
        <PracticeControls
          currentSetLength={currentSet.length}
          setCount={practiceSets.length}
          safeSetIndex={safeSetIndex}
          answeredInSet={answeredInSet}
          mounted={mounted}
          displayMode={displayMode}
          onDisplayModeChange={setDisplayMode}
          onSelectSet={selectSet}
        />
      ) : null}

      {displayMode === "focus" && currentFocusItem ? (
        <ExerciseFocusNav
          currentSet={currentSet}
          safeFocusIndex={safeFocusIndex}
          totalExercises={exercises.length}
          onSelect={setFocusIndex}
        />
      ) : null}

      {visibleItems.map(({ exercise, index }) => {
        const exerciseKey = repository.exerciseKey(
          levelId,
          unitId,
          lessonId,
          exercise.id,
        );
        const record = state.exercises[exerciseKey];
        const savedAnswer = mounted ? record?.answer : undefined;
        return (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            index={index}
            best={mounted && record ? record.best : undefined}
          >
            <ExerciseHost
              key={
                savedAnswer !== undefined
                  ? `answered:${exercise.id}`
                  : `fresh:${exercise.id}`
              }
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
          </ExerciseCard>
        );
      })}

      {hasMultipleSets && safeSetIndex < practiceSets.length - 1 ? (
        <div className="flex sm:justify-end">
          <button
            type="button"
            onClick={() => selectSet(safeSetIndex + 1)}
            className="rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            Next practice set
          </button>
        </div>
      ) : null}

      {mounted && showCompletion && lessonStatus === "ready" && completed ? (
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
