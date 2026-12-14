import type { Metadata } from "next";
import Link from "next/link";
import { ExamHub, type ExamPaperSummary } from "@/components/exam/ExamHub";
import { repository } from "@/content";
import { a2SpeakingExam, a2SpeakingExamKey } from "@/content/practice/exam-a2";
import type { ExamSkill } from "@/lib/exam/skills";
import { skillOfExercise } from "@/lib/exam/skills";

export const metadata: Metadata = {
  title: "Goethe A2 Prüfungstraining",
  description:
    "Practice all four Goethe A2 exam skills with timers, instant feedback, local speaking evaluation, and complete mock papers.",
};

function buildExamData() {
  const unit = repository.getUnit("a2", "exam-prep");
  if (!unit) throw new Error("A2 exam-prep unit missing");

  const skillKeys: Record<ExamSkill, string[]> = {
    lesen: [],
    hoeren: [],
    schreiben: [],
    sprechen: [],
  };
  const papers: ExamPaperSummary[] = [];
  for (const part of a2SpeakingExam) {
    skillKeys.sprechen.push(a2SpeakingExamKey(part.id));
  }

  for (const lesson of unit.lessons) {
    const keys: string[] = [];

    for (const exercise of lesson.exercises) {
      const key = repository.exerciseKey("a2", unit.id, lesson.id, exercise.id);
      keys.push(key);
      if (lesson.id === "goethe-a2-pruefung-guide") continue;
      const skill = skillOfExercise(lesson.id, exercise);
      if (skill) skillKeys[skill].push(key);
    }

    if (/^goethe-a2-pruefung-\d/.test(lesson.id)) {
      papers.push({
        id: lesson.id,
        title: lesson.title,
        summary: lesson.summary,
        keys,
      });
    }
  }

  return { skillKeys, papers };
}

export default function A2ExamPage() {
  const { skillKeys, papers } = buildExamData();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <ExamHub level="a2" skillKeys={skillKeys} papers={papers} />
      <p className="mt-8 text-center text-sm text-stone-500">
        Auch verfügbar:{" "}
        <Link href="/exam" className="text-amber-700 hover:underline">
          Goethe A1 Prüfungstraining
        </Link>
      </p>
    </div>
  );
}
