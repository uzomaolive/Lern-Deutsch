import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function sourceFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      files.push(...sourceFiles(path));
    } else if (/\.(tsx|ts)$/.test(entry) && !entry.endsWith(".test.ts") && !entry.endsWith(".test.tsx")) {
      files.push(path);
    }
  }
  return files;
}

const COLOR_CLASS =
  /(?<![A-Za-z0-9_-])((?:[a-z-]+:)*(?:bg|text|border|from|to|via|placeholder)-(?:white|black|stone|amber|emerald|rose|red|blue|sky|green|yellow|orange|purple|indigo|slate|gray|neutral|zinc|lime|teal|cyan|violet|fuchsia|pink)(?:-[0-9]+)?(?:\/[0-9]+)?)/g;

const UNCHANGED_ACCENTS = new Set([
  "bg-amber-500",
  "bg-amber-600",
  "bg-amber-700",
  "bg-emerald-500",
  "bg-emerald-700",
  "bg-emerald-800",
  "bg-rose-600",
  "text-white",
  "text-stone-950",
  "border-amber-500",
  "border-emerald-500",
  "border-rose-500",
  "hover:bg-amber-500",
  "hover:bg-emerald-800",
  "hover:border-amber-400",
  "hover:border-amber-500",
  "hover:border-amber-600",
  "hover:border-rose-400",
]);

function escapeClass(cls: string): string {
  return cls.replace(/:/g, "\\:").replace(/\//g, "\\/");
}

function expectedSelectors(cls: string): string[] {
  if (cls.includes("focus") || cls.includes("outline") || cls.includes("ring")) return [];
  if (cls.startsWith("hover:")) return [`.dark .${escapeClass(cls)}:hover`];
  if (cls.startsWith("group-hover:")) return [`.dark .group:hover .${escapeClass(cls)}`];
  if (cls.startsWith("odd:")) return [`.dark .${escapeClass(cls)}:nth-child(odd)`];
  if (cls.startsWith("even:")) return [`.dark .${escapeClass(cls)}:nth-child(2n)`];
  if (cls.startsWith("disabled:")) return [`.dark .${escapeClass(cls)}:disabled`];
  if (cls.startsWith("placeholder:")) return [`.dark .${escapeClass(cls)}::placeholder`];
  return [`.dark .${escapeClass(cls)}`];
}

describe("dark mode coverage", () => {
  const css = readFileSync("app/globals.css", "utf8");
  const used = new Set<string>();
  for (const file of [...sourceFiles("app"), ...sourceFiles("components")]) {
    const text = readFileSync(file, "utf8");
    for (const match of text.matchAll(COLOR_CLASS)) used.add(match[1]);
  }

  it("defines a dark override for every color utility used in the app", () => {
    const missing: string[] = [];
    for (const cls of used) {
      if (UNCHANGED_ACCENTS.has(cls)) continue;
      const selectors = expectedSelectors(cls);
      if (selectors.length === 0) continue;
      if (!selectors.some((selector) => css.includes(selector))) missing.push(cls);
    }
    expect(missing).toEqual([]);
  });

  it("handles striped table rows, translucent panels, and gradients", () => {
    for (const selector of [
      ".dark .odd\\:bg-white:nth-child(odd)",
      ".dark .even\\:bg-stone-50:nth-child(2n)",
      ".dark .bg-white\\/70",
      ".dark .bg-amber-50\\/50",
      ".dark .bg-amber-50\\/60",
      ".dark .from-amber-50",
      ".dark .to-orange-50",
      ".dark .from-amber-200",
      ".dark .to-orange-100",
    ]) {
      expect(css, selector).toContain(selector);
    }
  });
});
