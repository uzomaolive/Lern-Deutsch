# Implementation Plan: A2 Course Build

## Overview

A2 currently has 11 units and 88 lessons: 55 ready and 33 planned. The full Learn German Original A2 concept list (50 concepts) now maps to ready lessons across the A2 Grammatik Kurs and the thematic units. The goal is to finish the remaining thematic lessons and add the Goethe-Zertifikat A2 exam preparation.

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

### Phase 1b: A2 Grammatik Kurs (Learn German Original)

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

- [ ] Perfekt: Vertiefung
- [ ] Perfekt mit sein
- [ ] Präteritum: war und hatte
- [ ] Gestern, letzte Woche, vor zwei Tagen
- [x] Sätze mit dass
- [x] Sätze mit wenn
- [ ] Geschichten erzählen

### Phase 3: Arbeit und Kommunikation

- [ ] Telefonieren
- [ ] Termine verschieben
- [ ] Zeitpräpositionen
- [x] Modalverben im Präteritum
- [x] Deshalb und trotzdem

### Phase 4: Wohnen und Nachbarn

- [ ] Umziehen
- [ ] Wohnungsanzeigen verstehen
- [ ] Reflexivverben im Alltag
- [x] Wechselpräpositionen
- [ ] Hausregeln

### Phase 5: Einkaufen und Service

- [ ] Reklamationen
- [ ] Post, Bank, Friseur
- [x] Komparativ und Superlativ
- [ ] Adjektivdeklination
- [x] Infinitiv mit zu

### Phase 6: Gesundheit und Termine

- [ ] Beim Arzt: Vertiefung
- [ ] Gesunde Gewohnheiten
- [ ] Unfälle
- [ ] Modalverben wiederholen

### Phase 7: Mobilität und Reisen

- [ ] Reisen planen
- [ ] Am Bahnhof
- [ ] Im Hotel
- [ ] Höflich mit würde
- [ ] Futur mit werden

### Phase 8: Freizeit und Kultur

- [ ] Medien
- [ ] Veranstaltungen
- [ ] Man und es
- [ ] Dieser, diese, dieses
- [x] Könnte, hätte, wäre

### Phase 9: Lernen und Berufswahl

- [ ] Schulfächer
- [x] Berufswahl
- [ ] Bewerbung: Lebenslauf
- [ ] Wortstellung vertieft

### Phase 10: Wetter und Natur

- [x] Wettervorhersage
- [ ] Jahreszeiten
- [ ] Umwelt im Alltag
- [x] als oder wie?

### Phase 11: Grammar additions

- [ ] Verben mit festen Präpositionen
- [ ] Relativsätze erkennen
- [ ] Aussprache und connected speech

### Phase 12: A2 exam preparation

- [ ] Goethe A2 exam guide
- [ ] A2 reading trainer
- [ ] A2 listening trainer
- [ ] A2 writing lab
- [ ] A2 speaking simulation
- [ ] At least ten A2 mock papers with 40 to 50 exercises each

### Phase 13: Verification and release

- [ ] A2 integrity tests
- [ ] Lint, typecheck, tests, build
- [ ] A2 route crawl
- [ ] Browser checks
- [ ] Docs and PR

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

A2 is complete when all 50 Learn German Original concepts and all remaining thematic lessons are ready, the four exam skills have dedicated trainers, at least ten A2 mock papers exist, and lint, typecheck, tests, build, and route checks pass.
