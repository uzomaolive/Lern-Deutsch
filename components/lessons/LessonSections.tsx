"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { LessonPart, LessonPartSection } from "@/lib/content/lesson-parts";
import type { Exercise, LessonStatus, LevelId } from "@/content/schema";
import {
  readLastLessonSection,
  recordLessonSectionVisit,
  useVisitedSections,
} from "@/lib/lessons/section-visits";
import { LessonExercises, type NextLesson } from "./LessonExercises";
import { estimateSectionMinutes } from "@/lib/content/duration";
import { LessonFullView } from "./LessonFullView";
import { LessonGuidedSection } from "./LessonGuidedSection";
import { LessonPartTabs } from "./LessonPartTabs";
import {
  LessonReaderControls,
  type LessonTextSize,
  type LessonViewMode,
} from "./LessonReaderControls";

export interface LessonPracticeGroup {
  partIndex: number;
  exercises: Exercise[];
}

export interface LessonPracticeConfig {
  levelId: LevelId;
  unitId: string;
  lessonId: string;
  lessonStatus: LessonStatus;
  nextLesson: NextLesson | null;
  completionKeys: string[];
  groups: LessonPracticeGroup[];
}

interface LessonSectionsProps {
  parts: LessonPart[];
  /** Set for lessons with explicit chapter definitions. */
  grouped?: boolean;
  afterSections?: { href: string; label: string } | null;
  lessonKey?: string;
  practice?: LessonPracticeConfig;
}

