import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamSkillRunner } from "@/components/exam/ExamSkillRunner";
import { examPaperIds, getExamPaper } from "@/lib/exam/papers";

interface A2ListeningTestPageProps {
  params: Promise<{ paperId: string }>;
}

export function generateStaticParams() {
  return examPaperIds("a2").map((paperId) => ({ paperId }));
}

export async function generateMetadata({
  params,
}: A2ListeningTestPageProps): Promise<Metadata> {
  const { paperId } = await params;
  const paper = getExamPaper(paperId, "a2");
  return paper ? { title: `${paper.lesson.title}: Hören` } : {};
}

export default async function A2ListeningTestPage({ params }: A2ListeningTestPageProps) {
  const { paperId } = await params;
  const paper = getExamPaper(paperId, "a2");
  if (!paper) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <ExamSkillRunner
        title={paper.lesson.title}
        skillLabel="Hören"
        durationMinutes={30}
        sections={paper.listeningSections}
        exercises={paper.listeningExercises}
        unitId="exam-prep"
        lessonId={paperId}
        level="a2"
        backHref="/exam/a2"
      />
    </div>
  );
}
