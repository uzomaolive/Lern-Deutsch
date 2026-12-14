"use client";

import { useEffect, useRef, useState } from "react";
import { SpeakButton } from "@/components/ui/SpeakButton";
import type {
  BilingualText,
  DialogueLine,
  SurvivalCategory,
  SurvivalCategoryId,
  SurvivalRegister,
} from "@/content/survival";

type ActiveCategory = "all" | SurvivalCategoryId;

const REGISTER_LABELS: Record<SurvivalRegister, string> = {
  formal: "Formal (Sie)",
  informal: "Informal (du)",
  neutral: "Neutral",
};

const REGISTER_STYLES: Record<SurvivalRegister, string> = {
  formal: "border-stone-300 bg-blue-50 text-blue-900",
  informal: "border-stone-300 bg-emerald-50 text-emerald-900",
  neutral: "border-stone-300 bg-stone-50 text-stone-700",
};

function RegisterBadge({ register }: { register: SurvivalRegister }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-xs font-medium ${REGISTER_STYLES[register]}`}
    >
      {REGISTER_LABELS[register]}
    </span>
  );
}

function BilingualNote({ note }: { note: BilingualText }) {
  return (
    <div className="mt-2 rounded-md bg-stone-100 px-3 py-2 text-xs text-stone-600">
      <p lang="de">
        <span className="font-semibold text-stone-700">Hinweis:</span> {note.de}
      </p>
      <p className="mt-1">
        <span className="font-semibold text-stone-700">Note:</span> {note.en}
      </p>
    </div>
  );
}

function CategoryIntro({ text }: { text: BilingualText }) {
  return (
    <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
      <p className="text-stone-700">
        <span className="mr-2 rounded bg-stone-100 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-stone-500">
          DE
        </span>
        <span lang="de">{text.de}</span>
      </p>
      <p className="text-stone-600">
        <span className="mr-2 rounded bg-stone-100 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-stone-500">
          EN
        </span>
        {text.en}
      </p>
    </div>
  );
}

function speakerInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function DialogueRow({
  line,
  accent,
}: {
  line: DialogueLine;
  accent: string;
}) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${accent}`}
      >
        {speakerInitials(line.speaker)}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="font-semibold text-stone-800">{line.speaker}</span>
          <span className="text-stone-500">({line.role})</span>
          <RegisterBadge register={line.register} />
        </div>
        <div className="mt-1 flex items-start gap-2">
          <SpeakButton
            text={line.de}
            label={`Hear ${line.speaker}: ${line.de}`}
            className="mt-0.5 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p lang="de" className="text-sm text-stone-900">
              {line.de}
            </p>
            <p className="mt-0.5 text-sm text-stone-600">{line.en}</p>
            {line.note ? <BilingualNote note={line.note} /> : null}
          </div>
        </div>
      </div>
    </li>
  );
}

