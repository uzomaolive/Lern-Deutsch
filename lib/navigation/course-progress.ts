import type { ProgressState } from "@/lib/progress/store";
import { EXERCISE_COMPLETED_THRESHOLD } from "@/lib/progress/scoring";
import type { SidebarLessonStatus } from "./course";

export interface LessonExerciseStats {
  attempted: number;
  completed: number;
}

export interface LessonProgressSummary {
  attempted: number;
  completed: number;
  percent: number;
  started: boolean;
  complete: boolean;
}

export interface UnitProgressSummary {
  completed: number;
  total: number;
  percent: number;
}

/** Group exercise records by lesson key without loading full content. */
export function collectExerciseStats(
  state: Pick<ProgressState, "exercises">,
): Map<string, LessonExerciseStats> {
  const stats = new Map<string, LessonExerciseStats>();
  for (const [key, record] of Object.entries(state.exercises)) {
    const colon = key.indexOf(":");
    if (colon <= 0) continue;
    const lessonKey = key.slice(0, colon);
    const current = stats.get(lessonKey) ?? { attempted: 0, completed: 0 };
    current.attempted += 1;
    if (record.best >= EXERCISE_COMPLETED_THRESHOLD) {
      current.completed += 1;
    }
    stats.set(lessonKey, current);
  }
  return stats;
}

export function lessonProgressFromStats(
  stats: ReadonlyMap<string, LessonExerciseStats>,
  lessonKey: string,
  exerciseCount: number,
): LessonProgressSummary {
  const record = stats.get(lessonKey) ?? { attempted: 0, completed: 0 };
  const completed =
    exerciseCount > 0 ? Math.min(record.completed, exerciseCount) : 0;
  const percent =
    exerciseCount > 0 ? Math.round((completed / exerciseCount) * 100) : 0;
  return {
    attempted: record.attempted,
    completed,
    percent,
    started: record.attempted > 0,
    complete: exerciseCount > 0 && completed >= exerciseCount,
  };
}

export function unitProgressFromStats(
  stats: ReadonlyMap<string, LessonExerciseStats>,
  levelId: string,
  unitId: string,
  lessons: ReadonlyArray<{
    id: string;
    status: SidebarLessonStatus;
    exerciseCount: number;
  }>,
): UnitProgressSummary {
  const ready = lessons.filter((lesson) => lesson.status === "ready");
  let completed = 0;
  for (const lesson of ready) {
    const progress = lessonProgressFromStats(
      stats,
      `${levelId}/${unitId}/${lesson.id}`,
      lesson.exerciseCount,
    );
    if (progress.complete) completed += 1;
  }
  return {
    completed,
    total: ready.length,
    percent:
      ready.length === 0 ? 0 : Math.round((completed / ready.length) * 100),
  };
}
