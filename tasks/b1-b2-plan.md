# Implementation Plan: B1 and B2 Courses

## Overview

Map the next two CEFR levels, B1 and B2, before authoring content. Both levels reuse the A1 and A2 architecture: typed content data, guided lesson reader, exercise engine, vocabulary tiers and cards, audio buttons, lesson summaries, progress storage, cloud sync, sidebar navigation, dashboard, placement test, and exam trainers.

Status: mapping complete. Phase 0 level model work has started and the B1 pilot unit `b1-einstieg` is drafted and registered. B2 remains locked. The task checklist lives in `tasks/b1-b2-todo.md`.

The target for each level is 17 units and 120 lessons:

- 12 thematic units with 6 lessons each (72 lessons)
- 18 core grammar lessons
- 18 exam preparation lessons: 2 exam guides, 6 Goethe mock papers, 6 telc mock papers, and 4 skill trainers
- 4 reading lessons
- 4 vocabulary lessons
- 4 Meisterklasse lessons

This gives B1 and B2 the same depth as A2 while matching the broader B1 and B2 exam preparation scope.

## Level outcomes

### B1 outcomes

By the end of B1 a learner should be able to:

- Handle most everyday situations in German without preparation.
- Describe experiences, events, dreams, hopes, and ambitions.
- Give short reasons and explanations for opinions and plans.
- Handle formal and informal conversations at work, in shops, with neighbours, and on the phone.
- Read straightforward newspaper articles, notices, and formal letters.
- Write personal and semi-formal messages, emails, and short reports.
- Understand the main points of clear standard speech on familiar topics.
- Sit a Goethe or telc B1 mock exam with the four skills practised separately.

### B2 outcomes

By the end of B2 a learner should be able to:

- Understand the main ideas of complex texts on concrete and abstract topics.
- Interact with a degree of fluency and spontaneity with native speakers.
- Produce clear, detailed text on many subjects and explain viewpoints.
- Present arguments, disagree politely, negotiate, and compromise.
- Understand specialised discussions in work, study, science, and society.
- Follow longer speech and understand implicit attitudes and opinions.
- Write structured arguments, formal letters, reports, and summaries.
- Sit a Goethe or telc B2 mock exam with the four skills practised separately.

## Architecture decisions

### Extend the level model once

`LevelId` currently allows only `"a1" | "a2"`. Add `"b1" | "b2"` to the schema and make every consumer derive levels instead of hardcoding two entries.

Consumers that currently hardcode A1 and A2:

- `content/schema.ts`, `content/index.ts`, and repository tests
- `components/learning/LevelSwitcher.tsx` and `CourseSidebar` availability
- `components/syllabus/CourseMap.tsx` and the home page summary
- `lib/dashboard/metrics.ts` and `/dashboard`
- `content/placement.ts`, `lib/placement/score.ts`, and `components/placement/PlacementTest.tsx`
- `lib/vocabulary/catalogue.ts`
- `lib/exam/papers.ts`, `lib/exam/skills.ts`, `/exam`, and exam routes
- `lib/navigation/course.ts`
- `lib/progress/merge.ts` and sync tests that assume only two levels

Do this in Phase 0 before authoring content. It is one vertical slice: existing A1 and A2 pages must keep working while B1 and B2 remain unavailable until their pilot content exists.

### Content layout

Mirror A2:

```text
content/
  b1/
    index.ts
    units/
      b1-einstieg/
      b1-personen-beziehungen/
      ...
      exam-prep/
  b2/
    index.ts
    units/
      ...
```

Each unit exports a `Unit` using the existing `Lesson`, `VocabItem`, `VocabMeta`, `VocabImportance`, and `Exercise` types. Long lessons declare `LESSON_PART_DEFINITIONS` entries so exercises appear as part checkpoints in the reader.

### Keep the lesson shape

No new lesson schema is required for Phase 1 of the content build. Existing block types cover explanations, examples, glosses, tips, tables, and country explorers. Existing exercise types cover multiple choice, fill in the blank, matching, word order, flashcards, listening, and writing.

Add two optional extensions only when the first unit needs them:

- A `translation` exercise type with accepted answers and bilingual feedback, for independent production practice.
- A `dialogue` content block for speaker-labelled conversations with per-line audio. Until then, dialogues use existing example blocks or tables.

Keep additions additive so A1 and A2 content and saved progress stay valid.

### Exam preparation architecture

Create level-specific exam data instead of overloading A1/A2 naming:

- `/exam/b1` and `/exam/b2` hubs
- `app/exam/b1/lesen`, `hoeren`, `schreiben`, `sprechen`
- `app/exam/b2/lesen`, `hoeren`, `schreiben`, `sprechen`
- Separate mock paper builders under `content/b1/units/exam-prep/` and `content/b2/units/exam-prep/`
- Exam format reference in `docs/exam-formats-b1-b2.md`

Before authoring mock papers, verify the current official task types, timing, and scoring for Goethe B1, telc B1, Goethe B2, and telc B2. Record the verified format in the docs file. Do not invent scoring rules from memory.

Mock paper target for each level:

- 6 Goethe mock papers
- 6 telc mock papers
- Each paper covers reading, listening, writing, and speaking
- Each paper contains 50 to 70 exercises or tasks, including labelled extra practice
- Every auto-graded task has bilingual explanations

