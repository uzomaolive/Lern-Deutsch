/**
 * Small, deliberately conservative checks for A1 grammar traps. They flag
 * patterns that are almost always wrong, so the feedback can be trusted.
 */

const ENGLISH_RE = /\b(the|and|is|are|you|my|we|they|he|she|it)\b/i;

export function commonGrammarIssues(text: string): string[] {
  const issues: string[] = [];

  if (/\b(heute|morgen|gestern|am \w+|im \w+|nächste woche)\s+(ich|du|er|sie|es|wir|ihr)\s+\w+/i.test(text)) {
    issues.push("Nach einer Zeitangabe am Satzanfang steht das Verb vor dem Subjekt: Heute komme ich ...");
  }
  if (/\b(habe|hast|hat|haben|habt)\s+(?:\w+\s+){0,4}(gegangen|gefahren|gekommen|geflogen|aufgestanden)\b/i.test(text)) {
    issues.push("Bewegungsverben bilden das Perfekt mit sein: Ich bin gegangen, nicht Ich habe gegangen.");
  }
  if (/\b(bin|bist|ist|sind|seid)\s+(?:\w+\s+){0,4}(gemacht|gegessen|getrunken|gelernt|gearbeitet|gelesen|geschrieben|gekauft|gesehen)\b/i.test(text)) {
    issues.push("Die meisten Verben bilden das Perfekt mit haben: Ich habe gemacht, nicht Ich bin gemacht.");
  }
  if (ENGLISH_RE.test(text)) {
    issues.push("Ein englisches Wort ist im Text. Schreiben Sie die deutsche Form.");
  }
  return issues;
}
