"use client";

import type { ReactNode } from "react";
import { ContentBlocks } from "@/components/lessons/blocks";
import type { LessonPart, LessonPartSection } from "@/lib/content/lesson-parts";
import { LessonOutline } from "./LessonOutline";
import {
  READER_FONT_SIZE,
  type LessonTextSize,
} from "./LessonReaderControls";

interface EntrySummary {
  number: number;
  heading: string;
}

export function LessonGuidedSection({
  part,
  section,
  grouped,
  partIndex,
  partCount,
  partSectionIndex,
  previousEntry,
  nextEntry,
  afterSections,
  outlineOpen,
  onToggleOutline,
  onSelectOutline,
  onPrevious,
  onNext,
  showTranslations,
  textSize,
  practice,
  visitedSectionIds,
}: {
  part: LessonPart;
  section: LessonPartSection;
  grouped: boolean;
  partIndex: number;
  partCount: number;
  partSectionIndex: number;
  previousEntry: EntrySummary | null;
  nextEntry: EntrySummary | null;
  afterSections?: { href: string; label: string } | null;
  outlineOpen: boolean;
  onToggleOutline: () => void;
  onSelectOutline: (localIndex: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  showTranslations: boolean;
  textSize: LessonTextSize;
  practice?: ReactNode;
  visitedSectionIds?: ReadonlySet<string>;
}) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4 sm:p-6">
      <LessonOutline
        sections={part.sections}
        activeIndex={partSectionIndex}
        open={outlineOpen}
        onToggle={onToggleOutline}
        onSelect={onSelectOutline}
        visitedSectionIds={visitedSectionIds}
      />

      <div className="mt-4 border-t border-stone-200 pt-5">
        {grouped ? (
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
              Part {partIndex + 1} of {partCount}
            </p>
            <p lang="de" className="mt-1 text-sm font-semibold text-stone-900">
              {part.title}
            </p>
            {part.titleEn ? (
              <p lang="en" className="text-xs text-stone-500">
                {part.titleEn}
              </p>
            ) : null}
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              {part.summary}
            </p>
          </div>
        ) : null}

        <h2
          id={`${section.id}-heading`}
          tabIndex={-1}
          className="scroll-mt-24 text-[1.35em] font-semibold leading-snug text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          <span lang="de">{section.heading}</span>
          {section.headingEn ? (
            <span
              lang="en"
              className="mt-1 block text-[0.7em] font-normal text-stone-500"
            >
              ({section.headingEn})
            </span>
          ) : null}
        </h2>
        <div
          className="mt-4"
          data-text-size={textSize}
          style={{ fontSize: READER_FONT_SIZE[textSize] }}
        >
          <ContentBlocks
            blocks={section.blocks}
            showTranslations={showTranslations}
          />
        </div>

        {practice}

        <nav
          aria-label="Sub-section navigation"
          className="mt-6 flex flex-col-reverse gap-2 border-t border-stone-200 pt-4 sm:flex-row sm:items-center sm:justify-between"
        >
          {previousEntry ? (
            <button
              type="button"
              onClick={onPrevious}
              aria-label={`Previous sub-section: ${previousEntry.number}. ${previousEntry.heading}`}
              className="rounded-xl border border-stone-300 bg-white px-4 py-3 text-left text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <span className="block text-xs font-normal uppercase tracking-wide text-stone-500">
                Previous
              </span>
              <span className="mt-0.5 block">
                {previousEntry.number}. {previousEntry.heading}
              </span>
            </button>
          ) : (
            <span aria-hidden="true" />
          )}

          {nextEntry ? (
            <button
              type="button"
              onClick={onNext}
              aria-label={`Next sub-section: ${nextEntry.number}. ${nextEntry.heading}`}
              className="rounded-xl border border-amber-600 bg-amber-600 px-4 py-3 text-left text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <span className="block text-xs font-normal uppercase tracking-wide text-white">
                Next sub-section
              </span>
              <span className="mt-0.5 block">
                {nextEntry.number}. {nextEntry.heading}
              </span>
            </button>
          ) : afterSections ? (
            <a
              href={afterSections.href}
              aria-label={`Continue to ${afterSections.label}`}
              className="rounded-xl border border-amber-600 bg-amber-600 px-4 py-3 text-left text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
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
