import type { SiteNavIcon } from "@/lib/navigation/site-nav";

const ICON_PATHS: Record<SiteNavIcon, string[]> = {
  book: [
    "M12 7v14",
    "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  ],
  target: [
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z",
    "M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z",
    "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  ],
  mic: [
    "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",
    "M19 10v2a7 7 0 0 1-14 0v-2",
    "M12 19v3",
  ],
  compass: [
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z",
    "m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z",
  ],
  chart: ["M3 3v18h18", "M7 16v-5", "M12 16V8", "M17 16v-8"],
  chat: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
  spark: [
    "m12 3-1.9 5.8L4 10.7l6.1 1.9L12 18.5l1.9-5.9 6.1-1.9-6.1-1.9L12 3Z",
  ],
};

export function NavIcon({
  icon,
  className,
}: {
  icon: SiteNavIcon;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? "h-4 w-4"}
    >
      {ICON_PATHS[icon].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

export function ChevronDown() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 text-stone-500 transition-colors group-hover:text-amber-800"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="text-lg leading-none">
      {open ? "✕" : "☰"}
    </span>
  );
}
