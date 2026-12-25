"use client";

export type ExerciseDisplayMode = "list" | "focus";

export function PracticeControls({
  currentSetLength,
  setCount,
  safeSetIndex,
  answeredInSet,
  mounted,
  displayMode,
  onDisplayModeChange,
  onSelectSet,
}: {
  currentSetLength: number;
  setCount: number;
  safeSetIndex: number;
  answeredInSet: number;
  mounted: boolean;
  displayMode: ExerciseDisplayMode;
  onDisplayModeChange: (mode: ExerciseDisplayMode) => void;
  onSelectSet: (index: number) => void;
}) {
  const hasMultipleSets = setCount > 1;
  const setPercent =
    currentSetLength === 0
      ? 0
      : Math.round((answeredInSet / currentSetLength) * 100);

  return (
    <section
      aria-label="Practice controls"
      className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-stone-800">
            {hasMultipleSets
              ? `Practice set ${safeSetIndex + 1} of ${setCount}`
              : "Practice"}
          </p>
          <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-stone-500">
            {mounted
              ? `${answeredInSet} of ${currentSetLength} answered in this ${hasMultipleSets ? "set" : "lesson"}`
              : `${currentSetLength} ${currentSetLength === 1 ? "exercise" : "exercises"}`}
          </p>
        </div>

        {currentSetLength > 1 ? (
          <div
            role="group"
            aria-label="Exercise display"
            className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5"
          >
            <button
              type="button"
              aria-pressed={displayMode === "list"}
              onClick={() => onDisplayModeChange("list")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                displayMode === "list"
                  ? "bg-white text-stone-900 shadow-sm"
                  : "text-stone-600 hover:bg-stone-200 hover:text-stone-900"
              }`}
            >
              Show all
            </button>
            <button
              type="button"
              aria-pressed={displayMode === "focus"}
              onClick={() => onDisplayModeChange("focus")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                displayMode === "focus"
                  ? "bg-white text-stone-900 shadow-sm"
                  : "text-stone-600 hover:bg-stone-200 hover:text-stone-900"
              }`}
            >
              One at a time
            </button>
          </div>
        ) : null}
      </div>

      <div
        role="progressbar"
        aria-label="Practice set progress"
        aria-valuenow={mounted ? answeredInSet : 0}
        aria-valuemin={0}
        aria-valuemax={currentSetLength}
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-200"
      >
        <div
          className="h-full rounded-full bg-amber-500 transition-all"
          style={{ width: `${mounted ? setPercent : 0}%` }}
        />
      </div>

      {hasMultipleSets ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={safeSetIndex === 0}
            onClick={() => onSelectSet(Math.max(0, safeSetIndex - 1))}
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-stone-300 disabled:hover:text-stone-700"
          >
            Previous set
          </button>
          {setCount <= 10 ? (
            Array.from({ length: setCount }, (_, setIndex) => {
              const isActive = setIndex === safeSetIndex;
              return (
                <button
                  key={setIndex}
                  type="button"
                  aria-label={`Practice set ${setIndex + 1}`}
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => onSelectSet(setIndex)}
                  className={`h-9 min-w-9 rounded-lg border px-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                    isActive
                      ? "border-amber-600 bg-amber-600 text-white"
                      : "border-stone-300 bg-white text-stone-700 hover:border-amber-500 hover:text-amber-700"
                  }`}
                >
                  {setIndex + 1}
                </button>
              );
            })
          ) : (
            <label className="flex items-center gap-2 text-sm text-stone-600">
              <span>Jump to set</span>
              <select
                aria-label="Jump to practice set"
                value={safeSetIndex}
                onChange={(event) => onSelectSet(Number(event.target.value))}
                className="rounded-lg border border-stone-300 bg-white px-2 py-2 text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                {Array.from({ length: setCount }, (_, setIndex) => (
                  <option key={setIndex} value={setIndex}>
                    Set {setIndex + 1} of {setCount}
                  </option>
                ))}
              </select>
            </label>
          )}
          <button
            type="button"
            disabled={safeSetIndex === setCount - 1}
            onClick={() => onSelectSet(Math.min(setCount - 1, safeSetIndex + 1))}
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-stone-300 disabled:hover:text-stone-700"
          >
            Next set
          </button>
        </div>
      ) : null}
    </section>
  );
}
