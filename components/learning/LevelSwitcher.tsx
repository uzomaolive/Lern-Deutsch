"use client";

import {
  CEFR_LEVELS,
  type CefrLevelId,
} from "@/lib/navigation/course";
import { LearningIcon } from "./LearningIcons";

export function LevelSwitcher({
  activeLevelId,
  availableLevelIds,
  onSelect,
}: {
  activeLevelId: CefrLevelId;
  availableLevelIds: ReadonlySet<CefrLevelId>;
  onSelect: (levelId: CefrLevelId) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Course level"
      className="grid grid-cols-4 gap-1 rounded-xl bg-stone-100 p-1"
    >
      {CEFR_LEVELS.map((level) => {
        const active = activeLevelId === level.id;
        const available = availableLevelIds.has(level.id);
        const label = available
          ? `${level.label} course`
          : `${level.label} course, locked, coming soon`;
        return (
          <button
            key={level.id}
            type="button"
            aria-pressed={active}
            aria-label={label}
            onClick={() => onSelect(level.id)}
            className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
              active
                ? "bg-white text-stone-900 shadow-sm ring-1 ring-amber-300"
                : "text-stone-600 hover:bg-stone-200 hover:text-stone-900"
            }`}
          >
            <span>{level.label}</span>
            {available ? null : (
              <LearningIcon name="lock" className="h-3 w-3" />
            )}
          </button>
        );
      })}
    </div>
  );
}
