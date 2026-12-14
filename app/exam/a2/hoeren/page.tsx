import type { Metadata } from "next";
import { SkillTestList } from "@/components/exam/SkillTestList";
import { examPaperSummaries } from "@/lib/exam/papers";

export const metadata: Metadata = {
  title: "Goethe A2 Hören üben",
  description:
    "Ten timed Goethe A2 listening tests with 15 tasks, browser audio, and instant feedback.",
};

export default function A2ListeningTestsPage() {
  return (
    <SkillTestList
      skill="Hören"
      title="Hören: 10 Prüfungstests"
      blurb="Jeder Test hat 15 Hörtexte. Lesen Sie die Aufgabe, spielen Sie den Text ab und kreuzen Sie die richtige Lösung an."
      durationMinutes={30}
      hrefBase="/exam/a2/hoeren"
      tests={examPaperSummaries("a2")}
      backHref="/exam/a2"
      formatLabel="Goethe-A2-Format"
    />
  );
}
