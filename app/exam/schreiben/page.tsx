import type { Metadata } from "next";
import Link from "next/link";
import { WritingLab, type WritingLabItem } from "@/components/exam/WritingLab";
import { repository } from "@/content";
import type { WritingExercise } from "@/content/schema";

export const metadata: Metadata = {
  title: "Goethe A1 Schreiben üben",
  description:
    "All A1 writing tasks in one lab, with a local rubric for content, length, structure, and common grammar traps.",
};

function writingItems(): WritingLabItem[] {
  const items: WritingLabItem[] = [];
  for (const flat of repository.allLessons()) {
    if (flat.level.id !== "a1") continue;
    for (const exercise of flat.lesson.exercises) {
      if (exercise.type !== "writing") continue;
      const prompt =
        exercise.prompt.length > 72
          ? `${exercise.prompt.slice(0, 72).trim()}…`
          : exercise.prompt;
      items.push({
        key: repository.exerciseKey(
          flat.level.id,
          flat.unit.id,
          flat.lesson.id,
          exercise.id,
        ),
        title: prompt,
        source: flat.lesson.title,
        exercise: exercise as WritingExercise,
      });
    }
  }
  return items;
}

export default function WritingLabPage() {
  const items = writingItems();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/exam" className="hover:text-amber-700">
          Prüfungstraining
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Schreiben</span>
      </nav>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-stone-900">
        Schreiben: das große Übungslabor
      </h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        Wählen Sie eine Aufgabe, schreiben Sie etwa 30 Wörter, und vergleichen
        Sie danach mit der Musterlösung. Die Auswertung prüft Inhalt, Umfang,
        Struktur und typische A1-Fehler.
      </p>
      <div className="mt-6">
        <WritingLab items={items} />
      </div>
    </div>
  );
}
