"use client";

import { useState } from "react";
import { useProgress } from "@/components/progress/ProgressProvider";
import { useMounted } from "@/hooks/useMounted";

interface LessonNotesProps {
  lessonKey: string;
}

export function LessonNotes({ lessonKey }: LessonNotesProps) {
  const { state, setNote } = useProgress();
  const mounted = useMounted();
  const saved = mounted ? state.notes[lessonKey] ?? "" : "";
  const [draft, setDraft] = useState(() => state.notes[lessonKey] ?? "");
  const [status, setStatus] = useState<"idle" | "saved">("idle");

  function save() {
    setNote(lessonKey, draft);
    setStatus("saved");
  }

  return (
    <section className="mt-10 rounded-xl border border-stone-200 bg-white p-5" aria-labelledby="notes-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="notes-heading" className="text-lg font-semibold text-stone-900">
          Personal notes
        </h2>
        <span className="text-xs text-stone-500">Saved on this device</span>
      </div>
      <p className="mt-1 text-sm text-stone-600">
        Write a reminder, a question, or a sentence you want to remember from
        this lesson.
      </p>
      <label htmlFor="lesson-note" className="sr-only">
        Note for this lesson
      </label>
      <textarea
        id="lesson-note"
        value={mounted ? draft : ""}
        onChange={(event) => {
          setDraft(event.target.value);
          setStatus("idle");
        }}
        rows={3}
        placeholder="My note for this lesson…"
        className="mt-3 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={save}
          className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500"
        >
          Save note
        </button>
        {saved ? (
          <button
            type="button"
            onClick={() => {
              setNote(lessonKey, "");
              setDraft("");
              setStatus("idle");
            }}
            className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:border-amber-500"
          >
            Delete note
          </button>
        ) : null}
        {status === "saved" ? (
          <span role="status" className="text-sm text-emerald-700">
            Note saved.
          </span>
        ) : null}
      </div>
    </section>
  );
}
