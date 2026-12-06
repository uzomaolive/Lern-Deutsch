/**
 * Goethe-Zertifikat A1 Sprechen: the three official parts, in order.
 * The page runs each part with preparation time, a speaking timer, a local
 * recording, and a rubric based on the phrases an A1 candidate needs.
 */

export interface SpeakingExamPart {
  id: string;
  title: string;
  prompt: string;
  /** Phrases the learner should try to use; also drives the rubric. */
  checklist: string[];
  prepSeconds: number;
  speakSeconds: number;
}

/** Progress key for one part of the speaking simulation. */
export function speakingExamKey(partId: string): string {
  return `a1/exam-prep/goethe-a1-sprechen-simulation:${partId}`;
}

export const a1SpeakingExam: SpeakingExamPart[] = [
  {
    id: "teil-1-sich-vorstellen",
    title: "Teil 1: Sich vorstellen",
    prompt:
      "Stellen Sie sich vor. Sprechen Sie über Name, Alter, Land, Wohnort, Sprachen, Beruf und Hobby. Die Prüfer hören zu und fragen vielleicht nach.",
    checklist: [
      "Mein Name ist",
      "Jahre alt",
      "Ich komme aus",
      "Ich wohne in",
      "Ich spreche",
      "von Beruf",
      "Mein Hobby ist",
    ],
    prepSeconds: 30,
    speakSeconds: 90,
  },
  {
    id: "teil-2-fragen-und-antworten",
    title: "Teil 2: Fragen stellen und beantworten",
    prompt:
      "Sie ziehen Karten zu den Themen Freizeit, Einkaufen und Wohnen. Stellen Sie zu jedem Thema eine Frage. Antworten Sie danach auf die Fragen Ihres Partners.",
    checklist: [
      "Wann",
      "Wo",
      "Wie viel",
      "Was",
      "Wie lange",
      "Können Sie",
      "Ich möchte",
    ],
    prepSeconds: 30,
    speakSeconds: 120,
  },
  {
    id: "teil-3-bitten-und-reagieren",
    title: "Teil 3: Bitten und reagieren",
    prompt:
      "Formulieren Sie Bitten zu diesen Situationen: Sie möchten das Fenster öffnen. Sie brauchen einen Stift. Sie möchten die Rechnung bezahlen. Reagieren Sie danach auf die Bitten Ihres Partners.",
    checklist: [
      "Können Sie mir",
      "Könnten Sie bitte",
      "Ich möchte",
      "Bitte",
      "Ja, gern",
      "Tut mir leid",
      "Das geht leider nicht",
    ],
    prepSeconds: 30,
    speakSeconds: 120,
  },
];
