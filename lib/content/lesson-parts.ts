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
