"use client";

import type { ReactNode } from "react";
import { ContentBlocks } from "@/components/lessons/blocks";
import { estimateSectionMinutes } from "@/lib/content/duration";
import type { LessonPart } from "@/lib/content/lesson-parts";
import {
  READER_FONT_SIZE,
  type LessonTextSize,
} from "./LessonReaderControls";

export function LessonFullView({
  parts,
  grouped,
  showTranslations,
  textSize,
  afterSections,
  renderPractice,
}: {
  parts: LessonPart[];
  grouped: boolean;
  showTranslations: boolean;
  textSize: LessonTextSize;
  afterSections?: { href: string; label: string } | null;
  renderPractice?: (partIndex: number) => ReactNode;
}) {
  return (
    <div className="space-y-8">
      {parts.map((partItem, partIndex) => {
        const SectionHeading = grouped ? "h3" : "h2";
        return (
          <section
            key={partItem.id}
            aria-labelledby={grouped ? `${partItem.id}-title` : undefined}
            className="space-y-5"
          >
            {grouped ? (
              <header className="border-b border-stone-200 pb-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                  Part {partIndex + 1} of {parts.length}
                </p>
                <h2
                  id={`${partItem.id}-title`}
                  lang="de"
                  className="mt-1 text-2xl font-bold tracking-tight text-stone-900"
                >
                  {partItem.title}
                </h2>
                {partItem.titleEn ? (
                  <p lang="en" className="mt-1 text-sm text-stone-500">
                    {partItem.titleEn}
                  </p>
                ) : null}
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {partItem.summary}
                </p>
              </header>
            ) : null}

            {partItem.sections.map((partSection) => (
              <section
                key={partSection.id}
                id={partSection.id}
                className="scroll-mt-24 rounded-xl border border-stone-200 bg-white p-4 sm:p-6"
              >
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-stone-500">
                  Section {partSection.number} · about{" "}
                  {estimateSectionMinutes(partSection.blocks)} min
                </p>
                <SectionHeading
                  id={`${partSection.id}-heading`}
                  tabIndex={-1}
                  className="scroll-mt-24 text-[1.35em] font-semibold leading-snug text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                >
                  <span lang="de">{partSection.heading}</span>
                  {partSection.headingEn ? (
                    <span
                      lang="en"
                      className="mt-1 block text-[0.7em] font-normal text-stone-500"
                    >
                      ({partSection.headingEn})
                    </span>
                  ) : null}
                </SectionHeading>
                <div
                  className="mt-4"
                  data-text-size={textSize}
                  style={{ fontSize: READER_FONT_SIZE[textSize] }}
                >
                  <ContentBlocks
                    blocks={partSection.blocks}
                    showTranslations={showTranslations}
                  />
                </div>
              </section>
            ))}
            {renderPractice ? renderPractice(partIndex) : null}
          </section>
        );
      })}

      {afterSections ? (
        <div className="flex sm:justify-end">
          <a
            href={afterSections.href}
            aria-label={`Continue to ${afterSections.label}`}
            className="rounded-xl border border-amber-600 bg-amber-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            Continue to {afterSections.label}
          </a>
        </div>
      ) : null}
    </div>
  );
}
