import type { Metadata } from "next";
import Link from "next/link";
import { CultureQuiz } from "@/components/culture/CultureQuiz";
import {
  countryFacts,
  cultureFacts,
  cultureQuiz,
  federalStates,
  germanSpeaking,
  languageFacts,
  neighbours,
} from "@/content/culture";

export const metadata: Metadata = {
  title: "Germany and the German Language",
  description:
    "Landeskunde for German learners: Germany's states, neighbours, language facts, culture, and an interactive quiz.",
};

function FactGrid({
  facts,
  columns = 2,
}: {
  facts: { label: string; value: string }[];
  columns?: 2 | 3;
}) {
  return (
    <dl
      className={`grid gap-3 ${columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}
    >
      {facts.map((fact) => (
        <div key={fact.label} className="rounded-xl border border-stone-200 bg-white p-4">
          <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            {fact.label}
          </dt>
          <dd className="mt-1 text-sm font-medium text-stone-900">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function CulturePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">
          Course
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Germany and the German language</span>
      </nav>

      <header className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Landeskunde
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
          Germany and the German Language
        </h1>
        <p className="mt-2 max-w-3xl text-stone-600">
          The facts a German learner should know: the country, its sixteen
          states, its nine neighbours, the German language, and everyday
          culture. The quiz at the end checks what you remember.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <a href="#country" className="rounded-lg border border-stone-300 px-3 py-1.5 text-stone-700 hover:border-amber-500">
            The country
          </a>
          <a href="#states" className="rounded-lg border border-stone-300 px-3 py-1.5 text-stone-700 hover:border-amber-500">
            The states
          </a>
          <a href="#neighbours" className="rounded-lg border border-stone-300 px-3 py-1.5 text-stone-700 hover:border-amber-500">
            Neighbours
          </a>
          <a href="#language" className="rounded-lg border border-stone-300 px-3 py-1.5 text-stone-700 hover:border-amber-500">
            The language
          </a>
          <a href="#culture" className="rounded-lg border border-stone-300 px-3 py-1.5 text-stone-700 hover:border-amber-500">
            Culture
          </a>
          <a href="#quiz" className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 font-medium text-amber-900 hover:border-amber-500">
            Quiz
          </a>
        </div>
      </header>

      <section id="country" className="mt-10 scroll-mt-6">
        <h2 className="text-2xl font-bold text-stone-900">Germany at a glance</h2>
        <p className="mt-1 text-sm text-stone-500">
          Germany is a federal parliamentary republic in central Europe.
        </p>
        <div className="mt-4">
          <FactGrid facts={countryFacts} columns={3} />
        </div>
      </section>

      <section id="states" className="mt-10 scroll-mt-6">
        <h2 className="text-2xl font-bold text-stone-900">The 16 federal states</h2>
        <p className="mt-1 text-sm text-stone-500">
          Each Bundesland has its own capital and some cultural identity. Learn
          the German names and their capitals.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-stone-50">
                <th scope="col" className="px-4 py-2 font-semibold text-stone-900">Bundesland</th>
                <th scope="col" className="px-4 py-2 font-semibold text-stone-900">Capital</th>
              </tr>
            </thead>
            <tbody>
              {federalStates.map((state) => (
                <tr key={state.state} className="odd:bg-white even:bg-stone-50">
                  <td className="px-4 py-2 text-stone-800">{state.state}</td>
                  <td className="px-4 py-2 text-stone-600">{state.capital}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="neighbours" className="mt-10 scroll-mt-6">
        <h2 className="text-2xl font-bold text-stone-900">The nine neighbours</h2>
        <p className="mt-1 text-sm text-stone-500">
          Germany borders nine countries. The direction helps you remember the map.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-stone-50">
                <th scope="col" className="px-4 py-2 font-semibold text-stone-900">Country</th>
                <th scope="col" className="px-4 py-2 font-semibold text-stone-900">Capital</th>
                <th scope="col" className="px-4 py-2 font-semibold text-stone-900">Language</th>
                <th scope="col" className="px-4 py-2 font-semibold text-stone-900">Direction</th>
              </tr>
            </thead>
            <tbody>
              {neighbours.map((neighbour) => (
                <tr key={neighbour.country} className="odd:bg-white even:bg-stone-50">
                  <td className="px-4 py-2 font-medium text-stone-900">{neighbour.country}</td>
                  <td className="px-4 py-2 text-stone-600">{neighbour.capital}</td>
                  <td className="px-4 py-2 text-stone-600">{neighbour.language}</td>
                  <td className="px-4 py-2 text-stone-600">{neighbour.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-xl border border-stone-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-stone-900">Where German is spoken</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {germanSpeaking.map((place) => (
              <li key={place} className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900">
                {place}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="language" className="mt-10 scroll-mt-6">
        <h2 className="text-2xl font-bold text-stone-900">The German language</h2>
        <p className="mt-1 text-sm text-stone-500">
          German is the most widely spoken native language in the European Union.
        </p>
        <div className="mt-4">
          <FactGrid facts={languageFacts} columns={3} />
        </div>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-semibold">A useful language fact</p>
          <p className="mt-1">
            German nouns are always capitalised. Compound nouns take the gender
            of the last word: das Haus + die Tür = die Haustür. The article is
            part of the word, so learn der Tisch, not just Tisch.
          </p>
        </div>
      </section>

      <section id="culture" className="mt-10 scroll-mt-6">
        <h2 className="text-2xl font-bold text-stone-900">Everyday culture</h2>
        <p className="mt-1 text-sm text-stone-500">
          Small facts that make daily life in Germany easier to understand.
        </p>
        <div className="mt-4">
          <FactGrid facts={cultureFacts} columns={3} />
        </div>
      </section>

      <section id="quiz" className="mt-10 scroll-mt-6">
        <h2 className="text-2xl font-bold text-stone-900">Quiz: how much do you know?</h2>
        <p className="mt-1 text-sm text-stone-500">
          Twenty questions on the country, the neighbours, the language, and the culture.
        </p>
        <div className="mt-4">
          <CultureQuiz questions={cultureQuiz} />
        </div>
      </section>
    </div>
  );
}
