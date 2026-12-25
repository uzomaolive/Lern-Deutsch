"use client";

import type { LessonPartSection } from "@/lib/content/lesson-parts";
import { LearningIcon } from "@/components/learning/LearningIcons";
import { estimateSectionMinutes } from "@/lib/content/duration";

export function LessonOutline({
  sections,
  activeIndex,
  open,
  onToggle,
  onSelect,
  visitedSectionIds,
}: {
  sections: LessonPartSection[];
  activeIndex: number;
  open: boolean;
  onToggle: () => void;
  onSelect: (index: number) => void;
  visitedSectionIds?: ReadonlySet<string>;
}) {
  const panelId = "lesson-outline-panel";

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-left text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
      >
        <span>Lesson contents</span>
        <span className="flex items-center gap-1.5 text-xs font-normal text-stone-500">
          {sections.length}{" "}
          {sections.length === 1 ? "section" : "sections"}
          <LearningIcon
            name="chevron-down"
            className={`h-3.5 w-3.5 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {open ? (
        <ol id={panelId} className="mt-2 space-y-1">
          {sections.map((section, index) => {
            const active = index === activeIndex;
            const visited = visitedSectionIds?.has(section.id) ?? false;
            return (
              <li key={section.id}>
                <button
                  type="button"
                  onClick={() => onSelect(index)}
                  aria-current={active ? "step" : undefined}
                  aria-label={`Section ${section.number}: ${section.heading}${visited ? " (viewed)" : ""}`}
                  className={`flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                    active
                      ? "bg-amber-100 font-semibold text-amber-900"
                      : "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
                  }`}
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[11px]">
                    {section.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span lang="de" className="block">
                      {section.heading}
                    </span>
                    {section.headingEn ? (
                      <span
                        lang="en"
                        className="block text-xs font-normal text-stone-500"
                      >
                        {section.headingEn}
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 flex shrink-0 flex-col items-end gap-1">
                    <span className="text-[10px] font-normal text-stone-500">
                      {estimateSectionMinutes(section.blocks)} min
                    </span>
                    {visited && !active ? (
                      <span
                        aria-hidden="true"
                        className="text-xs font-semibold text-emerald-700"
                      >
                        ✓
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      ) : null}
    </div>
  );
}