### Progressive unlock

Keep the B1 and B2 level tabs locked until pilot content is ready. Unlock B1 when `content/b1` has at least one ready unit and the B1 pilot passes integrity tests. Unlock B2 after the B2 pilot unit is ready.

Use the existing `planned` lesson status for mapped lessons that are not authored yet. Do not make planned lessons routable.

### Quality bar for every B1 and B2 lesson

- 6 to 8 teaching sections, split into 3 to 6 reader parts for long lessons
- At least one worked example, one common-mistakes table, one tip, and one practice or dialogue section
- 18 to 24 vocabulary items with audio flags, article and plural for nouns, and `vocabMeta` for priority, examples, and pronunciation where useful
- At least one Essential, Useful, and Additional vocabulary group when the topic supports all three tiers
- 12 to 16 exercises for thematic and grammar lessons
- At least four exercise types per unit, including listening and writing where the topic allows
- Bilingual English and German feedback for every auto-graded task
- Every German heading has an English gloss available through the translation map or overrides
- No em dashes or en dashes in authored content
- Every lesson ends with a lesson summary and recommended revision

## B1 curriculum map

### Inventory

| Unit type | Units | Lessons |
|---|---:|---:|
| Thematic units | 12 | 72 |
| B1 Grammatik Werkstatt | 1 | 18 |
| B1 Prüfungstraining | 1 | 18 |
| B1 Kurzgeschichten und Lesen | 1 | 4 |
| B1 Wortschatz | 1 | 4 |
| B1 Meisterklasse | 1 | 4 |
| Total | 17 | 120 |

Targets: at least 1,800 exercises and 2,200 vocabulary items.

### B1 thematic units

#### Unit 1: `b1-einstieg` B1 Einstieg: Alltag und Kommunikation

Theme: Bridge from A2 to B1, everyday topics, opinions, and longer conversations.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `wiederholung-zeiten-und-strukturen` | Wiederholung: Zeiten und Strukturen | A2 review of tenses, cases, and connectors |
| `alltag-und-gewohnheiten` | Über Alltag und Gewohnheiten sprechen | Routines, frequency, present and past contrasts |
| `meinungen-aeussern` | Meinungen ausdrücken | Ich finde, dass; meiner Meinung nach; polite disagreement |
| `vergleichen-und-bewerten` | Vergleichen und bewerten | Comparatives, evaluations, pros and cons |
| `gespraeche-fuehren` | Gespräche beginnen und aufrechterhalten | Follow-up questions, reactions, clarification |
| `lernziele-und-plan` | B1 Lernziele und Lernplan | Goals, study habits, exam overview |

#### Unit 2: `b1-personen-beziehungen` Personen und Beziehungen

Theme: People, relationships, feelings, and advice.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `menschen-beschreiben` | Menschen beschreiben | Appearance, character, personality |
| `beziehungen-und-lebensformen` | Beziehungen und Lebensformen | Family, friendship, partnership |
| `gefuehle-ausdruecken` | Gefühle ausdrücken | Happy, annoyed, worried, disappointed |
| `konflikte-ansprechen` | Konflikte ansprechen | Complaints, apologies, finding solutions |
| `ratschlaege-geben` | Ratschläge geben | sollten, könntest, an deiner Stelle |
| `erinnerungen-erzaehlen` | Erinnerungen erzählen | Präteritum, Perfekt, childhood stories |

#### Unit 3: `b1-wohnen-umzug` Wohnen und Zusammenleben

Theme: Housing, moving, neighbours, and house rules.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `wohnungssuche` | Wohnungssuche und Anzeigen | Listings, viewing appointments, questions |
| `umzug-planen` | Umzug planen und organisieren | Tasks, helpers, dates, moving day |
| `nachbarn-und-hausordnung` | Nachbarn und Hausordnung | Rules, quiet hours, shared spaces |
| `wohnprobleme-melden` | Wohnprobleme melden | Repairs, defects, polite complaints |
| `stadt-oder-land` | Stadt oder Land? | Advantages, disadvantages, preferences |
| `wohnen-und-zukunft` | Wohnen und Zukunftspläne | Wünsche, future plans, hypothetical homes |

#### Unit 4: `b1-arbeit-beruf` Arbeit und Beruf

Theme: Jobs, applications, workplace communication, and career goals.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `berufe-und-arbeitsfelder` | Berufe und Arbeitsfelder | Tasks, workplaces, skills, requirements |
| `lebenslauf-und-bewerbung` | Lebenslauf und Bewerbung | CV, profile, cover letter structure |
| `bewerbungsgespraech` | Bewerbungsgespräch vorbereiten | Questions, strengths, examples |
| `arbeitsalltag-kommunikation` | Kommunikation im Arbeitsalltag | Phone, email, meetings, appointments |
| `probleme-am-arbeitsplatz` | Probleme am Arbeitsplatz | Conflict, workload, solutions |
| `weiterbildung-und-ziele` | Weiterbildung und berufliche Ziele | Training, changes, future plans |

#### Unit 5: `b1-ausbildung-lernen` Ausbildung und Lernen

