import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VocabTable } from "@/components/lessons/VocabTable";
import { LessonExercises } from "@/components/lessons/LessonExercises";
import { LessonHeader } from "@/components/lessons/LessonHeader";
import { LessonNotes } from "@/components/lessons/LessonNotes";
import { LessonSections } from "@/components/lessons/LessonSections";
import { repository } from "@/content";
import { estimateLessonMinutes } from "@/lib/content/duration";
import { getLessonReaderParts } from "@/lib/content/lesson-parts";
import { englishFor } from "@/lib/i18n/headings";

interface LessonPageProps {
  params: Promise<{ level: string; unit: string; lesson: string }>;
}

export async function generateStaticParams() {
  return repository.readyLessons().map(({ lesson, unit, level }) => ({
    level: level.id,
    unit: unit.id,
    lesson: lesson.id,
  }));
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { level: levelId, unit: unitId, lesson: lessonId } = await params;
  const lesson = repository.getLesson(
    levelId as "a1" | "a2",
    unitId,
    lessonId,
  );
  if (!lesson) return {};
  return { title: lesson.title };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { level: levelId, unit: unitId, lesson: lessonId } = await params;
  const level = repository.getLevel(levelId as "a1" | "a2");
  if (!level) notFound();
  const unit = repository.getUnit(level.id, unitId);
  if (!unit) notFound();
  const lesson = repository.getLesson(level.id, unit.id, lessonId);
  if (!lesson || lesson.status !== "ready") notFound();

  const unitTitleEn = englishFor(unit.title);
  const lessonTitleEn = englishFor(lesson.title);
  const unitIndex = level.units.findIndex(
    (candidate) => candidate.id === unit.id,
  );

  const flats = repository.allLessons();
  const currentIndex = flats.findIndex(
    (flat) =>
      flat.key === repository.lessonKey(level.id, unit.id, lesson.id),
  );
  const nextReady = flats
    .slice(currentIndex + 1)
    .find((flat) => flat.lesson.status === "ready");
  const nextLesson = nextReady
    ? {
        href: `/l/${nextReady.level.id}/${nextReady.unit.id}/${nextReady.lesson.id}`,
        title: nextReady.lesson.title,
      }
    : null;

  const lessonKey = repository.lessonKey(level.id, unit.id, lesson.id);
  const reader = getLessonReaderParts(lessonKey, lesson.sections);
  const durationMinutes = estimateLessonMinutes({
    sections: lesson.sections.length,
    exercises: lesson.exercises.length,
    vocab: lesson.vocab.length,
  });
  const afterSections =
    lesson.vocab.length > 0
      ? { href: "#vocabulary", label: "Vocabulary" }
      : lesson.exercises.length > 0
        ? { href: "#exercises", label: "Exercises" }
        : nextLesson
          ? { href: nextLesson.href, label: `Next lesson: ${nextLesson.title}` }
          : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <LessonHeader
        levelId={level.id}
        levelTitle={level.title}
        unitIndex={unitIndex}
        unitTitle={unit.title}
        unitTitleEn={unitTitleEn}
        lessonTitle={lesson.title}
        lessonTitleEn={lessonTitleEn}
        summary={lesson.summary}
        durationMinutes={durationMinutes}
        sectionCount={lesson.sections.length}
        exerciseCount={lesson.exercises.length}
        vocabCount={lesson.vocab.length}
      />

      {reader.parts.some((part) => part.sections.length > 0) ? (
        <LessonSections
          parts={reader.parts}
          grouped={reader.grouped}
          afterSections={afterSections}
        />
      ) : null}

      {lesson.vocab.length > 0 ? (
        <section className="mt-10 scroll-mt-24" id="vocabulary">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold text-stone-900">Vocabulary</h2>
            <Link
              href="/review"
              className="text-sm font-medium text-amber-700 hover:underline"
            >
              Review vocabulary
            </Link>
          </div>
          <details className="group rounded-xl border border-stone-200 bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium text-stone-700 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600">
              <span>
                Show vocabulary ({lesson.vocab.length}{" "}
                {lesson.vocab.length === 1 ? "word" : "words"})
              </span>
              <span
                aria-hidden="true"
                className="text-stone-500 transition-transform group-open:rotate-90"
              >
                ▸
              </span>
            </summary>
            <div className="border-t border-stone-200 p-4">
              <VocabTable items={lesson.vocab} groups={lesson.vocabGroups} />
            </div>
          </details>
        </section>
      ) : null}

      {lesson.exercises.length > 0 ? (
        <section className="mt-10 scroll-mt-24 space-y-6" id="exercises">
          <h2 className="text-xl font-semibold text-stone-900">Exercises</h2>
          <LessonExercises
            levelId={level.id}
            unitId={unit.id}
            lessonId={lesson.id}
            exercises={lesson.exercises}
            nextLesson={nextLesson}
            lessonStatus={lesson.status}
          />
        </section>
      ) : null}

      <LessonNotes key={lessonKey} lessonKey={lessonKey} />

      {nextLesson ? (
        <nav aria-label="Next lesson" className="mt-10">
          <Link
            href={nextLesson.href}
            className="flex w-full items-center justify-between gap-3 rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm transition-colors hover:border-amber-600 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            <span>
              <span className="block text-xs font-medium uppercase tracking-wide text-stone-500">
                Up next
              </span>
              <span className="mt-0.5 block font-semibold text-stone-900">
                {nextLesson.title}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="text-lg leading-none text-amber-700"
            >
              →
            </span>
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
