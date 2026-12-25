# B1 and B2 Build Task List

Plan: `tasks/b1-b2-plan.md`

Status: mapped. Draft progress: `LevelId` now includes B1 and B2, B1 is registered with the ready `b1-einstieg` unit (6 lessons, 120 vocabulary items, 72 exercises), and the B1 tab unlocks. B2 remains locked until its pilot. Foundation follow-ups still open: planned shells for remaining units, B1/B2 exam format doc and routes, B1 placement questions, and B2 registration.

Conventions:

- Author content unit by unit. Do not combine two thematic units in one PR.
- Every lesson must pass the quality bar in `tasks/b1-b2-plan.md`.
- Every chapter, lesson, and unit test must avoid em dashes and en dashes.
- Run `npm test`, `npm run typecheck`, and `npm run lint` after each task.
- Run `npm run build` after each major checkpoint.

## Phase 0: Shared foundation

### Task 0.1: Extend the level model to B1 and B2

**Description:** Extend `LevelId` and the repository registry to support `b1` and `b2` while keeping A1 and A2 data unchanged. Add empty or planned B1 and B2 registries so consumers can iterate over all four levels.

**Acceptance criteria:**
- [ ] `LevelId` includes `a1`, `a2`, `b1`, and `b2`.
- [ ] `content/index.ts` exports `levels` in order A1, A2, B1, B2.
- [ ] `content/b1/index.ts` and `content/b2/index.ts` exist with typed level objects.
- [ ] Repository tests cover all four levels and existing A1 and A2 keys remain identical.
- [ ] Existing progress keys and URL paths remain unchanged.

**Verification:**
- [ ] `npm test -- content/repository.test.ts content/integrity.test.ts`
- [ ] `npm run typecheck`
- [ ] `npm run lint`

**Dependencies:** None

**Files likely touched:** `content/schema.ts`, `content/index.ts`, `content/repository.ts`, `content/repository.test.ts`, `content/b1/index.ts`, `content/b2/index.ts`

**Estimated scope:** Medium

### Task 0.2: Derive level consumers from the registry

**Description:** Replace hardcoded A1 and A2 lists in sidebar, home course map, dashboard metrics, placement, search, vocabulary catalogue, and navigation helpers with data derived from the level registry.

**Acceptance criteria:**
- [ ] `CEFR_LEVELS` availability reflects which levels have ready content instead of a fixed lock list.
- [ ] `CourseMap`, dashboard, placement, vocabulary catalogue, and navigation handle a variable number of levels.
- [ ] B1 and B2 remain unavailable in the sidebar until their pilot content exists.
- [ ] Existing A1 and A2 tests pass with updated expectations.

**Verification:**
- [ ] `npm test -- components/learning components/syllabus lib/dashboard lib/placement lib/vocabulary lib/navigation app/page.test.tsx`
- [ ] Manual check of home, dashboard, placement, and sidebar with B1 and B2 still locked.

**Dependencies:** Task 0.1

**Files likely touched:** `components/learning/LevelSwitcher.tsx`, `components/learning/CourseSidebar.tsx`, `components/learning/CourseSidebarHeader.tsx`, `lib/navigation/course.ts`, `lib/dashboard/metrics.ts`, `app/dashboard/page.tsx`, `lib/placement/score.ts`, `content/placement.ts`, `lib/vocabulary/catalogue.ts`

**Estimated scope:** Large. Split into two commits if review becomes difficult.

### Task 0.3: Make exam helpers level aware

**Description:** Generalize exam paper ID matching, skill progress, exam hubs, and exam routes so B1 and B2 can add their own exam prep units and trainers without changing the A1 and A2 behavior.

**Acceptance criteria:**
- [ ] `lib/exam/papers.ts` accepts A1, A2, B1, and B2 paper IDs.
- [ ] Existing A1 and A2 exam tests still pass.
- [ ] A placeholder B1 or B2 date is not routable until its exam content exists.
- [ ] The exam navigation and dashboard links remain accurate for all four levels.

**Verification:**
- [ ] `npm test -- lib/exam app/exam`
- [ ] `npm run build`

**Dependencies:** Task 0.1

**Files likely touched:** `lib/exam/papers.ts`, `lib/exam/skills.ts`, `lib/exam/papers.test.ts`, `app/exam/page.tsx`, `app/exam/a2/page.tsx`

**Estimated scope:** Medium

### Task 0.4: Verify and document B1 and B2 exam formats

**Description:** Check current official Goethe and telc formats for B1 and B2 and record verified module counts, timings, scoring, and task types in one reference document. Use this document for all mock paper authoring.

