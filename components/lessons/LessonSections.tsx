"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LessonPart, LessonPartSection } from "@/lib/content/lesson-parts";
import { LessonFullView } from "./LessonFullView";
import { LessonGuidedSection } from "./LessonGuidedSection";
import { LessonPartTabs } from "./LessonPartTabs";
import {
  LessonReaderControls,
  type LessonTextSize,
  type LessonViewMode,
} from "./LessonReaderControls";

interface LessonSectionsProps {
  parts: LessonPart[];
  /** Set for lessons with explicit chapter definitions. */
  grouped?: boolean;
  afterSections?: { href: string; label: string } | null;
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

  useEffect(() => {
    function syncFromHash() {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const index = entries.findIndex((entry) => entry.section.id === hash);
      if (index >= 0) setActiveIndex(index);
    }
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [entries]);

  const safeIndex = Math.min(activeIndex, Math.max(0, entries.length - 1));
  const activeEntry = entries[safeIndex];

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
        />
        {grouped ? (
          <LessonPartTabs
            parts={parts}
            activePartIndex={activeEntry.partIndex}
            onSelect={(partIndex) => goTo(partStartIndexes[partIndex] ?? 0)}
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
        />
      ) : (
        <LessonFullView
          parts={parts}
          grouped={grouped}
          showTranslations={showTranslations}
          textSize={textSize}
          afterSections={afterSections}
        />
      )}
    </div>
  );
}
