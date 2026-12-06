"use client";

import type { SpeakingEvaluation } from "@/lib/practice/evaluate";

interface SpeakingEvaluationProps {
  title: string;
  evaluation: SpeakingEvaluation;
  transcript: string;
  playbackUrl?: string;
  seconds: number;
}

/** Shared rubric report for one speaking part or the whole exam. */
export function SpeakingEvaluation({
  title,
  evaluation,
  transcript,
  playbackUrl,
  seconds,
}: SpeakingEvaluationProps) {
  return (
    <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold text-stone-900">{title}</h3>
        <p className="text-lg font-semibold text-amber-700">
          {evaluation.overall}%
        </p>
      </div>

      <p className="text-sm text-stone-600">
        {evaluation.wordCount} Wörter in {seconds} Sekunden, etwa{" "}
        {evaluation.wordsPerMinute} Wörter pro Minute.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {evaluation.criteria.map((criterion) => (
          <div key={criterion.id}>
            <div className="flex items-baseline justify-between gap-2 text-xs">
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
                className="h-full rounded-full bg-amber-600"
                style={{ width: `${criterion.score}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-stone-600">{criterion.feedback}</p>
          </div>
        ))}
      </div>

      {evaluation.missedItems.length > 0 ? (
        <p className="rounded-lg bg-amber-50 p-2 text-xs text-amber-900">
          Noch nicht verwendet: {evaluation.missedItems.join(", ")}.
        </p>
      ) : (
        <p className="rounded-lg bg-emerald-50 p-2 text-xs text-emerald-900">
          Alle Vorgaben sind vorgekommen. Stark!
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Das war gut
          </p>
          {evaluation.strengths.length > 0 ? (
            <ul className="mt-1 list-inside list-disc text-xs text-stone-700">
              {evaluation.strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-xs text-stone-600">
              Noch nicht genug Text für eine Stärke. Sprechen Sie etwas länger.
            </p>
          )}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
            Nächster Schritt
          </p>
          <ul className="mt-1 list-inside list-disc text-xs text-stone-700">
            {evaluation.improvements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {transcript.trim().length > 0 ? (
        <div className="rounded-lg bg-stone-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Transkript
          </p>
          <p className="mt-1 text-sm text-stone-800">{transcript}</p>
        </div>
      ) : null}

      {playbackUrl ? (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Ihre Aufnahme (nur auf diesem Gerät)
          </p>
          <audio controls src={playbackUrl} className="mt-1 w-full" />
        </div>
      ) : null}

      <p className="text-xs text-stone-500">
        Aussprache kann die Website nicht bewerten. Hören Sie Ihre Aufnahme und
        achten Sie auf deutliche Endungen.
      </p>
    </div>
  );
}