function CategorySection({
  category,
  number,
  total,
}: {
  category: SurvivalCategory;
  number: number;
  total: number;
}) {
  const speakers = Array.from(new Set(category.dialogue.map((line) => line.speaker)));
  const accents = ["bg-amber-100 text-amber-900", "bg-stone-200 text-stone-800"];
  const isFormal = category.dialogueRegister === "formal";

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className="scroll-mt-6 rounded-xl border border-stone-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
            Category {number} of {total}
          </p>
          <h2
            id={`${category.id}-title`}
            className="mt-1 text-2xl font-bold tracking-tight text-stone-900"
          >
            {category.title}
          </h2>
          <p lang="de" className="text-base font-medium text-stone-600">
            {category.titleDe}
          </p>
        </div>
        <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700">
          {isFormal ? "Dialogue: formal (Sie)" : "Dialogue: informal (du)"}
        </span>
      </div>

      <CategoryIntro text={category.intro} />

      <div className="mt-6">
        <h3 className="text-lg font-semibold text-stone-900">Phrases</h3>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {category.phrases.map((phrase) => (
            <li
              key={phrase.de}
              className="rounded-lg border border-stone-200 bg-stone-50 p-3"
            >
              <div className="flex items-start gap-2">
                <SpeakButton
                  text={phrase.de}
                  label={`Hear: ${phrase.de}`}
                  className="mt-0.5 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p lang="de" className="text-sm font-medium text-stone-900">
                      {phrase.de}
                    </p>
                    <RegisterBadge register={phrase.register} />
                  </div>
                  <p className="mt-1 text-sm text-stone-600">{phrase.en}</p>
                  {phrase.note ? <BilingualNote note={phrase.note} /> : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-lg border border-stone-200 bg-stone-50 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold text-stone-900">Dialogue</h3>
          <p className="text-xs text-stone-500">
            {isFormal
              ? "Both speakers use formal Sie."
              : "Both speakers use informal du."}
          </p>
        </div>
        <ol className="mt-3 space-y-4">
          {category.dialogue.map((line, index) => (
            <DialogueRow
              key={`${line.speaker}-${index}`}
              line={line}
              accent={accents[speakers.indexOf(line.speaker) % accents.length]}
            />
          ))}
        </ol>
      </div>

      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        <h3 className="text-base font-semibold">Tips</h3>
        <ul className="mt-2 space-y-3">
          {category.tips.map((tip) => (
            <li key={tip.de}>
              <p lang="de" className="font-medium">
                {tip.de}
              </p>
              <p className="mt-0.5 text-amber-900">{tip.en}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4 text-xs text-stone-500">
        <span>
          {category.phrases.length} phrases and {category.dialogue.length} dialogue
          lines
        </span>
        <a
          href="#categories"
          className="font-medium text-amber-700 hover:text-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Back to all categories
        </a>
      </div>
    </section>
  );
}

function categoryIdFromHash(
  categories: SurvivalCategory[],
  hash: string,
): SurvivalCategoryId | null {
  const match = categories.find((category) => category.id === hash);
  return match ? match.id : null;
}

export function SurvivalPhrases({
  categories,
}: {
  categories: SurvivalCategory[];
}) {
  const [activeId, setActiveId] = useState<ActiveCategory>("all");
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollOnShowAll = useRef(false);

  useEffect(() => {
    function syncFromHash() {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const categoryId = categoryIdFromHash(categories, hash);
      if (categoryId) {
        setActiveId(categoryId);
      } else if (hash === "" || hash === "categories") {
        setActiveId("all");
      }
    }

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [categories]);

  useEffect(() => {
    if (activeId === "all") {
      if (scrollOnShowAll.current) {
        scrollOnShowAll.current = false;
        containerRef.current?.scrollIntoView({ block: "start" });
      }
      return;
    }
    document.getElementById(activeId)?.scrollIntoView({ block: "start" });
  }, [activeId]);

  function showCategory(id: SurvivalCategoryId) {
    setActiveId(id);
    const nextHash = `#${id}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash);
    }
  }

  function showAll() {
    scrollOnShowAll.current = activeId !== "all";
    setActiveId("all");
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
  }

  const visibleCategories =
    activeId === "all"
      ? categories
      : categories.filter((category) => category.id === activeId);
  const activeCategory = categories.find((category) => category.id === activeId);

  return (
    <div ref={containerRef} id="categories" className="scroll-mt-6">
      <div className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-stone-900">
              Browse by situation
            </h2>
            <p className="text-sm text-stone-500">
              Show one category or read all eight. Every section also works as a
              direct link.
            </p>
          </div>
          <p className="text-xs text-stone-500">
            {activeId === "all"
              ? "Showing 8 of 8 categories"
              : "Showing 1 of 8 categories"}
          </p>
        </div>
        <div
          role="group"
          aria-label="Filter by category"
          className="mt-3 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={showAll}
            aria-pressed={activeId === "all"}
            className={`rounded-lg border px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
              activeId === "all"
                ? "border-amber-500 bg-amber-50 font-semibold text-amber-900"
                : "border-stone-300 bg-white text-stone-700 hover:border-amber-500 hover:text-amber-700"
            }`}
          >
            All 8
          </button>
          {categories.map((category) => {
            const isActive = activeId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => showCategory(category.id)}
                aria-pressed={isActive}
                className={`rounded-lg border px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  isActive
                    ? "border-amber-500 bg-amber-50 font-semibold text-amber-900"
                    : "border-stone-300 bg-white text-stone-700 hover:border-amber-500 hover:text-amber-700"
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>
        <p role="status" className="sr-only">
          {activeId === "all"
            ? "Showing all eight categories."
            : `Showing ${activeCategory?.title ?? "the selected category"}.`}
        </p>
      </div>

      <div className="mt-6 space-y-8">
        {visibleCategories.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            number={categories.indexOf(category) + 1}
            total={categories.length}
          />
        ))}
      </div>
    </div>
  );
}
