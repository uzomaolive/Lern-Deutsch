import type { LevelId } from "@/content/schema";
import type { ProgressState } from "@/lib/progress/store";
import { isLessonCompleted } from "@/lib/progress/reducer";

export interface DashboardLesson {
  id: string;
  title: string;
  key: string;
  exerciseKeys: string[];
}

export interface DashboardUnit {
  id: string;
  title: string;
  lessons: DashboardLesson[];
}

export interface DashboardLevel {
  id: LevelId;
  title: string;
  units: DashboardUnit[];
}

export interface LevelProgressSummary {
  total: number;
  completed: number;
  remaining: number;
  percent: number;
  mastered: number;
}

export interface WeakUnit {
  level: LevelId;
  unitId: string;
  title: string;
  percent: number;
  attempted: number;
  href: string;
}

export interface DashboardMetrics {
  levels: Record<LevelId, LevelProgressSummary>;
  lessonsCompleted: number;
  lessonsRemaining: number;
  vocabularyLearned: number;
  grammarMastered: number;
  quizPerformance: number;
  averageExerciseScore: number;
  weakestUnits: WeakUnit[];
  notesCount: number;
  favoritesCount: number;
  difficultCount: number;
  reviewedCards: number;
  reviewDue: number;
  streak: number;
  dailyGoal: number;
  todayExercises: number;
  todayReviews: number;
  dailyPercent: number;
  placementLevel: LevelId | null;
}

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

function emptyLevelSummary(): LevelProgressSummary {
  return { total: 0, completed: 0, remaining: 0, percent: 0, mastered: 0 };
}

export function computeDashboardMetrics(
  levels: readonly DashboardLevel[],
  state: ProgressState,
  today: string,
): DashboardMetrics {
  const summaries: Record<LevelId, LevelProgressSummary> = {
    a1: emptyLevelSummary(),
    a2: emptyLevelSummary(),
    b1: emptyLevelSummary(),
    b2: emptyLevelSummary(),
  };
  const weakest: WeakUnit[] = [];

  for (const level of levels) {
    let total = 0;
    let completed = 0;
    let mastered = 0;
    for (const unit of level.units) {
      const unitScores: number[] = [];
      for (const lesson of unit.lessons) {
        total += 1;
        if (isLessonCompleted(state, lesson.exerciseKeys)) completed += 1;
        let masteredLesson = lesson.exerciseKeys.length > 0;
        for (const key of lesson.exerciseKeys) {
          const best = state.exercises[key]?.best;
          if (best !== undefined) unitScores.push(best);
          if ((best ?? 0) < 80) masteredLesson = false;
        }
        if (masteredLesson) mastered += 1;
      }
      if (unitScores.length > 0) {
        const firstLesson = unit.lessons[0];
        weakest.push({
          level: level.id,
          unitId: unit.id,
          title: unit.title,
          percent: average(unitScores),
          attempted: unitScores.length,
          href: firstLesson ? `/l/${level.id}/${unit.id}/${firstLesson.id}` : "/",
        });
      }
    }
    summaries[level.id] = {
      total,
      completed,
      remaining: total - completed,
      percent: total === 0 ? 0 : Math.round((completed / total) * 100),
      mastered,
    };
  }

  const attemptedScores = Object.values(state.exercises)
    .filter((record) => record.attempts > 0)
    .map((record) => record.best);
  const quizScores = Object.entries(state.exercises)
    .filter(([key, record]) => /quiz|practice-exam/i.test(key) && record.attempts > 0)
    .map(([, record]) => record.best);

  const learnedKeys = new Set<string>();
  for (const [key, record] of Object.entries(state.vocab)) {
    if (record.known || record.correct >= 3) learnedKeys.add(key);
  }
  for (const [key, record] of Object.entries(state.review)) {
    if (record.correct >= 3 && record.intervalDays >= 4) learnedKeys.add(key);
  }

  const activity = state.dailyActivity[today] ?? { exercises: 0, reviews: 0 };
  const dailyTotal = activity.exercises + activity.reviews;
  const reviewEntries = Object.values(state.review);
  const reviewDue = reviewEntries.filter((record) => record.due <= today).length;

  const levelList = Object.values(summaries);
  const lessonsCompleted = levelList.reduce((sum, item) => sum + item.completed, 0);
  const lessonsRemaining = levelList.reduce((sum, item) => sum + item.remaining, 0);
  const grammarMastered = levelList.reduce((sum, item) => sum + item.mastered, 0);
  const goal = state.dailyGoal > 0 ? state.dailyGoal : 10;

  return {
    levels: summaries,
    lessonsCompleted,
    lessonsRemaining,
    vocabularyLearned: learnedKeys.size,
    grammarMastered,
    quizPerformance: average(quizScores),
    averageExerciseScore: average(attemptedScores),
    weakestUnits: weakest.sort((a, b) => a.percent - b.percent).slice(0, 3),
    notesCount: Object.keys(state.notes).length,
    favoritesCount: state.favorites.length,
    difficultCount: state.difficult.length,
    reviewedCards: reviewEntries.length,
    reviewDue,
    streak: state.streak,
    dailyGoal: goal,
    todayExercises: activity.exercises,
    todayReviews: activity.reviews,
    dailyPercent: Math.min(100, Math.round((dailyTotal / goal) * 100)),
    placementLevel: state.placementLevel,
  };
}
