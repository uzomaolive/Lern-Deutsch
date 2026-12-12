# Implementation Plan: A1 Completeness Pass

## Overview

Audit the A1 course against the Goethe-Zertifikat A1 (Start Deutsch 1) exam and close every material gap. The audit found four issues:

1. The ten Goethe mock papers have reading questions but no reading texts and no free writing task, so two exam skills are not actually practised.
2. Five explicit A1 grammar items in the syllabus have no lesson or exercises: reflexive verbs, `was für ein`, verbs with fixed prepositions (`warten auf`, `sich interessieren für`), the demonstrative `dieser/diese/dieses`, and nouns made from verbs.
3. The Goethe A1 word list lessons are missing around one hundred official entries.
4. There is no single exam guide that explains the format, timing, scoring, and strategy.

The audit also confirmed what is already complete: all ten themes, the full grammar spine, 2,045 exercises, ten mock papers, 30 writing drills, 30 speaking drills, listening practice, and ten reading stories. Those stay unchanged.

## Architecture Decisions

- Keep the existing content model. Reading texts go into `ContentSection` blocks, free writing uses the existing `writing` exercise type, and new grammar lessons use the existing lesson shape. No schema change.
- Add one new unit, `grammatik-kompakt-3`, for the five missing grammar lessons. This keeps the grammar deep-dive units coherent and avoids hiding new topics inside unrelated lessons.
- Add the word list gap as a ninth lesson inside the existing `wortschatz` unit, and include it in the word list aggregation.
- Add a dedicated exam guide to `exam-prep` instead of duplicating the format explanation in every paper.
- Use deterministic option shuffling that already exists, so answer positions are not an issue.

## Task List

### Phase 1: Exam realism

- [ ] Task 1: Add reading texts (Teil 1) and sign tables (Teil 3) to all ten Goethe papers.
- [ ] Task 2: Add a free writing task to all ten Goethe papers.
- [ ] Task 3: Add one exam guide lesson with format and strategy exercises.

### Checkpoint: Exam realism

- [ ] Every paper has reading texts, signs, a writing task, and 15 listening items.
- [ ] Tests pass and the build succeeds.

### Phase 2: Grammar completeness

- [ ] Task 4: Add five lessons in `grammatik-kompakt-3`: reflexive verbs, `was für ein`, fixed prepositions, `dieser/diese/dieses`, nouns from verbs.

### Checkpoint: Grammar completeness

- [ ] Each new lesson has sections, vocabulary, and at least eight exercises.
- [ ] Every exercise type still appears in A1.

### Phase 3: Vocabulary completeness

- [ ] Task 5: Add the missing Goethe A1 word list entries and vocabulary exercises.

### Checkpoint: Vocabulary completeness

- [ ] The word list lessons cover every entry in the source list.
- [ ] Word list pages include the new words.

### Phase 4: Verification

- [ ] Task 6: Update the spec and README with the new A1 inventory.
- [ ] Task 7: Run lint, typecheck, tests, build, and a manual browser pass over one grammar lesson, one exam paper, and the word list.

## Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Reading texts do not match the true/false statements | High | Author each text from its five statements, then verify every statement against the text |
| Writing tasks are too hard for A1 | Medium | Keep to three content points, about 30 words, and a model answer |
| New grammar content duplicates existing lessons | Medium | Each lesson owns one syllabus item and links back to the basic lesson |
| Word list additions create duplicate ids | Low | Use one id block per lesson and run the integrity test |

## Result

- A1 now has 18 units, 138 lessons, 2,402 exercises, and 7,438 vocabulary items.
- All ten mock papers have two reading texts, five signs, and a free writing task.
- The exam guide sits at the top of Exam Prep.
- `grammatik-kompakt-3` covers reflexive verbs, `was für ein`, fixed prepositions, `dieser`, and nouns from verbs.
- The word list completion lesson adds 120 official entries, and the Goethe word lists are deduped and sorted.
- Goethe A1 trainer added: `/exam` hub with readiness and skill progress, ten timed reading tests, ten timed listening tests, a 26-task writing lab with local rubric feedback, and a three-part speaking simulation with recording and rubric feedback.
- A1 Quiz Arena added: seven quiz lessons for greetings, clock times, sentence structures, and one quiz each for reading, listening, writing, and speaking.
- Sentence workshop added inside Grammatik Kompakt 3: pronouns and conjugated verbs, the four sentence patterns, and yes/no questions that begin with the conjugated verb.
- English glosses added to German unit titles, lesson titles, and section headings. Grammar terms and example forms stay in German.
- A1 Feinschliff unit added: sentence analysis, adjectives for people and things, war/hatte recognition, wissen/kennen/werden, comparisons and quantities, pronunciation and intonation, writing conventions, and sondern plus von + dative possession.
- Every mock paper expanded from 39 to 45 exercises with six labelled Zusatz tasks across listening, reading, writing, and speaking.
- Vocabulary test added at `/vocabulary`: 37 batches of 30 words, English to German and German to English, four options, examples, feedback, and keyboard shortcuts.
- Lint errors in the games components are fixed. Only unused-variable warnings remain in the content generation scripts.
- Verification: lint passes, typecheck clean, 236 tests pass, production build succeeds, 204 routes return 200.

## Open Questions

None. The syllabus in `SPEC.md` is the source of truth for coverage.
