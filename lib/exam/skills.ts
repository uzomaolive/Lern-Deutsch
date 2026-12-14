import type { Exercise } from "@/content/schema";
import type { ProgressState } from "@/lib/progress/store";
import { EXERCISE_COMPLETED_THRESHOLD } from "@/lib/progress/scoring";

/** The four skills the Goethe A1 and A2 exams test. */
export type ExamSkill = "lesen" | "hoeren" | "schreiben" | "sprechen";

export const EXAM_SKILLS: ExamSkill[] = ["lesen", "hoeren", "schreiben", "sprechen"];

export interface SkillEntry {
  lessonId: string;
  exercises: Exercise[];
}

export interface SkillProgress {
  done: number;
  total: number;
  percent: number;
}

const SKILL_LABELS: Record<ExamSkill, string> = {
  lesen: "Lesen",
  hoeren: "Hören",
  schreiben: "Schreiben",
  sprechen: "Sprechen",
};

export function skillLabel(skill: ExamSkill): string {
  return SKILL_LABELS[skill];
}

/**
 * Maps an exam-prep exercise to the skill it trains. The lesson id wins for
 * the dedicated drills, because a writing lesson may contain word-order or
 * multiple-choice support exercises that still belong to Schreiben.
 */
export function skillOfExercise(
  lessonId: string,
  exercise: Exercise,
): ExamSkill | null {
  if (lessonId.includes("sprechen")) return "sprechen";
  if (lessonId.includes("schreiben")) return "schreiben";
  if (lessonId.includes("hoeren")) return "hoeren";

  if (exercise.title.startsWith("Zusatz: Lesen")) return "lesen";
  if (exercise.title.startsWith("Zusatz: Hören")) return "hoeren";
  if (exercise.title.startsWith("Zusatz: Schreiben")) return "schreiben";
  if (exercise.title.startsWith("Zusatz: Sprechen")) return "sprechen";

  if (exercise.title.startsWith("Lesen")) return "lesen";
  if (exercise.title.startsWith("Sprechen")) return "sprechen";
  if (exercise.title.startsWith("Schreiben")) return "schreiben";
  if (exercise.type === "listening") return "hoeren";
  if (exercise.type === "writing") return "schreiben";
  return null;
}

export function emptySkillProgress(): Record<ExamSkill, SkillProgress> {
  return {
    lesen: { done: 0, total: 0, percent: 0 },
    hoeren: { done: 0, total: 0, percent: 0 },
    schreiben: { done: 0, total: 0, percent: 0 },
    sprechen: { done: 0, total: 0, percent: 0 },
  };
}

/**
 * Counts completed exercises per skill. An exercise is complete when its
 * best score reached the same 60 percent threshold the course uses.
 */
export function computeSkillProgress(
  state: ProgressState,
  entries: readonly SkillEntry[],
): Record<ExamSkill, SkillProgress> {
  const total = emptySkillProgress();
  const done = emptySkillProgress();

  for (const entry of entries) {
    for (const exercise of entry.exercises) {
      const skill = skillOfExercise(entry.lessonId, exercise);
      if (!skill) continue;
      total[skill].total += 1;
      const key = `${entry.lessonId}:${exercise.id}`;
      const best = state.exercises[key]?.best ?? 0;
      if (best >= EXERCISE_COMPLETED_THRESHOLD) done[skill].done += 1;
    }
  }

  for (const skill of EXAM_SKILLS) {
    total[skill].done = done[skill].done;
    total[skill].percent =
      total[skill].total === 0
        ? 0
        : Math.round((done[skill].done / total[skill].total) * 100);
  }
  return total;
}

/** Average mastery across all four skills, 0 to 100. */
export function readinessScore(progress: Record<ExamSkill, SkillProgress>): number {
  const values = EXAM_SKILLS.map((skill) => progress[skill].percent);
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

/** All four skills at 60 percent or more means the learner is exam-ready. */
export function isExamReady(progress: Record<ExamSkill, SkillProgress>): boolean {
  return EXAM_SKILLS.every((skill) => progress[skill].percent >= 60);
}
