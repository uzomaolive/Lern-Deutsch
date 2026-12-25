import { levels } from "@/content";
import { estimateLessonMinutes } from "@/lib/content/duration";
import type { SidebarLevel } from "./course";

/**
 * Slim course metadata for the persistent sidebar. Full lesson content stays
 * on the server; only titles, status, counts, and estimate durations cross
 * into client components.
 */
export function buildSidebarLevels(): SidebarLevel[] {
  return levels.map((level) => ({
    id: level.id,
    title: level.title,
    subtitle: level.subtitle,
    units: level.units.map((unit) => ({
      id: unit.id,
      title: unit.title,
      lessons: unit.lessons.map((lesson) => ({
        id: lesson.id,
        title: lesson.title,
        status: lesson.status,
        exerciseCount: lesson.exercises.length,
        durationMinutes: estimateLessonMinutes({
          sections: lesson.sections.length,
          exercises: lesson.exercises.length,
          vocab: lesson.vocab.length,
        }),
      })),
    })),
  }));
}
