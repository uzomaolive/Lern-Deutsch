"use client";

import { useMemo, useState } from "react";
import { SpeakButton } from "@/components/ui/SpeakButton";
import type { VocabGroup, VocabItem } from "@/content/schema";

function VocabRowsTable({
  items,
  showEnglish,
  label,
}: {
  items: VocabItem[];
  showEnglish: boolean;
  label: string;
}) {
  return (
    <div
      role="region"
      aria-label={`${label} vocabulary table`}
      tabIndex={0}
      className="overflow-x-auto rounded-lg border border-stone-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
    >
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{label} vocabulary</caption>
        <thead>
          <tr className="bg-stone-50">
            <th scope="col" className="px-3 py-2 font-semibold text-stone-900">
              Deutsch
            </th>
            <th scope="col" className="px-3 py-2 font-semibold text-stone-900">
              English
            </th>
            <th scope="col" className="hidden px-3 py-2 font-semibold text-stone-900 sm:table-cell">
              Part
            </th>
            <th scope="col" className="hidden px-3 py-2 font-semibold text-stone-900 md:table-cell">
              Plural
            </th>
            <th scope="col" className="hidden px-3 py-2 font-semibold text-stone-900 lg:table-cell">
              Note
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="odd:bg-white even:bg-stone-50">
              <td lang="de" className="px-3 py-2 text-stone-800">
                <span className="inline-flex items-center gap-2">
                  {item.de}
                  {item.audio ? <SpeakButton text={item.de} /> : null}
                </span>
              </td>
              <td lang="en" className="px-3 py-2 text-stone-600">
                {showEnglish ? (
                  item.en
                ) : (
                  <span aria-label="English hidden">•••</span>
                )}
              </td>
              <td className="hidden px-3 py-2 text-stone-600 sm:table-cell">
                {item.part ?? "-"}
              </td>
              <td lang="de" className="hidden px-3 py-2 text-stone-600 md:table-cell">
                {item.plural ?? "-"}
              </td>
              <td className="hidden px-3 py-2 text-stone-500 lg:table-cell">
                {item.tip ?? "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function matchesQuery(item: VocabItem, query: string): boolean {
  if (!query) return true;
  return [item.de, item.en, item.part, item.plural, item.tip]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(query);
}

export function VocabTable({
  items,
  groups,
}: {
  items: VocabItem[];
  groups?: VocabGroup[];
}) {
  const [query, setQuery] = useState("");
  const [showEnglish, setShowEnglish] = useState(true);
  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = useMemo(
    () => items.filter((item) => matchesQuery(item, normalizedQuery)),
    [items, normalizedQuery],
  );

  const toolbar = (
    <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <label className="relative block flex-1">
        <span className="sr-only">Search vocabulary</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search words or translations"
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        />
      </label>
      <div className="flex shrink-0 items-center gap-2">
        <span className="text-xs text-stone-500">
          {filteredItems.length} of {items.length} words
        </span>
        <button
          type="button"
          aria-pressed={showEnglish}
          onClick={() => setShowEnglish((show) => !show)}
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          {showEnglish ? "Hide English" : "Show English"}
        </button>
      </div>
    </div>
  );

  if (!groups || groups.length === 0) {
    return (
      <div>
        {toolbar}
        {filteredItems.length === 0 ? (
          <p
            role="status"
            className="rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-600"
          >
            No words match &ldquo;{query.trim()}&rdquo;.
          </p>
        ) : (
          <VocabRowsTable
            items={filteredItems}
            showEnglish={showEnglish}
            label="Lesson"
          />
        )}
      </div>
    );
  }

  const groupedParts = new Set(groups.flatMap((group) => group.parts));
  const ungroupedItems = filteredItems.filter(
    (item) => item.part === undefined || !groupedParts.has(item.part),
  );
  const groupResults = groups
    .map((group) => ({
      group,
      items: filteredItems.filter(
        (item) => item.part !== undefined && group.parts.includes(item.part),
      ),
    }))
    .filter((result) => result.items.length > 0);

  return (
    <div>
      {toolbar}
      {filteredItems.length === 0 ? (
        <p
          role="status"
          className="rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-600"
        >
          No words match &ldquo;{query.trim()}&rdquo;.
        </p>
      ) : (
        <div className="space-y-6">
          {groupResults.map(({ group, items: groupItems }) => (
            <section key={group.title}>
              <h3 className="mb-2 text-base font-semibold text-stone-900">
                {group.title}{" "}
                <span className="text-sm font-normal text-stone-500">
                  ({groupItems.length})
                </span>
              </h3>
              <VocabRowsTable
                items={groupItems}
                showEnglish={showEnglish}
                label={group.title}
              />
            </section>
          ))}
          {ungroupedItems.length > 0 ? (
            <section>
              <h3 className="mb-2 text-base font-semibold text-stone-900">
                More words{" "}
                <span className="text-sm font-normal text-stone-500">
                  ({ungroupedItems.length})
                </span>
              </h3>
              <VocabRowsTable
                items={ungroupedItems}
                showEnglish={showEnglish}
                label="More words"
              />
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
