# Implementation Plan: A2 Course Build

## Overview

A2 is complete: 13 units, 112 lessons, 1,520 exercises, and 1,320 vocabulary items. The 50-concept A2 course, all thematic lessons, three grammar extension lessons, ten deep-practice lessons in A2 Vertiefung, ten mock papers, four skill trainers, and the A2 vocabulary test are authored and verified.

The A1 course is the quality bar: short explanations, worked examples, tables, vocabulary with audio, and varied exercises with instant feedback.

## A2 coverage audit

The existing A2 lesson list covers the ten themes and most of the grammar spine:

- Relationships and celebrations
- Everyday stories and the past
- Work and communication
- Living and neighbours
- Shopping and services
- Health and appointments
- Mobility and travel
- Free time and culture
- Learning and career choice
- Weather and nature

Grammar items already planned:

- Perfekt consolidation, including sein and the participle system
- Präteritum of sein, haben, and the modal verbs
- Subordinate clauses with weil, dass, wenn, and ob
- Infinitive with zu
- Reflexive verbs, including dative reflexive
- Two-way prepositions
- Temporal prepositions
- Adjective endings and comparison
- Konjunktiv II for polite requests
- Future with werden
- Connectors and word order
- Pronouns, man, es, and dieser

Gaps to add during the build:

- A dedicated lesson on verbs with fixed prepositions (`warten auf`, `sich freuen auf`, `sich interessieren für`, `sprechen über`, `denken an`).
- A dedicated lesson on relative clauses for recognition, even though the spec places full relative-clause work near B1.
- A2 exam preparation in the Goethe format: Lesen, Hören, Schreiben, Sprechen, plus timed mock papers and quizzes.
- A short pronunciation and connected-speech lesson for A2 listening.
- A writing lab for A2 emails, complaints, invitations, and applications.

## Delivery phases

### Phase 1: Beziehungen und Feste

- [x] Feste und Feiern
- [x] Einladungen planen
- [x] Geschenke
- [x] Reflexivverben: Einführung
- [x] Sätze mit weil und da
- [x] Dativverben

### Phase 1b: A2 Grammatik Kurs

- [x] Sich vorstellen: A2
- [x] Charaktereigenschaften
- [x] Adjektivendungen: Nominativ
- [x] Adjektivendungen: Akkusativ
- [x] Adjektivendungen: Dativ
- [x] Der Genitiv
- [x] Adjektivendungen: Genitiv
- [x] Nebensätze mit obwohl
- [x] Das Verb werden
- [x] Indirekte Fragen
- [x] Nebensätze mit während und bevor
- [x] Relativsätze: Nominativ
- [x] Relativsätze: Akkusativ
- [x] Relativsätze: Dativ
- [x] Relativsätze: Genitiv
- [x] Relativpronomen: wer und was
- [x] Indefinitpronomen
- [x] Präteritum: regelmäßige Verben
- [x] Präteritum: unregelmäßige Verben
- [x] Nebensätze mit als
- [x] Wie war Ihre Kindheit?
- [x] Stadt oder Land?
- [x] Infinitiv ohne zu
- [x] Plusquamperfekt
- [x] nachdem und seitdem
- [x] Vermutungen ausdrücken
- [x] Ein Bild beschreiben
- [x] Adjektive als Nomen
- [x] Passiv: Teil 1
- [x] Passiv: Teil 2
- [x] Ein Rezept schreiben
- [x] Vorschläge mit Konjunktiv II
- [x] Eine SMS schreiben
- [x] Gefühle ausdrücken
- [x] Halbformeller Brief
- [x] Urlaub erzählen
- [x] Gemeinsam planen
- [x] 10 authentische Dialoge

### Phase 2: Alltagsgeschichten

- [x] Perfekt: Vertiefung
- [x] Perfekt mit sein
- [x] Präteritum: war und hatte
- [x] Gestern, letzte Woche, vor zwei Tagen
- [x] Sätze mit dass
- [x] Sätze mit wenn
- [x] Geschichten erzählen

### Phase 3: Arbeit und Kommunikation

- [x] Telefonieren
- [x] Termine verschieben
- [x] Zeitpräpositionen
- [x] Modalverben im Präteritum
- [x] Deshalb und trotzdem

### Phase 4: Wohnen und Nachbarn

- [x] Umziehen
- [x] Wohnungsanzeigen verstehen
- [x] Reflexivverben im Alltag
- [x] Wechselpräpositionen
- [x] Hausregeln

### Phase 5: Einkaufen und Service

- [x] Reklamationen
- [x] Post, Bank, Friseur
- [x] Komparativ und Superlativ
- [x] Adjektivdeklination
- [x] Infinitiv mit zu

### Phase 6: Gesundheit und Termine

- [x] Beim Arzt: Vertiefung
- [x] Gesunde Gewohnheiten
- [x] Unfälle
- [x] Modalverben wiederholen

### Phase 7: Mobilität und Reisen

- [x] Reisen planen
- [x] Am Bahnhof
- [x] Im Hotel
- [x] Höflich mit würde
- [x] Futur mit werden

### Phase 8: Freizeit und Kultur

- [x] Medien
- [x] Veranstaltungen
- [x] Man und es
- [x] Dieser, diese, dieses
- [x] Könnte, hätte, wäre

### Phase 9: Lernen und Berufswahl

- [x] Schulfächer
- [x] Berufswahl
- [x] Bewerbung: Lebenslauf
- [x] Wortstellung vertieft

### Phase 10: Wetter und Natur

- [x] Wettervorhersage
- [x] Jahreszeiten
- [x] Umwelt im Alltag
- [x] als oder wie?

### Phase 11: Grammar additions

- [x] Verben mit festen Präpositionen
- [x] Relativsätze erkennen
- [x] Aussprache und connected speech

### Phase 12: A2 exam preparation

- [x] Goethe A2 exam guide
- [x] A2 reading trainer
- [x] A2 listening trainer
- [x] A2 writing lab
- [x] A2 speaking simulation
- [x] At least ten A2 mock papers with 40 to 50 exercises each

### Phase 13: Verification and release

- [x] A2 integrity tests
- [x] Lint, typecheck, tests, build
- [x] A2 route crawl
- [ ] Browser checks (no connected desktop browser in this environment)
- [x] Docs and PR

## Quality bar for every lesson

- 4 to 6 teaching sections
- At least one worked example and one common-mistakes table
- 10 to 14 vocabulary items with audio
- At least 10 exercises
- At least four exercise types per unit
- At least one listening or writing task where the topic allows it
- English explanations, German examples, English glosses for German headings

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Fifty lessons is a large content build | High | Build unit by unit, test after each unit |
| A2 grammar drifts into B1 | Medium | Check every item against the A2 grammar inventory in SPEC.md |
| Exam format drift | Medium | Keep official task counts separate from labelled extra practice |
| Vocabulary becomes a data dump | Medium | Learn nouns with article and plural, verbs with a frame, and examples in context |

## Definition of done

A2 is complete: all 50 A2 concepts and all thematic lessons are ready, the four exam skills have dedicated trainers, ten A2 mock papers exist, the A2 vocabulary test is live, and lint, typecheck, tests, build, and route checks pass.
