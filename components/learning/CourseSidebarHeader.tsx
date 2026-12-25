import type { CefrLevelId, SidebarLevel } from "@/lib/navigation/course";
import { LearningIcon } from "./LearningIcons";
import { LevelSummary } from "./LevelSummary";
import { LevelSwitcher } from "./LevelSwitcher";

export function CourseSidebarHeader({
  activeLevelId,
  activeLevel,
  availableLevelIds,
  completedLessons,
  totalLessons,
  percent,
  mounted,
  onSelectLevel,
  onClose,
}: {
  activeLevelId: CefrLevelId;
  activeLevel?: SidebarLevel;
  availableLevelIds: ReadonlySet<CefrLevelId>;
  completedLessons: number;
  totalLessons: number;
  percent: number;
  mounted: boolean;
  onSelectLevel: (levelId: CefrLevelId) => void;
  onClose?: () => void;
}) {
  return (
    <div className="shrink-0 border-b border-stone-200 px-4 py-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
          Course navigation
        </p>
        {onClose ? (
          <button
            type="button"
            aria-label="Close course navigation"
            onClick={onClose}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-stone-300 bg-white text-stone-600 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            <LearningIcon name="close" className="h-4 w-4" />
          </button>
        ) : (
          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
            CEFR
          </span>
        )}
      </div>

      <div className="mt-3">
        <LevelSwitcher
          activeLevelId={activeLevelId}
          availableLevelIds={availableLevelIds}
          onSelect={onSelectLevel}
        />
      </div>

      {activeLevel ? (
        <LevelSummary
          title={activeLevel.title}
          subtitle={activeLevel.subtitle}
          percent={percent}
          completed={completedLessons}
          total={totalLessons}
          mounted={mounted}
        />
      ) : null}
    </div>
  );
}