Theme: Education, training, study, and learning strategies.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `schulsystem-und-wege` | Schulsystem und Ausbildungswege | School paths, vocational training, study |
| `studium-kurse-pruefungen` | Studium, Kurse und Prüfungen | Course types, exams, requirements |
| `lernstrategien` | Lernstrategien und Lernziele | Planning, active recall, revision |
| `ausbildung-oder-studium` | Ausbildung oder Studium? | Comparing options and deciding |
| `formulare-und-anmeldungen` | Formulare und Anmeldungen | Official forms and personal details |
| `lernerfahrungen` | Über Lernerfahrungen berichten | Past learning, success, difficulties |

#### Unit 6: `b1-einkaufen-konsum` Einkaufen und Konsum

Theme: Shopping, services, money, and consumer choices.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `einkaufsorte-und-angebote` | Einkaufsorte und Angebote | Shops, markets, offers, opening hours |
| `beraten-und-reklamieren` | Beraten lassen und reklamieren | Advice, exchanges, complaints |
| `online-kaufen` | Online kaufen und liefern lassen | Orders, delivery, returns, tracking |
| `geld-und-bezahlen` | Geld, Preise und Bezahlen | Payment methods, invoices, receipts |
| `werbung-und-kaufentscheidungen` | Werbung und Kaufentscheidungen | Persuasion, needs, wants |
| `nachhaltig-konsumieren` | Nachhaltig konsumieren | Repairs, recycling, fair trade |

#### Unit 7: `b1-gesundheit-wohlbefinden` Gesundheit und Wohlbefinden

Theme: Health, medical visits, habits, and emergencies.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `beim-arzt-symptome` | Beim Arzt: Symptome und Verlauf | Symptoms, duration, examination |
| `medikamente-und-apotheke` | Medikamente und Apotheke | Dosage, advice, prescriptions |
| `gesund-leben` | Gesund leben | Movement, sleep, stress, routines |
| `krankschreibung-und-arztbrief` | Arbeitsunfähigkeit und Arztbriefe | Work absence, certificates, notes |
| `notfaelle-und-hilfe` | Notfälle und Hilfe holen | Emergency calls and instructions |
| `vorsorge-und-information` | Vorsorge und Gesundheitsinformationen | Checkups, leaflets, reliable advice |

#### Unit 8: `b1-mobilitaet-reisen` Mobilität und Reisen

Theme: Transport, travel planning, disruptions, and travel stories.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `verkehrsmittel-und-verbindungen` | Verkehrsmittel und Verbindungen | Timetables, routes, changes |
| `reisen-planen-und-buchen` | Reisen planen und buchen | Tickets, accommodation, budgets |
| `verspaetungen-und-umleitungen` | Verspätungen und Umleitungen | Announcements, alternatives, complaints |
| `unterkunft-und-reklamation` | Unterkunft und Reklamation | Hotel problems and solutions |
| `reiseerlebnisse` | Reiseerlebnisse und Empfehlungen | Past trips, recommendations |
| `nachhaltig-unterwegs` | Nachhaltig unterwegs | Train, bus, bike, car choices |

#### Unit 9: `b1-medien-kommunikation` Medien und Kommunikation

Theme: News, social media, phone calls, and formal messages.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `nachrichten-verstehen` | Nachrichten verstehen und zusammenfassen | Main points, headlines, sources |
| `social-media-alltag` | Social Media und digitaler Alltag | Posts, comments, privacy |
| `telefonate-im-beruf` | Telefonate im Berufsleben | Requests, messages, callbacks |
| `emails-formell-und-informell` | E-Mails formell und informell | Register, openings, closings |
| `information-und-werbung` | Werbung und Information unterscheiden | Fact, opinion, persuasion |
| `meinungen-im-internet` | Meinungen im Internet | Comments, disagreement, netiquette |

#### Unit 10: `b1-kultur-freizeit` Kultur und Freizeit

Theme: Events, arts, traditions, and shared leisure.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `veranstaltungen-planen` | Veranstaltungen planen und empfehlen | Dates, tickets, recommendations |
| `film-musik-literatur` | Film, Musik und Literatur beschreiben | Reviews, favourites, opinions |
| `museen-und-ausstellungen` | Museen und Ausstellungen | Visiting, exhibits, brochures |
| `feste-und-braeuche` | Feste und Bräuche vergleichen | Traditions across regions |
| `hobbys-und-ehrenamt` | Hobbys und Ehrenamt | Free time, volunteering, commitment |
| `freizeit-gemeinsam` | Gemeinsame Freizeitgestaltung | Suggestions, planning, compromises |

#### Unit 11: `b1-umwelt-gesellschaft` Umwelt und Gesellschaft

Theme: Environment, rules, community projects, and social change.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `wetter-klima-jahreszeiten` | Wetter, Klima und Jahreszeiten | Forecasts, climate, seasons |
| `umwelt-im-alltag` | Umwelt im Alltag | Waste, energy, water, consumption |
| `verkehr-und-nachhaltigkeit` | Verkehr und Nachhaltigkeit | Local transport choices, debates |
| `projekte-vor-ort` | Projekte und Engagement vor Ort | Community projects, participation |
| `regeln-und-pflichten` | Regeln und Pflichten | Rules, obligations, permissions |
| `gesellschaft-im-wandel` | Gesellschaft im Wandel | Change, generations, values |

