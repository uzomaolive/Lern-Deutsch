import type { Metadata } from "next";
import { SkillTestList } from "@/components/exam/SkillTestList";
import { examPaperSummaries } from "@/lib/exam/papers";

export const metadata: Metadata = {
  title: "Goethe A1 Lesen üben",
  description:
    "Ten timed Goethe A1 reading tests with two texts, sign tasks, and instant feedback.",
};

export default function ReadingTestsPage() {
  return (
    <SkillTestList
      skill="Lesen"
      title="Lesen: 10 Prüfungstests"
      blurb="Jeder Test hat zwei kurze Texte, fünf Schilder und 15 Aufgaben im Goethe-A1-Format. Lesen Sie zuerst, dann kreuzen Sie an."
      durationMinutes={25}
      hrefBase="/exam/lesen"
      tests={examPaperSummaries()}
    />
  );
}
