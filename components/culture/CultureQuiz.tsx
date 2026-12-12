"use client";

import { useCallback, useEffect, useState } from "react";
import type { CultureQuizQuestion } from "@/content/culture";

interface CultureQuizProps {
  questions: CultureQuizQuestion[];
}

export function CultureQuiz({ questions }: CultureQuizProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const answered = selected !== null;

  const choose = useCallback(
    (optionIndex: number) => {
      if (answered) return;
      setSelected(optionIndex);
      if (optionIndex === question.correctIndex) setScore((value) => value + 1);
    },
    [answered, question],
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

  const restart = useCallback(() => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }, []);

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
      <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Germany quiz complete
        </p>
        <p className="mt-2 text-4xl font-bold text-stone-900">{percent}%</p>
        <p className="mt-1 text-stone-600">
          {score} of {questions.length} correct
        </p>
        <p className="mt-2 text-sm text-stone-500">
          {percent >= 80
            ? "You know Germany well. Try the language facts again after the A2 course."
            : "Read the facts above once more, then try the quiz again."}
        </p>
        <button
          type="button"
          onClick={restart}
          className="mt-5 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Try the quiz again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="font-semibold text-stone-900">
            Question {index + 1} of {questions.length}
          </p>
          <p className="text-stone-500">Score: {score}</p>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-stone-200">
          <div
            className="h-full rounded-full bg-amber-500 transition-all"
            style={{ width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-stone-900">{question.question}</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {question.options.map((option, optionIndex) => {
            const isCorrect = optionIndex === question.correctIndex;
            const isSelected = optionIndex === selected;
            return (
              <button
                key={option}
                type="button"
                onClick={() => choose(optionIndex)}
                aria-pressed={isSelected}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  !answered
                    ? "border-stone-300 bg-white text-stone-800 hover:border-amber-500 hover:bg-amber-50"
                    : isCorrect
                      ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                      : isSelected
                        ? "border-rose-500 bg-rose-50 text-rose-950"
                        : "border-stone-200 bg-stone-50 text-stone-500"
                }`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-stone-300 text-xs font-semibold">
                  {optionIndex + 1}
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {answered ? (
          <div className="mt-4 rounded-xl bg-stone-50 p-3">
            <p
              role="status"
              className={`text-sm font-semibold ${
                selected === question.correctIndex ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {selected === question.correctIndex ? "Richtig!" : "Fast!"}
            </p>
            <p className="mt-1 text-sm text-stone-700">
              {selected !== question.correctIndex
                ? `Correct answer: ${question.options[question.correctIndex]}. `
                : ""}
              {question.explain}
            </p>
            <button
              type="button"
              onClick={next}
              className="mt-3 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              {index + 1 >= questions.length ? "See result" : "Next question"}
            </button>
          </div>
        ) : (
          <p className="mt-4 text-xs text-stone-500">
            Tip: press 1–4 on the keyboard to answer.
          </p>
        )}
      </div>
    </div>
  );
}
