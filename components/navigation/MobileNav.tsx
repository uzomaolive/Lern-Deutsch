"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { VoicePicker } from "@/components/ui/VoicePicker";
import { siteNavGroups } from "@/lib/navigation/site-nav";
import { ChevronDown, NavIcon } from "./NavIcons";

export function MobileNav({ onClose }: { onClose: () => void }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      id="mobile-site-menu"
      className="border-t border-stone-200 bg-stone-50 xl:hidden"
    >
      <nav
        aria-label="Mobile menu"
        className="mx-auto max-h-[calc(100vh-4rem)] max-w-7xl overflow-y-auto px-4 py-4 sm:px-6"
      >
        <div className="space-y-3">
          {siteNavGroups.map((group) => {
            const isGroupOpen = openGroup === group.label;
            const panelId = `mobile-group-${group.label
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}`;
            return (
              <div
                key={group.label}
                className="overflow-hidden rounded-xl border border-stone-200 bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isGroupOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenGroup(isGroupOpen ? null : group.label)
                  }
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-stone-900 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                >
                  {group.label}
                  <span
                    aria-hidden="true"
                    className={`transition-transform ${
                      isGroupOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown />
                  </span>
                </button>
                {isGroupOpen ? (
                  <div
                    id={panelId}
                    className="border-t border-stone-200 px-4 pb-4 pt-3"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      {group.columns.map((column) => (
                        <div key={column.title}>
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-stone-500">
                            <span className="text-amber-700">
                              <NavIcon
                                icon={column.icon}
                                className="h-3.5 w-3.5"
                              />
                            </span>
                            {column.title}
                          </p>
                          <ul className="mt-1.5 space-y-0.5">
                            {column.items.map((item) => (
                              <li key={`${item.href}-${item.label}`}>
                                <Link
                                  href={item.href}
                                  onClick={onClose}
                                  className="block rounded-lg px-2 py-1.5 text-sm text-stone-700 hover:bg-stone-50 hover:text-stone-900"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {group.footer ? (
                      <Link
                        href={group.footer.href}
                        onClick={onClose}
                        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-amber-700 hover:text-amber-900"
                      >
                        {group.footer.label}
                        <span aria-hidden="true">→</span>
                      </Link>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-white p-3">
            <VoicePicker />
            <div className="sm:hidden">
              <ThemeToggle />
            </div>
            <Link
              href="/"
              onClick={onClose}
              className="rounded-lg bg-amber-600 px-3 py-2 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-500"
            >
              Start learning
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
