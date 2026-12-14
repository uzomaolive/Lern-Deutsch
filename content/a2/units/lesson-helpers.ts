import type { Exercise, Lesson } from "../../schema";

/** Compact exercise factories for authoring A2 lessons. */

export function mc(
  id: string,
  title: string,
  instruction: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  explain: string,
): Exercise {
  return {
    id,
    type: "multiple-choice",
    title,
    instruction,
    prompt,
    options,
    correctIndex,
    explain,
  };
}

export function fill1(
  id: string,
  title: string,
  instruction: string,
  sentence: string,
  answer: string,
  explain: string,
  hint?: string,
  translation?: string,
): Exercise {
  return {
    id,
    type: "fill-blank",
    title,
    instruction,
    sentence,
    translation,
    blanks: [{ answers: [answer], hint }],
    explain,
  };
}

export function wo(
  id: string,
  title: string,
  instruction: string,
  chunks: string[],
  explain: string,
  translation?: string,
): Exercise {
  return {
    id,
    type: "word-order",
    title,
    instruction,
    chunks,
    translation,
    explain,
  };
}

export function match(
  id: string,
  title: string,
  instruction: string,
  pairs: [string, string][],
): Exercise {
  return { id, type: "matching", title, instruction, pairs };
}

export function listen(
  id: string,
  title: string,
  instruction: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  explain: string,
): Exercise {
  return {
    id,
    type: "listening",
    title,
    instruction,
    prompt,
    options,
    correctIndex,
    explain,
  };
}

export function cards(
  id: string,
  title: string,
  instruction: string,
  items: { front: string; back: string }[],
): Exercise {
  return {
    id,
    type: "flashcard",
    title,
    instruction,
    items: items.map((item) => ({ ...item, frontAudio: true })),
  };
}

export function write(
  id: string,
  title: string,
  instruction: string,
  prompt: string,
  points: string[],
  modelAnswer: string,
  wordCount = "circa 30 Wörter",
): Exercise {
  return {
    id,
    type: "writing",
    title,
    instruction,
    prompt,
    points,
    modelAnswer,
    wordCount,
  };
}

/**
 * Adds short vocabulary review tasks until a ready lesson reaches the
 * minimum number of exercises. Lessons that already meet the minimum are
 * returned unchanged.
 */
export function padLesson(lesson: Lesson, minimum = 10): Lesson {
  if (lesson.status !== "ready" || lesson.exercises.length >= minimum) {
    return lesson;
  }

  const existingIds = new Set(lesson.exercises.map((exercise) => exercise.id));
  const uniqueId = (base: string) => {
    let id = base;
    let suffix = 2;
    while (existingIds.has(id)) {
      id = `${base}-${suffix}`;
      suffix += 1;
    }
    existingIds.add(id);
    return id;
  };

  const exercises = [...lesson.exercises];
  const vocab = lesson.vocab;

  if (exercises.length < minimum && vocab.length >= 4) {
    exercises.push({
      ...match(
        uniqueId(`${lesson.id}-review-match`),
        "Wiederholung: Wortschatz",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        vocab.slice(-4).map((item) => [item.de, item.en] as [string, string]),
      ),
      explain: "These are key words from this lesson. Review them before you move on.",
    });
  }

  if (exercises.length < minimum && vocab.length >= 2) {
    exercises.push(
      cards(
        uniqueId(`${lesson.id}-review-cards`),
        "Wiederholung: Karteikarten",
        "Sagen Sie das Wort laut, dann drehen Sie die Karte um.",
        vocab.slice(-3).map((item) => ({ front: item.de, back: item.en })),
      ),
    );
  }

  return exercises.length === lesson.exercises.length ? lesson : { ...lesson, exercises };
}
