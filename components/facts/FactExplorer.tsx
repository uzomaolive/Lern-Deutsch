"use client";

import { useMemo, useState } from "react";
import { SpeakButton } from "@/components/ui/SpeakButton";
import {
  didYouKnowFacts,
  factCategories,
  factCategoryLabels,
  type DidYouKnowFact,
  type FactCategory,
} from "@/content/facts";

type CategoryFilter = "all" | FactCategory;

function FactCard({ fact, featured = false }: { fact: DidYouKnowFact; featured?: boolean }) {
  return (
    <article
      className={`rounded-xl border p-5 ${
        featured ? "border-amber-300 bg-amber-50" : "border-stone-200 bg-white"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
          {factCategoryLabels[fact.category]}
        </span>
        {featured ? (
          <span className="text-xs font-semibold uppercase tracking-wide text-amber-700">
            Did you know?
          </span>
        ) : null}
      </div>
      <h3 className="mt-2 text-xl font-semibold text-stone-900">{fact.title}</h3>
      <p className="mt-2 text-sm text-stone-700">{fact.bodyEn}</p>
      <p className="mt-1 text-sm text-stone-600">{fact.bodyDe}</p>
      {fact.exampleDe ? (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-white/70 p-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-stone-800">{fact.exampleDe}</p>
            {fact.exampleEn ? (
              <p className="mt-1 text-xs italic text-stone-500">{fact.exampleEn}</p>
            ) : null}
          </div>
          <SpeakButton text={fact.exampleDe} />
        </div>
      ) : null}
    </article>
  );
}

export function FactExplorer() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [index, setIndex] = useState(0);

  const filtered = useMemo(
    () =>
      category === "all"
        ? didYouKnowFacts
        : didYouKnowFacts.filter((fact) => fact.category === category),
    [category],
  );
  const active = filtered[index % Math.max(1, filtered.length)] ?? didYouKnowFacts[0];

  function selectCategory(next: CategoryFilter) {
    setCategory(next);
    setIndex(0);
  }

  function nextFact() {
    setIndex((value) => (value + 1) % Math.max(1, filtered.length));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Fact categories">
        <button
          type="button"
          onClick={() => selectCategory("all")}
          aria-pressed={category === "all"}
          className={`rounded-lg px-3 py-2 text-sm font-medium ${
            category === "all"
              ? "bg-amber-600 text-stone-950"
              : "border border-stone-300 bg-white text-stone-700 hover:border-amber-500"
          }`}
        >
          All facts ({didYouKnowFacts.length})
        </button>
        {factCategories.map((item) => {
          const count = didYouKnowFacts.filter((fact) => fact.category === item).length;
          return (
            <button
              key={item}
              type="button"
              onClick={() => selectCategory(item)}
              aria-pressed={category === item}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${
                category === item
                  ? "bg-amber-600 text-stone-950"
                  : "border border-stone-300 bg-white text-stone-700 hover:border-amber-500"
              }`}
            >
              {factCategoryLabels[item]} ({count})
            </button>
          );
        })}
      </div>

      {active ? (
        <section aria-labelledby="featured-fact-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="featured-fact-heading" className="text-lg font-semibold text-stone-900">
              Featured fact
            </h2>
            <button
              type="button"
              onClick={nextFact}
              className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-500"
            >
              Another fact
            </button>
          </div>
          <div className="mt-3">
            <FactCard fact={active} featured />
          </div>
        </section>
      ) : null}

      <section aria-labelledby="all-facts-heading">
        <h2 id="all-facts-heading" className="text-lg font-semibold text-stone-900">
          All {category === "all" ? "facts" : factCategoryLabels[category].toLowerCase()}
        </h2>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {filtered.map((fact) => (
            <FactCard key={fact.id} fact={fact} />
          ))}
        </div>
      </section>
    </div>
  );
}
