import type { ContentBlock } from "@/content/schema";

export interface LessonDurationInput {
  sections: number;
  exercises: number;
  vocab: number;
}

const BLOCK_WEIGHTS: Record<ContentBlock["type"], number> = {
  paragraph: 1,
  tip: 1,
  example: 2,
  gloss: 3,
  table: 2,
  "country-explorer": 3,
};

/** Rough reading time for one sub-section, shown in the reader outline. */
export function estimateSectionMinutes(blocks: readonly ContentBlock[]): number {
  const total = blocks.reduce((sum, block) => sum + BLOCK_WEIGHTS[block.type], 0);
  return Math.max(1, Math.round(total * 0.8));
}

const MIN_MINUTES = 5;
const MAX_MINUTES = 120;
const VOCAB_WORDS_PER_MINUTE = 40;
const VOCAB_BUDGET = 120;

/**
 * Rough learner time for a lesson, shown in the course sidebar. It counts
 * reading a section, half a minute per exercise, and a capped vocabulary
 * pass, then keeps the result between 5 minutes and 2 hours.
 */
export function estimateLessonMinutes({
  sections,
  exercises,
  vocab,
}: LessonDurationInput): number {
  const reading = Math.max(0, sections);
  const practice = Math.ceil(Math.max(0, exercises) / 2);
  const vocabulary = Math.ceil(
    Math.min(Math.max(0, vocab), VOCAB_BUDGET) / VOCAB_WORDS_PER_MINUTE,
  );
  const raw = 3 + reading + practice + vocabulary;
  return Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, raw));
}
