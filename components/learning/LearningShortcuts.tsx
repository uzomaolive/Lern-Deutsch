"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LEARNING_SHORTCUTS,
  isLearningShortcutActive,
} from "@/lib/navigation/course";
import { LearningIcon } from "./LearningIcons";

export function LearningShortcuts({
  variant,
}: {
  variant: "sidebar" | "mobile";
}) {
  const pathname = usePathname();
  const stateClass = (active: boolean) =>
    `flex min-w-0 flex-col items-center justify-center gap-1 text-center text-[10px] font-medium leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
      active
        ? "bg-amber-50 text-amber-800"
        : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
    }`;

  if (variant === "sidebar") {
    return (
      <nav aria-label="Learning shortcuts" className="grid grid-cols-5 gap-0.5">
        {LEARNING_SHORTCUTS.map((item) => {
          const active = isLearningShortcutActive(item.href, pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.compactLabel ? item.label : undefined}
              aria-current={active ? "page" : undefined}
              className={`${stateClass(active)} rounded-lg px-0.5 py-2`}
            >
              <LearningIcon name={item.icon} className="h-4 w-4" />
              <span>{item.compactLabel ?? item.label}</span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Mobile learning shortcuts"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <div className="mx-auto grid max-w-2xl grid-cols-5">
        {LEARNING_SHORTCUTS.map((item) => {
          const active = isLearningShortcutActive(item.href, pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`${stateClass(active)} min-h-14 px-1 py-2`}
            >
              <LearningIcon name={item.icon} className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
