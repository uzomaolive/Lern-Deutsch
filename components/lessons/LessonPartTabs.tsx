"use client";

import type { LessonPart } from "@/lib/content/lesson-parts";

export function LessonPartTabs({
  parts,
  activePartIndex,
  onSelect,
  exerciseCounts,
}: {
  parts: LessonPart[];
  activePartIndex: number;
  onSelect: (partIndex: number) => void;
  exerciseCounts?: Readonly<Record<number, number>>;
}) {
  if (parts.length <= 1) return null;

  return (
    <nav aria-label="Lesson parts" className="mt-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
        Lesson roadmap
      </p>
      <ol className="mt-2 flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
        {parts.map((part, partIndex) => {
          const active = partIndex === activePartIndex;
          return (
            <li key={part.id} className="shrink-0 sm:min-w-0">
              <button
                type="button"
                onClick={() => onSelect(partIndex)}
                aria-current={active ? "step" : undefined}
                aria-label={`Part ${partIndex + 1} of ${parts.length}: ${part.title}`}
                className={`flex h-full w-52 flex-col rounded-xl border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:w-full ${
                  active
                    ? "border-amber-600 bg-amber-50 text-amber-950"
                    : "border-stone-200 bg-white text-stone-700 hover:border-amber-500 hover:bg-amber-50"
                }`}
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                  Part {partIndex + 1}
                </span>
                <span className="mt-0.5 line-clamp-2 text-sm font-semibold">
                  {part.title}
                </span>
                <span className="mt-1 text-[11px] font-normal text-stone-500">
                  {part.sections.length} sub-sections
                  {exerciseCounts?.[partIndex]
                    ? ` · ${exerciseCounts[partIndex]} exercises`
                    : ""}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
