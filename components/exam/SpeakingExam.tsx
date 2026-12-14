"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SpeakingExamPart } from "@/content/practice/exam-a1";
import { speakingExamKey } from "@/content/practice/exam-a1";
import { a2SpeakingExamKey } from "@/content/practice/exam-a2";
import type { LevelId } from "@/content/schema";
import { useProgress } from "@/components/progress/ProgressProvider";
import { evaluateSpeaking, type SpeakingEvaluation as Evaluation } from "@/lib/practice/evaluate";
import { formatCountdown } from "@/lib/practice/timing";
import { PrepTimer } from "@/components/practice/PrepTimer";
import { useMediaRecorder } from "@/components/practice/useMediaRecorder";
import { useSpeechRecognition } from "@/components/practice/useSpeechRecognition";
import { useMounted } from "@/hooks/useMounted";
import { SpeakingEvaluation } from "./SpeakingEvaluation";

type Phase = "intro" | "prep" | "speak" | "feedback" | "summary";

interface PartResult {
  partId: string;
  title: string;
  seconds: number;
  transcript: string;
  evaluation: Evaluation;
}

interface SpeakingExamProps {
  parts: SpeakingExamPart[];
  level?: LevelId;
  examLabel?: string;
  levelLabel?: string;
}

export function SpeakingExam({
  parts,
  level = "a1",
  examLabel = "Goethe A1 Sprechen",
  levelLabel = level === "a2" ? "A2" : "A1",
}: SpeakingExamProps) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [partIndex, setPartIndex] = useState(0);
  const part = parts[partIndex];

  const [speakRemaining, setSpeakRemaining] = useState(
    part?.speakSeconds ?? 90,
  );
  const [partSeconds, setPartSeconds] = useState(0);
  const [partTranscript, setPartTranscript] = useState("");
  const [results, setResults] = useState<PartResult[]>([]);
  const finishingRef = useRef(false);

  const { recordExercise } = useProgress();
  const recognition = useSpeechRecognition();
  const recorder = useMediaRecorder();
  const mounted = useMounted();

  const evaluation = useMemo(
    () =>
      evaluateSpeaking(
        partTranscript,
        partSeconds,
        part?.checklist ?? [],
      ),
    [partTranscript, partSeconds, part?.checklist],
  );

  const startSpeak = useCallback(() => {
    if (!part) return;
    finishingRef.current = false;
    setSpeakRemaining(part.speakSeconds);
    setPartSeconds(0);
    setPhase("speak");
    recognition.start();
    void recorder.start();
  }, [part, recognition, recorder]);

  const finishPart = useCallback(() => {
    if (!part || phase !== "speak" || finishingRef.current) return;
    finishingRef.current = true;
    const final = recognition.stop();
    recorder.stop();
    const seconds = Math.max(1, part.speakSeconds - speakRemaining);
    const result = evaluateSpeaking(final, seconds, part.checklist);
    setPartTranscript(final);
    setPartSeconds(seconds);
    setResults((previous) => [
      ...previous,
      {
        partId: part.id,
        title: part.title,
        seconds,
        transcript: final,
        evaluation: result,
      },
    ]);
    const progressKey = level === "a2" ? a2SpeakingExamKey : speakingExamKey;
    recordExercise(progressKey(part.id), result.overall, {
      partId: part.id,
      seconds,
      transcript: final,
    });
    setPhase("feedback");
  }, [level, part, phase, recognition, recorder, recordExercise, speakRemaining]);

  useEffect(() => {
    if (phase !== "speak") return;
    if (speakRemaining <= 0) {
      const id = setTimeout(finishPart, 0);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setSpeakRemaining((value) => value - 1), 1000);
    return () => clearTimeout(id);
  }, [phase, speakRemaining, finishPart]);

  const nextPart = useCallback(() => {
    const next = partIndex + 1;
    if (next >= parts.length) {
      setPhase("summary");
      return;
    }
    setPartIndex(next);
    setPartTranscript("");
    setPartSeconds(0);
    setSpeakRemaining(parts[next]?.speakSeconds ?? 90);
    recorder.clear();
    setPhase("prep");
  }, [partIndex, parts, recorder]);

  const restart = useCallback(() => {
    setPartIndex(0);
    setPartTranscript("");
    setPartSeconds(0);
    setSpeakRemaining(parts[0]?.speakSeconds ?? 90);
    setResults([]);
    recorder.clear();
    setPhase("intro");
  }, [parts, recorder]);

  const overall =
    results.length === 0
      ? 0
      : Math.round(
          results.reduce((sum, result) => sum + result.evaluation.overall, 0) /
            results.length,
        );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
            {examLabel}
          </p>
          <h2 className="text-xl font-semibold text-stone-900">
            Prüfungssimulation in drei Teilen
          </h2>
        </div>
        <p className="text-sm text-stone-500">
          {phase === "intro" || phase === "summary"
            ? "3 Teile"
            : `Teil ${partIndex + 1} von ${parts.length}`}
        </p>
      </div>

      {mounted && !recognition.supported ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          Ihr Browser unterstützt keine Spracherkennung. Timer und Aufnahme
          funktionieren trotzdem; das Transkript bleibt leer. Chrome oder Edge
          geben die vollständige Auswertung.
        </p>
      ) : null}

      {phase === "intro" ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <p className="text-stone-700">
              Die Prüfung hat drei Teile. Sie haben pro Teil 30 bis 60 Sekunden
              Vorbereitung und sprechen dann mit Timer. Die Auswertung prüft
              Aufgabe, Flüssigkeit, Wortschatz und Grammatik. Alles bleibt auf
              Ihrem Gerät.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {parts.map((item, index) => (
                <div key={item.id} className="rounded-lg bg-stone-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Teil {index + 1}
                  </p>
                  <p className="mt-1 text-sm font-medium text-stone-900">
                    {item.title.replace(/^Teil \d: /, "")}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    {formatCountdown(item.speakSeconds)} Sprechzeit
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPhase("prep")}
              className="mt-5 w-full rounded-lg bg-amber-600 px-4 py-3 text-base font-semibold text-stone-950 transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              Prüfung starten
            </button>
          </div>
        </div>
      ) : null}

      {phase === "prep" && part ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
              {part.title}
            </p>
            <p className="mt-2 text-stone-800">{part.prompt}</p>
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                Diese Wendungen helfen
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {part.checklist.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <PrepTimer
            key={part.id}
            seconds={part.prepSeconds}
            onComplete={startSpeak}
          />
          <button
            type="button"
            onClick={startSpeak}
            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            Sofort sprechen
          </button>
        </div>
      ) : null}

      {phase === "speak" && part ? (
        <div className="rounded-xl border border-stone-200 bg-white p-5 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            {part.title}
          </p>
          <p className="mt-1 text-4xl font-semibold tabular-nums text-stone-900">
            {formatCountdown(speakRemaining)}
          </p>
          <p className="mt-1 text-sm text-stone-500">
            {recognition.listening || recorder.recording
              ? "Mikrofon läuft, sprechen Sie!"
              : "Sprechen Sie laut mit."}
          </p>
          {recognition.supported ? (
            <div className="mt-3 rounded-lg bg-stone-50 p-3 text-left text-sm text-stone-700">
              <span className="font-medium">Live-Transkript:</span>{" "}
              {recognition.transcript || "…"}
            </div>
          ) : null}
          <button
            type="button"
            onClick={finishPart}
            className="mt-4 rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            Teil beenden
          </button>
        </div>
      ) : null}

      {phase === "feedback" && part ? (
        <div className="space-y-4">
          <SpeakingEvaluation
            title={part.title}
            evaluation={evaluation}
            transcript={partTranscript}
            playbackUrl={recorder.playbackUrl}
            seconds={partSeconds}
          />
          <button
            type="button"
            onClick={nextPart}
            className="w-full rounded-lg bg-amber-600 px-4 py-3 text-base font-semibold text-stone-950 transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            {partIndex + 1 >= parts.length
              ? "Auswertung ansehen"
              : "Weiter zu Teil " + (partIndex + 2)}
          </button>
        </div>
      ) : null}

      {phase === "summary" ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Gesamtergebnis
            </p>
            <p className="mt-1 text-3xl font-bold text-emerald-950">{overall}%</p>
            <p className="mt-1 text-sm text-emerald-800">
              {overall >= 60
                ? `Das ist ein solides ${levelLabel}-Niveau. Wiederholen Sie die schwächsten Kriterien.`
                : "Wiederholen Sie die Prüfung und achten Sie auf die Rückmeldungen pro Teil."}
            </p>
          </div>

          <div className="space-y-2">
            {results.map((result) => (
              <div
                key={result.partId}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white p-3"
              >
                <div>
                  <p className="text-sm font-medium text-stone-900">{result.title}</p>
                  <p className="text-xs text-stone-500">
                    {result.evaluation.wordCount} Wörter in {result.seconds} Sekunden
                  </p>
                </div>
                <p className="text-lg font-semibold text-amber-700">
                  {result.evaluation.overall}%
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={restart}
            className="w-full rounded-lg bg-amber-600 px-4 py-3 text-base font-semibold text-stone-950 transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            Noch einmal üben
          </button>
        </div>
      ) : null}
    </div>
  );
}
