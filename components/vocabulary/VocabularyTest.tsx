"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SpeakButton } from "@/components/ui/SpeakButton";
import type {
  VocabularyBatch,
  VocabularyDirection,
} from "@/lib/vocabulary/batches";

interface VocabularyTestProps {
  batch: VocabularyBatch;
  totalBatches: number;
  basePath?: string;
}

export function VocabularyTest({
  batch,
  totalBatches,
  basePath = "/vocabulary",
}: VocabularyTestProps) {
  const [direction, setDirection] = useState<VocabularyDirection>("en-de");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => batch.questions[direction], [batch, direction]);
  const question = questions[index];
  const answered = selected !== null;
  const progress = ((index + (answered ? 1 : 0)) / questions.length) * 100;

  const reset = useCallback((nextDirection?: VocabularyDirection) => {
    if (nextDirection) setDirection(nextDirection);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }, []);

  const choose = useCallback(
    (optionIndex: number) => {
      if (answered || finished) return;
      setSelected(optionIndex);
      if (optionIndex === question.correctIndex) setScore((value) => value + 1);
    },
    [answered, finished, question],
  );

  const next = useCallback(() => {
    if (!answered) return;
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  }, [answered, index, questions.length]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (finished) return;
      if (["1", "2", "3", "4"].includes(event.key)) {
        choose(Number(event.key) - 1);
      } else if (event.key === "Enter" && answered) {
        next();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [answered, choose, finished, next]);

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
            Batch {batch.id} abgeschlossen
          </p>
          <p className="mt-2 text-4xl font-bold text-stone-900">{percent}%</p>
          <p className="mt-1 text-stone-600">
            {score} von {questions.length} richtig
          </p>
          <p className="mt-2 text-sm text-stone-500">
            {percent >= 80
              ? "Stark. Diesen Batch können Sie wiederholen oder weitergehen."
              : "Wiederholen Sie den Batch, bevor Sie weitergehen."}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              Batch wiederholen
            </button>
            {batch.id < totalBatches ? (
              <Link
                href={`${basePath}/${batch.id + 1}`}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                Nächster Batch
              </Link>
            ) : null}
            <Link
              href={basePath}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              Alle Batches
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="font-semibold text-stone-900">
            Batch {batch.id} von {totalBatches}
          </p>
          <p className="text-stone-500">
            Frage {index + 1} / {questions.length} · {questions.length - index - 1} offen
          </p>
          <p className="text-stone-500">Richtig: {score}</p>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-stone-200">
          <div
            className="h-full rounded-full bg-amber-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-stone-500">{batch.range}</p>
          <button
            type="button"
            onClick={() => reset(direction === "en-de" ? "de-en" : "en-de")}
            className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            {direction === "en-de" ? "Wechsel zu Deutsch → Englisch" : "Wechsel zu Englisch → Deutsch"}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
          {direction === "en-de" ? "Übersetzen Sie ins Deutsche" : "Übersetzen Sie ins Englische"}
        </p>
        <div className="mt-3 flex items-start gap-3">
          <p className="flex-1 text-2xl font-semibold text-stone-900">
            {question.prompt}
          </p>
          {direction === "de-en" ? <SpeakButton text={question.prompt} /> : null}
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {question.options.map((option, optionIndex) => {
            const isCorrect = optionIndex === question.correctIndex;
            const isSelected = optionIndex === selected;
            return (
              <button
                key={option}
                type="button"
                onClick={() => choose(optionIndex)}
                aria-pressed={isSelected}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  !answered
                    ? "border-stone-300 bg-white text-stone-800 hover:border-amber-500 hover:bg-amber-50"
                    : isCorrect
                      ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                      : isSelected
                        ? "border-rose-500 bg-rose-50 text-rose-950"
                        : "border-stone-200 bg-stone-50 text-stone-500"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                    !answered
                      ? "border-stone-300 text-stone-600"
                      : isCorrect
                        ? "border-emerald-500 bg-emerald-600 text-white"
                        : isSelected
                          ? "border-rose-500 bg-rose-600 text-white"
                          : "border-stone-200 text-stone-400"
                  }`}
                >
                  {optionIndex + 1}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        {answered ? (
          <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-3">
            <p
              role="status"
              className={`text-sm font-semibold ${
                selected === question.correctIndex ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {selected === question.correctIndex ? "Richtig!" : "Fast!"}
            </p>
            {selected !== question.correctIndex ? (
              <p className="mt-1 text-sm text-stone-700">
                Die richtige Antwort ist: <strong>{question.answer}</strong>
              </p>
            ) : null}
            {question.example ? (
              <div className="mt-2 rounded-lg bg-white p-3 text-sm text-stone-600">
                <span className="font-medium text-stone-700">Beispiel:</span>{" "}
                {question.example}
                <span className="ml-2 inline-flex align-middle">
                  <SpeakButton text={question.example} />
                </span>
              </div>
            ) : null}
            <button
              type="button"
              onClick={next}
              className="mt-3 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              {index + 1 >= questions.length ? "Batch beenden" : "Nächste Frage"}
            </button>
          </div>
        ) : (
          <p className="mt-4 text-xs text-stone-500">
            Tippen Sie 1–4 auf der Tastatur, um zu antworten.
          </p>
        )}
      </div>

      <div className="flex flex-wrap justify-between gap-2 text-sm">
        {batch.id > 1 ? (
          <Link href={`/vocabulary/${batch.id - 1}`} className="text-stone-500 hover:text-amber-700">
            ← Vorheriger Batch
          </Link>
        ) : <span />}
        <Link href="/vocabulary" className="text-stone-500 hover:text-amber-700">
          Alle Batches
        </Link>
        {batch.id < totalBatches ? (
          <Link href={`/vocabulary/${batch.id + 1}`} className="text-stone-500 hover:text-amber-700">
            Nächster Batch →
          </Link>
        ) : <span />}
      </div>
    </div>
  );
}