**Acceptance criteria:**
- [ ] `docs/exam-formats-b1-b2.md` lists module structure, timing, task types, and pass rules for Goethe B1, telc B1, Goethe B2, and telc B2.
- [ ] Every figure is checked against a current official source.
- [ ] The mock paper builder plan references this document.
- [ ] No exam timing or scoring is copied from memory.

**Verification:**
- [ ] Review the document against the current official exam specifications.
- [ ] No code changes needed for this task.

**Dependencies:** None

**Files likely touched:** `docs/exam-formats-b1-b2.md`

**Estimated scope:** Small

### Task 0.5: Add B1 and B2 course shells

**Description:** Add planned unit and lesson placeholders for B1 and B2 based on the maps so the course map and sidebar can show the intended structure without making planned lessons routable.

**Acceptance criteria:**
- [ ] Each B1 and B2 shell lists the mapped units and lesson titles as planned lessons.
- [ ] Planned lessons have no routable page and show the Coming soon state.
- [ ] Unit tests confirm planned shells never appear in `readyLessons()`.
- [ ] The sidebar can show the mapped units when a level is unlocked, with padlocks for planned lessons.

**Verification:**
- [ ] `npm test -- content components/learning components/syllabus app/page.test.tsx`
- [ ] `npm run build`
- [ ] Manual check that no planned lesson URL returns a page.

**Dependencies:** Tasks 0.1, 0.2

**Files likely touched:** `content/b1/index.ts`, `content/b2/index.ts`, `content/b1/units/index.ts`, `content/b2/units/index.ts`, `content/integrity.test.ts`, `components/learning/CourseSidebar.tsx`

**Estimated scope:** Large

### Checkpoint: Foundation

- [ ] A1 and A2 behave and route exactly as before.
- [ ] B1 and B2 appear in the registry and remain locked.
- [ ] Planned shells are visible only as coming soon.
- [ ] `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build` pass.
- [ ] Review the shared foundation before authoring B1 content.

## Unit authoring template

Every unit task below must satisfy this template:

**Description:** Author all lessons in the mapped unit with the existing `Lesson` schema and part definitions where needed.

**Acceptance criteria:**
- [ ] All lessons in the unit are `ready` with complete sections, vocabulary, exercises, and bilingual feedback.
- [ ] Each lesson meets the B1 or B2 quality bar in `tasks/b1-b2-plan.md`.
- [ ] Long lessons have explicit part definitions and practice checkpoints at the end of each part.
- [ ] Unit tests cover required lesson IDs, section presence, vocabulary metadata, exercise counts, and exercise type variety.
- [ ] Every German heading has an English gloss in `lib/i18n/translations-overrides.ts` or the translation map.
- [ ] No em dashes or en dashes appear in authored content.

