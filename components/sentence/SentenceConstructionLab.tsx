"use client";

import { useState, type FormEvent } from "react";
import { SpeakButton } from "@/components/ui/SpeakButton";
import {
  sentenceStages,
  type PracticeSentence,
  type SentenceExample,
  type SentenceStage,
} from "@/content/sentence-construction";
import { shuffleWithSeed } from "@/lib/exercises/shuffle";
import {
  analyzeSentence,
  type Confidence,
  type SentenceAnalysis,
  type SentenceType,
  type SubjectCandidate,
  type VerbPosition,
} from "@/lib/sentence/analyze";

const ANALYSER_EXAMPLES = [
  "Ich lerne heute Deutsch.",
  "Heute lerne ich Deutsch.",
  "Ich kann Deutsch lernen.",
  "Ich habe gestern Deutsch gelernt.",
  "Ich bleibe zu Hause, weil ich krank bin.",
  "Kannst du mir helfen?",
  "Lern jeden Tag Deutsch!",
];

const DEFAULT_ANALYSER_SENTENCE = "Heute lerne ich Deutsch.";

const SENTENCE_TYPE_LABELS: Record<SentenceType, { en: string; de: string }> = {
  statement: { en: "Statement", de: "Aussagesatz" },
  question: { en: "Question", de: "Frage" },
  imperative: { en: "Imperative", de: "Imperativ" },
  unknown: { en: "Unknown", de: "Unklar" },
};

function verbPositionLabel(position: VerbPosition): string {
  if (position === 1) return "Position 1 (verb first)";
  if (position === 2) return "Position 2";
  if (position === "final") return "Final (verb at the end)";
  return "Not detected";
}

function confidenceLabel(confidence: Confidence): string {
  if (confidence === "high") return "Rule-based";
  if (confidence === "medium") return "Check";
  return "Heuristic";
}

function confidenceClasses(confidence: Confidence): string {
  if (confidence === "high") return "bg-emerald-100 text-emerald-900";
  if (confidence === "medium") return "bg-amber-100 text-amber-900";
  return "bg-stone-200 text-stone-700";
}

function subjectReasonLabel(reason: SubjectCandidate["reason"]): string {
  if (reason === "pronoun") return "pronoun clue";
  if (reason === "noun-phrase") return "noun phrase heuristic";
  return "capitalised word heuristic";
}

function StageTabs({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Sentence construction stages"
      className="flex flex-wrap gap-2"
    >
      {sentenceStages.map((stage, index) => {
        const active = stage.id === activeId;
        return (
          <button
            key={stage.id}
            type="button"
            onClick={() => onSelect(stage.id)}
            aria-pressed={active}
            className={`rounded-xl border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
              active
                ? "border-amber-500 bg-amber-50 text-amber-950"
                : "border-stone-200 bg-white text-stone-700 hover:border-amber-400 hover:bg-stone-50"
            }`}
          >
            <span className="block text-xs font-semibold uppercase tracking-wide text-amber-700">
              Stage {index + 1}
            </span>
            <span className="block font-semibold">{stage.title}</span>
          </button>
        );
      })}
    </div>
  );
}

