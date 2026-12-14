import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/DashboardView";
import { repository } from "@/content";
import type { LevelId } from "@/content/schema";
import type { DashboardLevel } from "@/lib/dashboard/metrics";

export const metadata: Metadata = {
  title: "Learning Dashboard",
  description:
    "Track A1 and A2 completion, vocabulary learned, grammar mastery, quiz performance, weakest topics, daily goal, and learning streak.",
};

function buildLevels(): DashboardLevel[] {
  return (["a1", "a2"] as LevelId[])
    .map((levelId) => repository.getLevel(levelId))
    .filter((level): level is NonNullable<typeof level> => Boolean(level))
    .map((level) => ({
      id: level.id,
      title: level.title,
      units: level.units.map((unit) => ({
        id: unit.id,
        title: unit.title,
        lessons: unit.lessons
          .filter((lesson) => lesson.status === "ready")
          .map((lesson) => ({
            id: lesson.id,
            title: lesson.title,
            key: repository.lessonKey(level.id, unit.id, lesson.id),
            exerciseKeys: lesson.exercises.map((exercise) =>
              repository.exerciseKey(level.id, unit.id, lesson.id, exercise.id),
            ),
          })),
      })),
    }));
}

export default function DashboardPage() {
  const levels = buildLevels();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <DashboardView levels={levels} />
    </div>
  );
}
