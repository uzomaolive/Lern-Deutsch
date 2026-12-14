import type { SpeakingExamPart } from "./exam-a1";

/** Progress key for one part of the A2 speaking simulation. */
export function a2SpeakingExamKey(partId: string): string {
  return `a2/exam-prep/goethe-a2-sprechen-simulation:${partId}`;
}

/**
 * A2 Sprechen: three parts with preparation time, a speaking timer, a local
 * recording, and a rubric based on the phrases an A2 candidate needs.
 */
export const a2SpeakingExam: SpeakingExamPart[] = [
  {
    id: "teil-1-sich-vorstellen",
    title: "Teil 1: Sich vorstellen und Fragen beantworten",
    prompt:
      "Stellen Sie sich vor und sprechen Sie über Name, Alter, Wohnort, Beruf, Sprachen, Familie und Hobbys. Danach beantworten Sie Fragen zu Ihrer Person und Ihrem Alltag.",
    checklist: [
      "Ich heiße",
      "Ich komme aus",
      "Ich wohne in",
      "von Beruf",
      "In meiner Freizeit",
      "Ich spreche",
      "Ich bin verheiratet",
      "Mein Alltag",
    ],
    prepSeconds: 30,
    speakSeconds: 90,
  },
  {
    id: "teil-2-ueber-ein-thema-sprechen",
    title: "Teil 2: Über ein Thema sprechen",
    prompt:
      "Sprechen Sie über das Thema: Einkaufen im Internet. Beschreiben Sie die Situation, nennen Sie Vor- und Nachteile und sagen Sie Ihre Meinung. Geben Sie ein Beispiel aus Ihrer Erfahrung.",
    checklist: [
      "Ich möchte über",
      "Viele Menschen",
      "Ein Vorteil ist",
      "Ein Nachteil ist",
      "Ich finde, dass",
      "Meiner Meinung nach",
      "Zum Beispiel",
      "Deshalb",
    ],
    prepSeconds: 60,
    speakSeconds: 120,
  },
  {
    id: "teil-3-gemeinsam-planen",
    title: "Teil 3: Gemeinsam etwas planen",
    prompt:
      "Sie möchten mit Ihrem Partner oder Ihrer Partnerin einen Ausflug am Wochenende planen. Sprechen Sie über Ziel, Zeit, Transport, Kosten und Essen. Machen Sie Vorschläge, reagieren Sie auf die Ideen und einigen Sie sich.",
    checklist: [
      "Wollen wir",
      "Wie wäre es mit",
      "Wir könnten",
      "Wann passt es dir",
      "Ich würde vorschlagen",
      "Das ist eine gute Idee",
      "Leider passt es mir nicht",
      "Einverstanden",
      "Treffen wir uns",
    ],
    prepSeconds: 60,
    speakSeconds: 150,
  },
];
