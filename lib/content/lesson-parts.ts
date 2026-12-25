import type { ContentBlock, ContentSection } from "@/content/schema";
import { englishFor } from "../i18n/headings";

export interface LessonPartDefinition {
  title: string;
  summary: string;
  /** First section number in this part, 1 based and inclusive. */
  start: number;
  /** Last section number in this part, 1 based and inclusive. */
  end: number;
}

export interface LessonPartSection {
  id: string;
  number: number;
  heading: string;
  headingEn: string | null;
  blocks: ContentBlock[];
}

export interface LessonPart {
  id: string;
  title: string;
  titleEn: string | null;
  summary: string;
  sections: LessonPartSection[];
}

export interface LessonReaderParts {
  parts: LessonPart[];
  /** True when the lesson uses explicit chapter definitions. */
  grouped: boolean;
}

/**
 * Explicit chapter grouping for the longest lessons. Short lessons keep the
 * simple page layout. Each list must cover every section once, in order.
 */
export const LESSON_PART_DEFINITIONS: Record<string, LessonPartDefinition[]> = {
  "a1/kennenlernen/nomen-und-verben": [
    {
      title: "Teil 1: Nomen erkennen",
      summary: "What nouns are, capitalization, and grammatical gender.",
      start: 1,
      end: 3,
    },
    {
      title: "Teil 2: Artikel und Plural",
      summary:
        "Definite, indefinite, and negative articles, the five plural patterns, and umlauts.",
      start: 4,
      end: 7,
    },
    {
      title: "Teil 3: Die vier Fälle",
      summary:
        "Roles in a sentence, the four questions, and nominative, accusative, dative, and genitive.",
      start: 8,
      end: 12,
    },
    {
      title: "Teil 4: Verben erkennen und konjugieren",
      summary:
        "What verbs are, infinitive and stem, personal pronouns, and regular conjugation.",
      start: 13,
      end: 16,
    },
    {
      title: "Teil 5: sein, haben und Modalverben",
      summary: "sein, haben, strong verbs, and all six modal verbs.",
      start: 17,
      end: 20,
    },
    {
      title: "Teil 6: Objekte, trennbare Verben und Satzbau",
      summary:
        "Verbs with objects, separable verbs, word order, questions, and the imperative.",
      start: 21,
      end: 24,
    },
    {
      title: "Teil 7: Alltag, Fehler und Wiederholung",
      summary:
        "Everyday combinations, fixed expressions, common mistakes, and a quick revision.",
      start: 25,
      end: 28,
    },
  ],
  "a1/kennenlernen/hallo-und-guten-tag": [
    {
      title: "Teil 1: Begrüßen und anreden",
      summary:
        "Why greetings matter, time of day, informal greetings, register, and forms of address.",
      start: 1,
      end: 5,
    },
    {
      title: "Teil 2: Sich vorstellen und höflich fragen",
      summary:
        "Introductions, origin and languages, how are you, feelings, and polite phrases.",
      start: 6,
      end: 10,
    },
    {
      title: "Teil 3: Smalltalk und Abschiede",
      summary:
        "Small talk, introducing others, farewells, and regional greetings.",
      start: 11,
      end: 14,
    },
    {
      title: "Teil 4: Telefon, Glückwünsche und Antworten",
      summary:
        "Phone and email greetings, wishes and occasions, matching replies, and pronunciation.",
      start: 15,
      end: 18,
    },
    {
      title: "Teil 5: Dialoge, Regeln und Abschlusstest",
      summary:
        "Everyday dialogues, Sie to du, common mistakes, revision, and the final test.",
      start: 19,
      end: 23,
    },
  ],
  "a1/kennenlernen/alphabet-und-aussprache": [
    {
      title: "Teil 1: Alphabet, Umlaute und Vokallänge",
      summary: "Letters, letter names, umlauts, ß, and long and short vowels.",
      start: 1,
      end: 5,
    },
    {
      title: "Teil 2: Vokale und Diphthonge",
      summary:
        "Vowel length signals, ie and ei, diphthongs, and the sounds of w, v, f, z, j, and y.",
      start: 6,
      end: 10,
    },
    {
      title: "Teil 3: Konsonanten und besondere Laute",
      summary:
        "The two ch sounds, sch, sp and st, r, h, and final devoicing.",
      start: 11,
      end: 15,
    },
    {
      title: "Teil 4: Wortakzent, Satzmelodie und Buchstabieren",
      summary:
        "Word stress, sentence melody, spelling on the phone, and the spelling alphabet.",
      start: 16,
      end: 19,
    },
    {
      title: "Teil 5: Lesen, Alltag und Wiederholung",
      summary:
        "Reading aloud, everyday pronunciation, common mistakes, and revision.",
      start: 20,
      end: 23,
    },
  ],
  "a1/kennenlernen/artikel": [
    {
      title: "Teil 1: Artikel und Geschlecht",
      summary:
        "What an article is, grammatical gender, endings, definite articles, and when to use them.",
      start: 1,
      end: 5,
    },
    {
      title: "Teil 2: Unbestimmt, Plural und Negation",
      summary:
        "Indefinite articles, plural without an article, kein, and zero article.",
      start: 6,
      end: 10,
    },
    {
      title: "Teil 3: Artikel in den vier Fällen",
      summary:
        "Articles in nominative, accusative, dative, and genitive.",
      start: 11,
      end: 15,
    },
    {
      title: "Teil 4: Präpositionen und Alltag",
      summary:
        "Prepositions, contractions, countries and time expressions, and everyday article use.",
      start: 16,
      end: 19,
    },
    {
      title: "Teil 5: Fehler, Wiederholung und Abschlusstest",
      summary: "Common mistakes, quick revision, and the final test.",
      start: 20,
      end: 22,
    },
  ],
  "a1/kennenlernen/sein-und-haben": [
    {
      title: "Teil 1: Die Grundformen",
      summary:
        "Why both verbs matter, personal pronouns, and the present forms of sein and haben.",
      start: 1,
      end: 4,
    },
    {
      title: "Teil 2: sein und haben im Alltag",
      summary:
        "Identity, origin, descriptions, possession, family, time, hunger, and fixed expressions.",
      start: 5,
      end: 8,
    },
    {
      title: "Teil 3: Artikel, Negation und Fragen",
      summary:
        "Nominative and accusative, negation with nicht and kein, yes/no questions, and W-questions.",
      start: 9,
      end: 13,
    },
    {
      title: "Teil 4: Weitere Ausdrücke und Perfekt",
      summary:
        "es gibt, hungrig versus Hunger, mir geht es gut, and sein and haben as Perfekt helpers.",
      start: 14,
      end: 17,
    },
    {
      title: "Teil 5: Dialoge, Fehler und Wiederholung",
      summary:
        "Everyday dialogues, common mistakes, revision, writing and speaking practice, and the final test.",
      start: 18,
      end: 22,
    },
  ],
  "a1/kennenlernen/laender-und-sprachen": [
    {
      title: "Teil 1: Länder und Artikel",
      summary:
        "Learning goals, countries without articles, countries with articles, and why articles change.",
      start: 1,
      end: 4,
    },
    {
      title: "Teil 2: Woher, wo und wohin",
      summary:
        "Origin, location, destination, and the preposition comparison for aus, in, and nach.",
      start: 5,
      end: 8,
    },
    {
      title: "Teil 3: Sprachen",
      summary:
        "Language names, proficiency expressions, questions about languages, capitalization, and language families.",
      start: 9,
      end: 13,
    },
    {
      title: "Teil 4: Nationalitäten",
      summary:
        "Nationality adjectives and nouns, the full country table, and country, language, and nationality word contrasts.",
      start: 14,
      end: 17,
    },
    {
      title: "Teil 5: Verben und Satzanalyse",
      summary:
        "Present tense conjugation and sentence analysis for origin, location, destinations, and languages.",
      start: 18,
      end: 20,
    },
    {
      title: "Teil 6: Alltag, Fehler und Wiederholung",
      summary:
        "Two everyday dialogues, speaking practice, common mistakes, and revision.",
      start: 21,
      end: 25,
    },
  ],
  "a1/familie-und-freunde/adjektive-grundlagen": [
    {
      title: "Teil 1: Adjektive verstehen",
      summary: "What adjectives are, how they work after sein, and how they behave before nouns.",
      start: 1,
      end: 4,
    },
    {
      title: "Teil 2: Warum Adjektive Endungen bekommen",
      summary: "The basic ending rule, definite and indefinite articles, no article, and the ending overview.",
      start: 5,
      end: 9,
    },
    {
      title: "Teil 3: Großschreibung und beschreibende Wörter",
      summary: "Adjective capitalization, colors, size, shape, and appearance.",
      start: 10,
      end: 13,
    },
    {
      title: "Teil 4: Menschen, Gefühle und Alltag beschreiben",
      summary: "Personality, feelings, food, home, weather, and everyday descriptions.",
      start: 14,
      end: 17,
    },
    {
      title: "Teil 5: Üben, Fehler und Wiederholung",
      summary: "Opposites, adjective sentences, dialogues, common mistakes, revision, and final test.",
      start: 18,
      end: 22,
    },
  ],
  "a1/grammatik-kompakt-1/pronomen-erklaert": [
    {
      title: "Teil 1: Pronomen erkennen",
      summary: "What pronouns are, how they replace nouns, and the nominative pronouns.",
      start: 1,
      end: 4,
    },
    {
      title: "Teil 2: Formen und Fälle",
      summary: "Formal and informal address, why pronouns change, accusative and dative forms, and the full table.",
      start: 5,
      end: 9,
    },
    {
      title: "Teil 3: Pronomen im Satz",
      summary: "Agreement, word order, and the difference between pronouns, articles, and possessives.",
      start: 10,
      end: 12,
    },
    {
      title: "Teil 4: Pronomen im Gespräch",
      summary: "Questions, answers, everyday situations, and two dialogues.",
      start: 13,
      end: 16,
    },
    {
      title: "Teil 5: Analyse, Fehler und Wiederholung",
      summary: "Sentence analysis, man and es, common mistakes, practical application, revision, and final test.",
      start: 17,
      end: 22,
    },
  ],
  "a1/grammatik-kompakt-2/possessivpronomen-erklaert": [
    {
      title: "Teil 1: Besitz verstehen",
      summary: "What possession means, owner stems, and why the ending changes.",
      start: 1,
      end: 4,
    },
    {
      title: "Teil 2: Endungen und Tabellen",
      summary: "Nominative, accusative, dative introduction, and the full possessive table.",
      start: 5,
      end: 8,
    },
    {
      title: "Teil 3: Besitzer und Formen unterscheiden",
      summary: "sein versus ihr, the forms of you, and possessive articles versus pronouns.",
      start: 9,
      end: 11,
    },
    {
      title: "Teil 4: Besitz im Alltag",
      summary: "Family and home vocabulary, who owns what, sentence analysis, and two dialogues.",
      start: 12,
      end: 16,
    },
    {
      title: "Teil 5: Weitere Ausdrücke, Fehler und Wiederholung",
      summary: "eigen, von and gehören, common mistakes, revision, and final test.",
      start: 17,
      end: 20,
    },
  ],
  "a1/grammatik-kompakt-1/verben-erklaert": [
    {
      title: "Teil 1: Verben verstehen",
      summary: "What verbs are, four kinds of verbs, infinitives, stems, endings, and why endings change.",
      start: 1,
      end: 6,
    },
    {
      title: "Teil 2: Konjugation und wichtige Verben",
      summary: "Personal pronouns, regular present tense, verbs in -t and -d, sein and haben, and strong verbs.",
      start: 7,
      end: 11,
    },
    {
      title: "Teil 3: Trennbare Verben und Modalverben",
      summary: "Separable verbs, separable verbs with modal verbs, and what modal verbs do.",
      start: 12,
      end: 14,
    },
    {
      title: "Teil 4: Modalverben und Satzbau",
      summary: "Modal verb forms, verb position 2, the sentence bracket, and questions.",
      start: 15,
      end: 18,
    },
    {
      title: "Teil 5: Negation, Alltag und Wiederholung",
      summary: "Negation, everyday dialogues, common mistakes, revision, and final test.",
      start: 19,
      end: 22,
    },
  ],
  "a1/grammatik-kompakt-1/faelle-erklaert": [
    {
      title: "Teil 1: Die Fälle verstehen",
      summary: "Why German uses cases, the four-case overview, nominative, and accusative.",
      start: 1,
      end: 5,
    },
    {
      title: "Teil 2: Dativ, Genitiv und eine Szene",
      summary: "Dative, genitive recognition, one scene with three cases, and the same noun in all cases.",
      start: 6,
      end: 9,
    },
    {
      title: "Teil 3: Artikel und Fallfragen",
      summary: "Article tables, why articles change, four steps to find the case, word order signals, and subject position.",
      start: 10,
      end: 14,
    },
    {
      title: "Teil 4: Verben, Präpositionen und Pronomen",
      summary: "Direct object versus receiver, accusative and dative verbs and prepositions, dative plural, and dative pronouns.",
      start: 15,
      end: 19,
    },
    {
      title: "Teil 5: Besitz, Analyse und Wiederholung",
      summary: "Genitive and von + dative, sentence analysis, everyday examples, common mistakes, and revision.",
      start: 20,
      end: 22,
    },
  ],
  "a1/grammatik-kompakt-1/nomen-erklaert": [
    {
      title: "Teil 1: Nomen erkennen",
      summary: "Learning goals, what nouns are, capitalization, and recognizing nouns.",
      start: 1,
      end: 4,
    },
    {
      title: "Teil 2: Geschlecht und Artikel",
      summary: "Concrete and abstract nouns, grammatical gender, articles, and gender clues.",
      start: 5,
      end: 8,
    },
    {
      title: "Teil 3: Plural, Umlaute und Pronomen",
      summary: "The five plural patterns, why plural uses die, umlauts, and pronoun replacement.",
      start: 9,
      end: 12,
    },
    {
      title: "Teil 4: Nomen im Satz und Alltag",
      summary: "Articles in the four cases, compound nouns, sentence building, and everyday dialogues.",
      start: 13,
      end: 16,
    },
    {
      title: "Teil 5: Lernen, Fehler und Wiederholung",
      summary: "Memory strategies, common mistakes, revision, and final test.",
      start: 17,
      end: 20,
    },
  ],
  "a1/grammatik-kompakt-1/artikel-erklaert": [
    {
      title: "Teil 1: Artikel und Geschlecht",
      summary: "Why German needs articles, grammatical gender, and endings as clues.",
      start: 1,
      end: 4,
    },
    {
      title: "Teil 2: Artikelarten",
      summary: "Definite, indefinite, negative, and zero articles.",
      start: 5,
      end: 8,
    },
    {
      title: "Teil 3: Artikel in den vier Fällen",
      summary: "Overview, nominative, accusative, dative, and genitive recognition.",
      start: 9,
      end: 13,
    },
    {
      title: "Teil 4: Präpositionen und Alltag",
      summary: "Articles with prepositions, contractions, countries, time expressions, and everyday use.",
      start: 14,
      end: 17,
    },
    {
      title: "Teil 5: Fehler, Wiederholung und Abschlusstest",
      summary: "Common mistakes, quick revision, and final test.",
      start: 18,
      end: 20,
    },
  ],
  "a1/grammatik-kompakt-2/akkusativ-erklaert": [
    {
      title: "Teil 1: Das direkte Objekt verstehen",
      summary: "Learning goals, direct objects, why articles matter, subject and object, and the accusative question.",
      start: 1,
      end: 5,
    },
    {
      title: "Teil 2: Artikel im Akkusativ",
      summary: "Definite, indefinite, and negative articles, why only masculine changes, and same-looking nouns.",
      start: 6,
      end: 10,
    },
    {
      title: "Teil 3: Verben, Präpositionen und Wortstellung",
      summary: "Accusative verbs, prepositions, article signals, and subject position.",
      start: 11,
      end: 14,
    },
    {
      title: "Teil 4: Akkusativ im Alltag",
      summary: "Accusative pronouns, shopping and food, dialogues, and time expressions.",
      start: 15,
      end: 18,
    },
    {
      title: "Teil 5: Fehler, Wiederholung und Abschlusstest",
      summary: "Common mistakes, quick revision, and final test.",
      start: 19,
      end: 21,
    },
  ],
  "a1/grammatik-kompakt-2/negation-erklaert": [
    {
      title: "Teil 1: Negation verstehen",
      summary: "Learning goals, what negation is, the nicht/kein test, and why German uses kein.",
      start: 1,
      end: 4,
    },
    {
      title: "Teil 2: Die kein-Formen",
      summary: "kein in nominative, accusative, and dative, plus the full table.",
      start: 5,
      end: 8,
    },
    {
      title: "Teil 3: nicht, nichts und nie",
      summary: "Position of nicht, nicht before phrases, nichts, nie, niemals, and niemand.",
      start: 9,
      end: 12,
    },
    {
      title: "Teil 4: Zeit, Fragen und Modalverben",
      summary: "noch nicht, schon/noch, negative questions and answers, and modals with nicht.",
      start: 13,
      end: 16,
    },
    {
      title: "Teil 5: Alltag, Fehler und Wiederholung",
      summary: "Everyday situations, common mistakes, revision, and final test.",
      start: 17,
      end: 20,
    },
  ],
  "a1/grammatik-kompakt-2/fragen-bilden-erklaert": [
    {
      title: "Teil 1: Die zwei Frage-Systeme",
      summary: "Learning goals, yes/no questions, W-questions, and the question words.",
      start: 1,
      end: 5,
    },
    {
      title: "Teil 2: Fragen mit Fällen und Verben",
      summary: "wer/wen/wem, sein and haben, modal verbs, separable verbs, and preposition questions.",
      start: 6,
      end: 10,
    },
    {
      title: "Teil 3: Höflich fragen und antworten",
      summary: "Formal Sie, pronunciation and intonation, and short answers with ja, nein, and doch.",
      start: 11,
      end: 13,
    },
    {
      title: "Teil 4: Fragen im Alltag",
      summary: "Shopping, travel, doctor, work, sentence analysis, common mistakes, and question-answer dialogues.",
      start: 14,
      end: 18,
    },
    {
      title: "Teil 5: Ausblick und Wiederholung",
      summary: "Recognising indirect questions, revision, and exam tips.",
      start: 19,
      end: 21,
    },
  ],
  "a1/kennenlernen/formelle-und-informelle-anrede": [
    {
      title: "Teil 1: du, ihr und Sie verstehen",
      summary: "The three forms of you, singular and plural, comparison, and when to use du or Sie.",
      start: 1,
      end: 4,
    },
    {
      title: "Teil 2: Verben und Possessivformen",
      summary: "Verb conjugation, irregular verbs, and the possessive forms dein, euer, and Ihr.",
      start: 5,
      end: 8,
    },
    {
      title: "Teil 3: Titel, Fragen und Begrüßungen",
      summary: "Herr and Frau, formal and informal questions, and greetings and farewells.",
      start: 9,
      end: 12,
    },
    {
      title: "Teil 4: duzen, siezen und Nachrichten",
      summary: "Offering and switching to du, formal and informal messages, and typical situations.",
      start: 13,
      end: 16,
    },
    {
      title: "Teil 5: Dialoge, Aussprache und Wiederholung",
      summary: "Three dialogues, pronunciation and listening, common mistakes, and revision.",
      start: 17,
      end: 22,
    },
  ],
};

