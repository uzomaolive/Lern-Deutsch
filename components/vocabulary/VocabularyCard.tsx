import type { ResolvedVocabItem } from "@/lib/content/vocabulary";
import { SpeakButton } from "@/components/ui/SpeakButton";

export function VocabularyCard({
  item,
  showEnglish,
}: {
  item: ResolvedVocabItem;
  showEnglish: boolean;
}) {
  return (
    <article
      aria-label={`${item.de}: ${item.en}`}
      className="flex h-full flex-col rounded-xl border border-stone-200 bg-white p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p
            lang="de"
            className="text-lg font-semibold leading-snug text-stone-900"
          >
            {item.de}
          </p>
          {item.pronunciation ? (
            <p className="mt-0.5 text-xs font-medium text-stone-500">
              Pronunciation:{" "}
              <span className="font-normal">{item.pronunciation}</span>
            </p>
          ) : null}
        </div>
        <SpeakButton text={item.de} />
      </div>

      <p lang="en" className="mt-1 text-sm text-stone-600">
        {showEnglish ? (
          item.en
        ) : (
          <span className="italic text-stone-400">English hidden</span>
        )}
      </p>

      <ul
        aria-label="Word details"
        className="mt-3 flex flex-wrap gap-1.5 text-xs text-stone-600"
      >
        {item.article ? (
          <li className="rounded-full bg-amber-50 px-2 py-0.5 font-medium text-amber-900">
            Article: {item.article}
          </li>
        ) : null}
        {item.gender ? (
          <li className="rounded-full bg-stone-100 px-2 py-0.5">
            Gender: {item.gender}
          </li>
        ) : null}
        {item.plural ? (
          <li lang="de" className="rounded-full bg-stone-100 px-2 py-0.5">
            Plural: {item.plural}
          </li>
        ) : null}
        {item.part ? (
          <li className="rounded-full border border-stone-200 px-2 py-0.5">
            {item.part}
          </li>
        ) : null}
      </ul>

      {item.example ? (
        <div className="mt-3 rounded-lg bg-stone-50 p-3">
          <div className="flex items-start gap-2">
            <p
              lang="de"
              className="flex-1 text-sm leading-relaxed text-stone-800"
            >
              {item.example}
            </p>
            <SpeakButton text={item.example} />
          </div>
          {showEnglish && item.exampleEn ? (
            <p lang="en" className="mt-1 text-xs italic text-stone-500">
              {item.exampleEn}
            </p>
          ) : null}
        </div>
      ) : null}

      {item.tip ? (
        <p className="mt-2 text-xs leading-relaxed text-stone-500">
          Tip: {item.tip}
        </p>
      ) : null}
    </article>
  );
}
