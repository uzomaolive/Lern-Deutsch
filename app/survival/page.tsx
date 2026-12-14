import type { Metadata } from "next";
import Link from "next/link";
import { SurvivalPhrases } from "@/components/survival/SurvivalPhrases";
import { survivalCategories } from "@/content/survival";

export const metadata: Metadata = {
  title: "German Survival Phrases",
  description:
    "Practical German phrases and dialogues for everyday situations: supermarket, doctor, train station, immigration office, work, bank, apartment, and appointments.",
};

export default function SurvivalPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">
          Course
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Survival phrases</span>
      </nav>

      <header className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Everyday German
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
          German Survival Phrases
        </h1>
        <p className="mt-2 max-w-3xl text-stone-600">
          Eight everyday situations with practical phrases, realistic dialogues,
          and short culture notes. Listen to each line, repeat it aloud, and
          notice whether the situation uses formal Sie or informal du.
        </p>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-semibold">How to use this page</p>
          <p className="mt-1">
            These phrases are a starting point, not a script. In shops, offices,
            and with strangers, start with formal Sie. Switch to du only when the
            other person offers it. Use the buttons below to filter the page or
            the category links to jump straight to a situation.
          </p>
        </div>
        <nav
          aria-label="Survival phrase categories"
          className="mt-4 flex flex-wrap gap-2 text-sm"
        >
          {survivalCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-stone-700 hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              title={`${category.title} (${category.titleDe})`}
            >
              {category.title}
            </a>
          ))}
        </nav>
      </header>

      <section className="mt-8" aria-label="Survival phrases by situation">
        <SurvivalPhrases categories={survivalCategories} />
      </section>
    </div>
  );
}
