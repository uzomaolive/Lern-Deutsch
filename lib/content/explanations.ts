import type { Exercise } from "@/content/schema";

export interface ResolvedExplanation {
  en: string;
  de: string;
  authoredBoth: boolean;
}

export function splitBilingualExplanation(
  text?: string,
): { en: string; de: string } | null {
  if (!text) return null;
  const enMatch = text.match(/EN:\s*([\s\S]*?)(?:\s+DE:\s*|$)/i);
  const deMatch = text.match(/DE:\s*([\s\S]*)$/i);
  if (!enMatch || !deMatch) return null;
  const en = enMatch[1].trim();
  const de = deMatch[1].trim();
  if (!en || !de) return null;
  return { en, de };
}

function looksEnglish(text: string): boolean {
  return /\b(the|is|are|means|use|because|verb|sentence|after|before|with|when|you|answer|correct|wrong|form|subject|article|word|order|choose|complete)\b/i.test(
    text,
  );
}

function looksGerman(text: string): boolean {
  return /\b(der|die|das|ist|sind|bedeutet|weil|verb|satz|nach|mit|wenn|antwort|richtig|falsch|form|subjekt|artikel|wort|stellung|wähle|ergänze)\b/i.test(
    text,
  );
}

function answerSummary(exercise: Exercise): string[] {
  if (exercise.type === "fill-blank") {
    return exercise.blanks.map(
      (blank, index) =>
        `${index + 1}) ${blank.answers.join(" / ")}${blank.hint ? ` (${blank.hint})` : ""}`,
    );
  }
  if (exercise.type === "multiple-choice" || exercise.type === "listening") {
    return [exercise.options[exercise.correctIndex] ?? ""];
  }
  if (exercise.type === "word-order") {
    return [exercise.chunks.join(" ")];
  }
  return [];
}

export function fallbackExplanation(
  exercise: Exercise,
  kind: "correct" | "wrong",
  language: "en" | "de",
): string {
  const answers = answerSummary(exercise).filter(Boolean);
  if (exercise.type === "fill-blank") {
    if (language === "en") {
      const detail = answers.join("; ");
      return `Check each blank against the sentence. Correct answers: ${detail}. Pay attention to the subject, article, verb ending, or hint.${exercise.translation ? ` Translation: ${exercise.translation}` : ""}`;
    }
    const detail = answers.join("; ");
    return `Prüfe jede Lücke im Satz. Richtige Lösungen: ${detail}. Achte auf Subjekt, Artikel, Verbendung oder Hinweis.${exercise.translation ? ` Übersetzung: ${exercise.translation}` : ""}`;
  }

  if (exercise.type === "listening") {
    if (language === "en") {
      return `The audio says: "${exercise.prompt}". The correct option is "${answers[0] ?? ""}". Listen for the key information in the question.`;
    }
    return `Der Hörtext lautet: "${exercise.prompt}". Die richtige Antwort ist "${answers[0] ?? ""}". Achte auf die Schlüsselinformation in der Frage.`;
  }

  if (exercise.type === "writing") {
    if (language === "en") {
      return `Cover every content point: ${exercise.points.join("; ")}. Check greeting, closing, verb forms, and word order, then compare with the model answer.`;
    }
    return `Bearbeite jeden Inhaltspunkt: ${exercise.points.join("; ")}. Prüfe Anrede, Gruß, Verbformen und Wortstellung und vergleiche danach mit der Musterlösung.`;
  }

  if (exercise.type === "multiple-choice") {
    if (language === "en") {
      return `The correct answer is "${answers[0] ?? ""}". Read the prompt carefully and compare the meaning and grammar of each option${kind === "wrong" ? " to see why the chosen form does not fit" : ""}.`;
    }
    return `Die richtige Antwort ist "${answers[0] ?? ""}". Lies die Aufgabe genau und vergleiche Bedeutung und Grammatik der Optionen${kind === "wrong" ? ", um zu sehen, warum die gewählte Form nicht passt" : ""}.`;
  }

  if (exercise.type === "word-order") {
    if (language === "en") {
      return `The correct sentence is "${answers[0] ?? ""}".${exercise.translation ? ` Translation: ${exercise.translation}.` : ""} Check the verb position and the other parts of the sentence.`;
    }
    return `Der richtige Satz lautet "${answers[0] ?? ""}".${exercise.translation ? ` Übersetzung: ${exercise.translation}.` : ""} Prüfe die Verbposition und die übrigen Satzteile.`;
  }

  if (exercise.type === "matching") {
    if (language === "en") {
      return "Match each German item with the meaning or phrase that fits it. Read both columns carefully before choosing.";
    }
    return "Ordne jedes deutsche Wort der passenden Bedeutung oder Wendung zu. Lies beide Spalten genau, bevor du wählst.";
  }

  if (language === "en") {
    return "Review the correct answer and compare it with the question.";
  }
  return "Prüfe die richtige Antwort und vergleiche sie mit der Frage.";
}

export function resolveExerciseExplanation(
  exercise: Exercise,
  kind: "correct" | "wrong",
): ResolvedExplanation {
  const specific =
    kind === "correct"
      ? exercise.explainCorrect ?? exercise.explain
      : exercise.explainWrong ?? exercise.explain;

  if (exercise.explainEn && exercise.explainDe) {
    return {
      en: exercise.explainEn,
      de: exercise.explainDe,
      authoredBoth: true,
    };
  }

  const bilingual = splitBilingualExplanation(specific);
  if (bilingual) {
    return { ...bilingual, authoredBoth: true };
  }

  const plain = specific?.trim() ?? "";
  if (plain) {
    const english = looksEnglish(plain);
    const german = looksGerman(plain);
    if (english && !german) {
      return {
        en: plain,
        de: fallbackExplanation(exercise, kind, "de"),
        authoredBoth: false,
      };
    }
    if (german && !english) {
      return {
        en: fallbackExplanation(exercise, kind, "en"),
        de: plain,
        authoredBoth: false,
      };
    }
    if (english && german) {
      // Mixed English prose with German examples is the most common legacy shape.
      return {
        en: plain,
        de: fallbackExplanation(exercise, kind, "de"),
        authoredBoth: false,
      };
    }
  }

  return {
    en: fallbackExplanation(exercise, kind, "en"),
    de: fallbackExplanation(exercise, kind, "de"),
    authoredBoth: false,
  };
}