#### Unit 12: `b1-lebenswege-zukunft` Lebenswege und Zukunftspläne

Theme: Life paths, decisions, goals, and future plans.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `ueber-zukunft-sprechen` | Über die Zukunft sprechen | Future tense, plans, predictions |
| `wuensche-und-ziele` | Wünsche und Ziele ausdrücken | Wünsche, hoffen, planen |
| `lebensstationen` | Lebensstationen und Biografie | Milestones, past and future |
| `entscheidungen-begruenden` | Entscheidungen begründen | Reasons, consequences, alternatives |
| `arbeit-familie-freizeit` | Beruf, Familie und Freizeit vereinbaren | Balance, priorities, time |
| `ein-projekt-planen` | Ein Projekt planen | Steps, roles, deadlines, review |

### B1 Grammatik Werkstatt

Unit ID: `b1-grammatik`. Lessons:

1. `kausale-konnektoren` Kausale Konnektoren: weil, da, deshalb, darum, deswegen
2. `konzessive-konnektoren` Konzessive Konnektoren: obwohl, trotzdem, dennoch
3. `finaele-konnektoren` Finalsätze: um ... zu und damit
4. `infinitivkonstruktionen` Infinitivkonstruktionen: zu, statt ... zu, ohne ... zu
5. `relativsaetze-vertiefung` Relativsätze vertiefen: Präpositionen, dessen und deren
6. `passiv-praesens-praeteritum` Passiv: Präsens und Präteritum
7. `passiv-perfekt-und-modalverben` Passiv: Perfekt und Modalverben
8. `passiv-alternativen` Passiv vermeiden: man, sich lassen, Adjektive auf -bar
9. `praeteritum-plusquamperfekt` Präteritum und Plusquamperfekt: Vorzeitigkeit erzählen
10. `konjunktiv-ii-wuensche` Konjunktiv II: Wünsche, Ratschläge, Höflichkeit
11. `konditionalsaetze` Konditionalsätze: wenn, falls, sonst, andernfalls
12. `indirekte-rede-und-berichten` Indirekte Rede und berichten: dass, ob, Fragen
13. `verben-mit-praepositionen` Verben mit Präpositionen und Präpositionaladverbien
14. `partizipien-als-adjektive` Partizip I und II als Adjektive
15. `nomen-verb-verbindungen` Nomen-Verb-Verbindungen im Alltag
16. `wortstellung-und-satzbau` Wortstellung: TeKaMoLo, Objektfolge, Satzklammer
17. `artikel-und-pronomen-vertiefung` Artikel und Pronomen vertiefen: Genitiv und Verweise
18. `b1-grammatik-wiederholung` B1 Grammatik Wiederholung und Prüfungstraining

Grammar boundary: B1 owns full passives in present, past, and perfect; relative clauses with prepositions; infinitival clauses; reported speech with dass and ob; Konjunktiv II present and polite forms; connectors at text level. B2 deepens rather than repeats.

### B1 Prüfungstraining

Unit ID: `b1-exam-prep`.

- `goethe-b1-pruefung-guide` Goethe B1 Prüfung: Format, Aufgaben und Strategie
- `telc-b1-pruefung-guide` telc B1 Prüfung: Format, Aufgaben und Strategie
- `goethe-b1-modellpruefung-01` to `goethe-b1-modellpruefung-06` (6 papers)
- `telc-b1-modellpruefung-01` to `telc-b1-modellpruefung-06` (6 papers)
- `b1-lesen-trainer` B1 Lesen Trainer
- `b1-hoeren-trainer` B1 Hören Trainer
- `b1-schreiben-trainer` B1 Schreiben Trainer
- `b1-sprechen-trainer` B1 Sprechen Trainer

### B1 reading, vocabulary, and Meisterklasse

`b1-kurzgeschichten`:

- `geschichte-01-der-neue-job` Der neue Job
- `geschichte-02-ein-unerwarteter-anruf` Ein unerwarteter Anruf
- `geschichte-03-der-umzug-nach-berlin` Der Umzug nach Berlin
- `geschichte-04-ein-tag-in-hamburg` Ein Tag in Hamburg

`b1-wortschatz`:

- `b1-wortschatz-alltag-und-menschen` Wortschatz: Alltag und Menschen
- `b1-wortschatz-arbeit-und-ausbildung` Wortschatz: Arbeit und Ausbildung
- `b1-wortschatz-umwelt-und-gesellschaft` Wortschatz: Umwelt und Gesellschaft
- `b1-wortschatz-redemittel-und-pruefung` Wortschatz: Redemittel und Prüfung

`b1-meisterklasse`:

- `gemischte-grammatik-b1` Gemischte Grammatik B1
- `fehleranalyse-b1` Fehleranalyse B1
- `schreiben-werkstatt-b1` Schreiben Werkstatt B1
- `sprechen-werkstatt-b1` Sprechen Werkstatt B1

## B2 curriculum map

### Inventory

| Unit type | Units | Lessons |
|---|---:|---:|
| Thematic units | 12 | 72 |
| B2 Grammatik Werkstatt | 1 | 18 |
| B2 Prüfungstraining | 1 | 18 |
| B2 Lesen und Analysieren | 1 | 4 |
| B2 Wortschatz | 1 | 4 |
| B2 Meisterklasse | 1 | 4 |
| Total | 17 | 120 |

