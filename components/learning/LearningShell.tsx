"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  resolveCurrentLesson,
  type SidebarLevel,
} from "@/lib/navigation/course";
import { CourseSidebar } from "./CourseSidebar";
import { LearningIcon } from "./LearningIcons";
import { LearningShortcuts } from "./LearningShortcuts";

const FOCUSABLE = 'a[href], button:not([disabled])';

export function LearningShell({
  levels,
  children,
}: {
  levels: SidebarLevel[];
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "";
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawerOpen = drawerPath === pathname;
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const current = resolveCurrentLesson(levels, pathname);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";
    const dialog = drawerRef.current;
    dialog?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerPath(null);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [drawerOpen]);

  const contextLabel = current
    ? `${current.levelId.toUpperCase()} · ${current.title}`
    : levels.length === 1
      ? `${levels[0].title} course`
      : `${levels.map((level) => level.title).join(", ")} courses`;

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-start">
      <aside
        aria-label="Learning sidebar"
        className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 self-start border-r border-stone-200 bg-white lg:block xl:w-80"
      >
        <CourseSidebar levels={levels} />
      </aside>

      <div className="min-w-0 flex-1 pb-16 lg:pb-0">
        <div className="sticky top-16 z-30 flex items-center justify-between gap-3 border-b border-stone-200 bg-white/95 px-4 py-2 backdrop-blur lg:hidden">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              Course
            </p>
            <p className="truncate text-sm font-medium text-stone-900">
              {contextLabel}
            </p>
          </div>
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={drawerOpen}
            aria-controls="mobile-course-drawer"
            aria-label="Open course menu"
            onClick={() => setDrawerPath(pathname)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            <LearningIcon name="course" className="h-4 w-4" />
            Course menu
          </button>
        </div>

        {children}
      </div>

      {drawerOpen ? (
        <>
          <div
            className="learning-drawer-backdrop fixed inset-x-0 bottom-0 top-16 z-[55] lg:hidden"
            aria-hidden="true"
            onClick={() => setDrawerPath(null)}
          />
          <div
            ref={drawerRef}
            id="mobile-course-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Course navigation"
            className="fixed bottom-0 left-0 top-16 z-[60] w-[min(22rem,88vw)] border-r border-stone-200 bg-white shadow-xl lg:hidden"
          >
            <CourseSidebar
              levels={levels}
              showShortcuts={false}
              onClose={() => setDrawerPath(null)}
              onNavigate={() => setDrawerPath(null)}
            />
          </div>
        </>
      ) : null}

      <LearningShortcuts variant="mobile" />
    </div>
  );
}
