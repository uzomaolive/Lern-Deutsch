import type { Unit } from "../../../schema";
import { sichVorstellenA2 } from "./sich-vorstellen-a2";
import { charaktereigenschaften } from "./charaktereigenschaften";
import { adjektivendungenNominativ } from "./adjektivendungen-nominativ";
import { adjektivendungenAkkusativ } from "./adjektivendungen-akkusativ";
import { grammarBatch1 } from "./grammar-batch-1";
import { grammarBatch2 } from "./grammar-batch-2";
import { grammarBatch3 } from "./grammar-batch-3";
import { grammarBatch4 } from "./grammar-batch-4";
import { werden } from "./werden";
import { padLesson } from "../lesson-helpers";

/**
 * The grammar sequence from Learn German Original's A2 course, added on top
 * of the thematic units. Every lesson is ready and follows the same
 * explanation, vocabulary, and practice pattern.
 */
export const a2Grammatik: Unit = {
  id: "a2-grammatik",
  title: "A2 Grammatik Kurs",
  theme:
    "Learn German Original A2 sequence: adjectives, clauses, past tenses, passive, and exam writing",
  lessons: [
    sichVorstellenA2,
    charaktereigenschaften,
    adjektivendungenNominativ,
    adjektivendungenAkkusativ,
    ...grammarBatch1.slice(0, 4),
    werden,
    ...grammarBatch1.slice(4),
    ...grammarBatch2,
    ...grammarBatch3,
    ...grammarBatch4,
  ].map((lesson) => padLesson(lesson, 10)),
};
