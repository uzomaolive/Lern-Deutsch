import { LearningIcon } from "./LearningIcons";

const SIZE = 24;
const STROKE = 2.5;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ProgressRing({
  percent,
  started,
  complete,
  label,
}: {
  percent: number;
  started: boolean;
  complete: boolean;
  label: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const arcPercent = complete ? 100 : clamped > 0 ? Math.max(clamped, 4) : 0;
  const offset = CIRCUMFERENCE * (1 - arcPercent / 100);

  return (
    <span
      role="img"
      aria-label={label}
      className="relative inline-flex h-6 w-6 shrink-0 items-center justify-center"
    >
      <svg aria-hidden="true" viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-6 w-6 -rotate-90">
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth={STROKE}
          className="text-stone-300"
        />
        {arcPercent > 0 ? (
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            className={complete ? "text-emerald-600" : "text-amber-500"}
          />
        ) : null}
      </svg>
      {complete ? (
        <LearningIcon
          name="check"
          className="absolute h-3 w-3 text-emerald-600"
        />
      ) : started ? (
        <span
          aria-hidden="true"
          className="absolute h-1.5 w-1.5 rounded-full bg-amber-500"
        />
      ) : null}
    </span>
  );
}
