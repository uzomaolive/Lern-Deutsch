"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useProgress } from "@/components/progress/ProgressProvider";
import { useMounted } from "@/hooks/useMounted";
import {
  resolveCurrentLesson,
  type CefrLevelId,
  type SidebarLevel,
} from "@/lib/navigation/course";
import {
  collectExerciseStats,
  lessonProgressFromStats,
  type LessonExerciseStats,
} from "@/lib/navigation/course-progress";
import { CourseSidebarHeader } from "./CourseSidebarHeader";
import { LearningShortcuts } from "./LearningShortcuts";
import { LockedLevelPanel } from "./LockedLevelPanel";
import { SidebarUnit } from "./SidebarUnit";

interface CourseSidebarProps {
  levels: SidebarLevel[];
  showShortcuts?: boolean;
  onClose?: () => void;
  onNavigate?: () => void;
}

function initialUnitKey(
  levels: SidebarLevel[],
  pathname: string,
): string | null {
  const current = resolveCurrentLesson(levels, pathname);
  if (current) return `${current.levelId}/${current.unitId}`;
  const first = levels[0];
  const firstUnit = first?.units[0];
  return first && firstUnit ? `${first.id}/${firstUnit.id}` : null;
}

export function CourseSidebar({
  levels,
  showShortcuts = true,
  onClose,
  onNavigate,
}: CourseSidebarProps) {
  const pathname = usePathname() ?? "";
  const { state } = useProgress();
  const mounted = useMounted();
  const current = resolveCurrentLesson(levels, pathname);

  const listRef = useRef<HTMLDivElement>(null);

  const currentLevelId = current?.levelId ?? null;
  const currentUnitKey = current
    ? `${current.levelId}/${current.unitId}`
    : null;
  const currentKey = current?.key ?? null;
  const routeSignature = `${currentLevelId ?? ""}|${currentUnitKey ?? ""}`;

  const [selection, setSelection] = useState<{
    signature: string;
    activeLevelId: CefrLevelId;
    expandedUnitKey: string | null;
  }>(() => ({
    signature: routeSignature,
    activeLevelId: current?.levelId ?? "a1",
    expandedUnitKey: initialUnitKey(levels, pathname),
  }));

  if (selection.signature !== routeSignature) {
    setSelection({
      signature: routeSignature,
      activeLevelId: currentLevelId ?? selection.activeLevelId,
      expandedUnitKey: currentUnitKey ?? selection.expandedUnitKey,
    });
  }

  const { activeLevelId, expandedUnitKey } = selection;

  function updateSelection(
    patch: Partial<Pick<typeof selection, "activeLevelId" | "expandedUnitKey">>,
  ) {
    setSelection((previous) => ({ ...previous, ...patch }));
  }

  useEffect(() => {
    if (
      !currentKey ||
      activeLevelId !== currentLevelId ||
      expandedUnitKey !== currentUnitKey
    ) {
      return;
    }
    const activeLink =
      listRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (activeLink && typeof activeLink.scrollIntoView === "function") {
      activeLink.scrollIntoView({ block: "nearest" });
    }
  }, [
    activeLevelId,
    currentKey,
    currentLevelId,
    currentUnitKey,
    expandedUnitKey,
  ]);

  const stats = useMemo<Map<string, LessonExerciseStats>>(
    () => (mounted ? collectExerciseStats(state) : new Map()),
    [mounted, state],
  );

  const activeLevel =
    activeLevelId === "a1" || activeLevelId === "a2"
      ? levels.find((level) => level.id === activeLevelId)
      : undefined;
  const lockedLevelId =
    activeLevelId === "b1" || activeLevelId === "b2" ? activeLevelId : null;

  const readyLessons = activeLevel
    ? activeLevel.units.flatMap((unit) =>
        unit.lessons
          .filter((lesson) => lesson.status === "ready")
          .map((lesson) => ({
            key: `${activeLevel.id}/${unit.id}/${lesson.id}`,
            exerciseCount: lesson.exerciseCount,
          })),
      )
    : [];
  const completedLessons = readyLessons.filter(
    (lesson) =>
      lessonProgressFromStats(stats, lesson.key, lesson.exerciseCount).complete,
  ).length;
  const levelPercent =
    readyLessons.length === 0
      ? 0
      : Math.round((completedLessons / readyLessons.length) * 100);

  function handleSelectLevel(levelId: CefrLevelId) {
    if (levelId !== "a1" && levelId !== "a2") {
      updateSelection({ activeLevelId: levelId });
      return;
    }
    const level = levels.find((candidate) => candidate.id === levelId);
    const targetUnitId = level
      ? current?.levelId === levelId
        ? current.unitId
        : level.units[0]?.id
      : undefined;
    updateSelection({
      activeLevelId: levelId,
      expandedUnitKey:
        level && targetUnitId ? `${level.id}/${targetUnitId}` : null,
    });
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <CourseSidebarHeader
        activeLevelId={activeLevelId}
        activeLevel={activeLevel}
        completedLessons={completedLessons}
        totalLessons={readyLessons.length}
        percent={levelPercent}
        mounted={mounted}
        onSelectLevel={handleSelectLevel}
        onClose={onClose}
      />

      {lockedLevelId ? (
        <LockedLevelPanel
          levelId={lockedLevelId}
          onBack={() => handleSelectLevel("a1")}
        />
      ) : activeLevel ? (
        <div
          ref={listRef}
          className="learning-sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-3"
        >
          <ul className="space-y-1">
            {activeLevel.units.map((unit, unitIndex) => {
              const unitKey = `${activeLevel.id}/${unit.id}`;
              return (
                <SidebarUnit
                  key={unit.id}
                  level={activeLevel}
                  unit={unit}
                  unitIndex={unitIndex}
                  open={expandedUnitKey === unitKey}
                  onToggle={() =>
                    updateSelection({
                      expandedUnitKey:
                        expandedUnitKey === unitKey ? null : unitKey,
                    })
                  }
                  currentLessonKey={currentKey ?? undefined}
                  currentUnit={
                    activeLevel.id === currentLevelId &&
                    unitKey === currentUnitKey
                  }
                  stats={stats}
                  mounted={mounted}
                  onNavigate={onNavigate}
                />
              );
            })}
          </ul>
        </div>
      ) : null}

      {showShortcuts ? (
        <div className="shrink-0 border-t border-stone-200 bg-white p-2">
          <LearningShortcuts variant="sidebar" />
        </div>
      ) : null}
    </div>
  );
}