function ExampleCard({ example }: { example: SentenceExample }) {
  return (
    <article className="rounded-xl border border-stone-200 bg-stone-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p lang="de" className="text-base font-semibold text-stone-900">
            {example.de}
          </p>
          <p lang="en" className="mt-1 text-sm text-stone-600">
            {example.en}
          </p>
        </div>
        <SpeakButton
          text={example.de}
          label={`Hear example: ${example.de}`}
          className="shrink-0"
        />
      </div>
      <details className="group mt-3">
        <summary className="cursor-pointer text-sm font-semibold text-amber-800 hover:text-amber-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600">
          Show breakdown and why
        </summary>
        <div className="mt-3 space-y-3">
          <ul className="space-y-2">
            {example.breakdown.map((part, index) => (
              <li
                key={`${part.text}-${index}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm"
              >
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span lang="de" className="font-semibold text-stone-900">
                    {part.text}
                  </span>
                  <span
                    lang="de"
                    className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-900"
                  >
                    {part.roleDe}
                  </span>
                  <span lang="en" className="text-xs text-stone-500">
                    {part.roleEn}
                  </span>
                </div>
                <p lang="en" className="mt-1 text-stone-700">
                  {part.detailEn}
                </p>
                <p lang="de" className="mt-0.5 text-stone-600">
                  {part.detailDe}
                </p>
              </li>
            ))}
          </ul>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
            <p lang="en">
              <span className="font-semibold">Why: </span>
              {example.whyEn}
            </p>
            <p lang="de" className="mt-1">
              <span className="font-semibold">Warum: </span>
              {example.whyDe}
            </p>
          </div>
        </div>
      </details>
    </article>
  );
}

function PracticeBuilder({
  stageId,
  practice,
}: {
  stageId: string;
  practice: PracticeSentence;
}) {
  const [shuffledChunks] = useState(
    () => shuffleWithSeed(practice.chunks, `${stageId}:${practice.id}`).items,
  );
  const [built, setBuilt] = useState<string[]>([]);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const finished = result !== null;
  const remaining = shuffledChunks.filter((chunk) => !built.includes(chunk));
  const correctSentence = practice.chunks.join(" ");
  const allPlaced = built.length === practice.chunks.length;
  const mismatchIndex =
    result === "wrong"
      ? built.findIndex((chunk, index) => chunk !== practice.chunks[index])
      : -1;

  function addChunk(chunk: string) {
    if (finished || built.includes(chunk)) return;
    setBuilt([...built, chunk]);
  }

  function removeAt(index: number) {
    if (finished) return;
    setBuilt(built.filter((_, itemIndex) => itemIndex !== index));
  }

  function undo() {
    if (finished || built.length === 0) return;
    setBuilt(built.slice(0, -1));
  }

  function reset() {
    setBuilt([]);
    setResult(null);
  }

  function check() {
    if (!allPlaced || finished) return;
    const correct = built.every(
      (chunk, index) => chunk === practice.chunks[index],
    );
    setResult(correct ? "correct" : "wrong");
  }

  const explanationEn =
    result === "correct"
      ? `Every chunk is in the right place. ${practice.explanationEn}`
      : mismatchIndex >= 0
        ? `The first difference is at position ${mismatchIndex + 1}: you placed '${built[mismatchIndex]}' there, but '${practice.chunks[mismatchIndex]}' belongs there. ${practice.explanationEn}`
        : practice.explanationEn;
  const explanationDe =
    result === "correct"
      ? `Alle Bausteine stehen an der richtigen Stelle. ${practice.explanationDe}`
      : mismatchIndex >= 0
        ? `Der erste Unterschied ist an Position ${mismatchIndex + 1}: Du hast '${built[mismatchIndex]}' gesetzt, aber '${practice.chunks[mismatchIndex]}' gehört dorthin. ${practice.explanationDe}`
        : practice.explanationDe;

  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-stone-900">
            Build this sentence
          </p>
          <p lang="en" className="mt-1 text-sm text-stone-600">
            {practice.translation}
          </p>
        </div>
        <SpeakButton
          text={correctSentence}
          label={`Hear the German sentence: ${correctSentence}`}
          className="shrink-0"
        />
      </div>
      <p className="mt-2 text-xs text-stone-500">Hint: {practice.hint}</p>

      <div
        aria-label="Your sentence"
        className="mt-3 flex min-h-16 flex-wrap items-center gap-2 rounded-xl border border-dashed border-stone-400 bg-white p-3"
      >
        {built.length === 0 ? (
          <span className="text-sm text-stone-500">
            Tap the word chips in the correct order.
          </span>
        ) : (
          built.map((chunk, index) => (
            <button
              key={`${chunk}-${index}`}
              type="button"
              onClick={() => removeAt(index)}
              disabled={finished}
              aria-label={`Remove ${chunk} from position ${index + 1}`}
              className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-950 transition-colors hover:border-rose-400 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-default"
            >
              {chunk}
            </button>
          ))
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2" aria-label="Available words">
        {remaining.length === 0 ? (
          <span className="text-sm text-stone-500">
            All words are placed. Check your sentence or undo a word.
          </span>
        ) : (
          remaining.map((chunk) => (
            <button
              key={chunk}
              type="button"
              onClick={() => addChunk(chunk)}
              disabled={finished}
              className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-800 transition-colors hover:border-amber-500 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {chunk}
            </button>
          ))
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={check}
          disabled={finished || !allPlaced}
          className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-500 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Check sentence
        </button>
        <button
          type="button"
          onClick={undo}
          disabled={finished || built.length === 0}
          className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:border-amber-500 hover:text-amber-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={built.length === 0 && !finished}
          className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:border-amber-500 hover:text-amber-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Reset
        </button>
      </div>

      {result ? (
        <div
          role="status"
          className={`mt-4 rounded-xl border p-4 text-sm ${
            result === "correct"
              ? "border-emerald-300 bg-emerald-50 text-emerald-950"
              : "border-rose-300 bg-rose-50 text-rose-950"
          }`}
        >
          <p className="font-semibold">
            {result === "correct"
              ? "Richtig! The word order is correct."
              : "Noch nicht ganz. The word order is not correct yet."}
          </p>
          {result === "wrong" ? (
            <div className="mt-2 space-y-1">
              <p lang="de">
                <span className="font-semibold">Your order: </span>
                {built.join(" ")}
              </p>
              <p lang="de">
                <span className="font-semibold">Correct order: </span>
                {correctSentence}
              </p>
            </div>
          ) : null}
          <div className="mt-3 space-y-2">
            <p lang="en">
              <span className="font-semibold">Why: </span>
              {explanationEn}
            </p>
            <p lang="de">
              <span className="font-semibold">Warum: </span>
              {explanationDe}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function PracticeSection({ stage }: { stage: SentenceStage }) {
  const [practiceIndex, setPracticeIndex] = useState(0);
  const practice = stage.practice[practiceIndex];

  return (
    <section aria-labelledby="practice-heading">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id="practice-heading" className="text-lg font-semibold text-stone-900">
            Practice: build the sentence
          </h3>
          <p className="mt-1 text-sm text-stone-500">
            Choose a sentence, then tap the chips in order.
          </p>
        </div>
        <div
          role="group"
          aria-label="Practice sentences"
          className="flex gap-1"
        >
          {stage.practice.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPracticeIndex(index)}
              aria-pressed={index === practiceIndex}
              aria-label={`Practice sentence ${index + 1}`}
              className={`h-9 w-9 rounded-lg border text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                index === practiceIndex
                  ? "border-amber-500 bg-amber-100 text-amber-950"
                  : "border-stone-300 bg-white text-stone-700 hover:border-amber-400"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
        <PracticeBuilder
          key={`${stage.id}:${practice.id}`}
          stageId={stage.id}
          practice={practice}
        />
      </div>
    </section>
  );
}

function AnalysisSummary({ analysis }: { analysis: SentenceAnalysis }) {
  const typeLabel = SENTENCE_TYPE_LABELS[analysis.sentenceType];
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Sentence type
          </p>
          <p className="mt-1 text-sm font-semibold text-stone-900">
            {typeLabel.en}{" "}
            <span lang="de" className="font-normal text-stone-600">
              ({typeLabel.de})
            </span>
          </p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Finite verb
          </p>
          <p lang="de" className="mt-1 text-sm font-semibold text-stone-900">
            {analysis.finiteVerb ?? "Not detected"}
          </p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Verb position
          </p>
          <p className="mt-1 text-sm font-semibold text-stone-900">
            {verbPositionLabel(analysis.verbPosition)}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
          Words and punctuation
        </p>
        {analysis.tokens.length === 0 ? (
          <p className="mt-2 text-sm text-stone-500">
            No words or punctuation to show.
          </p>
        ) : (
          <ul
            aria-label="Sentence tokens"
            className="mt-2 flex flex-wrap items-center gap-1.5"
          >
            {analysis.tokens.map((token, index) => (
              <li
                key={`${token.raw}-${index}`}
                className={`rounded-md border px-2 py-1 text-sm ${
                  token.isWord
                    ? "border-stone-200 bg-white text-stone-800"
                    : "border-transparent bg-stone-100 text-stone-500"
                }`}
              >
                {token.raw}
                {token.isWord ? (
                  <span className="ml-1 align-super text-[10px] text-stone-400">
                    {token.wordPosition}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function AnalysisDetails({ analysis }: { analysis: SentenceAnalysis }) {
  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
        <h3 className="text-sm font-semibold text-stone-900">
          Subject candidates
        </h3>
        {analysis.subjectCandidates.length === 0 ? (
          <p className="mt-2 text-sm text-stone-500">
            None found with confidence. Subject clues are heuristic.
          </p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2">
            {analysis.subjectCandidates.map((candidate, index) => (
              <li
                key={`${candidate.text}-${candidate.wordIndex}-${index}`}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-800"
              >
                <span lang="de" className="font-semibold">
                  {candidate.text}
                </span>
                <span className="ml-2 text-xs text-stone-500">
                  {subjectReasonLabel(candidate.reason)}, {candidate.confidence}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
        <h3 className="text-sm font-semibold text-stone-900">Negation</h3>
        {analysis.negationTokens.length === 0 ? (
          <p className="mt-2 text-sm text-stone-500">
            No negation tokens found.
          </p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2">
            {analysis.negationTokens.map((token) => (
              <li
                key={`${token.word}-${token.wordIndex}`}
                className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-sm text-rose-900"
              >
                <span lang="de" className="font-semibold">
                  {token.word}
                </span>
                <span className="ml-2 text-xs text-rose-700">
                  {token.kind}
                </span>
              </li>
            ))}
          </ul>
        )}

        <h3 className="mt-4 text-sm font-semibold text-stone-900">
          Sentence bracket
        </h3>
        {analysis.bracket ? (
          <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
            <p className="font-semibold">
              {analysis.bracket.labelEn} ({analysis.bracket.labelDe})
            </p>
            <p className="mt-1">
              <span lang="de" className="font-semibold">
                {analysis.bracket.opener}
              </span>{" "}
              (position {analysis.bracket.openerPosition}) ...{" "}
              <span lang="de" className="font-semibold">
                {analysis.bracket.closer}
              </span>{" "}
              (position {analysis.bracket.closerPosition})
            </p>
            <p className="mt-1 text-xs text-amber-900/80">
              {analysis.bracket.complete
                ? "The closer is the last word of its clause."
                : "The closer is not the last word of its clause."}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-sm text-stone-500">
            No sentence bracket detected.
          </p>
        )}
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 lg:col-span-2">
        <h3 className="text-sm font-semibold text-stone-900">
          Clauses and connectors
        </h3>
        {analysis.clauses.length === 0 ? (
          <p className="mt-2 text-sm text-stone-500">
            No clauses to show. Type a German sentence above.
          </p>
        ) : (
          <>
            <p className="mt-2 text-xs text-stone-500">
              Connectors:{" "}
              {analysis.connectors.length === 0
                ? "none detected"
                : analysis.connectors
                    .map(
                      (connector) =>
                        `${connector.word} (${connector.kind})`,
                    )
                    .join(", ")}
            </p>
            <ul className="mt-2 space-y-2">
              {analysis.clauses.map((clause) => (
                <li
                  key={clause.index}
                  className="rounded-lg border border-stone-200 bg-white p-3 text-sm"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-stone-900">
                      Clause {clause.index + 1}
                    </span>
                    <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700">
                      {clause.isSubordinate ? "subordinate" : "main clause"}
                    </span>
                    {clause.connector ? (
                      <span lang="de" className="text-xs font-medium text-amber-800">
                        connector: {clause.connector}
                      </span>
                    ) : null}
                  </div>
                  <p lang="de" className="mt-1 text-stone-800">
                    {clause.text}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Finite verb: {clause.finiteVerb ?? "not detected"} |
                    Verb position: {verbPositionLabel(clause.verbPosition)}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

function FindingsList({ analysis }: { analysis: SentenceAnalysis }) {
  return (
    <div className="mt-6">
      <h3 className="text-sm font-semibold text-stone-900">
        Bilingual findings
      </h3>
      <ul className="mt-2 space-y-3">
        {analysis.findings.map((finding, index) => (
          <li
            key={`${finding.id}-${index}`}
            className="rounded-xl border border-stone-200 bg-white p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h4 className="text-sm font-semibold text-stone-900">
                {finding.title}
              </h4>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${confidenceClasses(finding.confidence)}`}
              >
                {confidenceLabel(finding.confidence)}
              </span>
            </div>
            <p lang="en" className="mt-2 text-sm text-stone-700">
              {finding.explanationEn}
            </p>
            <p lang="de" className="mt-1 text-sm text-stone-600">
              {finding.explanationDe}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnalyserSection() {
  const [text, setText] = useState(DEFAULT_ANALYSER_SENTENCE);
  const [analysis, setAnalysis] = useState<SentenceAnalysis>(() =>
    analyzeSentence(DEFAULT_ANALYSER_SENTENCE),
  );

  function runAnalysis(value: string) {
    setAnalysis(analyzeSentence(value));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runAnalysis(text);
  }

  function chooseExample(sentence: string) {
    setText(sentence);
    runAnalysis(sentence);
  }

  return (
    <section
      aria-labelledby="analyser-heading"
      className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
        Rule-based analyser
      </p>
      <h2
        id="analyser-heading"
        className="mt-1 text-2xl font-bold tracking-tight text-stone-900"
      >
        Analyse a German sentence
      </h2>
      <p className="mt-1 max-w-3xl text-sm text-stone-600">
        Type a German sentence to see its words, sentence type, finite verb,
        verb position, subject candidates, negation, brackets, clauses, and
        bilingual findings. The analyser uses rules and heuristics, so results
        are learning clues, not a guarantee.
      </p>

      <form onSubmit={handleSubmit} className="mt-4">
        <label
          htmlFor="sentence-analyser-input"
          className="text-sm font-semibold text-stone-900"
        >
          German sentence
        </label>
        <div className="mt-1 flex flex-col gap-2 sm:flex-row">
          <textarea
            id="sentence-analyser-input"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={2}
            placeholder="Type a German sentence..."
            className="min-h-12 flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
          />
          <button
            type="submit"
            className="self-start rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:self-stretch"
          >
            Analyse sentence
          </button>
        </div>
      </form>

      <div className="mt-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
          Try an example
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {ANALYSER_EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              lang="de"
              onClick={() => chooseExample(example)}
              className="rounded-full border border-stone-300 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 hover:border-amber-500 hover:bg-amber-50 hover:text-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="mt-6 border-t border-stone-200 pt-6">
        <AnalysisSummary analysis={analysis} />
        <AnalysisDetails analysis={analysis} />
        <FindingsList analysis={analysis} />
      </div>
    </section>
  );
}

function StageDetail({ stage, index }: { stage: SentenceStage; index: number }) {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Stage {index + 1} of {sentenceStages.length}
        </p>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-stone-900">
            {stage.title}
          </h2>
          <p lang="de" className="text-base font-medium text-stone-500">
            {stage.titleDe}
          </p>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <p lang="en" className="text-sm text-stone-700">
            <span className="font-semibold">Goal: </span>
            {stage.goal.en}
          </p>
          <p lang="de" className="text-sm text-stone-600">
            <span className="font-semibold">Ziel: </span>
            {stage.goal.de}
          </p>
        </div>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
            Formula
          </p>
          <p lang="de" className="mt-1 text-base font-semibold text-amber-950">
            {stage.formula}
          </p>
          <p lang="en" className="mt-3 text-sm text-stone-700">
            {stage.explanationEn}
          </p>
          <p lang="de" className="mt-1 text-sm text-stone-600">
            {stage.explanationDe}
          </p>
        </div>
      </header>

      <section aria-labelledby="examples-heading" className="mt-6">
        <h3 id="examples-heading" className="text-lg font-semibold text-stone-900">
          Examples
        </h3>
        <p className="mt-1 text-sm text-stone-500">
          Listen to each sentence, then open the breakdown to see how it works.
        </p>
        <div className="mt-3 space-y-3">
          {stage.examples.map((example) => (
            <ExampleCard key={example.de} example={example} />
          ))}
        </div>
      </section>

      <div className="mt-6 border-t border-stone-200 pt-6">
        <PracticeSection stage={stage} />
      </div>
    </article>
  );
}

export function SentenceConstructionLab() {
  const [activeStageId, setActiveStageId] = useState(sentenceStages[0].id);
  const activeIndex = sentenceStages.findIndex(
    (stage) => stage.id === activeStageId,
  );
  const activeStage = sentenceStages[activeIndex] ?? sentenceStages[0];

  return (
    <div className="space-y-8">
      <section aria-labelledby="stages-heading">
        <h2
          id="stages-heading"
          className="text-2xl font-bold tracking-tight text-stone-900"
        >
          Eight stages of German sentence building
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-stone-600">
          Choose a stage, study the pattern, and build the practice sentences.
          The stages move from a simple subject and verb to questions and
          commands.
        </p>
        <div className="mt-4">
          <StageTabs activeId={activeStage.id} onSelect={setActiveStageId} />
        </div>
      </section>

      <StageDetail key={activeStage.id} stage={activeStage} index={activeIndex} />

      <AnalyserSection />
    </div>
  );
}
