"use client";

import { LearningIcon } from "./LearningIcons";

export function LockedLevelPanel({
  levelId,
  onBack,
}: {
  levelId: "b1" | "b2";
  onBack: () => void;
}) {
  const label = levelId.toUpperCase();
  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-4">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
        <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-amber-700">
          <LearningIcon
            name="lock"
            label={`${label} locked`}
            className="h-5 w-5"
          />
        </span>
        <p className="mt-3 text-sm font-semibold text-amber-950">
          {label} course is locked
        </p>
        <p className="mt-1 text-xs leading-5 text-amber-900">
          This level is coming soon. Continue with A1, A2, or the B1 pilot
          while the new lessons are being prepared.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-3 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-stone-950 transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Back to A1
        </button>
      </div>
    </div>
  );
}
