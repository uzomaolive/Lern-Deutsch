"use client";

import type { Exercise } from "@/content/schema";

interface FocusItem {
  exercise: Exercise;
  index: number;
}

export function ExerciseFocusNav({
  currentSet,
  safeFocusIndex,
  totalExercises,
  onSelect,
}: {
  currentSet: FocusItem[];
  safeFocusIndex: number;
  totalExercises: number;
  onSelect: (index: number) => void;
}) {
  const currentItem = currentSet[safeFocusIndex];
  if (!currentItem) return null;

  return (
    <>
      <nav
        aria-label="Exercise navigation"
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3"
      >
        <button
          type="button"
          disabled={safeFocusIndex === 0}
          onClick={() => onSelect(Math.max(0, safeFocusIndex - 1))}
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-stone-300 disabled:hover:text-stone-700"
        >
          Previous exercise
        </button>
        <div
          role="group"
          aria-label="Jump to exercise"
          className="flex flex-wrap items-center justify-center gap-1.5"
        >
          {currentSet.map((item, idx) => {
            const isActive = idx === safeFocusIndex;
            return (
              <button
                key={item.exercise.id}
                type="button"
                aria-label={`Go to exercise ${item.index + 1}`}
                aria-current={isActive ? "step" : undefined}
                onClick={() => onSelect(idx)}
                className={`h-8 min-w-8 rounded-full border px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  isActive
                    ? "border-amber-600 bg-amber-600 text-white"
                    : "border-stone-300 bg-white text-stone-700 hover:border-amber-500 hover:text-amber-700"
                }`}
              >
                {item.index + 1}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          disabled={safeFocusIndex === currentSet.length - 1}
          onClick={() =>
            onSelect(Math.min(currentSet.length - 1, safeFocusIndex + 1))
          }
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-stone-300 disabled:hover:text-stone-700"
        >
          Next exercise
        </button>
      </nav>
      <p role="status" className="sr-only">
        Showing exercise {currentItem.index + 1} of {totalExercises}:{" "}
        {currentItem.exercise.title}
      </p>
    </>
  );
}