Targets: at least 2,000 exercises and 2,400 vocabulary items.

### B2 thematic units

#### Unit 1: `b2-kommunikation-meinungen` Kommunikation und Meinungen

Theme: Nuanced opinions, argument structure, discussion, and presentations.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `b1-zu-b2-komplexe-saetze` | Von B1 zu B2: komplexe Sätze | Clear longer sentences and cohesion |
| `meinungen-differenzieren` | Meinungen differenzieren | Nuance, certainty, hedging |
| `argumente-strukturieren` | Argumente strukturieren | These, reason, example, conclusion |
| `diskutieren-und-widersprechen` | Diskutieren und widersprechen | Agreement, disagreement, balance |
| `praesentieren-und-zusammenfassen` | Präsentieren und zusammenfassen | Structure, signposting, summaries |
| `missverstaendnisse-klaeren` | Missverständnisse klären | Clarifying, paraphrasing, mediation |

#### Unit 2: `b2-arbeit-karriere` Arbeit und Karriere

Theme: Professional profiles, applications, negotiation, and workplace conflict.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `berufsprofile-und-kompetenzen` | Berufsprofile und Kompetenzen | Skills, responsibility, experience |
| `bewerbungsunterlagen` | Bewerbungsunterlagen und Anschreiben | Formal application writing |
| `vorstellungsgespraech-und-gehalt` | Vorstellungsgespräch und Gehalt | Strengths, scenarios, negotiation |
| `meetings-und-verhandlungen` | Meetings und Verhandlungen | Agenda, proposals, compromise |
| `arbeitsrecht-und-konflikte` | Arbeitsrecht und Konflikte | Rights, duties, escalation |
| `selbststaendigkeit-und-wandel` | Selbstständigkeit und beruflicher Wandel | Risk, change, entrepreneurship |

#### Unit 3: `b2-ausbildung-wissenschaft` Ausbildung und Wissenschaft

Theme: University, research, academic reading, and presentations.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `hochschule-und-forschung` | Hochschule und Forschung | Institutions, degrees, research |
| `studienwahl-und-bewerbung` | Studienwahl und Bewerbung | Requirements, motivation, documents |
| `vorlesungen-und-seminare` | Vorlesungen und Seminare | Note taking, questions, discussion |
| `fachtexte-lesen` | Fachtexte lesen und zusammenfassen | Main claims, evidence, summary |
| `praesentieren-und-zitieren` | Präsentieren und zitieren | Structure, sources, citations |
| `lebenslanges-lernen` | Lebenslanges Lernen | Further study, skills, change |

#### Unit 4: `b2-gesellschaft-politik` Gesellschaft und Politik

Theme: Democracy, rights, inequality, migration, and civil society.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `demokratie-und-institutionen` | Demokratie und Institutionen | Constitution, parliament, courts |
| `wahlen-und-parteien` | Wahlen und politische Parteien | Campaigns, programmes, voting |
| `buergerrechte-und-pflichten` | Bürgerrechte und Pflichten | Rights, duties, participation |
| `soziale-ungleichheit` | Soziale Ungleichheit und Chancen | Income, education, opportunity |
| `migration-und-integration` | Migration und Integration | Reasons, challenges, belonging |
| `ehrenamt-und-zivilgesellschaft` | Ehrenamt und Zivilgesellschaft | Volunteering, associations, initiatives |

#### Unit 5: `b2-umwelt-technik` Umwelt und Technik

Theme: Climate, energy, digitalisation, and innovation.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `klimawandel-und-folgen` | Klimawandel und Folgen | Causes, effects, scenarios |
| `energie-und-mobilitaet` | Energie und Mobilität der Zukunft | Transition, costs, choices |
| `digitalisierung-im-alltag` | Digitalisierung im Alltag | Services, data, accessibility |
| `ki-und-arbeit` | Künstliche Intelligenz und Arbeit | Opportunities, risks, regulation |
| `innovationen-bewerten` | Technische Innovationen bewerten | Benefits, trade-offs, ethics |
| `umweltschutz-debatten` | Umweltschutzprojekte und Debatten | Local action, arguments, policy |

#### Unit 6: `b2-medien-kultur` Medien und Kultur

Theme: Media, public debate, arts, and cultural organisation.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `medienlandschaft-und-pressefreiheit` | Medienlandschaft und Pressefreiheit | Media types, independence, trust |
| `nachrichten-analysieren` | Nachrichten analysieren und bewerten | Sources, bias, fact and opinion |
| `social-media-und-oeffentlichkeit` | Social Media und Öffentlichkeit | Platforms, discourse, responsibility |
| `film-theater-literatur` | Film, Theater und Literatur | Interpretation, reviews, critique |
| `kunst-und-gesellschaft` | Kunst und Gesellschaft | Meaning, funding, controversy |
| `kulturveranstaltungen-organisieren` | Kulturveranstaltungen organisieren | Budget, venue, promotion |

#### Unit 7: `b2-wirtschaft-konsum` Wirtschaft und Konsum

