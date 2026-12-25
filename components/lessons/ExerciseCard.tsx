import type { ReactNode } from "react";
import type { Exercise } from "@/content/schema";
import { Stars } from "@/components/exercises/feedback";
import { starsForScore } from "@/lib/progress/scoring";

const TYPE_LABELS: Record<Exercise["type"], string> = {
  "multiple-choice": "Multiple choice",
  listening: "Listening",
  "fill-blank": "Fill in the blank",
  matching: "Matching",
  "word-order": "Word order",
  flashcard: "Flashcards",
  writing: "Writing",
};

export function ExerciseCard({
  exercise,
  index,
  best,
  children,
}: {
  exercise: Exercise;
  index: number;
  best?: number;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={`Exercise ${index + 1}: ${exercise.title}`}
      className="rounded-xl border border-stone-200 bg-white p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-amber-50 px-2 text-xs font-semibold text-amber-800">
            {index + 1}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Exercise {index + 1}
          </span>
          <span className="rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-stone-500">
            {TYPE_LABELS[exercise.type]}
          </span>
        </div>
        {best !== undefined ? <Stars count={starsForScore(best)} /> : null}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}