export function getLessonParts(
  lessonKey: string,
  sections: ContentSection[],
): LessonPart[] | null {
  const definitions = LESSON_PART_DEFINITIONS[lessonKey];
  if (!definitions) return null;

  return definitions.map((definition, partIndex) => ({
    id: `part-${partIndex + 1}`,
    title: definition.title,
    titleEn: englishFor(definition.title),
    summary: definition.summary,
    sections: sections
      .slice(definition.start - 1, definition.end)
      .map((section, offset) => {
        const number = definition.start + offset;
        return {
          id: `section-${number}`,
          number,
          heading: section.heading,
          headingEn: englishFor(section.heading),
          blocks: section.blocks,
        };
      }),
  }));
}

/**
 * Parts for the lesson reader. Grouped lessons keep their authored chapters;
 * every other lesson becomes one ungrouped part so the reader controls work
 * the same way across the whole curriculum.
 */
export function getLessonReaderParts(
  lessonKey: string,
  sections: ContentSection[],
): LessonReaderParts {
  const grouped = getLessonParts(lessonKey, sections);
  if (grouped) {
    return { parts: grouped, grouped: true };
  }
  return {
    grouped: false,
    parts: [
      {
        id: "part-1",
        title: "",
        titleEn: null,
        summary: "",
        sections: sections.map((section, index) => {
          const number = index + 1;
          return {
            id: `section-${number}`,
            number,
            heading: section.heading,
            headingEn: englishFor(section.heading),
            blocks: section.blocks,
          };
        }),
      },
    ],
  };
}
