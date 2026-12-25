"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AccountNav } from "@/components/auth/AccountNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { VoicePicker } from "@/components/ui/VoicePicker";
import { siteNavGroups } from "@/lib/navigation/site-nav";

function ChevronDown() {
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

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="text-lg leading-none">
      {open ? "✕" : "☰"}
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600 text-xs font-bold text-stone-950"
          >
            DE
          </span>
          <span className="whitespace-nowrap text-lg font-semibold tracking-tight text-stone-900">
            Lern Deutsch
            <span className="hidden text-sm font-normal text-stone-500 sm:inline">
              {" "}
              A1-A2
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden flex-1 items-center gap-0.5 px-4 xl:flex"
        >
          {siteNavGroups.map((group) => (
            <div key={group.label} className="group relative">
              <Link
                href={group.href}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                {group.label}
                <ChevronDown />
              </Link>
              <div className="invisible absolute left-0 top-full z-50 pt-1.5 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div
                  className={`overflow-hidden rounded-xl border border-stone-200 bg-white shadow-lg ${
                    group.columns.length > 2
                      ? "w-[min(820px,92vw)]"
                      : "w-[min(520px,92vw)]"
                  }`}
                >
                  <div className="h-0.5 w-full bg-amber-500" aria-hidden="true" />
                  <div
                    className={`grid gap-6 p-5 ${
                      group.columns.length > 2 ? "grid-cols-4" : "grid-cols-2"
                    }`}
                  >
                    {group.columns.map((column) => (
                      <div key={column.title}>
                        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-stone-500">
                          {column.title}
                        </p>
                        <ul className="space-y-0.5">
                          {column.items.map((item) => (
                            <li key={`${item.href}-${item.label}`}>
                              <Link
                                href={item.href}
                                className="block rounded-lg px-1.5 py-1.5 text-sm text-stone-700 transition-colors hover:bg-stone-50 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                              >
                                <span className="block leading-5">
                                  {item.label}
                                </span>
                                {item.description ? (
                                  <span className="mt-0.5 block text-xs leading-4 text-stone-500">
                                    {item.description}
                                  </span>
                                ) : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  {group.footer ? (
                    <div className="border-t border-stone-200 px-5 py-3">
                      <Link
                        href={group.footer.href}
                        className="inline-flex items-center gap-1 text-sm font-medium text-amber-700 hover:text-amber-900"
                      >
                        {group.footer.label}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <VoicePicker />
          <ThemeToggle />
          <AccountNav />
          <Link
            href="/"
            className="whitespace-nowrap rounded-lg bg-amber-600 px-3 py-2 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            Start learning
          </Link>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <AccountNav />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 bg-white text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-site-menu"
          className="border-t border-stone-200 bg-white xl:hidden"
        >
          <nav
            aria-label="Mobile menu"
            className="mx-auto max-h-[calc(100vh-4rem)] max-w-6xl overflow-y-auto px-4 py-4"
          >
            <div className="space-y-5">
              {siteNavGroups.map((group) => (
                <div key={group.label}>
                  <Link
                    href={group.href}
                    onClick={() => setOpen(false)}
                    className="text-xs font-semibold uppercase tracking-wide text-amber-700"
                  >
                    {group.label}
                  </Link>
                  <div className="mt-2 grid gap-4 sm:grid-cols-2">
                    {group.columns.map((column) => (
                      <div key={column.title}>
                        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                          {column.title}
                        </p>
                        <ul className="mt-1 space-y-0.5">
                          {column.items.map((item) => (
                            <li key={`${item.href}-${item.label}`}>
                              <Link
                                href={item.href}
                                onClick={() => setOpen(false)}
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
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-3 border-t border-stone-200 pt-4">
                <VoicePicker />
                <div className="sm:hidden">
                  <ThemeToggle />
                </div>
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="rounded-lg bg-amber-600 px-3 py-2 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-500"
                >
                  Start learning
                </Link>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
