import type { Metadata } from "next";
import { SkillTestList } from "@/components/exam/SkillTestList";
import { examPaperSummaries } from "@/lib/exam/papers";

export const metadata: Metadata = {
  title: "Goethe A2 Lesen üben",
  description:
    "Ten timed Goethe A2 reading tests with texts, signs, and instant feedback.",
};

export default function A2ReadingTestsPage() {
  return (
    <SkillTestList
      skill="Lesen"
      title="Lesen: 10 Prüfungstests"
      blurb="Jeder Test hat drei Texte und 15 Aufgaben im A2-Format. Lesen Sie zuerst die Aufgaben, dann den Text und kreuzen Sie an."
      durationMinutes={30}
      hrefBase="/exam/a2/lesen"
      tests={examPaperSummaries("a2")}
      backHref="/exam/a2"
      formatLabel="Goethe-A2-Format"
    />
  );
}
