import type { LevelId } from "@/content/schema";

export type CefrLevelId = LevelId | "b1" | "b2";

export type SidebarLessonStatus = "ready" | "planned";

export interface SidebarLesson {
  id: string;
  title: string;
  status: SidebarLessonStatus;
  exerciseCount: number;
  durationMinutes: number;
}

export interface SidebarUnit {
  id: string;
  title: string;
  lessons: SidebarLesson[];
}

export interface SidebarLevel {
  id: LevelId;
  title: string;
  subtitle: string;
  units: SidebarUnit[];
}

export interface CefrLevelOption {
  id: CefrLevelId;
  label: string;
  available: boolean;
}

export interface CurrentLessonLocation {
  key: string;
  levelId: LevelId;
  unitId: string;
  lessonId: string;
  title: string;
  unitTitle: string;
  unitIndex: number;
  lessonNumber: number;
}

export type ShortcutIcon =
  | "progress"
  | "vocabulary"
  | "speaking"
  | "games"
  | "exam";

export interface LearningShortcut {
  href: string;
  label: string;
  compactLabel?: string;
  icon: ShortcutIcon;
}

export const CEFR_LEVELS: readonly CefrLevelOption[] = [
  { id: "a1", label: "A1", available: true },
  { id: "a2", label: "A2", available: true },
  { id: "b1", label: "B1", available: false },
  { id: "b2", label: "B2", available: false },
];

export const LEARNING_SHORTCUTS: readonly LearningShortcut[] = [
  {
    href: "/dashboard",
    label: "My Progress",
    compactLabel: "Progress",
    icon: "progress",
  },
  { href: "/review", label: "Vocabulary", icon: "vocabulary" },
  { href: "/practice", label: "Speaking", icon: "speaking" },
  { href: "/games", label: "Games", icon: "games" },
  { href: "/exam", label: "Exam Prep", icon: "exam" },
];

export function parseLessonPath(pathname: string): {
  levelId: LevelId;
  unitId: string;
  lessonId: string;
} | null {
  const match = /^\/l\/([^/]+)\/([^/]+)\/([^/]+)\/?$/.exec(pathname);
  if (!match) return null;
  const [, levelId, unitId, lessonId] = match;
  if (levelId !== "a1" && levelId !== "a2") return null;
  return { levelId, unitId, lessonId };
}

export function resolveCurrentLesson(
  levels: readonly SidebarLevel[],
  pathname: string,
): CurrentLessonLocation | null {
  const parsed = parseLessonPath(pathname);
  if (!parsed) return null;
  const level = levels.find((candidate) => candidate.id === parsed.levelId);
  if (!level) return null;
  const unitIndex = level.units.findIndex(
    (candidate) => candidate.id === parsed.unitId,
  );
  if (unitIndex < 0) return null;
  const unit = level.units[unitIndex];
  const lessonIndex = unit.lessons.findIndex(
    (candidate) => candidate.id === parsed.lessonId,
  );
  if (lessonIndex < 0) return null;
  const lesson = unit.lessons[lessonIndex];
  return {
    key: `${level.id}/${unit.id}/${lesson.id}`,
    levelId: level.id,
    unitId: unit.id,
    lessonId: lesson.id,
    title: lesson.title,
    unitTitle: unit.title,
    unitIndex: unitIndex + 1,
    lessonNumber: lessonIndex + 1,
  };
}

export function isLearningShortcutActive(
  href: string,
  pathname: string,
): boolean {
  if (href === "/review") {
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`) ||
      pathname === "/vocabulary" ||
      pathname.startsWith("/vocabulary/")
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
