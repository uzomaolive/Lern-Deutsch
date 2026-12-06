import type { Metadata } from "next";
import { SkillTestList } from "@/components/exam/SkillTestList";
import { examPaperSummaries } from "@/lib/exam/papers";

export const metadata: Metadata = {
  title: "Goethe A1 Hören üben",
  description:
    "Ten timed Goethe A1 listening tests with 15 tasks, browser audio, and instant feedback.",
};

export default function ListeningTestsPage() {
  return (
    <SkillTestList
      skill="Hören"
      title="Hören: 10 Prüfungstests"
      blurb="Jeder Test hat 15 Hörtexte in drei Teilen. Spielen Sie den Text ab, hören Sie zweimal und kreuzen Sie an."
      durationMinutes={20}
      hrefBase="/exam/hoeren"
      tests={examPaperSummaries()}
    />
  );
}
