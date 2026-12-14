import { describe, expect, it } from "vitest";
import { analyzeSentence, type SentenceAnalysis } from "./analyze";

function expectBilingualFindings(analysis: SentenceAnalysis): void {
  expect(analysis.findings.length).toBeGreaterThan(0);
  for (const finding of analysis.findings) {
    expect(finding.title.trim().length, finding.id).toBeGreaterThan(0);
    expect(finding.explanationEn.trim().length, finding.id).toBeGreaterThan(0);
    expect(finding.explanationDe.trim().length, finding.id).toBeGreaterThan(0);
    expect(finding.explanationEn, finding.id).not.toBe(finding.explanationDe);
  }
}

describe("analyzeSentence", () => {
  it("handles empty and whitespace input without crashing", () => {
    for (const input of ["", "   ", "\n\t"]) {
      const analysis = analyzeSentence(input);
      expect(analysis.sentenceType).toBe("unknown");
      expect(analysis.tokens).toEqual([]);
      expect(analysis.words).toEqual([]);
      expect(analysis.finiteVerb).toBeNull();
      expect(analysis.verbPosition).toBeNull();
      expect(analysis.subjectCandidates).toEqual([]);
      expect(analysis.negationTokens).toEqual([]);
      expect(analysis.bracket).toBeNull();
      expect(analysis.clauses).toEqual([]);
      expect(analysis.connectors).toEqual([]);
      expect(analysis.findings[0].title).toBe("No sentence yet");
      expectBilingualFindings(analysis);
    }
  });

  it("handles punctuation-only input", () => {
    const analysis = analyzeSentence("...");
    expect(analysis.sentenceType).toBe("unknown");
    expect(analysis.words).toEqual([]);
    expect(analysis.finiteVerb).toBeNull();
    expect(analysis.tokens.length).toBeGreaterThan(0);
    expect(analysis.tokens.every((token) => !token.isWord)).toBe(true);
    expect(analysis.findings[0].title).toBe("No words found");
    expectBilingualFindings(analysis);
  });

  it("analyses a basic statement with subject and verb in position 2", () => {
    const analysis = analyzeSentence("Ich lerne heute Deutsch.");
    expect(analysis.sentenceType).toBe("statement");
    expect(analysis.finiteVerb).toBe("lerne");
    expect(analysis.verbPosition).toBe(2);
    expect(analysis.words).toEqual(["Ich", "lerne", "heute", "Deutsch"]);
    expect(analysis.tokens.at(-1)).toMatchObject({ raw: ".", isWord: false });
    expect(analysis.subjectCandidates[0]).toMatchObject({
      text: "Ich",
      reason: "pronoun",
      confidence: "high",
    });
    expect(analysis.negationTokens).toEqual([]);
    expect(analysis.bracket).toBeNull();
    expect(analysis.clauses).toHaveLength(1);
    expect(analysis.connectors).toEqual([]);
    expect(analysis.findings.map((finding) => finding.title)).toContain(
      "Finite verb in position 2",
    );
    expectBilingualFindings(analysis);
  });

  it("detects Vorfeld inversion after a leading time word", () => {
    const analysis = analyzeSentence("Heute lerne ich Deutsch.");
    expect(analysis.sentenceType).toBe("statement");
    expect(analysis.finiteVerb).toBe("lerne");
    expect(analysis.verbPosition).toBe(2);
    expect(analysis.subjectCandidates[0].text).toBe("ich");
    const inversion = analysis.findings.find(
      (finding) => finding.title === "Vorfeld inversion",
    );
    expect(inversion).toBeDefined();
    expect(inversion?.explanationEn).toContain("Heute");
    expect(inversion?.explanationEn).toContain("ich");
    expectBilingualFindings(analysis);
  });

  it("detects a modal verb bracket", () => {
    const analysis = analyzeSentence("Ich kann Deutsch lernen.");
    expect(analysis.sentenceType).toBe("statement");
    expect(analysis.finiteVerb).toBe("kann");
    expect(analysis.verbPosition).toBe(2);
    expect(analysis.bracket).toMatchObject({
      kind: "modal",
      opener: "kann",
      openerPosition: 2,
      closer: "lernen",
      closerPosition: 4,
      complete: true,
    });
    expect(analysis.findings.map((finding) => finding.title)).toContain(
      "Sentence bracket (Satzklammer)",
    );
    expectBilingualFindings(analysis);
  });

  it("detects a Perfekt bracket with haben and a participle", () => {
    const analysis = analyzeSentence("Ich habe gestern Deutsch gelernt.");
    expect(analysis.sentenceType).toBe("statement");
    expect(analysis.finiteVerb).toBe("habe");
    expect(analysis.verbPosition).toBe(2);
    expect(analysis.bracket).toMatchObject({
      kind: "perfect",
      opener: "habe",
      openerPosition: 2,
      closer: "gelernt",
      closerPosition: 5,
      complete: true,
    });
    expect(analysis.findings.map((finding) => finding.title)).toContain(
      "Sentence bracket (Satzklammer)",
    );
    expectBilingualFindings(analysis);
  });

  it("splits a main clause and a subordinate clause with weil", () => {
    const analysis = analyzeSentence("Ich bleibe zu Hause, weil ich krank bin.");
    expect(analysis.sentenceType).toBe("statement");
    expect(analysis.finiteVerb).toBe("bleibe");
    expect(analysis.verbPosition).toBe(2);
    expect(analysis.clauses).toHaveLength(2);
    expect(analysis.clauses[0]).toMatchObject({
      isSubordinate: false,
      connector: null,
      finiteVerb: "bleibe",
      verbPosition: 2,
    });
    expect(analysis.clauses[1]).toMatchObject({
      isSubordinate: true,
      connector: "weil",
      finiteVerb: "bin",
      verbPosition: "final",
    });
    expect(analysis.connectors).toHaveLength(1);
    expect(analysis.connectors[0]).toMatchObject({
      normalized: "weil",
      kind: "subordinating",
      clauseIndex: 1,
    });
    expect(analysis.findings.map((finding) => finding.title)).toContain(
      "Subordinate clause with 'weil'",
    );
    expectBilingualFindings(analysis);
  });

  it("analyses subordinate clauses that come first", () => {
    const analysis = analyzeSentence("Weil ich krank bin, bleibe ich zu Hause.");
    expect(analysis.clauses).toHaveLength(2);
    expect(analysis.clauses[0]).toMatchObject({
      isSubordinate: true,
      connector: "Weil",
      finiteVerb: "bin",
      verbPosition: "final",
    });
    expect(analysis.clauses[1]).toMatchObject({
      isSubordinate: false,
      finiteVerb: "bleibe",
      verbPosition: 2,
    });
    expect(analysis.finiteVerb).toBe("bleibe");
    expect(analysis.verbPosition).toBe(2);
    expect(analysis.findings.map((finding) => finding.title)).toContain(
      "Subordinate clause in position 1",
    );
    expectBilingualFindings(analysis);
  });

  it("analyses a yes/no question with the verb first and a modal bracket", () => {
    const analysis = analyzeSentence("Kannst du mir helfen?");
    expect(analysis.sentenceType).toBe("question");
    expect(analysis.finiteVerb).toBe("Kannst");
    expect(analysis.verbPosition).toBe(1);
    expect(analysis.subjectCandidates[0]).toMatchObject({
      text: "du",
      reason: "pronoun",
    });
    expect(analysis.bracket).toMatchObject({
      kind: "modal",
      opener: "Kannst",
      openerPosition: 1,
      closer: "helfen",
      closerPosition: 4,
      complete: true,
    });
    expect(analysis.findings.map((finding) => finding.title)).toContain(
      "Yes/no question",
    );
    expectBilingualFindings(analysis);
  });

  it("analyses a W-question with the verb in position 2", () => {
    const analysis = analyzeSentence("Wo wohnst du?");
    expect(analysis.sentenceType).toBe("question");
    expect(analysis.finiteVerb).toBe("wohnst");
    expect(analysis.verbPosition).toBe(2);
    expect(analysis.subjectCandidates[0].text).toBe("du");
    expect(analysis.findings.map((finding) => finding.title)).toContain(
      "W-question",
    );
    expectBilingualFindings(analysis);
  });

  it("analyses an imperative with the verb first and no explicit subject", () => {
    const analysis = analyzeSentence("Lern jeden Tag Deutsch!");
    expect(analysis.sentenceType).toBe("imperative");
    expect(analysis.finiteVerb).toBe("Lern");
    expect(analysis.verbPosition).toBe(1);
    expect(analysis.subjectCandidates).toEqual([]);
    expect(analysis.bracket).toBeNull();
    expect(analysis.findings.map((finding) => finding.title)).toContain(
      "Imperative",
    );
    expectBilingualFindings(analysis);
  });

  it("recognises the polite Sie imperative", () => {
    const analysis = analyzeSentence("Sprechen Sie bitte langsam!");
    expect(analysis.sentenceType).toBe("imperative");
    expect(analysis.finiteVerb).toBe("Sprechen");
    expect(analysis.verbPosition).toBe(1);
    expect(analysis.subjectCandidates.some((item) => item.text === "Sie")).toBe(
      true,
    );
    expectBilingualFindings(analysis);
  });

  it("detects negation with nicht and kein forms", () => {
    const nicht = analyzeSentence("Ich lerne heute nicht.");
    expect(nicht.negationTokens).toEqual([
      { word: "nicht", normalized: "nicht", wordIndex: 3, kind: "nicht" },
    ]);
    expect(nicht.findings.map((finding) => finding.title)).toContain(
      "Negation with 'nicht'",
    );

    const keine = analyzeSentence("Ich habe keine Zeit.");
    expect(keine.finiteVerb).toBe("habe");
    expect(keine.verbPosition).toBe(2);
    expect(keine.bracket).toBeNull();
    expect(keine.negationTokens[0]).toMatchObject({
      word: "keine",
      kind: "kein",
    });
    expect(keine.findings.map((finding) => finding.title)).toContain(
      "Negation with 'kein'",
    );

    const keinen = analyzeSentence("Er trinkt keinen Kaffee.");
    expect(keinen.negationTokens[0]).toMatchObject({
      word: "keinen",
      kind: "kein",
    });

    const statement = analyzeSentence("Das ist nicht mein Buch.");
    expect(statement.finiteVerb).toBe("ist");
    expect(statement.verbPosition).toBe(2);
    expect(statement.negationTokens[0].kind).toBe("nicht");
    expect(statement.subjectCandidates[0].text).toBe("Das");
    expectBilingualFindings(statement);
  });

  it("handles a multi-word subject and hedges the noun-phrase subject guess", () => {
    const analysis = analyzeSentence("Meine Schwester lernt heute Deutsch.");
    expect(analysis.finiteVerb).toBe("lernt");
    expect(analysis.verbPosition).toBe(2);
    expect(analysis.subjectCandidates[0]).toMatchObject({
      text: "Meine Schwester",
      reason: "noun-phrase",
      confidence: "medium",
    });
    const subjectFinding = analysis.findings.find(
      (finding) => finding.id === "subject",
    );
    expect(subjectFinding?.title).toBe("Possible subject");
    expect(subjectFinding?.explanationEn).toContain("heuristic");
    expectBilingualFindings(analysis);
  });

  it("is case-insensitive for lexicon lookups while respecting capitalisation clues", () => {
    const lower = analyzeSentence("ich lerne heute deutsch.");
    expect(lower.sentenceType).toBe("statement");
    expect(lower.finiteVerb).toBe("lerne");
    expect(lower.verbPosition).toBe(2);
    expect(lower.subjectCandidates[0].text).toBe("ich");

    const upper = analyzeSentence("HEUTE LERNE ICH DEUTSCH.");
    expect(upper.sentenceType).toBe("statement");
    expect(upper.finiteVerb?.toLowerCase()).toBe("lerne");
    expect(upper.verbPosition).toBe(2);
    expect(upper.subjectCandidates[0].text.toLowerCase()).toBe("ich");

    const spaced = analyzeSentence("  Ich lerne Deutsch.  ");
    expect(spaced.words).toEqual(["Ich", "lerne", "Deutsch"]);
    expect(spaced.finiteVerb).toBe("lerne");
  });

  it("treats an exclamatory statement as a statement, not an imperative", () => {
    const analysis = analyzeSentence("Ich lerne heute Deutsch!");
    expect(analysis.sentenceType).toBe("statement");
    expect(analysis.finiteVerb).toBe("lerne");
  });

  it("returns unknown and hedged findings for fragments with no verb", () => {
    const fragment = analyzeSentence("Brot Milch");
    expect(fragment.sentenceType).toBe("unknown");
    expect(fragment.finiteVerb).toBeNull();
    expect(fragment.verbPosition).toBeNull();
    expect(fragment.findings.map((finding) => finding.title)).toContain(
      "No finite verb detected",
    );
    expectBilingualFindings(fragment);

    const exclamation = analyzeSentence("Hallo!");
    expect(exclamation.sentenceType).toBe("unknown");
    expect(exclamation.finiteVerb).toBeNull();
    expectBilingualFindings(exclamation);
  });

  it("detects a möchte modal bracket in a longer sentence", () => {
    const analysis = analyzeSentence("Ich möchte heute Deutsch lernen.");
    expect(analysis.finiteVerb).toBe("möchte");
    expect(analysis.bracket).toMatchObject({
      kind: "modal",
      opener: "möchte",
      closer: "lernen",
      complete: true,
    });
    expectBilingualFindings(analysis);
  });

  it("detects a separable verb bracket as a hedged heuristic", () => {
    const analysis = analyzeSentence("Ich stehe um sieben Uhr auf.");
    expect(analysis.finiteVerb).toBe("stehe");
    expect(analysis.bracket).toMatchObject({
      kind: "separable",
      opener: "stehe",
      closer: "auf",
      complete: true,
    });
    const bracketFinding = analysis.findings.find(
      (finding) => finding.id === "bracket",
    );
    expect(bracketFinding?.confidence).toBe("medium");
    expect(bracketFinding?.explanationEn).toContain("heuristic");
  });
});