**Verification:**
- [ ] `npm test -- content/<level>/units/<unit>`
- [ ] `npm test`
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`

**Dependencies:** Its predecessor task in the same phase unless stated otherwise.

**Files likely touched:** `content/<level>/units/<unit>/*.ts`, `content/<level>/units/<unit>/index.ts`, `content/<level>/units/<unit>/*.test.ts`, `lib/i18n/translations-overrides.ts`, `lib/content/lesson-parts.ts`

**Estimated scope:** Large. Split into two commits if the unit has more than six long lessons.

## Phase 1: B1 pilot

### Task 1.1: Author B1 Unit 1 `b1-einstieg`

**Description:** Author the six lessons in `b1-einstieg`, the first ready B1 unit. This is the vertical slice that proves B1 works end to end.

Includes `wiederholung-zeiten-und-strukturen`, `alltag-und-gewohnheiten`, `meinungen-aeussern`, `vergleichen-und-bewerten`, `gespraeche-fuehren`, and `lernziele-und-plan`.

**Acceptance criteria:**
- [ ] The six mapped lessons are ready and complete.
- [ ] Every lesson has at least one part definition and at least 12 exercises.
- [ ] Unit vocabulary includes Essential, Useful, and Additional groups where appropriate.
- [ ] A unit test checks the six IDs and quality thresholds.
- [ ] B1 can be unlocked in the sidebar with this unit ready and later units planned.

**Verification:**
- [ ] `npm test -- content/b1/units/b1-einstieg`
- [ ] Full test, typecheck, lint, build.
- [ ] Browser check of a B1 lesson, part practice, vocabulary cards, and lesson summary.

**Dependencies:** Phase 0

**Files likely touched:** `content/b1/units/b1-einstieg/*`, `content/b1/index.ts`, `lib/content/lesson-parts.ts`, `lib/i18n/translations-overrides.ts`

**Estimated scope:** Large

### Task 1.2: Unlock B1 and verify the pilot

**Description:** Connect the B1 pilot to the sidebar, course map, and dashboard, then verify that B1 appears with the pilot unit ready and the rest planned.

**Acceptance criteria:**
- [ ] B1 tab is unlocked after the pilot exists.
- [ ] Course map shows B1 with the pilot unit and planned later units.
- [ ] A1 and A2 remain unaffected.
- [ ] Dashboard and search can handle the new ready level.

**Verification:**
- [ ] `npm test`
- [ ] `npm run typecheck`
- [ ] `npm run build`
- [ ] Manual browser check at 390px and 1440px.

**Dependencies:** Task 1.1

**Files likely touched:** `lib/navigation/course.ts`, `components/learning/CourseSidebar.tsx`, `components/syllabus/CourseMap.tsx`, `app/page.tsx`, `components/dashboard/DashboardView.tsx`

**Estimated scope:** Medium

### Checkpoint: B1 pilot

- [ ] B1 Unit 1 is ready and visible in the app.
- [ ] B1 lessons use the same reader, vocabulary tiers, practice checkpoints, and summary as A1 and A2.
- [ ] B1 later units show as planned with padlocks.
- [ ] Existing A1 and A2 content/progress unchanged.
- [ ] Full verification passes and the pilot is reviewed before broad content work.

## Phase 2: B1 thematic and grammar build

### Task 2.1: B1 Unit 2 `b1-personen-beziehungen`

### Task 2.2: B1 Unit 3 `b1-wohnen-umzug`

### Task 2.3: B1 Unit 4 `b1-arbeit-beruf`

### Task 2.4: B1 Unit 5 `b1-ausbildung-lernen`

### Task 2.5: B1 Unit 6 `b1-einkaufen-konsum`

### Task 2.6: B1 Unit 7 `b1-gesundheit-wohlbefinden`

### Task 2.7: B1 Unit 8 `b1-mobilitaet-reisen`

### Task 2.8: B1 Unit 9 `b1-medien-kommunikation`

### Task 2.9: B1 Unit 10 `b1-kultur-freizeit`

### Task 2.10: B1 Unit 11 `b1-umwelt-gesellschaft`

### Task 2.11: B1 Unit 12 `b1-lebenswege-zukunft`

### Task 2.12: B1 Grammatik Werkstatt batch 1 (lessons 1 to 6)

### Task 2.13: B1 Grammatik Werkstatt batch 2 (lessons 7 to 12)

### Task 2.14: B1 Grammatik Werkstatt batch 3 (lessons 13 to 18)

Each task follows the unit authoring template and updates the matching planned shell to ready lessons.

### Checkpoint: B1 thematic and grammar

- [ ] All 12 B1 thematic units are ready.
- [ ] All 18 B1 grammar lessons are ready.
- [ ] B1 shell has no planned thematic or grammar lessons left.
- [ ] Full tests and build pass.
- [ ] Browser check one lesson from each newly added unit batch.

## Phase 3: B1 support and exam build

### Task 3.1: B1 Kurzgeschichten und Lesen

Author the four mapped reading lessons with longer texts and comprehension exercises.

### Task 3.2: B1 Wortschatz

Author the four mapped vocabulary lessons with audio and bilingual examples.

### Task 3.3: B1 Meisterklasse

Author the four mapped consolidation lessons with mixed practice.

### Task 3.4: B1 exam guides

Author the Goethe B1 and telc B1 guides using the verified format in `docs/exam-formats-b1-b2.md`.

### Task 3.5: Goethe B1 mock papers

Author six Goethe B1 mock papers with reading, listening, writing, speaking, and labelled extra practice.

### Task 3.6: telc B1 mock papers

Author six telc B1 mock papers with the verified task types and scoring notes.

### Task 3.7: B1 skill trainers and exam routes

Add `/exam/b1`, `/exam/b1/lesen`, `/exam/b1/hoeren`, `/exam/b1/schreiben`, and `/exam/b1/sprechen`.

### Task 3.8: B1 placement and dashboard integration

Add B1 placement questions after at least three B1 units are ready, update placement scoring to recommend B1, and show B1 in dashboard metrics.

### Checkpoint: B1 complete

- [ ] All 120 B1 lessons are ready.
- [ ] Goethe and telc B1 mock papers are timed, scored, and self-contained.
- [ ] B1 exam routes and skills work.
- [ ] Placement can recommend B1.
- [ ] Full tests, build, and browser checks pass.

## Phase 4: B2 pilot and thematic build

### Task 4.1: Author B2 Unit 1 `b2-kommunikation-meinungen`

**Description:** Author the six mapped B2 pilot lessons and unlock B2 after the unit passes checks.

**Acceptance criteria:**
- [ ] Six lessons ready and complete.
- [ ] B2 tab unlocks with the pilot unit ready and later units planned.
- [ ] Reader, practice checkpoints, vocabulary cards, and summary all behave for B2.
- [ ] No A1, A2, or B1 regressions.

**Verification:**
- [ ] `npm test -- content/b2/units/b2-kommunikation-meinungen`
- [ ] Full test, typecheck, lint, build.
- [ ] Browser check of a B2 lesson.

**Dependencies:** B1 complete or at least Phase 0 plus B1 pilot

**Files likely touched:** `content/b2/units/b2-kommunikation-meinungen/*`, `content/b2/index.ts`, `lib/content/lesson-parts.ts`, `lib/i18n/translations-overrides.ts`

**Estimated scope:** Large

### Task 4.2: B2 Unit 2 `b2-arbeit-karriere`

### Task 4.3: B2 Unit 3 `b2-ausbildung-wissenschaft`

### Task 4.4: B2 Unit 4 `b2-gesellschaft-politik`

### Task 4.5: B2 Unit 5 `b2-umwelt-technik`

### Task 4.6: B2 Unit 6 `b2-medien-kultur`

### Task 4.7: B2 Unit 7 `b2-wirtschaft-konsum`

### Task 4.8: B2 Unit 8 `b2-gesundheit-gesellschaft`

### Task 4.9: B2 Unit 9 `b2-mobilitaet-stadt`

### Task 4.10: B2 Unit 10 `b2-konflikte-loesungen`

### Task 4.11: B2 Unit 11 `b2-gefuehle-beziehungen`

### Task 4.12: B2 Unit 12 `b2-zukunft-verantwortung`

### Task 4.13: B2 Grammatik Werkstatt batch 1 (lessons 1 to 6)

### Task 4.14: B2 Grammatik Werkstatt batch 2 (lessons 7 to 12)

### Task 4.15: B2 Grammatik Werkstatt batch 3 (lessons 13 to 18)

Each task follows the unit authoring template and updates the matching planned shell.

### Checkpoint: B2 thematic and grammar

- [ ] All 12 B2 thematic units are ready.
- [ ] All 18 B2 grammar lessons are ready.
- [ ] Full tests and build pass.

## Phase 5: B2 support and exam build

### Task 5.1: B2 Lesen und Analysieren

### Task 5.2: B2 Wortschatz

### Task 5.3: B2 Meisterklasse

### Task 5.4: B2 exam guides

### Task 5.5: Goethe B2 mock papers

### Task 5.6: telc B2 mock papers

### Task 5.7: B2 skill trainers and exam routes

### Task 5.8: B2 placement, dashboard, and vocabulary review integration

### Checkpoint: B2 complete

- [ ] All 120 B2 lessons are ready.
- [ ] Goethe and telc B2 mock papers are timed, scored, and self-contained.
- [ ] B2 exam routes and skills work.
- [ ] Placement spans A1 through B2.
- [ ] Vocabulary review includes B1 and B2 words.
- [ ] Full tests, build, and browser checks pass.

## Phase 6: Final verification and release

### Task 6.1: Curriculum integrity audit

- [ ] Inventory counts match 17 units and 120 ready lessons per level.
- [ ] Every lesson meets the quality bar.
- [ ] No duplicates, broken slugs, or missing translations.
- [ ] No em dashes or en dashes in authored content.

### Task 6.2: Accessibility and responsive audit

- [ ] Lessons, sidebar, exam screens, and summaries checked at 390px, 1024px, and 1440px.
- [ ] Keyboard navigation and focus order verified.
- [ ] Audio controls have accessible labels.
- [ ] Console has no errors or warnings.

### Task 6.3: Documentation and release

- [ ] Update `README.md`, `SPEC.md`, `CAPABILITY-MAP.md`, and `tasks/b1-b2-plan.md` status.
- [ ] Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`.
- [ ] PR reviewed and merged before deployment.

## Open questions from the plan

- [ ] Confirm that Goethe mock papers come first and telc mock papers follow for each level.
- [ ] Confirm whether to add the translation exercise type in the B1 pilot or wait until B1 thematic units.
- [ ] Confirm whether a dedicated dialogue content block is needed after the B1 pilot.

Recommended answers are recorded in `tasks/b1-b2-plan.md`.
