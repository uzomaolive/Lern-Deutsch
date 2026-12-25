import { SpeakButton } from "@/components/ui/SpeakButton";
import { LearningIcon } from "@/components/learning/LearningIcons";
import { CountryExplorer } from "@/components/lessons/CountryExplorer";
import type { ContentBlock } from "@/content/schema";

const POS_STYLES: Record<string, string> = {
  Nomen: "border-blue-300 bg-blue-50 text-blue-900",
  Verb: "border-emerald-300 bg-emerald-50 text-emerald-900",
  Adjektiv: "border-violet-300 bg-violet-50 text-violet-900",
  Adverb: "border-orange-300 bg-orange-50 text-orange-900",
  Pronomen: "border-rose-300 bg-rose-50 text-rose-900",
  Artikel: "border-amber-300 bg-amber-50 text-amber-900",
  Präposition: "border-cyan-300 bg-cyan-50 text-cyan-900",
  Konjunktion: "border-fuchsia-300 bg-fuchsia-50 text-fuchsia-900",
  Numerale: "border-lime-300 bg-lime-50 text-lime-900",
  Interjektion: "border-red-300 bg-red-50 text-red-900",
};

function posStyles(pos: string): string {
  return (
    POS_STYLES[pos.trim()] ?? "border-stone-300 bg-stone-100 text-stone-800"
  );
}

export function ContentBlocks({
  blocks,
  showTranslations = true,
}: {
  blocks: ContentBlock[];
  showTranslations?: boolean;
}) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={index} className="leading-relaxed text-stone-700">
                {block.text}
              </p>
            );
          case "example":
            return (
              <figure
                key={index}
                className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <p
                    lang="de"
                    className="flex-1 text-[1.125em] font-medium leading-relaxed text-stone-900"
                  >
                    {block.de}
                  </p>
                  <SpeakButton text={block.de} />
                </div>
                {showTranslations && block.en ? (
                  <figcaption
                    lang="en"
                    className="mt-2 border-t border-stone-200 pt-2 text-[0.875em] leading-relaxed text-stone-500"
                  >
                    {block.en}
                  </figcaption>
                ) : null}
              </figure>
            );
          case "gloss":
            return (
              <figure
                key={index}
                className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <p
                    lang="de"
                    className="flex-1 text-[1.125em] font-medium leading-relaxed text-stone-900"
                  >
                    {block.de}
                  </p>
                  <SpeakButton text={block.de} />
                </div>
                {showTranslations && block.en ? (
                  <figcaption
                    lang="en"
                    className="mt-2 border-t border-stone-200 pt-2 text-[0.875em] leading-relaxed text-stone-600"
                  >
                    {block.en}
                  </figcaption>
                ) : null}
                <ul
                  className="mt-3 grid gap-1.5 border-t border-stone-200 pt-3 sm:grid-cols-2"
                  aria-label="Word-by-word breakdown"
                >
                  {block.words.map((word, wordIndex) => (
                    <li
                      key={wordIndex}
                      className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 rounded-lg bg-stone-50 px-2.5 py-1.5 text-[0.875em] leading-snug text-stone-800"
                    >
                      <span lang="de" className="font-semibold">
                        {word.word}
                      </span>
                      <span
                        className={`rounded px-1 py-0.5 text-[0.75em] font-medium ${posStyles(word.pos)}`}
                      >
                        {word.detail ?? word.pos}
                      </span>
                      <span lang="en" className="text-stone-500">
                        ({word.en})
                      </span>
                    </li>
                  ))}
                </ul>
              </figure>
            );
          case "tip":
            return (
              <aside
                key={index}
                role="note"
                aria-label="Tip"
                className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[0.875em] leading-relaxed text-amber-950"
              >
                <LearningIcon
                  name="lightbulb"
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                />
                <p>{block.text}</p>
              </aside>
            );
          case "table":
            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-stone-200 bg-white"
              >
                <div
                  role="region"
                  aria-label={
                    block.caption ? `${block.caption} table` : "Lesson table"
                  }
                  tabIndex={0}
                  className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                >
                  <table className="w-full border-collapse text-left text-[0.875em]">
                    {block.caption ? (
                      <caption className="border-b border-stone-200 bg-stone-50 px-3 py-2 text-left font-semibold text-stone-700">
                        {block.caption}
                      </caption>
                    ) : null}
                    <thead>
                      <tr>
                        {(block.head ?? []).map((cell, cellIndex) => (
                          <th
                            key={cellIndex}
                            scope="col"
                            className="border-b border-stone-200 bg-stone-50 px-3 py-2.5 font-semibold text-stone-900"
                          >
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, rowIndex) => {
                        const speakText = block.rowSpeak?.[rowIndex];
                        return (
                          <tr
                            key={rowIndex}
                            className="odd:bg-white even:bg-stone-50"
                          >
                            {row.map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                className="border-b border-stone-200 px-3 py-2 text-stone-700"
                              >
                                <span className="inline-flex items-center gap-2">
                                  {cellIndex === 0 && speakText ? (
                                    <SpeakButton text={speakText} />
                                  ) : null}
                                  {cell}
                                </span>
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          case "country-explorer":
            return (
              <CountryExplorer
                key={index}
                title={block.title}
                items={block.items}
              />
            );
        }
      })}
    </div>
  );
}
