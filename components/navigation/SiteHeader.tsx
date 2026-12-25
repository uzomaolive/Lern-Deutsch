"use client";

import { useState } from "react";
import Link from "next/link";
import { AccountNav } from "@/components/auth/AccountNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { VoicePicker } from "@/components/ui/VoicePicker";
import { DesktopMegaMenu } from "./DesktopMegaMenu";
import { MobileNav } from "./MobileNav";
import { MenuIcon } from "./NavIcons";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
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

        <DesktopMegaMenu />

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

      {open ? <MobileNav onClose={() => setOpen(false)} /> : null}
    </header>
  );
}
