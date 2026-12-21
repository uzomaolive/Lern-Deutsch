"use client";

import { useEffect, useMemo, useState } from "react";
import { ContentBlocks } from "@/components/lessons/blocks";
import type { LessonPart, LessonPartSection } from "@/lib/content/lesson-parts";

interface LessonSectionsProps {
  parts: LessonPart[];
  afterSections?: { href: string; label: string } | null;
}

interface FlatSection {
  partIndex: number;
  partSectionIndex: number;
  part: LessonPart;
  section: LessonPartSection;
}

function partButtonStyles(active: boolean): string {
  return active
    ? "border-amber-600 bg-amber-50 text-amber-900"
    : "border-stone-200 bg-white text-stone-700 hover:border-amber-500 hover:bg-amber-50";
}

function subSectionStyles(active: boolean): string {
  return active
    ? "bg-amber-100 font-semibold text-amber-900"
    : "text-stone-700 hover:bg-stone-100 hover:text-stone-900";
}

export function LessonSections({ parts, afterSections }: LessonSectionsProps) {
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

  if (entries.length === 0) return null;

  const safeIndex = Math.min(activeIndex, entries.length - 1);
  const activeEntry = entries[safeIndex];
  const previousEntry = safeIndex > 0 ? entries[safeIndex - 1] : null;
  const nextEntry =
    safeIndex < entries.length - 1 ? entries[safeIndex + 1] : null;
  const { part, section } = activeEntry;

  function goTo(index: number) {
    const clamped = Math.max(0, Math.min(entries.length - 1, index));
    setActiveIndex(clamped);
    const target = entries[clamped];
    if (typeof window !== "undefined" && target) {
      window.history.replaceState(null, "", `#${target.section.id}`);
    }
  }

  return (
    <div className="mt-8 space-y-5">
      <nav
        aria-label="Lesson parts"
        className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Lesson roadmap
        </p>
        <p className="mt-1 text-sm text-stone-600">
          This lesson is split into {parts.length} manageable parts. Work
          through one sub-section at a time, then move to the next.
        </p>
        <ol className="mt-3 grid gap-2 sm:grid-cols-2">
          {parts.map((partItem, partIndex) => {
            const isActive = partIndex === activeEntry.partIndex;
            return (
              <li key={partItem.id}>
                <button
                  type="button"
                  onClick={() => goTo(partStartIndexes[partIndex])}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Part ${partIndex + 1} of ${parts.length}: ${partItem.title}`}
                  className={`flex h-full w-full flex-col rounded-lg border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${partButtonStyles(isActive)}`}
                >
                  <span className="text-xs font-medium uppercase tracking-wide text-stone-500">
                    Part {partIndex + 1} of {parts.length}
                  </span>
                  <span className="mt-0.5 text-sm font-semibold">
                    {partItem.title}
                  </span>
                  {partItem.titleEn ? (
                    <span className="text-xs font-normal text-stone-500">
                      {partItem.titleEn}
                    </span>
                  ) : null}
                  <span className="mt-1 text-xs font-normal text-stone-500">
                    {partItem.sections.length} sub-sections
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
        <nav aria-label={`Sub-sections in part ${activeEntry.partIndex + 1}`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Sub-sections in this part
          </p>
          <ol className="mt-2 space-y-1">
            {part.sections.map((partSection, localIndex) => {
              const isActive = partSection.id === section.id;
              return (
                <li key={partSection.id}>
                  <button
                    type="button"
                    onClick={() =>
                      goTo(partStartIndexes[activeEntry.partIndex] + localIndex)
                    }
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Section ${partSection.number}: ${partSection.heading}`}
                    className={`flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${subSectionStyles(isActive)}`}
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-xs">
                      {partSection.number}
                    </span>
                    <span className="min-w-0">
                      <span className="block">{partSection.heading}</span>
                      {partSection.headingEn ? (
                        <span className="block text-xs font-normal text-stone-500">
                          {partSection.headingEn}
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-5 border-t border-stone-200 pt-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                Part {activeEntry.partIndex + 1} of {parts.length}: {part.title}
              </p>
              <p className="mt-1 text-sm text-stone-600">{part.summary}</p>
            </div>
            <p className="shrink-0 text-xs font-medium uppercase tracking-wide text-stone-500">
              Sub-section {activeEntry.partSectionIndex + 1} of{" "}
              {part.sections.length}
            </p>
          </div>

          <h2
            id={section.id}
            className="mt-4 text-xl font-semibold text-stone-900"
          >
            {section.heading}
            {section.headingEn ? (
              <>
                {" "}
                <span className="text-sm font-normal text-stone-500">
                  ({section.headingEn})
                </span>
              </>
            ) : null}
          </h2>
          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-stone-500">
            Lesson section {section.number} of {entries.length}
          </p>
          <div className="mt-4">
            <ContentBlocks blocks={section.blocks} />
          </div>
        </div>

        <nav
          aria-label="Sub-section navigation"
          className="mt-6 flex flex-col-reverse gap-2 border-t border-stone-200 pt-4 sm:flex-row sm:items-center sm:justify-between"
        >
          {previousEntry ? (
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label={`Previous sub-section: ${previousEntry.section.number}. ${previousEntry.section.heading}`}
              className="rounded-lg border border-stone-300 bg-white px-4 py-3 text-left text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <span className="block text-xs font-normal uppercase tracking-wide text-stone-500">
                Previous
              </span>
              <span className="mt-0.5 block">
                {previousEntry.section.number}. {previousEntry.section.heading}
              </span>
            </button>
          ) : (
            <span aria-hidden="true" />
          )}

          {nextEntry ? (
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label={`Next sub-section: ${nextEntry.section.number}. ${nextEntry.section.heading}`}
              className="rounded-lg border border-amber-600 bg-amber-600 px-4 py-3 text-left text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <span className="block text-xs font-normal uppercase tracking-wide text-white">
                Next sub-section
              </span>
              <span className="mt-0.5 block">
                {nextEntry.section.number}. {nextEntry.section.heading}
              </span>
            </button>
          ) : afterSections ? (
            <a
              href={afterSections.href}
              aria-label={`Continue to ${afterSections.label}`}
              className="rounded-lg border border-amber-600 bg-amber-600 px-4 py-3 text-left text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <span className="block text-xs font-normal uppercase tracking-wide text-white">
                Continue
              </span>
              <span className="mt-0.5 block">{afterSections.label}</span>
            </a>
          ) : null}
        </nav>
      </div>
    </div>
  );
}
