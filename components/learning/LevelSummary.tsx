export function LevelSummary({
  title,
  subtitle,
  percent,
  completed,
  total,
  mounted,
}: {
  title: string;
  subtitle: string;
  percent: number;
  completed: number;
  total: number;
  mounted: boolean;
}) {
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between gap-2 text-xs text-stone-600">
        <span className="font-medium text-stone-700">
          {title} · {subtitle}
        </span>
        <span>{mounted ? `${percent}%` : null}</span>
      </div>
      <div
        role="progressbar"
        aria-label={`${title} course progress`}
        aria-valuenow={mounted ? percent : 0}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-200"
      >
        <div
          className="h-full rounded-full bg-amber-500 transition-all"
          style={{ width: `${mounted ? percent : 0}%` }}
        />
      </div>
      <p className="mt-1 text-[11px] text-stone-500">
        {mounted
          ? `${completed} of ${total} lessons complete`
          : `${total} lessons`}
      </p>
    </div>
  );
}
