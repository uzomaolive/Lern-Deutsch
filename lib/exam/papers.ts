import { repository } from "@/content";
import type { ContentSection, Exercise, Lesson } from "@/content/schema";

const PAPER_ID = /^goethe-a1-pruefung-\d/;

export interface ExamPaper {
  lesson: Lesson;
  readingSections: ContentSection[];
  readingExercises: Exercise[];
  listeningSections: ContentSection[];
  listeningExercises: Exercise[];
}

export function isExamPaper(lesson: Lesson): boolean {
  return PAPER_ID.test(lesson.id);
}

export function examPaperSummaries() {
  const unit = repository.getUnit("a1", "exam-prep");
  if (!unit) return [];
  return unit.lessons.filter(isExamPaper).map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    summary: lesson.summary,
  }));
}

export function getExamPaper(paperId: string): ExamPaper | null {
  const lesson = repository.getLesson("a1", "exam-prep", paperId);
  if (!lesson || !isExamPaper(lesson)) return null;

  const readingSections = lesson.sections.filter((section) =>
    section.heading.startsWith("Lesen, Teil"),
  );
  const listeningSections = lesson.sections.filter((section) =>
    section.heading.startsWith("Hören"),
  );

  return {
    lesson,
    readingSections,
    readingExercises: lesson.exercises.filter(
      (exercise) =>
        exercise.type === "multiple-choice" &&
        (exercise.title.startsWith("Lesen") || exercise.title === "Zusatz: Lesen"),
    ),
    listeningSections,
    listeningExercises: lesson.exercises.filter(
      (exercise) => exercise.type === "listening",
    ),
  };
}

export function examPaperIds(): string[] {
  return examPaperSummaries().map((paper) => paper.id);
}
