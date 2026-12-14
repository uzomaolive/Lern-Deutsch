import Link from "next/link";

interface SkillTestListProps {
  skill: string;
  title: string;
  blurb: string;
  durationMinutes: number;
  hrefBase: string;
  tests: { id: string; title: string; summary: string }[];
  backHref?: string;
  formatLabel?: string;
}

export function SkillTestList({
  skill,
  title,
  blurb,
  durationMinutes,
  hrefBase,
  tests,
  backHref = "/exam",
  formatLabel = "Goethe-A1-Format",
}: SkillTestListProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href={backHref} className="hover:text-amber-700">
          Prüfungstraining
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{skill}</span>
      </nav>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-stone-900">
        {title}
      </h1>
      <p className="mt-2 text-stone-600">{blurb}</p>
      <p className="mt-1 text-sm text-stone-500">
        {durationMinutes} Minuten pro Test, im {formatLabel}.
      </p>

      <div className="mt-6 space-y-3">
        {tests.map((test) => (
          <Link
            key={test.id}
            href={`${hrefBase}/${test.id}`}
            className="block rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-base font-semibold text-stone-900">
                {test.title}
              </h2>
              <span className="text-xs text-stone-500">
                {durationMinutes} Min.
              </span>
            </div>
            <p className="mt-1 text-sm text-stone-600">{test.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
