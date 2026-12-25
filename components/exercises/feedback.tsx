import { wordLists } from "../../content/wordlists";
import { splitBilingualExplanation } from "@/lib/content/explanations";

interface FeedbackBannerProps {
  kind: "correct" | "wrong";
  /** The correct answer text shown after a miss. */
  correctText?: string;
  /** Why the correct answer is right (correct state). */
  explainCorrect?: string;
  /** Why the wrong answer was wrong (wrong state). */
  explainWrong?: string;
  /** Legacy fallback shown in both states when the specific reason is absent. */
  explain?: string;
  /** Full English translation of the sentence, when the exercise carries one. */
  translation?: string;
  /** Resolved English explanation, preferred over legacy fields. */
  explainEn?: string;
  /** Resolved German explanation, preferred over legacy fields. */
  explainDe?: string;
}

const CORRECT_MESSAGES = ["Stark!", "Sehr gut!", "Richtig!", "Prima!"];

function pickMessage(messages: string[]): string {
  return messages[Math.floor(Math.random() * messages.length)];
}

// Build a simple German -> English lookup from the curated word lists.
const TRANSLATION_MAP: Map<string, string> = new Map();
for (const wl of wordLists) {
  for (const w of wl.words) {
    // store the exact German side (with article where present) -> English
    TRANSLATION_MAP.set(w.de, w.en);
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** German-aware word boundary: umlauts and ß count as word characters. */
const WORD_CHAR = "[a-zäöüß0-9]";

export function findTranslations(text?: string): Array<[string, string]> {
  if (!text) return [];
  const found: Array<{ de: string; en: string; index: number }> = [];
  const lower = text.toLowerCase();
  // Match whole words only: "er" must not match inside "Lehrer", and
  // "mal" must not match inside "normal" or "einmal".
  for (const [de, en] of TRANSLATION_MAP) {
    const escaped = escapeRegExp(de.toLowerCase());
    const match = lower.match(
      new RegExp(`(?<!${WORD_CHAR})${escaped}(?!${WORD_CHAR})`),
    );
    if (match) {
      found.push({ de, en, index: match.index ?? 0 });
      if (found.length >= 12) break; // safety limit
    }
  }
  // Present the breakdown in sentence order.
  found.sort((a, b) => a.index - b.index);
  return found.map(({ de, en }) => [de, en]);
}

export function splitBilingual(text?: string): { en: string; de: string } | null {
  return splitBilingualExplanation(text);
}

function Explanation({
  reason,
  kind,
  explainEn,
  explainDe,
}: {
  reason: string;
  kind: "correct" | "wrong";
  explainEn?: string;
  explainDe?: string;
}) {
  const bilingual =
    explainEn && explainDe ? { en: explainEn, de: explainDe } : splitBilingual(reason);
  const color = kind === "correct" ? "text-emerald-700" : "text-rose-800/80";
  if (bilingual) {
    return (
      <div className={`mt-1 space-y-1 font-normal ${color}`}>
        <p>
          <span className="font-semibold">Why it is {kind}:</span> {bilingual.en}
        </p>
        <p>
          <span className="font-semibold">Auf Deutsch:</span> {bilingual.de}
        </p>
      </div>
    );
  }
  return (
    <div className={`mt-1 font-normal ${color}`}>
      <div>
        Why it is {kind}: {reason}
      </div>
    </div>
  );
}

export function FeedbackBanner({
  kind,
  correctText,
  explainCorrect,
  explainWrong,
  explain,
  translation,
  explainEn,
  explainDe,
}: FeedbackBannerProps) {
  if (kind === "correct") {
    const reason = explainCorrect ?? explain ?? explainEn ?? "";
    const translations = findTranslations(reason || correctText);
    return (
      <div role="status" className="mt-3 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
        <div className="flex flex-wrap items-center gap-2">
          <span aria-hidden="true">✓</span>
          <span>{pickMessage(CORRECT_MESSAGES)}</span>
          <span lang="en" className="text-xs font-normal uppercase tracking-wide">
            Correct
          </span>
        </div>
        {reason || explainEn ? <Explanation reason={reason || explainEn || ""} kind="correct" explainEn={explainEn} explainDe={explainDe} /> : null}
        {translation ? (
          <div className="mt-1 font-normal text-emerald-700">
            Translation: <span className="italic">{translation}</span>
          </div>
        ) : null}
        {translations.length > 0 ? (
          <div className="mt-2 text-sm text-emerald-700/90">
            <div className="font-semibold">Translations:</div>
            <ul className="mt-1 list-disc list-inside">
              {translations.map(([de, en]) => (
                <li key={de} className="font-normal">
                  {de}: {en}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    );
  }

  const reason = explainWrong ?? explain ?? explainEn ?? "";
  const translations = findTranslations(reason || correctText);
  return (
    <div role="status" className="mt-3 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-900">
      <p className="flex flex-wrap items-center gap-2 font-medium">
        <span aria-hidden="true">×</span>
        <span>Fast! Schau noch einmal hin.</span>
        <span lang="en" className="text-xs font-normal uppercase tracking-wide">
          Not quite yet
        </span>
      </p>
      {correctText ? (
        <p className="mt-1">
          Die richtige Antwort: <span className="font-semibold">{correctText}</span>
        </p>
      ) : null}
      {reason || explainEn ? <Explanation reason={reason || explainEn || ""} kind="wrong" explainEn={explainEn} explainDe={explainDe} /> : null}
      {translation ? (
        <p className="mt-1 text-rose-800/80">
          Translation: <span className="italic">{translation}</span>
        </p>
      ) : null}
      {translations.length > 0 ? (
        <div className="mt-2 text-sm text-rose-800/80">
          <div className="font-semibold">Translations:</div>
          <ul className="mt-1 list-disc list-inside">
            {translations.map(([de, en]) => (
              <li key={de} className="font-normal">
                {de}: {en}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function Stars({ count }: { count: number }) {
  return (
    <span aria-label={`${count} of 3 stars`} className="tracking-wide text-amber-500">
      {"★".repeat(count)}
      <span className="text-stone-300">{"★".repeat(Math.max(0, 3 - count))}</span>
    </span>
  );
}
