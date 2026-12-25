"use client";

export type LessonViewMode = "guided" | "full";
export type LessonTextSize = "sm" | "md" | "lg";

export const READER_FONT_SIZE: Record<LessonTextSize, string> = {
  sm: "0.9375rem",
  md: "1rem",
  lg: "1.125rem",
};

const TEXT_SIZES: ReadonlyArray<{
  id: LessonTextSize;
  short: string;
  label: string;
}> = [
  { id: "sm", short: "A", label: "Small text size" },
  { id: "md", short: "A+", label: "Standard text size" },
  { id: "lg", short: "A++", label: "Large text size" },
];

export function LessonReaderControls({
  viewMode,
  onViewModeChange,
  showTranslations,
  onShowTranslationsChange,
  textSize,
  onTextSizeChange,
  sectionPosition,
  sectionTotal,
  sectionMinutes,
}: {
  viewMode: LessonViewMode;
  onViewModeChange: (mode: LessonViewMode) => void;
  showTranslations: boolean;
  onShowTranslationsChange: (show: boolean) => void;
  textSize: LessonTextSize;
  onTextSizeChange: (size: LessonTextSize) => void;
  sectionPosition: number;
  sectionTotal: number;
  sectionMinutes: number;
}) {
  const progress =
    sectionTotal > 0 ? Math.round((sectionPosition / sectionTotal) * 100) : 0;

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-700">
            Lesson reader
          </p>
          <p className="mt-1 text-sm text-stone-600">
            {viewMode === "guided"
              ? `Section ${sectionPosition} of ${sectionTotal} · about ${sectionMinutes} min`
              : `Full lesson · ${sectionTotal} sections`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Lesson view"
            className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5"
          >
            <button
              type="button"
              aria-pressed={viewMode === "guided"}
              onClick={() => onViewModeChange("guided")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                viewMode === "guided"
                  ? "bg-white text-stone-900 shadow-sm"
                  : "text-stone-600 hover:bg-stone-200 hover:text-stone-900"
              }`}
            >
              Guided
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "full"}
              onClick={() => onViewModeChange("full")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                viewMode === "full"
                  ? "bg-white text-stone-900 shadow-sm"
                  : "text-stone-600 hover:bg-stone-200 hover:text-stone-900"
              }`}
            >
              Full lesson
            </button>
          </div>

          <div
            role="group"
            aria-label="Reading size"
            className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5"
          >
            {TEXT_SIZES.map((size) => {
              const active = textSize === size.id;
              return (
                <button
                  key={size.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={size.label}
                  title={size.label}
                  onClick={() => onTextSizeChange(size.id)}
                  className={`min-w-8 rounded-md px-2 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                    active
                      ? "bg-white text-stone-900 shadow-sm"
                      : "text-stone-600 hover:bg-stone-200 hover:text-stone-900"
                  }`}
                >
                  {size.short}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-pressed={showTranslations}
            aria-label="Show English translations"
            onClick={() => onShowTranslationsChange(!showTranslations)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
              showTranslations
                ? "border-amber-300 bg-amber-50 text-amber-900"
                : "border-stone-300 bg-white text-stone-600 hover:border-amber-500 hover:text-amber-700"
            }`}
          >
            <span>Translations</span>
            <span className="text-[10px] uppercase tracking-wide">
              {showTranslations ? "On" : "Off"}
            </span>
          </button>
        </div>
      </div>

      {viewMode === "guided" ? (
        <div
          role="progressbar"
          aria-label="Lesson section progress"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-stone-200"
        >
          <div
            className="h-full rounded-full bg-amber-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      ) : null}
    </div>
  );
}
