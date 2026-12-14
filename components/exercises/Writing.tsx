"use client";

import { useMemo, useState } from "react";
import type { WritingExercise } from "@/content/schema";
import { evaluateWriting } from "@/lib/writing/evaluate";
import { splitBilingual } from "./feedback";

interface WritingProps {
  exercise: WritingExercise;
  /** Saved answer payload: { text } with the learner's draft. */
  savedAnswer?: unknown;
  onResult: (percent: number, answer?: unknown) => void;
}

interface WritingSaved {
  text: string;
  finished: boolean;
}

function isWritingSaved(value: unknown): value is WritingSaved {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as WritingSaved).text === "string"
  );
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}

export function Writing({ exercise, savedAnswer, onResult }: WritingProps) {
  const saved = isWritingSaved(savedAnswer) ? savedAnswer : null;
  const [text, setText] = useState(() => saved?.text ?? "");
  const [finished, setFinished] = useState(() => saved?.finished ?? false);

  const words = countWords(text);
  const evaluation = useMemo(
    () => evaluateWriting(text, exercise),
    [text, exercise],
  );

  function finish() {
    setFinished(true);
    onResult(100, { text, finished: true });
  }

  return (
    <div>
      <h3 className="text-base font-semibold text-stone-900">{exercise.title}</h3>
      <p className="mt-1 text-sm text-stone-600">{exercise.instruction}</p>

      <div className="mt-4 rounded-lg border border-stone-200 bg-white p-4">
        <p className="text-sm font-medium text-stone-900">{exercise.prompt}</p>
        {exercise.wordCount ? (
          <p className="mt-1 text-sm text-stone-500">{exercise.wordCount}</p>
        ) : null}
        {exercise.points.length > 0 ? (
          <ul className="mt-3 space-y-1 text-sm text-stone-700">
            {exercise.points.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                {point}
              </li>
            ))}
          </ul>
        ) : null}

        <textarea
          aria-label="Ihr Text auf Deutsch"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Schreiben Sie hier auf Deutsch …"
          rows={6}
          className="mt-3 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        />

        <p className="mt-2 text-xs text-stone-500">
          {words} {words === 1 ? "Wort" : "Wörter"}
        </p>

        {!finished ? (
          <button
            type="button"
            disabled={text.trim().length === 0}
            onClick={finish}
            className="mt-3 rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-stone-950 transition-colors hover:bg-amber-500 disabled:cursor-not-allowed disabled:bg-stone-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            Fertig, Musterlösung zeigen
          </button>
        ) : null}
      </div>

      {finished ? (
        <div role="status" className="mt-3 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <p className="font-medium">Ihr Text ist gespeichert.</p>
          <p className="mt-1 text-emerald-800">
            Vergleichen Sie jetzt mit der Musterlösung und prüfen Sie die Punkte:
          </p>

          <div className="mt-3 rounded-lg border border-emerald-200 bg-white p-3 text-stone-800">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                Auswertung
              </p>
              <p className="text-sm font-semibold text-emerald-900">
                {evaluation.overall}%
              </p>
            </div>
            <div className="mt-2 space-y-2">
              {evaluation.criteria.map((criterion) => (
                <div key={criterion.id}>
                  <div className="flex items-baseline justify-between gap-3 text-xs">
                    <span className="font-medium text-stone-800">{criterion.label}</span>
                    <span className="text-stone-500">{criterion.score}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${criterion.label}: ${criterion.score}%`}
                    aria-valuenow={criterion.score}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-stone-200"
                  >
                    <div
                      className="h-full rounded-full bg-emerald-600"
                      style={{ width: `${criterion.score}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-stone-600">{criterion.feedback}</p>
                </div>
              ))}
            </div>
            {evaluation.missingPoints.length > 0 ? (
              <p className="mt-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-900">
                Prüfen Sie noch diese Punkte:{" "}
                {evaluation.missingPoints
                  .map((index) => exercise.points[index])
                  .filter(Boolean)
                  .join(" ")}
              </p>
            ) : null}
            {evaluation.issues.length > 0 ? (
              <ul className="mt-3 space-y-1 rounded-lg bg-rose-50 p-2 text-xs text-rose-900">
                {evaluation.issues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="mt-3 rounded-lg border border-emerald-200 bg-white p-3 text-stone-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Musterlösung
            </p>
            <p className="mt-1 whitespace-pre-wrap">{exercise.modelAnswer}</p>
          </div>
          {exercise.explain ? (
            splitBilingual(exercise.explain) ? (
              <div className="mt-2 space-y-1 text-sm text-emerald-800">
                <p>
                  <span className="font-semibold">Why this works:</span>{" "}
                  {splitBilingual(exercise.explain)?.en}
                </p>
                <p>
                  <span className="font-semibold">Auf Deutsch:</span>{" "}
                  {splitBilingual(exercise.explain)?.de}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-emerald-800">Tipp: {exercise.explain}</p>
            )
          ) : null}
        </div>
      ) : null}
    </div>
  );
}