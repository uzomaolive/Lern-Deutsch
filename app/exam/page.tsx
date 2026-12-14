import type { Metadata } from "next";
import Link from "next/link";
import { ExamHub, type ExamPaperSummary } from "@/components/exam/ExamHub";
import { repository } from "@/content";
import { a1SpeakingExam, speakingExamKey } from "@/content/practice/exam-a1";
import type { ExamSkill } from "@/lib/exam/skills";
import { skillOfExercise } from "@/lib/exam/skills";

export const metadata: Metadata = {
  title: "Goethe A1 Prüfungstraining",
  description:
    "Practice all four Goethe A1 exam skills with timers, instant feedback, local speaking evaluation, and complete mock papers.",
};

function buildExamData() {
  const unit = repository.getUnit("a1", "exam-prep");
  if (!unit) throw new Error("exam-prep unit missing");

  const skillKeys: Record<ExamSkill, string[]> = {
    lesen: [],
    hoeren: [],
    schreiben: [],
    sprechen: [],
  };
  const papers: ExamPaperSummary[] = [];
  for (const part of a1SpeakingExam) {
    skillKeys.sprechen.push(speakingExamKey(part.id));
  }

  for (const lesson of unit.lessons) {
    const keys: string[] = [];

    for (const exercise of lesson.exercises) {
      const key = repository.exerciseKey("a1", unit.id, lesson.id, exercise.id);
      keys.push(key);
      if (lesson.id === "goethe-a1-pruefung-guide") continue;
      const skill = skillOfExercise(lesson.id, exercise);
      if (skill) skillKeys[skill].push(key);
    }

    if (/^goethe-a1-pruefung-\d/.test(lesson.id)) {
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

export default function ExamPage() {
  const { skillKeys, papers } = buildExamData();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <ExamHub skillKeys={skillKeys} papers={papers} />
      <p className="mt-8 text-center text-sm text-stone-500">
        Auch verfügbar:{" "}
        <Link href="/exam/a2" className="text-amber-700 hover:underline">
          Goethe A2 Prüfungstraining
        </Link>
      </p>
    </div>
  );
}
