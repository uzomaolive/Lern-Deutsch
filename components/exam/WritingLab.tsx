"use client";

import { useState } from "react";
import type { WritingExercise } from "@/content/schema";
import { useProgress } from "@/components/progress/ProgressProvider";
import { useMounted } from "@/hooks/useMounted";
import { ExerciseHost } from "@/components/exercises/ExerciseHost";

export interface WritingLabItem {
  key: string;
  title: string;
  source: string;
  exercise: WritingExercise;
}

interface WritingLabProps {
  items: WritingLabItem[];
}

/**
 * All A1 writing prompts in one place. The Writing component already
 * evaluates length, content points, structure, and common A1 grammar traps,
 * so the lab is a focused place to practise Schreiben Teil 2.
 */
export function WritingLab({ items }: WritingLabProps) {
  const { state, recordExercise } = useProgress();
  const mounted = useMounted();
  const [selected, setSelected] = useState(0);
  const item = items[selected];

  if (!item) {
    return <p className="text-stone-600">Keine Schreibaufgaben gefunden.</p>;
  }

  const record = state.exercises[item.key];
  const savedAnswer = mounted ? record?.answer : undefined;

  return (
    <div className="grid gap-5 lg:grid-cols-[18rem,1fr]">
      <aside className="rounded-xl border border-stone-200 bg-white p-3">
        <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-stone-500">
          {items.length} Aufgaben
        </p>
        <ul className="mt-1 max-h-[32rem] space-y-1 overflow-y-auto">
          {items.map((entry, index) => (
            <li key={entry.key}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={index === selected}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  index === selected
                    ? "bg-amber-50 text-amber-950"
                    : "text-stone-700 hover:bg-stone-50"
                }`}
              >
                <span className="block font-medium">{entry.title}</span>
                <span className="block text-xs text-stone-500">{entry.source}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="min-w-0 rounded-xl border border-stone-200 bg-stone-50 p-5">
        <div className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-wide text-stone-500">
          <span>{item.source}</span>
          {mounted && record ? <span>Best {record.best}%</span> : null}
        </div>
        <ExerciseHost
          key={savedAnswer !== undefined ? `answered:${item.key}` : `fresh:${item.key}`}
          exercise={item.exercise}
          exerciseKey={item.key}
          savedAnswer={savedAnswer}
          onResult={(percent, answer) =>
            recordExercise(item.key, percent, answer)
          }
        />
      </div>
    </div>
  );
}