Theme: Markets, money, advertising, consumer rights, and budgeting.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `maerkte-und-unternehmen` | Märkte und Unternehmen | Supply, demand, competition |
| `geld-banken-versicherungen` | Geld, Banken und Versicherungen | Accounts, credit, cover |
| `werbung-und-konsumverhalten` | Werbung und Konsumverhalten | Influence, needs, budgeting |
| `nachhaltiger-konsum` | Nachhaltiger Konsum und Fair Trade | Labels, supply chains, choices |
| `verbraucherrechte` | Verbraucherrechte und Reklamationen | Contracts, returns, complaints |
| `finanzplanung-und-budget` | Finanzplanung und Budget | Income, expenses, savings |

#### Unit 8: `b2-gesundheit-gesellschaft` Gesundheit und Gesellschaft

Theme: Health systems, prevention, ethics, and reliable health information.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `gesundheitssystem-und-vorsorge` | Gesundheitssystem und Vorsorge | Insurance, care, prevention |
| `stress-und-work-life-balance` | Stress, Burnout und Work-Life-Balance | Symptoms, boundaries, support |
| `ernaehrung-und-bewegung` | Ernährung und Bewegung | Habits, myths, evidence |
| `sucht-und-praevention` | Sucht und Prävention | Risk, support, prevention |
| `medizin-und-ethik` | Medizin und Ethik | Consent, end of life, research |
| `gesundheitsinformationen` | Gesundheitsinformationen verstehen | Studies, claims, reliable sources |

#### Unit 9: `b2-mobilitaet-stadt` Mobilität und Stadt

Theme: Urban development, transport, tourism, and accessibility.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `stadtentwicklung-und-wohnen` | Stadtentwicklung und Wohnen | Housing, public space, density |
| `verkehrsinfrastruktur` | Verkehrsinfrastruktur | Networks, planning, costs |
| `reisen-und-tourismus` | Reisen und Tourismus | Overtourism, regions, trends |
| `verspaetungen-und-reklamation` | Verspätungen und Reklamationen | Rights, alternatives, formal complaints |
| `barrierefreiheit-und-teilhabe` | Barrierefreiheit und Teilhabe | Access, inclusion, design |
| `zukunft-der-mobilitaet` | Zukunft der Mobilität | Scenarios, technology, policy |

#### Unit 10: `b2-konflikte-loesungen` Konflikte und Lösungen

Theme: Conflict, complaints, mediation, and negotiation.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `streitgespraeche-und-mediation` | Streitgespräche und Mediation | Positions, interests, mediation |
| `beschwerden-und-forderungen` | Beschwerden und Forderungen | Formal complaints, escalation |
| `kompromisse-und-verhandlungen` | Kompromisse und Verhandlungen | Offers, conditions, agreement |
| `interkulturelle-konflikte` | Interkulturelle Konflikte | Perspective, misunderstanding, respect |
| `krisen-bewaeltigen` | Krisen bewältigen | Dealing with pressure and setbacks |
| `konfliktloesung-schriftlich` | Konfliktlösung schriftlich und mündlich | Letters, emails, conversations |

#### Unit 11: `b2-gefuehle-beziehungen` Gefühle und Beziehungen

Theme: Relationships, emotions, personality, and support.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `beziehungen-und-lebensmodelle` | Beziehungen und Lebensmodelle | Partnership, family, friendship |
| `gefuehle-differenziert` | Gefühle differenziert ausdrücken | Nuance, intensity, reaction |
| `ueberraschung-enttaeuschung-hoffnung` | Überraschung, Enttäuschung, Hoffnung | Emotional narratives |
| `rat-und-unterstuetzung` | Rat und Unterstützung geben | Empathy, suggestions, boundaries |
| `persoenlichkeit-und-selbstbild` | Persönlichkeit und Selbstbild | Strengths, weaknesses, growth |
| `gemeinsam-leben-und-planen` | Gemeinsam leben und planen | Expectations, decisions, routines |

#### Unit 12: `b2-zukunft-verantwortung` Zukunft und Verantwortung

Theme: Predictions, global challenges, ethics, and personal goals.

| Lesson ID | Lesson | Focus |
|---|---|---|
| `zukunftsprognosen` | Zukunftsprognosen und Szenarien | Likelihood, assumptions, consequences |
| `verantwortung-und-nachhaltigkeit` | Verantwortung für Umwelt und Gesellschaft | Individual and collective action |
| `wissenschaft-ethik-fortschritt` | Wissenschaft, Ethik und Fortschritt | Progress, risks, regulation |
| `globale-herausforderungen` | Globale Herausforderungen | Climate, health, inequality, peace |
| `lebensziele-und-bilanz` | Persönliche Lebensziele und Bilanz | Review, priorities, next steps |
| `abschlussprojekt-praesentation` | Abschlussprojekt und Präsentation | Research, structure, delivery |

### B2 Grammatik Werkstatt

Unit ID: `b2-grammatik`. Lessons:

