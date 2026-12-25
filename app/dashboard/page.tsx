import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/DashboardView";
import { levels as registeredLevels, repository } from "@/content";
import type { DashboardLevel } from "@/lib/dashboard/metrics";

export const metadata: Metadata = {
  title: "Learning Dashboard",
  description:
    "Track A1 through B1 completion, vocabulary learned, grammar mastery, quiz performance, weakest topics, daily goal, and learning streak.",
};

function buildLevels(): DashboardLevel[] {
  return registeredLevels.map((level) => ({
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
