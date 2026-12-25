# Spec: Lern Deutsch A1-A2

Interactive German learning website covering the complete A1-A2 syllabus (Goethe-curriculum aligned), with exercises. This spec covers all modules in the approved capability map.

## 1. Objective

A self-paced German course for beginners who want to pass the A1 and A2 levels (CEFR). The user opens the site, sees the full course map for A1 and A2, opens a lesson, reads a short grammar/vocab explanation, drills it with interactive exercises, gets instant feedback, and watches their progress accumulate on the course map.

User stories:

- As a learner, I see every topic I must know for A1 and A2 in one syllabus, with my progress on each.
- As a learner, I open a lesson and get the grammar rule, example sentences, and vocabulary needed for that topic.
- As a learner, I can tap any German word or sentence and hear it spoken (browser TTS, de-DE).
- As a learner, I practice with varied exercise types and get instant, kind feedback with the correct answer when I err.
- As a learner, my completion, scores, and vocab mastery persist between visits without creating an account.
- As a learner, I can keep a daily streak and see where to continue next time.

## 2. Success Criteria

- The syllabus index lists the complete A1 and A2 topic inventory (all units/lessons in this spec's syllabus section); unwritten lessons render as accurate, non-broken "coming soon" shells with full metadata.
- v1 authored content: at least the complete A1 Unit 1 (introductions: greetings, alphabet, numbers, countries/languages, sein) as fully written lessons, each embedding exercises covering every v1 exercise type at least once across the unit.
- Every exercise gives instant feedback and records a score; wrong answers reveal the correct answer with a short hint where authored.
- Progress (completed lessons, per-exercise best scores, vocab mastery, streak) survives a full page reload, stored in localStorage behind an interface that could later be swapped for a cloud API.
- TTS playback works for every vocab item and example sentence that declares `audio: true`, with graceful degradation when speechSynthesis is unavailable.
- Course map shows per-unit progress bars and a computed "continue here" next step.
- `/exam` is a Goethe A1 trainer: readiness across all four skills, ten timed reading tests, ten timed listening tests, a writing lab with a local rubric, and a three-part speaking simulation with timer, recording, transcript, and rubric feedback.
- `/vocabulary` turns the A1 word list into 37 test batches of 30 words, with English to German and German to English multiple choice, example sentences after answering, and keyboard shortcuts.
- `/vocabulary/a2` turns the A2 course vocabulary into batches of 30 words with the same two directions and keyboard flow.
- `/culture` is a Landeskunde reference: Germany at a glance, all 16 federal states, the nine neighbours, German-speaking countries, language facts, everyday culture, and a 20-question interactive quiz.
- `/facts` is a Did You Know reference with bilingual facts about the German language, Germany, everyday culture, and learning German.
- German unit titles, lesson titles, and section headings show an English gloss in brackets, while German grammar terms and example forms stay intact.
- `/exam/a2` is a Goethe A2 trainer: readiness across all four skills, ten complete mock papers of 40 to 50 exercises each, timed reading and listening tests, a writing lab, and a three-part speaking simulation.
- `/placement` is a 24-question placement test across A1 and A2 with bilingual explanations and a saved recommendation.
- `/search` finds lessons, vocabulary, and grammar topics across both levels.
- `/review` provides spaced vocabulary review with audio, articles, plurals, example sentences, favourites, difficult words, and daily review sessions.
- `/dashboard` shows A1 and A2 completion, lessons completed and remaining, vocabulary learned, grammar topics mastered, quiz performance, weakest topics, streak, daily goal, and personal notes.
- `/survival` contains eight practical survival phrase categories with audio, translations, formal and informal notes, and realistic conversations.
- `/sentence-construction` teaches words-to-sentences construction with an interactive builder and sentence analyser.
- Dark mode is available across the whole site and persists in localStorage.
- Personal notes can be saved on every lesson and appear on the dashboard.
- `npm run build`, `npm run lint`, `npm run typecheck`, and `npm test` all pass.

## 3. Tech Stack

- Next.js App Router (latest stable at scaffold time), React, TypeScript strict
- Tailwind CSS (latest stable, per create-next-app defaults)
- Vitest + React Testing Library for tests
- Web Speech API (`speechSynthesis`) for pronunciation; de-DE voice
- Static export with no custom server; localStorage for guest/offline progress
- Optional Supabase Auth + Postgres cloud sync (`public.user_progress`, RLS) when environment variables are configured
- Content authored as typed TypeScript data files (no CMS)

## 4. Commands

```
npm install        Install dependencies
npm run dev        Start dev server on http://localhost:3000
npm run build      Production build (static prerender where possible)
npm run lint       ESLint
npm run typecheck  tsc --noEmit
npm test           Run Vitest once
npm run test:watch Vitest watch mode
```

## 5. Project Structure

```
german-app/
├── app/                     → Next.js App Router routes
│   ├── layout.tsx           → Root layout, header/footer, progress provider
│   ├── page.tsx             → Course map (syllabus home)
│   ├── exam/                → Goethe A1 and A2 trainers: hubs, timed Lesen/Hören,
│   │                          writing labs, three-part speaking simulations
│   ├── vocabulary/          → A1 and A2 vocabulary tests in batches of 30
│   ├── culture/             → Landeskunde: Germany, neighbours, language, quiz
│   ├── facts/               → Did You Know facts with bilingual explanations
│   ├── placement/           → Level placement test with bilingual explanations
│   ├── search/              → Site-wide lesson, vocabulary, and grammar search
│   ├── review/              → Spaced vocabulary review and word bank
│   ├── dashboard/           → Personal learning dashboard and notes
│   ├── survival/            → Survival phrases, audio, and realistic dialogues
│   ├── sentence-construction/ → Sentence builder and sentence analyser
│   └── l/[level]/[unit]/[lesson]/page.tsx  → Lesson pages; [level] = a1|a2
├── components/
│   ├── ui/                  → Button, Card, ProgressBar, Badge, SpeakButton
│   ├── syllabus/            → CourseMap, UnitSection, LessonCard, NextUp
│   ├── lessons/             → lesson reader, vocabulary list, summary, exercise cards, and blocks
│   └── exercises/           → ExerciseHost + per-type: MultipleChoice, FillBlank,
│                               Matching, WordOrder, Flashcard, Listening
├── content/                 → curriculum module
│   ├── schema.ts            → Types: Level, Unit, Lesson, Exercise, VocabItem, blocks
│   ├── a1/index.ts, a1/units/*.ts
│   ├── a2/index.ts, a2/units/*.ts
│   └── index.ts             → CurriculumRepository (typed lookups, ordering, nextUp)
├── lib/
│   ├── progress/            → progress module
│   │   ├── store.ts         → ProgressStore interface + localStorage impl
│   │   ├── scoring.ts       → score → stars, mastery rules (pure, unit-tested)
│   │   └── streak.ts        → streak math (pure, unit-tested)
│   ├── tts/tts.ts           → audio module: speak(text), voice pick, fallback
│   └── utils.ts
├── tests/                   → integration-style tests not colocated
├── CAPABILITY-MAP.md
├── SPEC.md
└── tasks/plan.md, tasks/todo.md
```

## 6. Content Model (curriculum module)

Types live in `content/schema.ts`. Files under `content/a1/units/*.ts` export `Unit` objects; the schema is the single source of truth for structure.

- `Level`: `a1` | `a2` (id, title, subtitle, units)
- `Unit`: id (kebab), title, `cefr` focus note optional, lessons[]
- `Lesson`: id, title, summary, `sections: ContentSection[]`, `vocab: VocabItem[]`, `exercises: Exercise[]`; optional `prereqNote`
- `ContentSection`: titled blocks for explanation: paragraph | example | tip | table | conjugation note
- `VocabItem`: id, `de`, `en`, `part` (noun: gender+plural), optional `phrase`, optional `audio: true`, optional `tip`
- `Exercise`: discriminated union on `type`:
  - `multiple-choice`: prompt, options, correct index, optional audio stem
  - `fill-blank`: sentence with blank(s), accepted answer variants (case/umlaut tolerant), optional hint
  - `matching`: two columns, pairs
  - `word-order`: shuffled sentence chunks, one ordering is correct
  - `flashcard`: deck items (front/back), mastery recorded on "know it"
  - `listening`: TTS-spoken prompt, choose/pick what you heard (text answer options)
  - every exercise: `id`, `title`, `instruction`, optional `explain`

A single source of truth for the complete syllabus lives in the unit index files; every lesson exists in the data with a status (`ready` | `planned`). Planned lessons render a coming-soon card, never a broken page.

## 7. Exercise + Scoring Semantics

- Answers are checked client-side. First attempt correctness drives the score.
- Per-exercise result: percent correct on first attempts. Stars: ≥95% = 3, ≥80% = 2, ≥60% = 1, else 0.
- Exercise counts as completed when attempted once with a score ≥ 60%. Best score is kept.
- Lesson completed when every embedded exercise is completed. Lesson mastery = 3 stars each + vocab session finished.
- Vocab mastery per item: "learning" after one correct flashcard reveal, "known" after 3 correct responses across sessions (stored per item).
- Streak: consecutive calendar days (local timezone) with at least one completed exercise. Streak resets after one full missed day.
- Feedback copy is kind, German-flavored ("Stark!", "Fast!", "Fast richtig. Die Antwort war: ..."), no red "wrong!" walls. Correct answers always shown after a miss.

## 8. Audio (audio module)

`speak(text, { rate })` uses `speechSynthesis`, prefers a de-DE voice, sets `lang = de-DE`, cancels any in-flight speech before new utterance. Exposed via a `SpeakButton` for any `speakable` text. When speechSynthesis is missing (SSR, unsupported browser), the button is hidden/disabled rather than erroring.

## 9. Progress (progress module)

`ProgressStore` interface (get/update state) implemented by `LocalStorageProgress`. All reads go through a single typed `ProgressState`:

```ts
interface ProgressState {
  exercises: Record<string, { best: number; attempts: number }>; // key: lessonId:exerciseId
  vocab: Record<string, { correct: number; known: boolean }>;     // key: flashcard item "<exerciseKey>:<index>"
  lastActiveDay: string | null;                                   // YYYY-MM-DD (local)
  streak: number;                                                 // consecutive active days
  seenFlashcards: string[];                                       // keys with a session
}
```

A React context (`ProgressProvider`) exposes state + updater actions; components never touch localStorage directly. Guest progress uses the local store. When a learner signs in, the provider switches to a per-user cache, merges guest or offline progress with the Supabase row, and syncs through the `user_progress` table. Signed-out learners keep local progress unchanged.

## 10. Routes

- `/` home = course map: A1 then A2, unit sections with progress bars, lesson cards (completed / in progress / locked? no locks, everything open), next-up callout.
- `/l/a1/[unit-slug]/[lesson-slug]` lesson page: lesson header with unit trail, study time, section, exercise, and vocabulary counts, and section jump links; unified lesson reader with guided and full-lesson views, part roadmap, collapsible contents, section time estimates, translation toggle, three reading sizes, progress bar, resume support, and focus-managed section navigation; practice checkpoints at the end of each lesson part; progressive Essential, Useful, and Additional vocabulary cards; lesson summary with weak areas and revision recommendations; and next lesson link.
- `/exam/a2` and its `lesen`, `hoeren`, `schreiben`, `sprechen` subroutes mirror the A1 trainer for the A2 exam.
- `/vocabulary/a2` and `/vocabulary/a2/[batch]` run the A2 vocabulary test in batches of 30.
- `/placement`, `/search`, `/review`, `/dashboard`, `/survival`, `/sentence-construction`, and `/tools` provide the learning tools, review, survival phrases, sentence construction lab, and tools hub.
- `/account` provides email/password sign in, Google OAuth sign in, account creation, cloud sync status, manual sync, and sign out.
- `SiteHeader` renders a sticky navigation bar with multi-column Learn German and Tools & Guides mega menus. Each column has an icon, section heading, intro, and grouped links; the footer links to the full course map or tools hub. Smaller screens use an accordion mobile menu, and the bar keeps voice and theme controls, Account link, and Start learning action.
- Unknown level/lesson slugs → `notFound()`.

### Cloud sync implementation notes

- `components/auth/AuthProvider.tsx` owns the Supabase session and auth actions, including email/password and Google OAuth.
- `components/progress/ProgressProvider.tsx` switches between guest storage and per-user caches, merges snapshots, debounces uploads, and pulls updates on sign-in, focus, reconnect, and every 60 seconds.
- `lib/progress/merge.ts` merges exercise, vocabulary, review, note, and activity state without losing work from either device.
- `lib/sync/progress.ts` handles the `user_progress` row reads/writes and per-user local cache metadata.
- `supabase/schema.sql` defines the table, size guard, grants, and row level security policies.
- `docs/cloud-sync.md` documents setup, redirect URLs, Google OAuth provider setup, environment variables, and security notes.

Planned shells are not routable (no lesson page exists for them); the map links them to nothing until authored, showing a "Coming soon" state instead. The completed A1 and A2 courses no longer have planned lessons.

### Persistent learning sidebar

- `LearningShell` wraps every page below the sticky `SiteHeader` inside `ProgressProvider`. It renders a sticky left sidebar on desktop, a mobile course context bar with an accessible drawer, and a fixed five-tab bottom bar on smaller screens.
- `CourseSidebar` uses slim metadata from `buildSidebarLevels()`: level id, title, subtitle, units, lessons, status, exercise count, and estimated duration. Full lesson content stays server-side.
- The sidebar includes an A1 through B2 segmented level switcher, level completion summary, scrollable nested unit accordions, numbered lesson rows with estimated minutes, circular progress rings based on completed exercises, and padlock states for B1 and B2 plus any planned lessons.
- Bottom shortcuts link to `/dashboard` (My Progress), `/review` (Vocabulary), `/practice` (Speaking), `/games` (Games), and `/exam` (Exam Prep). The mobile drawer closes on link tap, backdrop click, or Escape and traps focus while open.

### Lesson reader and practice controls

- `LessonHeader` shows the unit trail, estimated study time from `estimateLessonMinutes()`, section, exercise, and vocabulary counts, and anchor links to the vocabulary section and lesson summary.
- `getLessonReaderParts()` keeps explicit part definitions for long lessons and wraps every other lesson in one ungrouped part, so all 256 lessons share the same reader controls.
- `LessonSections` offers guided one-section-at-a-time navigation and a full lesson view. It includes a responsive part roadmap with exercise counts, collapsible contents with viewed markers and per-section time estimates, a section progress bar, a translation visibility toggle, three text sizes, focus movement to the active section heading, polite live announcements, URL hash synchronization, and last-section resume support.
- `distributeExercisesByPart()` places contiguous practice checkpoints at the end of each named lesson part, or at the end of ungrouped lessons. Practice checkpoints start in one-at-a-time focus mode and can switch to show all.
- `resolveLessonVocabulary()` enriches vocabulary from lesson metadata and examples, assigns Essential, Useful, and Additional tiers, and extracts article, gender, plural, and pronunciation details. `LessonVocabulary` and `VocabularyCard` render audio-enabled cards with search, hide-English self-testing, examples, and folded additional vocabulary.
- `ContentBlocks` uses `lang="de"` and `lang="en"` attributes, named keyboard-scrollable table regions, and translation visibility.
- `LessonExercises` keeps practice sets of eight, adds set progress, exercise type badges, star scores, and a one-at-a-time focus mode with previous, next, and jump controls. Choice, fill-in-the-blank, matching, and word-order exercises include keyboard and assistive-technology improvements, and bilingual feedback labels clarify correct and incorrect states.
- `LessonSummary` combines exercise progress, section visits, and flashcard mastery into a completion summary with weak areas, revision recommendations, and next lesson guidance. It marks a lesson complete only when every exercise reaches the completion threshold.

### B1 and B2 curriculum roadmap

- `tasks/b1-b2-plan.md` maps B1 and B2 as 17 units and 120 lessons each: 12 thematic units of 6 lessons, 18 grammar lessons, 18 exam preparation lessons, 4 reading lessons, 4 vocabulary lessons, and 4 Meisterklasse lessons.
- Each level targets 6 Goethe mock papers, 6 telc mock papers, 4 skill trainers, 2 exam guides, and dedicated `/exam/b1` and `/exam/b2` hubs.
- Phase 0 begins with extending `LevelId` to four levels and making sidebar, dashboard, placement, search, and navigation level-aware. B1 is now registered and unlocked.
- The B1 pilot unit `b1-einstieg` is ready with 6 lessons, 36 sections, 120 vocabulary items, and 72 exercises. B2 remains locked until its pilot unit is ready.
- Detailed tasks, acceptance criteria, checkpoints, and recommended decisions live in `tasks/b1-b2-todo.md`.

## 11. Code Style

- Strict TypeScript everywhere; `noUncheckedIndexedAccess` style discipline on arrays (guard before indexing).
- Functional components, hooks small; domain logic (scoring, streak) lives in pure functions in `lib/`, unit tested, imported by components.
- Content data files are data only: no JSX, no logic. Components render.
- One real snippet conveying style:

```tsx
// components/exercises/FillBlank.tsx (shape only, not final markup)
export function FillBlank({ exercise, onResult }: Props) {
  const [value, setValue] = useState("");
  const [attempted, setAttempted] = useState(false);
  const correct = checkFillBlank(exercise, value); // pure fn in lib
  return <form onSubmit={(e) => { e.preventDefault(); setAttempted(true); onResult(correct); }}>
    ...
  </form>;
}
```

- Naming: kebab-case files, PascalCase components, `camelCase` fns, `UPPER_SNAKE` for constant content keys. Comments explain why, never what.

## 12. Testing Strategy

- Vitest, colocated `*.test.ts(x)` next to pure-logic and component files.
- Pure logic gets full unit coverage: `scoring`, `streak`, `checkFillBlank` answer tolerance (case, umlaut, trim), `CurriculumRepository` ordering and nextUp, progress merge semantics.
- Components: RenderButton/ExerciseHost happy paths: correct and incorrect fill-blank flow, star computation display.
- TTS is not unit tested (browser API); the `canSpeak` guard is.
- e2e (Playwright) deferred; manual browser pass via Chrome DevTools for flows at each milestone.
- Gate: `npm run lint && npm run typecheck && npm test` before each commit.

## 13. Boundaries

- Always: run lint + typecheck + tests before commit; German content proofread for typos; every user-facing string English UI but German learning content.
- Ask first: adding dependencies; changing the ProgressState shape; changing exercise scoring rules; content model changes; changing the auth or cloud sync provider, schema, or RLS policies.
- Never: commit secrets; write content logic into components; ship a planned shell that throws.

## 14. Full A1-A2 Syllabus Inventory

The authoritative checklist. v1 authors Unit 1 of A1 in full; all other units ship as `planned` shells with titles and summaries. Content passes fill units in order. Numbering matches Goethe-style progression: within a level units are thematic, grammar threads run across units.

### Level A1

Themes and vocabulary (word fields):

1. Kennenlernen: greetings, introductions, alphabet + spelling, numbers 0-100, countries, languages, nationalities, personal data (name, address, email, phone), formal "Sie"
2. Familie & Freunde: family members, marital status, children, basic appearance adjectives, hobbies intro
3. Essen & Trinken: food and drink, meals, ordering in a restaurant, preferences (Ich möchte...), prices, paying
4. Tagesablauf & Zeit: clock times, weekdays, months, seasons, daily routine verbs, frequency adverbs
5. Wohnen: rooms, furniture, colors, describing a home, apartment ads
6. Arbeit & Beruf: professions, workplaces, daily tasks, polite requests at work
7. Stadt & Orientierung: city places, directions, asking and giving the way, basic transport
8. Einkaufen: clothes, sizes, colors, prices, shopping dialogues, exchanges/complaints
9. Gesundheit & Körper: body parts, simple ailments, doctor and pharmacy basics
10. Freizeit & Reisen: hobbies, sports, weather basics, holidays and travel basics

Grammar A1 (must-know list, organized by domain):

**A1.1 Nouns: gender and plural**
- Noun gender: der/die/das (masculine/feminine/neuter); natural gender, common suffixes as orientation (-ung, -heit, -keit, -schaft, -ion → feminine; -er, -ling → masculine; -chen, -lein → neuter)
- Plural formation, complete A1 inventory: no-change with umlaut (Mutter → Mütter), + -e / -¨e (Tisch → Tische, Hand → Hände), + -er / -¨er (Kind → Kinder, Buch → Bücher), + -n / -en (Frau → Frauen, Student → Studenten), + -s (Auto → Autos, foreign words), specials (Mann → Männer); plural article "die"; plural of ein-words is keine (no indefinite plural)
- Compound words (die Haustür = das Haus + die Tür; last word determines gender)
- Nouns from verbs and adjectives (essen → das Essen) as encountered in the word fields

**A1.2 Articles and determiners (Begleiter), full declension**
- Definite article der/die/das/den with full case table: Nominative, Accusative, Dative
- Indefinite article ein/eine/ein; negative determiner kein/keine/kein/keinen (full table); kein plural = no article plural
- Possessive determiners full set mein/dein/sein/ihr/unser/euer + Ihr (formal), declined like ein-words across Nominative and Accusative (A1), Dative for fixed structures (mit meinem Bruder)
- Interrogative determiner welcher/welche/welches + was für ein
- Contractions: am, im, zum, zur, beim, vom, ins, aufs, ans, übers, durchs; meanings and usage

**A1.3 Pronouns, full set**
- Personal pronouns all persons, Nominative (ich, du, er/sie/es, wir, ihr, sie, Sie)
- Accusative pronouns: mich, dich, ihn, sie, es, uns, euch
- Dative pronouns: mir, dir, ihm, ihr, uns, euch, ihnen (A1 use: mir geht es gut, Das schmeckt mir, fixed dative phrases; gefallen/helfen reserved for A2 dative-verb lesson)
- Reflexive basics (A1 end): ich freue mich, wir treffen uns (full systematic reflexive work in A2)
- man as indefinite subject (Man spricht Deutsch)
- es: formal subject (Es regnet, Es ist kalt), placeholder es (Es gibt + Accusative)
- Demonstrative dieser/diese/dieses (this one here) basic Nominative/Accusative
- Pronoun order: es before personal dative (Ich gebe es ihm) intro as pattern at A1 end, systematic in A2

**A1.4 Cases**
- What the four cases are and what their jobs are: Nominative (subject), Accusative (direct object + nach bestimmten Verben), Dative (indirect object + fixed contexts), Genitive (ownership, introduced as von + Dative alternative "das Auto von Anna")
- Questions per case: wer? wen? wem? wessen?
- Verbs with Accusative object: haben, essen, trinken, kaufen, sehen, machen, lesen, schreiben, brauchen, suchen, finden, kennen, nehmen, möchten
- Verbs with fixed Dative structure (A1 surface): gefallen only in Das gefällt mir (deep dative-verb list in A2)

**A1.5 Verbs**
- sein and haben: full present conjugation, both as main and helper of key structures
- Regular verbs: conjugation pattern; stems ending in -t/-d (arbeit-en → du arbeitest) and -s/-ß/-z (heißen → du heißt)
- Vowel-changing strong verbs: e→i(e): sprechen, essen, geben, nehmen, sehen, lesen, helfen, treffen; a→ä: fahren, schlafen, laufen, tragen; full pattern table
- Verb + complement frames: transitive verbs taking Accusative object (A1.4), fixed-preposition intro at A1 end (warten auf + Accusative, sich interessieren für + Accusative; full list in A2)
- Modal verbs present: können, möchten, wollen, müssen, dürfen (A1: intro polite dürfen), sollen (A1 end, recognition); conjugated modal + infinitive at sentence end; meaning of each
- Imperative, all three forms:
  - du (informal): verb stem, -e optional (Komm/Komme!); vowel change e→i(e) preserved (Sprich! Iss!); separable prefix goes to the end (Steh auf!); irregular sein → Sei!, haben → Hab!
  - ihr (informal plural): ihr-form of present tense without pronoun (Geht! Arbeitet!); sein → Seid!
  - Sie (formal): infinitive + Sie, verb first (Kommen Sie bitte!); with separable verbs the prefix stays at the end (Rufen Sie mich an!)
  - inclusive wir suggestion: Gehen wir!
  - negation of imperatives with nicht (Komm nicht so spät!); softening with bitte, mal
- Separable verbs (present): aufstehen, anfangen, anrufen, ankommen, abfahren, aufmachen, zumachen, einkaufen, einladen, fernsehen, mitkommen, mitnehmen, zurückkommen, weggehen; stressed prefix, splits off and goes to sentence end in main clauses (Ich stehe um sieben auf), stays attached after modals (Ich muss um sieben aufstehen)
- Inseparable prefix verbs: prefixes be-, ge-, er-, ver-, zer-, ent-, emp-, miss- never split and are unstressed; A1 verbs: verstehen, bekommen, besuchen, bezahlen, erzählen, verkaufen, verdienen, beginnen, gefallen, gehören; they take no ge- in the participle (verstanden, bezahlt), introduced here, drilled in A2 Perfekt
- Present for future meaning (Ich fliege morgen nach Berlin)
- Perfekt (intro at A1 end, full system in A2): haben or sein in present + Partizip II at the end (Satzklammer: Ich habe gestern Pizza gegessen)
  - regular participles: ge + stem + t (machen → gemacht, wohnen → gewohnt, arbeiten → gearbeitet); -ieren verbs without ge- (studieren → studiert)
  - irregular participles ge + stem + en with vowel change (essen → gegessen, trinken → getrunken, sehen → gesehen, schreiben → geschrieben, sprechen → gesprochen, nehmen → genommen, lesen → gelesen); sein → gewesen, haben → gehabt, werden → geworden
  - sein as helper for movement or change of state: gehen, kommen, fahren, fliegen, laufen, aufstehen, bleiben; haben as default helper
  - separable verbs: ge- between prefix and stem (aufgestanden, eingekauft, ferngesehen); inseparable prefixes take no ge- (verstanden)
  - spoken-past framing with gestern, letzte Woche (Ich habe gestern Deutsch gelernt, Wir sind letzte Woche nach Berlin gefahren)
- No other past tense at A1; Präteritum of sein/haben/modals arrives with A2

**A1.6 Prepositions**
- Accusative-only (A1 set): für, um, durch, ohne, gegen (+ bis)
- Dative-only (A1 set): mit, nach, aus, zu, von, bei, seit (time), gegenüber (late A1)
- Two-way (an, auf, in, über, unter, vor, hinter, neben, zwischen): A1 = Wo? + Dative for static location (Das Buch liegt auf dem Tisch), Wohin? + Accusative for movement (Ich lege das Buch auf den Tisch); systematic rules in A2
- Place: nach + city/country without article (nach Berlin, nach Spanien), in + country/article countries (in die Schweiz, in den Iran), aus + country, zu + person/place (zum Bahnhof, zur Arbeit, zu Anna), nach Hause vs zu Hause, bei der Oma
- Time: um + clock (um 8 Uhr), am + day/part-of-day (am Montag, am Abend), im + month/season (im Juli, im Winter), von...bis, seit + present (A1 end: Ich lerne seit einem Jahr Deutsch)
- Everyday chunks: mit dem Bus, ohne Zucker, für dich, gegen Kopfschmerzen, aus Deutschland, von 9 bis 17 Uhr

**A1.7 Adjectives and adverbs**
- Predicative adjectives (Das Haus ist groß) — no endings
- Small attributive set with ein/der endings modeled as chunks (ein guter Freund, die gute Idee); systematic attributive declension is A2
- Adverbs of frequency: immer, oft, manchmal, selten, nie, jeden Tag, am Wochenende
- Adverbs of time: heute, morgen, gestern, jetzt, dann, bald, spät, früh
- Adverbs of place: hier, da, dort, links, rechts, geradeaus
- Comparative of gern/lieber/am liebsten; sehr vs zu; ganz

**A1.8 Sentence structure**
- Word order: verb always in second position (statements and W-questions), verb-first yes/no questions; subject-verb inversion after fronted elements (Heute lerne ich Deutsch)
- Sentence bracket (Satzklammer): the conjugated verb holds position two while everything that splits off goes to the end: modals + infinitive (Ich möchte morgen früh aufstehen), Perfekt auxiliary + participle (Ich habe gestern Fußball gespielt), separable prefix (Ich stehe um sieben auf); nicht stands before the end element
- Time before place (Ich gehe heute Abend ins Kino)
- Verbs with two objects: pattern Dative-before-Accusative noun, Accusative-pronoun-before-Dative-noun (A1 end, chunk-based: Ich gebe dem Kind den Ball / Ich gebe ihn dem Kind)
- Negation: nicht placement (end, before specific element, before predicate adjective/noun complement), kein vs nicht choice rule; nicht with modal sentences (Ich kann nicht kommen) before the infinitive bracket
- Sentence connectors: und, oder, aber, denn (main clause, verb second after denn), sondern after negation; no inversion after und/oder/aber/denn
- Question words full A1 set: wer, was, wo, woher, wohin, wie, wann, warum, wie viel, wie viele, welcher, was für ein
- Formal vs informal address: du/Sie, greeting and leave-taking register, titles (Herr, Frau)
- Alphabet, pronunciation, spelling (Buchstabieren)

**A1.9 Numbers and time**
- Cardinal numbers 0 to 1,000,000: unit-before-ten reading (einundzwanzig), hundreds and thousands (dreihundert, zweitausend), decimals with comma (3,5), Euro prices with cents (19,99 € reads neunzehn neunundneunzig), weights (ein Kilo, ein halbes Kilo), years as cardinals (2024 = zweitausendvierundzwanzig)
- Phone numbers digit by digit, chunks, and doubling (Null, zwei, vier, sieben; 22 = zwei zwei or zweiundzwanzig)
- Ordinal numbers 1-31: -te/-ste suffixes, dates (der erste Mai, am ersten Mai; format 01.05.2024), birthdays (Wann hast du Geburtstag?)
- Clock times: formal (Es ist vierzehn Uhr dreißig) and informal (Es ist halb drei, Viertel nach/vor zwei, fünf nach halb drei); Wie spät ist es? Um wie viel Uhr? Wann?
- Days relative and named: heute, morgen, gestern, übermorgen, vorgestern; Montag...Sonntag, montags (recurring), am Montag, am Wochenende; letzte/diese/nächste Woche/Monat/Jahr
- Months and seasons: Januar...Dezember, Frühling, Sommer, Herbst, Winter; im Juli, im Winter
- Duration and ranges: eine Stunde, eine halbe Stunde, zwei Tage; von...bis, bis wann?, seit wann? + present, wie lange?
- Sequencing routine events: zuerst, dann, danach, zum Schluss (day-routine stories)

### Level A2

Themes and vocabulary:

1. Beziehungen & Feste: invitations, celebrations, gifts, small talk, family events
2. Alltagsgeschichten: narrating the past, daily life changes, luck and chance
3. Arbeit & Kommunikation: phone calls, messages, meetings, arranging and changing appointments
4. Wohnen & Nachbarn: moving, room ads, neighbors, house rules
5. Einkaufen & Service: shops, complaints, returns, services (post, bank)
6. Gesundheit & Termine: body, illness, doctor, pharmacy, healthy habits, accidents
7. Mobilität & Reisen: trips, planning travel, tickets, hotels, complaints on travel
8. Freizeit & Kultur: hobbies deepen, media (radio, TV, internet), culture, events
9. Lernen & Berufswahl: school subjects, training, job applications basics
10. Wetter & Natur: forecasts, seasons deepened, environment basics

Grammar A2 (must-know list):

- Perfekt (systematizes the A1-end intro): haben vs sein rules deepened, complete common irregular and mixed verb participle inventory (bringen → gebracht, denken → gedacht, wissen → gewusst, bleiben, fliegen, schwimmen), separable and inseparable participles in depth, Perfekt in subordinate clauses
- Perfekt with time markers: gestern, letzte Woche, vor zwei Tagen
- Präteritum: war, hatte; regular and irregular verbs; modal verbs in Präteritum (konnte, musste, wollte, sollte, durfte, mochte)
- Plusquamperfekt with hatte or war plus Partizip II
- Complete imperative: du, ihr, Sie
- Reflexive verbs: sich freuen, sich anziehen, sich treffen; dative reflexive (sich die Zähne putzen)
- Subordinate clauses: weil, da, dass, wenn, ob, obwohl, während, bevor, als, nachdem, seitdem + verb-final; inversion when the clause comes first
- Infinitive with zu: beginnen, versuchen, vergessen, hoffen, planen + zu; separable verbs with zu; es ist wichtig zu...
- Infinitive without zu after modals, werden, perception verbs, lassen, gehen, bleiben, lernen
- Modal verbs review in past and Perfekt (double infinitive recognition)
- Two-way prepositions: an, auf, in, über, unter, vor, hinter, neben, zwischen; Wo? Dative, Wohin? Accusative
- Temporal prepositions: für, seit, vor, nach (+ Dative), bis
- Adjectives: comparative and superlative (+ als), als vs wie, adjective endings after der/ein words in Nominative, Accusative, Dative, and Genitive; adjectives as nouns
- Genitive case: articles, noun endings, genitive prepositions, and von + dative as an everyday alternative
- Pronouns: man; es; demonstrative dieser/diese/dieses; indefinite pronouns (etwas, nichts, jemand, niemand, alle, manche, jeder, beide); dative personal pronouns with verbs (helfen, gefallen, gehören, antworten, danken); object order (mir + es: Ich gebe es dir)
- Relative clauses and relative pronouns in all four cases, plus free relative clauses with wer and was
- Indirect questions with W-words and ob
- Connectors: deshalb, trotzdem, deshalb/trotzdem inversion, dann, danach, vorher, zuerst, endlich
- Konjunktiv II: würde + infinitive, hätte, wäre, könnte (polite requests, wishes, and suggestions)
- Future: werden + infinitive for plans and predictions; contrast with present + time word; the three uses of werden (become, future auxiliary, passive auxiliary)
- Passive voice: present passive with werden + Partizip II, von + dative for the doer, passive with modals, and recognition of passive in Präteritum and Perfekt
- Reporting and assumptions: Ich finde, dass...; Er sagt, dass...; vermutungen with wahrscheinlich, vielleicht, müssen, können, werden
- A2 writing and speaking genres: SMS, semi-formal letter, recipe, picture description, holiday report, and planning something together

Boundary notes: genitive, relative clauses, obwohl/als clauses, and passive recognition are treated as A2 topics here. Konjunktiv II past, full um...zu/damit patterns, and extended reported speech remain B1 territory.

### Additional A1 lessons

Extra lessons added 2026-09-09 cover everyday German-life vocabulary without touching the existing lessons: Nomen und Verben, Bestimmte und unbestimmte Artikel, Ja-Nein-Fragen, Starke Verben, Perfekt mit haben, Perfekt mit sein, Adjektivendungen, Der Dativ (consolidated), Konjunktionen, Wiederholung A1, Goethe-Style A1 Mock Exam, A1 Mock Exam: Wohnen und Stadt.

A1 completeness pass added 2026-12-03:
- Grammatik Kompakt 3 with five lessons for the A1 items that were only mentioned in passing: reflexive verbs, `was für ein`, verbs with fixed prepositions (`warten auf`, `sich interessieren für`), `dieser/diese/dieses`, and nouns made from verbs.
- A Goethe A1 exam guide with format, timing, points, and strategy.
- Reading texts (`Lesen`, Teil 1), sign tables (`Lesen`, Teil 3), and a free writing task (`Schreiben`, Teil 2) in each of the ten mock papers.
- A word list completion lesson with the official Goethe A1 entries that were missing from the A-D to S-Z lessons.

Total A1: 18 units, 138 lessons, 2,402 exercises.

Sentence workshop added 2026-12-11:
- `Pronomen und konjugierte Verben`: pronouns, regular and strong conjugation, sein and haben.
- `Satzbau: Position 2 und die vier Muster`: Standard, Inverted, Transposed, Subordinated, the sentence bracket, and time before place.
- `Ja/Nein-Fragen: das Verb beginnt`: how yes/no questions start with the conjugated verb, modal questions, and ja/nein/doch answers.

A1 Feinschliff added 2026-12-11:
- `Satzanalyse`: a five-step method for finding the verb, subject, object, time, place, negation, and sentence bracket.
- `Adjektive: Menschen und Dinge beschreiben`: appearance, personality, quality, opposites, and adjectives after sein.
- `War und hatte`: recognising the simple past of sein and haben in reading and listening.
- `Wissen, kennen, werden`: the three high-frequency verbs that were only incidental before.
- `Vergleichen und Mengen`: comparatives, superlatives, viel/viele, mehr, alle, beide, and jeder.
- `Aussprache und Intonation`: word stress, final sounds, the two ch sounds, and statement/question melody.
- `Schreiben: Großschreibung, Kommas, Briefe`: capitalization, punctuation, formal and informal letters, dates.
- `Sondern, Gegensätze und Besitz`: aber vs sondern, denn vs weil, and possession with von + dative.

Learning experience expansion added 2026-12-14:
- Site-wide dark mode with persistent preference and a header toggle.
- Placement test with 24 A1 and A2 questions, bilingual explanations, and a saved recommendation.
- Site search across lessons, vocabulary, and grammar topics.
- Vocabulary review system with daily spaced review sessions, favourites, difficult words, word bank, audio, articles, plurals, examples, and difficulty.
- Personal learning dashboard with A1 and A2 completion, lessons completed and remaining, vocabulary learned, grammar topics mastered, quiz performance, weakest topics, streak, daily goal, and personal notes.
- Personal lesson notes stored with progress.
- Survival Phrases section with eight everyday categories, audio, translations, formal and informal notes, and realistic dialogues.
- German Sentence Construction section with staged lessons, an interactive sentence builder, and a sentence analyser.
- Additional practice units: A1 Meisterklasse and A2 Vertiefung, each with sixteen exercises per lesson.
- Feedback banners display bilingual English and German explanations when an exercise provides both.

A1 Kennenlernen mastery expansion added 2026-12-21:
- Rebuilt five foundation lessons into beginner-friendly mastery paths: `/l/a1/kennenlernen/nomen-und-verben`, `/l/a1/kennenlernen/hallo-und-guten-tag`, `/l/a1/kennenlernen/alphabet-und-aussprache`, `/l/a1/kennenlernen/artikel`, and `/l/a1/kennenlernen/sein-und-haben`.
- Together they add 118 sections, 285 vocabulary items, and 395 interactive exercises covering all seven exercise types.
- Noun coverage starts with plain-English definitions and everyday categories, then capitalization, gender, article types, `kein`, five plural patterns, and common mistakes. The four case sections use roles, a single scene example, a same-noun comparison table, a four-question method, direct object and receiver contrasts, dative pronouns, and eleven dedicated case exercises.
- New Year greetings cover the short `Guten Rutsch!`, the full `Einen guten Rutsch ins neue Jahr!`, and long informal and formal wishes before midnight, plus `Frohes neues Jahr!` after midnight, with a literal breakdown of `Rutsch` and register guidance.
- Verb coverage explains what verbs do, infinitives and stems, personal pronouns, regular conjugation, `sein` and `haben`, strong verbs, each modal verb separately, accusative and dative verbs, separable verbs, word order, questions, and the imperative.
- Greeting coverage teaches formal and informal greetings, time-of-day and regional forms, introductions, small talk, farewells, polite phrases, phone and email register, and matching replies.
- Alphabet and pronunciation coverage teaches letter names, spelling aloud, umlauts and `ß`, vowel length, diphthongs, `ch`, `sch`, `sp`/`st`, `r`, final devoicing, stress, sentence melody, and practical spelling.
- Article coverage teaches definite, indefinite, and negative articles, gender clues, nominative and accusative, dative, genitive recognition, prepositions, contractions, and articles with countries and time expressions.
- `sein` and `haben` coverage teaches both full present paradigms, every core use, nominative and accusative, negation, questions, `es gibt`, `Ich habe Hunger` versus `Ich bin hungrig`, dative expressions, Perfekt helpers, and everyday dialogues.
- Every grammar topic follows explanation, rule, examples, sentence breakdown, common mistakes, practice, and a quick revision summary.
- Exercises include gender games, conjugation drills, sentence construction, listening, writing, flashcards, practical scenarios, and final tests. Every auto-graded, matching, and writing task carries bilingual English and German feedback.
- Long lessons open with a named part roadmap and sub-section list, show one sub-section at a time with previous and next controls, split exercise lists into practice sets of eight with a compact set selector for very long lists, and keep the vocabulary table folded behind a show button.

A1 Länder und Sprachen mastery rewrite added 2026-12-22:
- Rebuilt `/l/a1/kennenlernen/laender-und-sprachen` into 25 sections, 186 vocabulary items, and 70 exercises across all seven exercise types, including 10 final test exercises.
- Countries without articles in Europe and around the world, eight core article countries with `aus`, location `in`, and destination `in` forms, and 13 additional article countries for recognition, with the reason articles change through dative and accusative. Every country and language list table includes pronunciation audio buttons on its rows.
- Separate `Woher?`, `Wo?`, and `Wohin?` explanations, a preposition comparison, adjective and noun nationality forms, multilingual language facts, language proficiency expressions, capitalization, and six present-tense verb tables.
- Expanded language lists for Europe and the world with language families, plus a dedicated section on German-speaking countries, standard German, dialects, language families, and multilingualism.
- Sentence analysis tables, two audio-friendly everyday dialogues, speaking prompts, 30 common mistakes, and a revision summary.
- Vocabulary is grouped by category in the lesson table, and the lesson embeds an interactive country explorer with country and language audio plus country flashcards.

A1 grammar basics mastery batch added 2026-12-22:
- Rebuilt five compact foundation lessons into detailed guided lessons with English translations, "why" explanations, common mistakes, daily-life examples, and bilingual exercise feedback:
  - `/l/a1/familie-und-freunde/adjektive-grundlagen`: 22 sections, 101 vocabulary items, 61 exercises.
  - `/l/a1/grammatik-kompakt-1/pronomen-erklaert`: 22 sections, 56 vocabulary items, 55 exercises.
  - `/l/a1/grammatik-kompakt-2/possessivpronomen-erklaert`: 20 sections, 81 vocabulary items, 50 exercises.
  - `/l/a1/grammatik-kompakt-1/verben-erklaert`: 22 sections, 70 vocabulary items, 66 exercises.
  - `/l/a1/grammatik-kompakt-1/faelle-erklaert`: 22 sections, 69 vocabulary items, 60 exercises.
- Each lesson now opens through a guided part roadmap and includes sentence breakdowns, full conjugation or declension tables, translated dialogues, vocabulary groups, revision summaries, and final tests.

A1 grammar basics mastery batch 2 added 2026-12-22:
- Rebuilt five more compact A1 grammar lessons into detailed guided lessons with English translations, why explanations, common mistakes, daily-life examples, and bilingual exercise feedback:
  - `/l/a1/grammatik-kompakt-1/nomen-erklaert`: 20 sections, 65 vocabulary items, 56 exercises.
  - `/l/a1/grammatik-kompakt-1/artikel-erklaert`: 20 sections, 55 vocabulary items, 59 exercises.
  - `/l/a1/grammatik-kompakt-2/akkusativ-erklaert`: 21 sections, 70 vocabulary items, 52 exercises.
  - `/l/a1/grammatik-kompakt-2/negation-erklaert`: 20 sections, 60 vocabulary items, 60 exercises.
  - `/l/a1/grammatik-kompakt-2/fragen-bilden-erklaert`: 21 sections, 104 vocabulary items, 64 exercises.
- Each lesson now opens through a guided part roadmap and includes translations, explanations of why rules work, sentence breakdowns, common mistakes, dialogues, revision, and final tests.

A1 formelle und informelle Anrede mastery rewrite added 2026-12-22:
- Rebuilt `/l/a1/kennenlernen/formelle-und-informelle-anrede` into 22 sections, 115 vocabulary items, and 92 exercises across all seven exercise types, including 12 final test exercises.
- Simplified the introduction to du, ihr, and Sie with singular and plural explained, added full comparison tables, and included euch, dir, and Ihnen.
- Added detailed verb conjugation for regular verbs, pronunciation-related extra e, irregular sein and haben, vowel-changing verbs, and modal verbs.
- Added possessive forms with endings, capitalization, and sentence examples.
- Corrected etiquette guidance: age alone does not decide du or Sie, workplace conventions matter, Sie is a safe starting point in unfamiliar formal situations, du may be offered but not always, and continuing with Sie is acceptable.
- Added formal and informal titles, greetings, farewells, everyday question categories, duzen and siezen, formal and informal messages, real-life scenarios, three translated dialogues, pronunciation and listening guidance, expanded common mistakes, revision, and a final test.

A2 completeness pass added 2026-12-14:
- All remaining thematic lessons authored across the nine thematic units, covering everyday stories, work, living, shopping, health, travel, culture, learning, and nature.
- Three grammar extension lessons: fixed verb-preposition combinations, relative clause recognition, and pronunciation for fluent speaking.
- A2 exam-prep unit with a strategy guide and ten complete mock papers. Each paper has 42 exercises across Hören, Lesen, Schreiben (SMS and semi-formal letter), Sprechen, and labelled extra practice.
- `/exam/a2` hub with readiness tracking, timed reading and listening tests, a writing lab, and a three-part speaking simulation.
- `/vocabulary/a2` vocabulary test in batches of 30 with English to German and German to English questions.

A1 Quiz Arena added 2026-12-06:
- Seven quiz lessons in one unit: greetings and leave-takings, clock times in formal, informal, and regional forms, sentence structures, and one quiz each for Lesen, Hören, Schreiben, and Sprechen.
- Short sections keep the rules visible, and every task gives instant feedback.

Goethe A1 trainer added 2026-12-04:
- Each of the ten mock papers now has 45 exercises: the official 15 Hören, 15 Lesen, 2 Schreiben, and 3 Sprechen tasks, plus six labelled `Zusatz` exercises for extra listening, reading, writing, and speaking practice.
- `/exam` hub with readiness score, per-skill progress, mock-paper progress, and next-step guidance.
- `/exam/lesen` and `/exam/hoeren`: ten timed skill tests each, reusing the reading texts, signs, and questions from the ten mock papers.
- `/exam/schreiben`: all 26 A1 writing tasks in one lab, with local feedback for content, length, structure, and common grammar traps.
- `/exam/sprechen`: the three official speaking parts with preparation timer, speaking timer, local recording, transcript, and a rubric for task, fluency, vocabulary, and grammar.

## 15. Open Questions

- Product name and visual identity (working title in code: "Lern Deutsch A1-A2"). Trivial to change later.
- Nothing else blocks v1; content additions beyond A1 Unit 1 are follow-up content passes in the same architecture.

## 16. Verification

- [x] Capability map approved (CAPABILITY-MAP.md)
- [x] Spec reviewed and approved by human
- [x] Success criteria section 2 testable end-to-end at milestone ends
  - [x] Full A1-A2 syllabus index ships (A1: 19 units, 144 lessons; A2: 13 units, 112 lessons)
  - [x] A1 complete: all ten Goethe themes, the full grammar spine, ten mock papers with reading texts and writing tasks, 30 writing drills, 30 speaking drills, the A1 Meisterklasse deep-practice unit, and the complete word list
  - [x] A2 complete: 13 units, 112 lessons, 1,520 exercises, 1,320 vocabulary items, with no planned lessons left
  - [x] A2 thematic units complete: 50 ready lessons across 10 thematic units, including Alltagsgeschichten, Arbeit und Kommunikation, Wohnen und Nachbarn, Einkaufen und Service, Gesundheit und Termine, Mobilität und Reisen, Freizeit und Kultur, Lernen und Berufswahl, and Wetter und Natur
  - [x] A2 Grammatik Kurs complete: 41 ready lessons, including the verb werden, fixed verb-preposition combinations, relative clause recognition, and pronunciation
  - [x] A2 Vertiefung complete: 10 deep-practice lessons with 16 exercises each covering two-way prepositions, adjective endings, Konjunktiv II, reflexive verbs, verb-preposition combos, indirect questions, subordinate clauses, tense choice, conversations, and writing
  - [x] A1 Meisterklasse complete: 6 deep-practice lessons with 16 exercises each covering verb conjugation, cases and articles, adjective endings, prepositions, sentence building, pronunciation, and dates
  - [x] All 50 A2 course concepts map to ready lessons, verified by `content/a2/a2-concepts.test.ts`
  - [x] A2 exam prep complete: strategy guide, ten complete mock papers of 42 exercises each, and focused Hören, Lesen, Schreiben, and Sprechen trainers at `/exam/a2`
  - [x] A2 vocabulary test live at `/vocabulary/a2` with 25 batches of 30 words
  - [x] A1 exam prep includes a format and strategy guide, ten complete papers, and focused Hören, Schreiben and Sprechen drills
  - [x] Progress survives reload (verified in browser and by unit tests)
  - [x] Course map shows unit progress, next-up, coming-soon states
  - [x] Lighthouse: Accessibility 100, Best Practices 100, SEO 100 (home + lesson, desktop + mobile)
  - [x] Goethe A1 trainer live at `/exam` and Goethe A2 trainer live at `/exam/a2` with timed reading, listening, writing, and speaking practice
  - [x] Final gate: lint, typecheck, 540 tests, production build (462 pages), and route crawl pass
  - [x] Landeskunde reference live at `/culture` with Germany facts, 16 states, neighbours, language facts, culture, and a 20-question quiz
