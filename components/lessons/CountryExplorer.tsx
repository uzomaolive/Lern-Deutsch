"use client";

import { useState } from "react";
import { SpeakButton } from "@/components/ui/SpeakButton";
import type { CountryExplorerItem } from "@/content/schema";

interface CountryExplorerProps {
  title?: string;
  items: CountryExplorerItem[];
}

export function CountryExplorer({ title, items }: CountryExplorerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  if (items.length === 0) return null;

  const safeIndex = Math.min(selectedIndex, items.length - 1);
  const selected = items[safeIndex];

  return (
    <section className="rounded-lg border border-stone-200 bg-white p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold text-stone-900">
          {title ?? "Country explorer: choose a country"}
        </h3>
        <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
          Click a country
        </p>
      </div>
      <p className="mt-1 text-sm text-stone-600">
        Select a country to compare its article, origin form, location form,
        destination form, languages, and nationality words.
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item, index) => {
          const active = index === safeIndex;
          return (
            <button
              key={item.country}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedIndex(index)}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                active
                  ? "border-amber-600 bg-amber-600 text-white"
                  : "border-stone-300 bg-white text-stone-700 hover:border-amber-500 hover:text-amber-700"
              }`}
            >
              {item.country}
            </button>
          );
        })}
      </div>

      <div
        role="region"
        aria-label={`Details for ${selected.country}`}
        className="mt-4 rounded-lg border border-stone-200 bg-stone-50 p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-lg font-semibold text-stone-900">
            {selected.country}
          </h4>
          <SpeakButton text={selected.country} />
        </div>
        <p className="mt-1 text-sm text-stone-600">
          {selected.article} · {selected.gender}
        </p>

        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              From (aus + Dativ)
            </dt>
            <dd className="mt-0.5 text-sm text-stone-800">{selected.from}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Where? (in + Dativ)
            </dt>
            <dd className="mt-0.5 text-sm text-stone-800">
              {selected.location}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Going to? (wohin?)
            </dt>
            <dd className="mt-0.5 text-sm text-stone-800">{selected.to}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Language(s)
            </dt>
            <dd className="mt-0.5 flex items-center gap-2 text-sm text-stone-800">
              <span>{selected.languages}</span>
              <SpeakButton text={selected.languages} />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Masculine
            </dt>
            <dd className="mt-0.5 text-sm text-stone-800">
              {selected.masculine}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Feminine
            </dt>
            <dd className="mt-0.5 text-sm text-stone-800">
              {selected.feminine}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
