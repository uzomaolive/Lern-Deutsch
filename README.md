# Lern Deutsch A1-B1

Interactive German course covering the complete A1 and A2 syllabuses plus the first B1 unit: grammar, vocabulary, and exercises. Content ships as typed data files. Progress saves locally in the browser, and optional Supabase accounts sync progress across devices while signed in.

## Commands

```bash
npm install        Install dependencies
npm run dev        Start dev server on http://localhost:3000
npm run build      Production build
npm run lint       ESLint
npm run typecheck  TypeScript check (tsc --noEmit)
npm test           Run Vitest once
npm run test:watch Vitest watch mode
```

## Audio generation

The app ships pre-generated audio files in `public/tts/`. Run these scripts whenever curriculum content changes or when you want to add the Gemini AI voice.

**Collect strings** (required before any generation):
```bash
npm run collect:tts
```

**Generate all audio** (Edge + Gemini, requires `GOOGLE_API_KEY`):
```bash
cp .env.example .env.local   # fill in GOOGLE_API_KEY
source .env.local             # or export GOOGLE_API_KEY=...
npm run generate:tts
```

**Generate only the Gemini AI voice** (requires `GOOGLE_API_KEY`):
```bash
export GOOGLE_API_KEY=your_key_here
python3 scripts/generate-tts-gemini.py
# or for a quick smoke test: python3 scripts/generate-tts-gemini.py 20
```

**Generate only the Edge voices** (no API key required):
```bash
pip install edge-tts
python3 scripts/generate-tts-edge.py
```

The Gemini voice appears in the voice picker as "Kore (Gemini AI)". Change the voice via the `TTS_VOICE` environment variable; see `.env.example` for all options.

## Structure

- `app/` Next.js App Router routes. `/` is the course map; `/l/[level]/[unit]/[lesson]` are lesson pages; `/exam` and `/exam/a2` are the Goethe A1 and A2 trainers with timed skill tests, writing labs, and speaking simulations; `/vocabulary` and `/vocabulary/a2` are the vocabulary tests; `/culture` is the Germany and German language reference; `/facts` collects Did You Know facts about German, Germany, culture, and learning; `/placement`, `/search`, `/dashboard`, `/review`, `/survival`, `/sentence-construction`, `/tools`, and `/account` provide the placement test, search, progress dashboard, spaced vocabulary review, survival phrases, sentence construction lab, tools hub, and account cloud sync. The sticky header groups links into Learn German and Tools & Guides multi-column mega menus with section headings and icons, plus an accordion mobile menu and Account action. Dark mode is available site-wide.
- `content/` typed curriculum data: levels, units, lessons, vocab, exercises. A1 is complete: 19 units, 144 lessons, 3,452 exercises, 8,537 vocabulary items, ten Goethe mock papers with 45 exercises each, the A1 Meisterklasse deep-practice unit, a quiz arena, a pronoun and sentence-structure workshop, the A1 Feinschliff unit, and the full Goethe A1 word list. A2 is complete: 13 units, 112 lessons, 1,520 exercises, 1,320 vocabulary items, 50 thematic lessons, 41 grammar lessons, the A2 Vertiefung deep-practice unit, and 11 exam-prep lessons including ten 42-exercise mock papers. B1 has its first ready unit, `b1-einstieg`: 6 lessons, 36 sections, 120 vocabulary items, and 72 exercises covering tense and case review, routines, opinions, comparisons, conversations, and study planning. German unit titles, lesson titles, and section headings show an English gloss in brackets. Long lessons open with a part-based lesson roadmap, show one sub-section at a time, split exercises into practice sets of eight, and keep the vocabulary table folded behind a show button. Vocabulary tables can be grouped into named categories, and Länder und Sprachen includes an interactive country explorer, pronunciation audio on country and language tables, and expanded country and language lists.
- `components/` UI, syllabus, lesson, and exercise components.
- `lib/` pure domain logic: progress store, scoring, streak, TTS.
- `SPEC.md` the product spec (success criteria, syllabus inventory, scoring rules). `tasks/` holds the build plan and task list.

## Learning sidebar

Every route renders a persistent course sidebar on desktop and a fixed bottom tab bar on mobile. The sidebar has an A1, A2, B1, and B2 CEFR level switcher, a scrollable nested unit and lesson list with lesson numbers, estimated durations, circular progress rings, and padlock states for locked levels and planned lessons. Its pinned footer links to My Progress, Vocabulary, Speaking, Games, and Exam Prep. On smaller screens, the course list opens from a sticky Course menu bar as an accessible drawer, while the bottom tab bar keeps the five learning shortcuts one tap away.

## Lesson experience

Lesson pages open with a header that shows the level and unit trail, estimated study time, section, exercise, and vocabulary counts, plus quick links to the vocabulary section and lesson summary. Every lesson uses the same reader: learners can move through one guided sub-section at a time or switch to the full lesson view, toggle full-sentence translations, and choose from three reading text sizes. A collapsible lesson contents list, part roadmap, section time estimates, section progress bar, live announcements for assistive technology, focus management on section changes, and URL hash links keep long lessons easy to navigate. The reader also remembers the last viewed section so learners can resume where they stopped.

Exercises now appear at the end of each lesson part instead of one large block at the bottom of the lesson. For lessons without named parts, all exercises appear at the end of the lesson. Practice checkpoints open in a focused one-at-a-time mode and can be switched to show all exercises.

Content blocks distinguish German and English with `lang` attributes, present examples, glosses, tips, and tables in clearer cards, and expose wide tables as named keyboard-scrollable regions. Vocabulary is grouped into Essential, Useful, and Additional tiers with searchable cards that show audio, translation, part of speech, article, gender, plural, example sentences, and pronunciation guides where available. Additional expressions stay folded so learners can explore them without interrupting the main lesson.

Every lesson ends with a progress summary covering sections viewed, exercises attempted and correct, accuracy, flashcards practised and mastered, weak areas, and recommended revision. A lesson is marked complete only when every exercise reaches the completion threshold, and completion then recommends the next lesson. Matching feedback also shows the correct pairings, and correct and incorrect feedback include clear bilingual status labels.

## B1 and B2 curriculum map

B1 and B2 are mapped in `tasks/b1-b2-plan.md`, with the implementation checklist in `tasks/b1-b2-todo.md`. Each level is planned as 17 units and 120 lessons: 12 thematic units of 6 lessons, 18 grammar lessons, 18 exam preparation lessons covering Goethe and telc B1 or B2, 4 reading lessons, 4 vocabulary lessons, and 4 Meisterklasse lessons.

The B1 pilot unit `b1-einstieg` is drafted and live: 6 lessons, 36 teaching sections, 120 vocabulary items, and 72 exercises. B1 is unlocked with this unit ready. B2 remains locked until its pilot unit is ready.

## Accounts and cloud sync

Cloud sync is optional and uses Supabase Auth plus a Postgres table protected by row level security. Learners can sign in with email and password or Google. Without Supabase environment variables the site stays local-only and the account page explains setup.

1. Create a Supabase project and run `supabase/schema.sql`.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to `.env.local` and GitHub Actions repository variables.
3. Add the `/account` redirect URL in Supabase Authentication settings.

Full setup steps are in `docs/cloud-sync.md`.

## Development notes

- Exercise scoring rules live in `lib/progress/scoring.ts` as pure functions; change rules there, not in components.
- Content files are data only (no JSX). The schema in `content/schema.ts` is the single source of truth.
- Before writing code, read the Next.js docs bundled in `node_modules/next/dist/docs/`; this project pins current Next.js which may differ from older training data.