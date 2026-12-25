import Link from "next/link";
import { LearningIcon } from "@/components/learning/LearningIcons";
import type { LevelId } from "@/content/schema";

interface LessonHeaderProps {
  levelId: LevelId;
  levelTitle: string;
  unitIndex: number;
  unitTitle: string;
  unitTitleEn?: string | null;
  lessonTitle: string;
  lessonTitleEn?: string | null;
  summary: string;
  durationMinutes: number;
  sectionCount: number;
  exerciseCount: number;
  vocabCount: number;
}

const metaItemClass =
  "inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-2.5 py-1";

export function LessonHeader({
  levelId,
  levelTitle,
  unitIndex,
  unitTitle,
  unitTitleEn,
  lessonTitle,
  lessonTitleEn,
  summary,
  durationMinutes,
  sectionCount,
  exerciseCount,
  vocabCount,
}: LessonHeaderProps) {
  return (
    <header className="border-b border-stone-200 pb-6">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-stone-500"
      >
        <Link
          href="/"
          className="rounded hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Course
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/#level-${levelId}`}
          className="rounded hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          {levelTitle}
        </Link>
        <span aria-hidden="true">/</span>
        <span>
          Unit {unitIndex + 1}: {unitTitle}
          {unitTitleEn ? (
            <span lang="en" className="text-stone-400">
              {" "}
              ({unitTitleEn})
            </span>
          ) : null}
        </span>
      </nav>

      <ul
        aria-label="Lesson details"
        className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium text-stone-600"
      >
        <li className={metaItemClass}>
          <LearningIcon name="clock" className="h-3.5 w-3.5 text-amber-700" />
          {durationMinutes} min
        </li>
        <li className={metaItemClass}>
          <LearningIcon name="course" className="h-3.5 w-3.5 text-amber-700" />
          {sectionCount} {sectionCount === 1 ? "section" : "sections"}
        </li>
        <li className={metaItemClass}>
          <LearningIcon name="exam" className="h-3.5 w-3.5 text-amber-700" />
          {exerciseCount} {exerciseCount === 1 ? "exercise" : "exercises"}
        </li>
        {vocabCount > 0 ? (
          <li className={metaItemClass}>
            <LearningIcon
              name="vocabulary"
              className="h-3.5 w-3.5 text-amber-700"
            />
            {vocabCount} words
          </li>
        ) : null}
      </ul>

      <h1
        lang="de"
        className="mt-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
      >
        {lessonTitle}
      </h1>
      {lessonTitleEn ? (
        <p lang="en" className="mt-1 text-base text-stone-500">
          {lessonTitleEn}
        </p>
      ) : null}
      <p className="mt-3 text-base leading-relaxed text-stone-600">{summary}</p>

      {vocabCount > 0 || exerciseCount > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {vocabCount > 0 ? (
            <Link
              href="#vocabulary"
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              Vocabulary ({vocabCount})
              <span aria-hidden="true">↓</span>
            </Link>
          ) : null}
          {exerciseCount > 0 ? (
            <Link
              href="#exercises"
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              Exercises ({exerciseCount})
              <span aria-hidden="true">↓</span>
            </Link>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