1. `konnektoren-und-textverknuepfung` Konnektoren und Textverknüpfung: sowohl ... als auch, weder ... noch, zwar ... aber
2. `partizipien-als-adjektive-b2` Partizip I und II als Adjektive vertiefen
3. `nomen-verb-verbindungen-b2` Nomen-Verb-Verbindungen und feste Wendungen
4. `passiv-vertiefung` Passiv vertiefen: Modalverben, Zustandspassiv, Alternativen
5. `konjunktiv-ii-vergangenheit` Konjunktiv II: Vergangenheit und irreale Bedingungen
6. `konjunktiv-i-indirekte-rede` Konjunktiv I und indirekte Rede
7. `quellen-und-berichten` Quellenangaben und Berichte strukturieren
8. `nominalisierung-verbalisierung` Nominalisierung und Verbalisierung
9. `wortbildung` Wortbildung: Präfixe, Suffixe, Komposita
10. `adjektivdeklination-vertiefung` Adjektivdeklination und Nomen mit Adjektiven
11. `genitiv-praepositionen` Präpositionen mit Genitiv und feste Wendungen
12. `textkohaesion` Textkohäsion: Pronomen, Verweiswörter, Konnektoren
13. `vergleiche-und-proportionen` Vergleiche und Proportionen: je ... desto, umso
14. `modalpartikeln` Modalpartikeln und Nuancen: doch, mal, eigentlich, ja
15. `redemittel-diskussion-praesentation` Redemittel für Diskussion und Präsentation
16. `wissenschaftssprache` Wissenschaftssprache: vorsichtige Aussagen und Quellen
17. `fehleranalyse-und-stil` Fehleranalyse und Stil
18. `b2-grammatik-wiederholung` B2 Grammatik Wiederholung und Prüfungstraining

Grammar boundary: B2 owns Konjunktiv I, advanced reported speech, advanced passive forms, participles as adjectives, nominalisation, word formation, text cohesion, scientific hedging, and stylistic choice. B2 does not repeat basic case and tense explanations unless needed for contrast.

### B2 Prüfungstraining

Unit ID: `b2-exam-prep`.

- `goethe-b2-pruefung-guide` Goethe B2 Prüfung: Format, Aufgaben und Strategie
- `telc-b2-pruefung-guide` telc B2 Prüfung: Format, Aufgaben und Strategie
- `goethe-b2-modellpruefung-01` to `goethe-b2-modellpruefung-06` (6 papers)
- `telc-b2-modellpruefung-01` to `telc-b2-modellpruefung-06` (6 papers)
- `b2-lesen-trainer` B2 Lesen Trainer
- `b2-hoeren-trainer` B2 Hören Trainer
- `b2-schreiben-trainer` B2 Schreiben Trainer
- `b2-sprechen-trainer` B2 Sprechen Trainer

### B2 reading, vocabulary, and Meisterklasse

`b2-lesen-und-analysieren`:

- `kommentar-und-meinung` Kommentar und Meinung
- `reportage-und-sachtext` Reportage und Sachtext
- `wissenschaftlicher-text` Wissenschaftlicher Text
- `grafik-und-statistik` Grafik und Statistik beschreiben

`b2-wortschatz`:

- `b2-wortschatz-gesellschaft-und-politik` Wortschatz: Gesellschaft und Politik
- `b2-wortschatz-wirtschaft-und-arbeit` Wortschatz: Wirtschaft und Arbeit
- `b2-wortschatz-wissenschaft-und-technik` Wortschatz: Wissenschaft und Technik
- `b2-wortschatz-redemittel-und-debatte` Wortschatz: Redemittel und Debatte

`b2-meisterklasse`:

- `gemischte-grammatik-b2` Gemischte Grammatik B2
- `fehleranalyse-b2` Fehleranalyse B2
- `schreiben-werkstatt-b2` Schreiben Werkstatt B2
- `sprechen-werkstatt-b2` Sprechen Werkstatt B2

## Cross-level progression

| Area | A2 endpoint | B1 target | B2 target |
|---|---|---|---|
| Connectors | weil, dass, wenn, obwohl, während, bevor, nachdem | deshalb, trotzdem, um ... zu, damit, statt ... zu, ohne ... zu | sowohl ... als auch, weder ... noch, zwar ... aber, text cohesion |
| Passive | Present passive recognition | Present, past, perfect, modal passive, alternatives | State passive, advanced alternatives, formal style |
| Reported speech | dass clauses | dass, ob, indirect questions | Konjunktiv I, source reporting, distancing |
| Conditionals | wenn with present, würde | wenn, falls, sonst, andernfalls, Konjunktiv II | unreal past, differentiated hypotheticals |
| Relative clauses | nominative, accusative, dative, genitive basics | preposition plus relative pronoun, dessen and deren | relative clauses in formal and academic text |
| Vocabulary | everyday topics and 1,320 items | work, society, media, environment, 2,200+ items | abstract topics, argumentation, 2,400+ items |
| Writing | SMS, semi-formal letter, recipe, report | emails, letters, short reports, simple arguments | structured arguments, formal correspondence, summaries |
| Speaking | plans, preferences, simple explanations | everyday transactions, opinions, short explanations | discussion, negotiation, presentation, mediation |
| Exams | A1 and A2 trainers | Goethe B1 and telc B1 trainers | Goethe B2 and telc B2 trainers |

## Delivery phases

### Phase 0: Shared foundation

This phase unlocks the architecture for four levels without authoring full courses yet.

1. Extend `LevelId` to include `b1` and `b2`.
2. Add `content/b1` and `content/b2` folders with empty registries.
3. Make sidebar, course map, dashboard, placement, vocabulary catalogue, search, and exam helpers derive levels from the registry.
4. Add planned B1 and B2 course shells so the home page and sidebar can show the mapped unit names after the pilot unlocks.
5. Create `docs/exam-formats-b1-b2.md` after verifying current Goethe and telc formats for B1 and B2.
6. Update tests that assume exactly two levels.
7. Keep B1 and B2 tabs locked until the pilot unit is ready.

