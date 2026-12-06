import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamSkillRunner } from "@/components/exam/ExamSkillRunner";
import { examPaperIds, getExamPaper } from "@/lib/exam/papers";

interface ReadingTestPageProps {
  params: Promise<{ paperId: string }>;
}

export function generateStaticParams() {
  return examPaperIds().map((paperId) => ({ paperId }));
}

export async function generateMetadata({
  params,
}: ReadingTestPageProps): Promise<Metadata> {
  const { paperId } = await params;
  const paper = getExamPaper(paperId);
  return paper ? { title: `${paper.lesson.title}: Lesen` } : {};
}

export default async function ReadingTestPage({ params }: ReadingTestPageProps) {
  const { paperId } = await params;
  const paper = getExamPaper(paperId);
  if (!paper) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <ExamSkillRunner
        title={paper.lesson.title}
        skillLabel="Lesen"
        durationMinutes={25}
        sections={paper.readingSections}
        exercises={paper.readingExercises}
        unitId="exam-prep"
        lessonId={paperId}
      />
    </div>
  );
}
