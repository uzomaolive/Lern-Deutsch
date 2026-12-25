"use client";

import Link from "next/link";
import type { LessonExerciseStats } from "@/lib/navigation/course-progress";
import {
  lessonProgressFromStats,
  unitProgressFromStats,
} from "@/lib/navigation/course-progress";
import type { SidebarLevel, SidebarUnit as SidebarUnitData } from "@/lib/navigation/course";
import { LearningIcon } from "./LearningIcons";
import { ProgressRing } from "./ProgressRing";

interface SidebarUnitProps {
  level: SidebarLevel;
  unit: SidebarUnitData;
  unitIndex: number;
  open: boolean;
  onToggle: () => void;
  currentLessonKey?: string;
  currentUnit: boolean;
  stats: ReadonlyMap<string, LessonExerciseStats>;
  mounted: boolean;
  onNavigate?: () => void;
}

export function SidebarUnit({
  level,
  unit,
  unitIndex,
  open,
  onToggle,
  currentLessonKey,
  currentUnit,
  stats,
  mounted,
  onNavigate,
}: SidebarUnitProps) {
  const panelId = `course-unit-${level.id}-${unit.id}`;
  const progress = unitProgressFromStats(stats, level.id, unit.id, unit.lessons);

  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className={`flex w-full items-start justify-between gap-2 rounded-lg px-2 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
          currentUnit
            ? "bg-amber-50 hover:bg-amber-100"
            : "hover:bg-stone-50"
        }`}
      >
        <span className="min-w-0">
          <span
            className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${
              currentUnit ? "text-amber-800" : "text-stone-500"
            }`}
          >
            Unit {unitIndex + 1}
          </span>
          <span className="mt-0.5 block text-[13px] font-semibold leading-snug text-stone-800">
            {unit.title}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1 pt-1 text-[10px] font-medium text-stone-500">
          {mounted ? (
            <span>
              {progress.completed}/{progress.total}
            </span>
          ) : null}
          <LearningIcon
            name="chevron-down"
            className={`h-3.5 w-3.5 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {open ? (
        <ul
          id={panelId}
          className="mt-1 space-y-0.5 border-l border-stone-200 pl-1.5"
        >
          {unit.lessons.map((lesson, lessonIndex) => {
            const key = `${level.id}/${unit.id}/${lesson.id}`;
            const number = String(lessonIndex + 1).padStart(2, "0");

            if (lesson.status !== "ready") {
              return (
                <li key={lesson.id}>
                  <div className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-stone-500">
                    <span className="w-5 shrink-0 pt-0.5 text-[10px] font-semibold tabular-nums text-stone-400">
                      {number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-2 block text-[13px] leading-snug">
                        {lesson.title}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-stone-500">
                        Coming soon
                      </span>
                    </span>
                    <LearningIcon
                      name="lock"
                      label="Locked lesson"
                      className="mt-0.5 h-4 w-4 shrink-0 text-stone-400"
                    />
                  </div>
                </li>
              );
            }

            const isCurrent = key === currentLessonKey;
            const lessonProgress = lessonProgressFromStats(
              stats,
              key,
              lesson.exerciseCount,
            );

            return (
              <li key={lesson.id}>
                <Link
                  href={`/l/${level.id}/${unit.id}/${lesson.id}`}
                  onClick={onNavigate}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`flex items-start gap-2 rounded-lg px-2 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                    isCurrent
                      ? "bg-amber-100 text-amber-950"
                      : "text-stone-800 hover:bg-amber-50 hover:text-stone-900"
                  }`}
                >
                  <span
                    className={`w-5 shrink-0 pt-0.5 text-[10px] font-semibold tabular-nums ${
                      isCurrent ? "text-amber-800" : "text-stone-400"
                    }`}
                  >
                    {number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`line-clamp-2 block text-[13px] leading-snug ${
                        isCurrent
                          ? "font-semibold text-amber-950"
                          : "font-medium"
                      }`}
                    >
                      {lesson.title}
                    </span>
                    <span
                      className={`mt-0.5 flex items-center gap-1 text-[10px] ${
                        isCurrent ? "text-amber-800" : "text-stone-500"
                      }`}
                    >
                      <LearningIcon name="clock" className="h-3 w-3" />
                      {lesson.durationMinutes} min
                    </span>
                  </span>
                  <ProgressRing
                    percent={lessonProgress.percent}
                    started={lessonProgress.started}
                    complete={lessonProgress.complete}
                    label={`${lesson.title} progress: ${lessonProgress.percent}%`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </li>
  );
}