interface FlatSection {
  partIndex: number;
  partSectionIndex: number;
  part: LessonPart;
  section: LessonPartSection;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function LessonSections({
  parts,
  grouped = parts.length > 1,
  afterSections,
  lessonKey,
  practice,
}: LessonSectionsProps) {
  const entries = useMemo<FlatSection[]>(
    () =>
      parts.flatMap((part, partIndex) =>
        part.sections.map((section, partSectionIndex) => ({
          partIndex,
          partSectionIndex,
          part,
          section,
        })),
      ),
    [parts],
  );

  const partStartIndexes = useMemo(
    () =>
      parts.map((_, index) =>
        parts
          .slice(0, index)
          .reduce((total, part) => total + part.sections.length, 0),
      ),
    [parts],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<LessonViewMode>("guided");
  const [showTranslations, setShowTranslations] = useState(true);
  const [textSize, setTextSize] = useState<LessonTextSize>("md");
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const pendingFocusRef = useRef(false);
  const skipVisitRef = useRef(false);
  const visitedSectionIds = useVisitedSections(lessonKey ?? "");
  const visitedSet = useMemo(
    () => new Set(visitedSectionIds),
    [visitedSectionIds],
  );
  const exerciseCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const group of practice?.groups ?? []) {
      counts[group.partIndex] = group.exercises.length;
    }
    return counts;
  }, [practice]);

  useEffect(() => {
    function syncFromHash() {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const index = entries.findIndex((entry) => entry.section.id === hash);
        if (index >= 0) {
          if (index > 0) skipVisitRef.current = true;
          setActiveIndex(index);
          return;
        }
      }
      if (!lessonKey) return;
      const saved = readLastLessonSection(lessonKey);
      if (!saved) return;
      const savedIndex = entries.findIndex((entry) => entry.section.id === saved);
      if (savedIndex >= 0) {
        if (savedIndex > 0) skipVisitRef.current = true;
        setActiveIndex(savedIndex);
      }
    }
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [entries, lessonKey]);

  const safeIndex = Math.min(activeIndex, Math.max(0, entries.length - 1));
  const activeEntry = entries[safeIndex];

  useEffect(() => {
    if (skipVisitRef.current) {
      skipVisitRef.current = false;
      return;
    }
    if (!lessonKey || !activeEntry) return;
    recordLessonSectionVisit(lessonKey, activeEntry.section.id);
  }, [activeEntry, lessonKey]);

  useEffect(() => {
    if (!pendingFocusRef.current || !activeEntry) return;
    pendingFocusRef.current = false;
    const heading = document.getElementById(
      `${activeEntry.section.id}-heading`,
    );
    if (!(heading instanceof HTMLElement)) return;
    heading.focus({ preventScroll: true });
    if (typeof heading.scrollIntoView === "function") {
      heading.scrollIntoView({
        block: "start",
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  }, [activeEntry, safeIndex]);

  if (entries.length === 0 || !activeEntry) return null;

  const previousEntry = safeIndex > 0 ? entries[safeIndex - 1] : null;
  const nextEntry =
    safeIndex < entries.length - 1 ? entries[safeIndex + 1] : null;

  function goTo(index: number) {
    const clamped = Math.max(0, Math.min(entries.length - 1, index));
    const target = entries[clamped];
    if (!target) return;
    setActiveIndex(clamped);
    setAnnouncement(
      `Section ${target.section.number} of ${entries.length}: ${target.section.heading}`,
    );
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${target.section.id}`);
    }
    if (viewMode === "full") {
      const heading = document.getElementById(
        `${target.section.id}-heading`,
      );
      if (heading instanceof HTMLElement) {
        heading.focus({ preventScroll: true });
        if (typeof heading.scrollIntoView === "function") {
          heading.scrollIntoView({
            block: "start",
            behavior: prefersReducedMotion() ? "auto" : "smooth",
          });
        }
      }
    } else {
      pendingFocusRef.current = true;
    }
  }

  function handleViewChange(mode: LessonViewMode) {
    setViewMode(mode);
    setAnnouncement(
      mode === "full"
        ? `Full lesson view with ${entries.length} sections`
        : `Guided view, section ${activeEntry.section.number} of ${entries.length}`,
    );
  }

  function renderPractice(partIndex: number): ReactNode {
    if (!practice) return null;
    const group = practice.groups.find(
      (candidate) => candidate.partIndex === partIndex,
    );
    if (!group || group.exercises.length === 0) return null;
    const label = grouped ? `Part ${partIndex + 1} practice` : "Lesson practice";
    return (
      <section
        id={`practice-part-${partIndex + 1}`}
        aria-label={label}
        className="mt-8 scroll-mt-24 border-t border-stone-200 pt-6"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-700">
          {label}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-stone-600">
          Pause and practise what you just learned. Your answers are saved
          automatically.
        </p>
        <div className="mt-4 space-y-4">
          <LessonExercises
            levelId={practice.levelId}
            unitId={practice.unitId}
            lessonId={practice.lessonId}
            exercises={group.exercises}
            completionKeys={practice.completionKeys}
            nextLesson={practice.nextLesson}
            lessonStatus={practice.lessonStatus}
            showCompletion={false}
            initialDisplayMode="focus"
          />
        </div>
      </section>
    );
  }

  const isLastSectionOfPart =
    activeEntry.partSectionIndex === activeEntry.part.sections.length - 1;

  return (
    <div id="lesson-reader" className="mt-8 space-y-4">
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      <div className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
        <LessonReaderControls
          viewMode={viewMode}
          onViewModeChange={handleViewChange}
          showTranslations={showTranslations}
          onShowTranslationsChange={setShowTranslations}
          textSize={textSize}
          onTextSizeChange={setTextSize}
          sectionPosition={safeIndex + 1}
          sectionTotal={entries.length}
          sectionMinutes={estimateSectionMinutes(activeEntry.section.blocks)}
        />
        {grouped ? (
          <LessonPartTabs
            parts={parts}
            activePartIndex={activeEntry.partIndex}
            onSelect={(partIndex) => goTo(partStartIndexes[partIndex] ?? 0)}
            exerciseCounts={exerciseCounts}
          />
        ) : null}
      </div>

      {viewMode === "guided" ? (
        <LessonGuidedSection
          part={activeEntry.part}
          section={activeEntry.section}
          grouped={grouped}
          partIndex={activeEntry.partIndex}
          partCount={parts.length}
          partSectionIndex={activeEntry.partSectionIndex}
          previousEntry={
            previousEntry
              ? {
                  number: previousEntry.section.number,
                  heading: previousEntry.section.heading,
                }
              : null
          }
          nextEntry={
            nextEntry
              ? {
                  number: nextEntry.section.number,
                  heading: nextEntry.section.heading,
                }
              : null
          }
          afterSections={afterSections}
          outlineOpen={outlineOpen}
          onToggleOutline={() => setOutlineOpen((open) => !open)}
          onSelectOutline={(localIndex) =>
            goTo((partStartIndexes[activeEntry.partIndex] ?? 0) + localIndex)
          }
          onPrevious={() => goTo(safeIndex - 1)}
          onNext={() => goTo(safeIndex + 1)}
          showTranslations={showTranslations}
          textSize={textSize}
          practice={
            isLastSectionOfPart ? renderPractice(activeEntry.partIndex) : null
          }
          visitedSectionIds={visitedSet}
        />
      ) : (
        <LessonFullView
          parts={parts}
          grouped={grouped}
          showTranslations={showTranslations}
          textSize={textSize}
          afterSections={afterSections}
          renderPractice={practice ? renderPractice : undefined}
        />
      )}
    </div>
  );
}
