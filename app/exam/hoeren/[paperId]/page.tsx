import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamSkillRunner } from "@/components/exam/ExamSkillRunner";
import { examPaperIds, getExamPaper } from "@/lib/exam/papers";

interface ListeningTestPageProps {
  params: Promise<{ paperId: string }>;
}

export function generateStaticParams() {
  return examPaperIds().map((paperId) => ({ paperId }));
}

export async function generateMetadata({
  params,
}: ListeningTestPageProps): Promise<Metadata> {
  const { paperId } = await params;
  const paper = getExamPaper(paperId);
  return paper ? { title: `${paper.lesson.title}: Hören` } : {};
}

export default async function ListeningTestPage({ params }: ListeningTestPageProps) {
  const { paperId } = await params;
  const paper = getExamPaper(paperId);
  if (!paper) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <ExamSkillRunner
        title={paper.lesson.title}
        skillLabel="Hören"
        durationMinutes={20}
        sections={paper.listeningSections}
        exercises={paper.listeningExercises}
        unitId="exam-prep"
        lessonId={paperId}
      />
    </div>
  );
}
