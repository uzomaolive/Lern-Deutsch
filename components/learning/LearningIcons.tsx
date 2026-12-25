import type { ShortcutIcon } from "@/lib/navigation/course";

export type LearningIconName =
  | ShortcutIcon
  | "lock"
  | "clock"
  | "chevron-down"
  | "menu"
  | "close"
  | "course"
  | "check"
  | "lightbulb";

const PATHS: Record<LearningIconName, string[]> = {
  progress: ["M4 20V12", "M10 20V6", "M16 20v-4", "M2 20h20"],
  vocabulary: [
    "M12 7v14",
    "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  ],
  speaking: [
    "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",
    "M19 10v2a7 7 0 0 1-14 0v-2",
    "M12 19v3",
  ],
  games: [
    "M7 7h10a5 5 0 0 1 4.9 4l.8 4a2.5 2.5 0 0 1-4.5 2.1L16.5 15h-9l-1.7 2.1A2.5 2.5 0 0 1 1.3 15l.8-4A5 5 0 0 1 7 7Z",
    "M7 11h4",
    "M9 9v4",
    "M15 11h.01",
    "M18 13h.01",
  ],
  exam: [
    "M9 5h6",
    "M8 3h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z",
    "m9 13 2 2 4-4",
  ],
  lock: [
    "M7 11V8a5 5 0 0 1 10 0v3",
    "M6 11h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z",
  ],
  clock: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z", "M12 6v6l4 2"],
  "chevron-down": ["m6 9 6 6 6-6"],
  menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
  close: ["m6 6 12 12", "M18 6 6 18"],
  course: [
    "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z",
    "M4 20.5A2.5 2.5 0 0 1 6.5 18H20",
  ],
  check: ["m5 12 4 4L19 6"],
  lightbulb: [
    "M9 18h6",
    "M10 22h4",
    "M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z",
  ],
};

export function LearningIcon({
  name,
  className = "h-4 w-4",
  label,
}: {
  name: LearningIconName;
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      data-icon={name}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {PATHS[name].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
