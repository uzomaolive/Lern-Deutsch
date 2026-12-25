import Link from "next/link";
import { CourseMap } from "@/components/syllabus/CourseMap";
import { levels } from "@/content";

function toSummary() {
  return levels.map((level) => ({
    id: level.id,
    title: level.title,
    subtitle: level.subtitle,
    description: level.description,
    units: level.units.map((unit) => ({
      id: unit.id,
      title: unit.title,
      theme: unit.theme,
      lessons: unit.lessons.map((lesson) => ({
        id: lesson.id,
        title: lesson.title,
        status: lesson.status,
      })),
    })),
  }));
}

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">
          Lern Deutsch <span className="text-amber-700">A1-B1</span>
        </h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          The complete A1 and A2 courses plus the first B1 unit: grammar,
          vocabulary, and interactive exercises for everyday German, work,
          travel, and exam preparation.
        </p>
      </header>
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <Link
          href="/exam"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 transition-colors hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wide text-amber-700">
              Goethe A1
            </span>
            <span className="mt-0.5 block text-lg font-semibold text-amber-950">
              Prüfungstraining mit Timer und Auswertung
            </span>
          </span>
          <span className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-stone-950">
            Zum Prüfungsportal
          </span>
        </Link>
        <Link
          href="/exam/a2"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 transition-colors hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wide text-amber-700">
              Goethe A2
            </span>
            <span className="mt-0.5 block text-lg font-semibold text-amber-950">
              Prüfungstraining mit Timer und Auswertung
            </span>
          </span>
          <span className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-stone-950">
            Zum Prüfungsportal
          </span>
        </Link>
      </div>
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-stone-900">Learning tools</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["/placement", "Placement test", "Find your starting level"],
            ["/dashboard", "Dashboard", "Progress, goals, weak topics, notes"],
            ["/review", "Vocabulary review", "Daily spaced review and word bank"],
            ["/survival", "Survival phrases", "Everyday situations and dialogues"],
            ["/sentence-construction", "Sentence construction", "Build and analyse German sentences"],
            ["/search", "Search", "Find lessons, words, and grammar topics"],
            ["/facts", "Did you know?", "Quick facts about German, Germany, and culture"],
          ].map(([href, title, blurb]) => (
            <Link
              key={href}
              href={href}
              className="rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <span className="block text-sm font-semibold text-stone-900">{title}</span>
              <span className="mt-1 block text-xs text-stone-600">{blurb}</span>
            </Link>
          ))}
        </div>
      </section>
      <CourseMap levels={toSummary()} />
    </div>
  );
}