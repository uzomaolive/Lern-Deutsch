import { SpeakButton } from "@/components/ui/SpeakButton";
import type { VocabGroup, VocabItem } from "@/content/schema";

function VocabRowsTable({ items }: { items: VocabItem[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white">
      <table className="w-full border-collapse text-left text-sm">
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
              <td className="px-3 py-2 text-stone-800">
                <span className="inline-flex items-center gap-2">
                  {item.de}
                  {item.audio ? <SpeakButton text={item.de} /> : null}
                </span>
              </td>
              <td className="px-3 py-2 text-stone-600">{item.en}</td>
              <td className="hidden px-3 py-2 text-stone-600 sm:table-cell">
                {item.part ?? "-"}
              </td>
              <td className="hidden px-3 py-2 text-stone-600 md:table-cell">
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

export function VocabTable({
  items,
  groups,
}: {
  items: VocabItem[];
  groups?: VocabGroup[];
}) {
  if (!groups || groups.length === 0) {
    return <VocabRowsTable items={items} />;
  }

  const groupedParts = new Set(groups.flatMap((group) => group.parts));
  const ungroupedItems = items.filter(
    (item) => item.part === undefined || !groupedParts.has(item.part),
  );

  return (
    <div className="space-y-6">
      {groups.map((group) => {
        const groupItems = items.filter(
          (item) => item.part !== undefined && group.parts.includes(item.part),
        );
        if (groupItems.length === 0) return null;
        return (
          <section key={group.title}>
            <h3 className="mb-2 text-base font-semibold text-stone-900">
              {group.title}{" "}
              <span className="text-sm font-normal text-stone-500">
                ({groupItems.length})
              </span>
            </h3>
            <VocabRowsTable items={groupItems} />
          </section>
        );
      })}
      {ungroupedItems.length > 0 ? (
        <section>
          <h3 className="mb-2 text-base font-semibold text-stone-900">
            More words{" "}
            <span className="text-sm font-normal text-stone-500">
              ({ungroupedItems.length})
            </span>
          </h3>
          <VocabRowsTable items={ungroupedItems} />
        </section>
      ) : null}
    </div>
  );
}