Checkpoint: A1 and A2 remain unchanged, the four-level registry passes tests, and B1 and B2 still show locked panels.

### Phase 1: B1 pilot

- Author `b1-einstieg` with 6 complete lessons.
- Add LessonPart definitions for lessons with more than 6 sections.
- Add unit tests and integrity coverage.
- Unlock B1 in the sidebar when the unit is ready.
- Browser check a B1 lesson, vocabulary tiers, part practice, and lesson summary.

Checkpoint: B1 pilot passes full tests and build, and existing A1 and A2 tests remain green.

### Phase 2: B1 thematic and grammar build

- Author B1 thematic units 2 through 12, one unit per task.
- Author B1 Grammatik Werkstatt in three batches of six lessons.
- Run quality checks after every unit and every grammar batch.

Checkpoint: 72 thematic lessons and 18 grammar lessons are ready.

### Phase 3: B1 support and exam build

- Author B1 Kurzgeschichten und Lesen.
- Author B1 Wortschatz.
- Author B1 Meisterklasse.
- Verify exam formats and author Goethe and telc B1 guides, 12 mock papers, and 4 skill trainers.
- Add `/exam/b1` and its skill routes.
- Add B1 exam questions to placement and dashboard.

Checkpoint: all 120 B1 lessons are ready, B1 mock exams are timed and self-contained, and full tests pass.

### Phase 4: B2 pilot and thematic build

- Unlock B2 with `b2-kommunikation-meinungen` as the pilot.
- Author B2 thematic units 2 through 12, one unit per task.
- Author B2 Grammatik Werkstatt in three batches of six lessons.

Checkpoint: 72 thematic lessons and 18 grammar lessons are ready.

### Phase 5: B2 support and exam build

- Author B2 Lesen und Analysieren.
- Author B2 Wortschatz.
- Author B2 Meisterklasse.
- Verify exam formats and author Goethe and telc B2 guides, 12 mock papers, and 4 skill trainers.
- Add `/exam/b2` and its skill routes.
- Extend placement test through B2 and update dashboard copy and metrics.

Checkpoint: all 120 B2 lessons are ready, B2 mock exams are timed and self-contained, and full tests pass.

### Phase 6: Final verification and release

- Full curriculum inventory tests for unit, lesson, exercise, and vocabulary counts.
- Course map, sidebar, search, dashboard, placement, vocabulary review, and exam hubs checked at 390px, 1024px, and 1440px.
- Verify no horizontal overflow, missing audio labels, or broken links.
- Run lint, typecheck, full tests, and production build.
- Update README, SPEC, capability map, and task history.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Hardcoded two-level assumptions | High | Finish Phase 0 and add registry tests before content work |
| Scope of 240 lessons | High | Build unit by unit with checkpoints; do not batch multiple units into one PR |
| Exam format drift | High | Verify current official formats first and keep format guides next to exam content |
| B1 content drifts into B2 grammar | Medium | Check every grammar lesson against the B1 and B2 boundary tables |
| B2 content becomes abstract and discouraging | Medium | Keep concrete situations, examples, and bilingual explanations first |
| Vocabulary volume becomes unmanageable | Medium | Enforce 18 to 24 items per lesson and use Essential, Useful, Additional tiers |
| Audio coverage gaps | Medium | Flag audio strings while authoring and run the collector after each batch of units |
| Cloud sync payload growth | Medium | Progress keys are just strings; confirm size guard remains safe with longer keys |
| Translation gloss gaps | Low | Add new unit and lesson titles to translation overrides during authoring |

## Open decisions with recommendations

- **First exam family after Goethe**: start with telc B1 and telc B2 general papers, not beruf-specific papers. Recommendation: add beruf-specific telc modules as an optional later unit if learners need them.
- **Translation exercise type**: add only when a lesson needs active production. Recommendation: implement as an additive exercise type in Phase 2 of the B1 build.
- **Dialogue block**: use existing example blocks until one B1 unit proves the need for a dedicated dialogue block. Recommendation: decide after authoring `b1-einstieg` and `b1-kultur-freizeit` style dialogues.
- **B1 and B2 vocabulary review catalogue**: include all B1 and B2 lesson vocabulary in `/review` after each unit is ready. Recommendation: keep the existing dedupe key and difficulty rules, and add level filters for B1 and B2.
- **B1 and B2 placement questions**: add after at least three units of each level are ready so the test can place learners reliably. Recommendation: add 12 questions per level during Phase 3 and Phase 5.

## Definition of done

B1 and B2 are complete when:

- `LevelId` supports all four levels through the registry.
- B1 and B2 each have 17 units and 120 ready lessons matching this map.
- Every lesson meets the quality bar and passes integrity tests.
- Goethe and telc B1 and B2 exam guides, mock papers, and skill trainers are live.
- Sidebar, course map, dashboard, placement, search, vocabulary review, and audio cover all four levels.
- Existing A1 and A2 content, progress keys, sync data, and URLs remain unchanged.
- Lint, typecheck, full tests, and production build pass.
