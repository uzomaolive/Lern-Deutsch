/**
 * Sentence construction curriculum for the dedicated Satzbau section.
 * Data only: eight progressive stages, each with bilingual explanations,
 * worked examples, and practice sentences for the interactive builder.
 */

export interface BilingualText {
  en: string;
  de: string;
}

export interface SentenceBreakdownPart {
  /** The word or phrase as it appears in the example sentence. */
  text: string;
  roleEn: string;
  roleDe: string;
  detailEn: string;
  detailDe: string;
}

export interface SentenceExample {
  de: string;
  en: string;
  breakdown: SentenceBreakdownPart[];
  whyEn: string;
  whyDe: string;
}

export interface PracticeSentence {
  id: string;
  /** Correct order, first to last. Every chunk string is unique. */
  chunks: string[];
  translation: string;
  explanationEn: string;
  explanationDe: string;
  hint: string;
}

export interface SentenceStage {
  id: string;
  title: string;
  titleDe: string;
  goal: BilingualText;
  formula: string;
  explanationEn: string;
  explanationDe: string;
  examples: SentenceExample[];
  practice: PracticeSentence[];
}

export const sentenceStages: SentenceStage[] = [
  {
    id: "subject-verb",
    title: "Subject + verb",
    titleDe: "Subjekt + Verb",
    goal: {
      en: "Build a simple statement with a subject and a conjugated verb in position 2.",
      de: "Einen einfachen Aussagesatz mit einem Subjekt und einem konjugierten Verb auf Position 2 bilden.",
    },
    formula: "Subjekt + Verb",
    explanationEn:
      "Every German statement needs a subject and a finite verb. The verb changes its ending to match the subject, and in a simple statement the conjugated verb sits in position 2.",
    explanationDe:
      "Jeder deutsche Aussagesatz braucht ein Subjekt und ein konjugiertes Verb. Das Verb bekommt die Endung passend zum Subjekt, und im einfachen Aussagesatz steht das konjugierte Verb auf Position 2.",
    examples: [
      {
        de: "Ich lerne.",
        en: "I learn.",
        breakdown: [
          {
            text: "Ich",
            roleEn: "Subject (position 1)",
            roleDe: "Subjekt (Position 1)",
            detailEn: "The personal pronoun tells us who acts.",
            detailDe: "Das Personalpronomen sagt, wer handelt.",
          },
          {
            text: "lerne",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The verb stem lern takes the ending -e for ich.",
            detailDe: "Der Verbstamm lern bekommt die Endung -e für ich.",
          },
        ],
        whyEn: "The subject comes first and the verb is conjugated for ich: Ich lerne.",
        whyDe: "Das Subjekt steht zuerst, und das Verb ist für ich konjugiert: Ich lerne.",
      },
      {
        de: "Du lernst.",
        en: "You learn.",
        breakdown: [
          {
            text: "Du",
            roleEn: "Subject (position 1)",
            roleDe: "Subjekt (Position 1)",
            detailEn: "The subject is the person being addressed.",
            detailDe: "Das Subjekt ist die angesprochene Person.",
          },
          {
            text: "lernst",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "With du, the verb ends in -st.",
            detailDe: "Bei du endet das Verb auf -st.",
          },
        ],
        whyEn: "The subject du triggers the ending -st on the verb: Du lernst.",
        whyDe: "Das Subjekt du löst die Endung -st am Verb aus: Du lernst.",
      },
      {
        de: "Wir wohnen.",
        en: "We live.",
        breakdown: [
          {
            text: "Wir",
            roleEn: "Subject (position 1)",
            roleDe: "Subjekt (Position 1)",
            detailEn: "A plural subject, so the verb uses the plural ending.",
            detailDe: "Ein Subjekt im Plural, deshalb hat das Verb die Pluralendung.",
          },
          {
            text: "wohnen",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "For wir, the verb keeps the ending -en.",
            detailDe: "Bei wir behält das Verb die Endung -en.",
          },
        ],
        whyEn: "The plural subject wir takes the verb form wohnen: Wir wohnen.",
        whyDe: "Das Subjekt wir im Plural verlangt die Verbform wohnen: Wir wohnen.",
      },
    ],
    practice: [
      {
        id: "subject-verb-p1",
        chunks: ["Ich", "lerne."],
        translation: "I learn.",
        explanationEn:
          "The subject Ich fills position 1 and the conjugated verb lerne follows in position 2. The ending -e matches ich.",
        explanationDe:
          "Das Subjekt Ich besetzt Position 1, und das konjugierte Verb lerne folgt auf Position 2. Die Endung -e passt zu ich.",
        hint: "Start with who is learning, then add the verb form for ich.",
      },
      {
        id: "subject-verb-p2",
        chunks: ["Du", "lernst", "jeden", "Tag."],
        translation: "You learn every day.",
        explanationEn:
          "The subject Du comes first and the verb lernst sits in position 2 with the ending -st for du.",
        explanationDe:
          "Das Subjekt Du steht zuerst, und das Verb lernst steht auf Position 2 mit der Endung -st für du.",
        hint: "Start with Du and choose the verb ending for du.",
      },
      {
        id: "subject-verb-p3",
        chunks: ["Meine", "Schwester", "arbeitet."],
        translation: "My sister works.",
        explanationEn:
          "The subject Meine Schwester fills position 1 as one block, so the conjugated verb arbeitet comes directly after it in position 2.",
        explanationDe:
          "Das Subjekt Meine Schwester besetzt Position 1 als ein Block, deshalb steht das konjugierte Verb arbeitet direkt danach auf Position 2.",
        hint: "The subject can have more than one word. Put the whole subject before the verb.",
      },
    ],
  },
  {
    id: "time-and-object",
    title: "Adding time and object",
    titleDe: "Zeit und Objekt ergänzen",
    goal: {
      en: "Put a time expression before the object and keep the verb in position 2.",
      de: "Eine Zeitangabe vor das Objekt stellen und das Verb auf Position 2 halten.",
    },
    formula: "Subjekt + Verb + Zeit + Objekt",
    explanationEn:
      "German statements often follow the order subject, verb, time, object. The conjugated verb stays in position 2, and the time expression usually comes before the object.",
    explanationDe:
      "Deutsche Aussagesätze folgen oft der Reihenfolge Subjekt, Verb, Zeit, Objekt. Das konjugierte Verb bleibt auf Position 2, und die Zeitangabe steht meist vor dem Objekt.",
    examples: [
      {
        de: "Ich lerne heute Deutsch.",
        en: "I am learning German today.",
        breakdown: [
          {
            text: "Ich",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Who is learning? Ich.",
            detailDe: "Wer lernt? Ich.",
          },
          {
            text: "lerne",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The conjugated verb stays in the second slot.",
            detailDe: "Das konjugierte Verb bleibt an zweiter Stelle.",
          },
          {
            text: "heute",
            roleEn: "Time expression",
            roleDe: "Zeitangabe",
            detailEn: "Answers the question wann? (when?).",
            detailDe: "Antwortet auf die Frage wann?",
          },
          {
            text: "Deutsch",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "Answers the question was? (what?).",
            detailDe: "Antwortet auf die Frage was?",
          },
        ],
        whyEn:
          "The verb lerne stays in position 2. The time word heute comes before the object Deutsch.",
        whyDe:
          "Das Verb lerne bleibt auf Position 2. Die Zeitangabe heute steht vor dem Objekt Deutsch.",
      },
      {
        de: "Wir kaufen morgen Brot.",
        en: "We are buying bread tomorrow.",
        breakdown: [
          {
            text: "Wir",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Who is buying? We.",
            detailDe: "Wer kauft? Wir.",
          },
          {
            text: "kaufen",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The verb is conjugated for wir.",
            detailDe: "Das Verb ist für wir konjugiert.",
          },
          {
            text: "morgen",
            roleEn: "Time expression",
            roleDe: "Zeitangabe",
            detailEn: "Tells us when the action happens.",
            detailDe: "Sagt, wann die Handlung stattfindet.",
          },
          {
            text: "Brot",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "The thing that is bought.",
            detailDe: "Die Sache, die gekauft wird.",
          },
        ],
        whyEn: "After the verb in position 2, the time word morgen comes before the object Brot.",
        whyDe: "Nach dem Verb auf Position 2 steht die Zeitangabe morgen vor dem Objekt Brot.",
      },
      {
        de: "Meine Schwester besucht heute ihre Freundin.",
        en: "My sister is visiting her friend today.",
        breakdown: [
          {
            text: "Meine Schwester",
            roleEn: "Subject (one block)",
            roleDe: "Subjekt (ein Block)",
            detailEn: "The whole subject fills position 1, even with two words.",
            detailDe: "Das ganze Subjekt besetzt Position 1, auch mit zwei Wörtern.",
          },
          {
            text: "besucht",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The verb follows the complete subject.",
            detailDe: "Das Verb folgt dem vollständigen Subjekt.",
          },
          {
            text: "heute",
            roleEn: "Time expression",
            roleDe: "Zeitangabe",
            detailEn: "Comes before the object.",
            detailDe: "Steht vor dem Objekt.",
          },
          {
            text: "ihre Freundin",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "Who is being visited.",
            detailDe: "Wer besucht wird.",
          },
        ],
        whyEn:
          "Meine Schwester counts as one block in position 1, so besucht stays in position 2 and heute comes before the object.",
        whyDe:
          "Meine Schwester zählt als ein Block auf Position 1, deshalb bleibt besucht auf Position 2 und heute steht vor dem Objekt.",
      },
    ],
    practice: [
      {
        id: "time-and-object-p1",
        chunks: ["Ich", "lerne", "heute", "Deutsch."],
        translation: "I am learning German today.",
        explanationEn:
          "The verb lerne stays in position 2. The time word heute comes before the object Deutsch.",
        explanationDe:
          "Das Verb lerne bleibt auf Position 2. Die Zeitangabe heute steht vor dem Objekt Deutsch.",
        hint: "Start with the subject and the verb, then add when before what.",
      },
      {
        id: "time-and-object-p2",
        chunks: ["Wir", "kaufen", "morgen", "Brot."],
        translation: "We are buying bread tomorrow.",
        explanationEn:
          "Subject Wir, verb kaufen in position 2, time morgen, then object Brot.",
        explanationDe:
          "Subjekt Wir, Verb kaufen auf Position 2, Zeit morgen, dann Objekt Brot.",
        hint: "Subject, verb, time, object.",
      },
      {
        id: "time-and-object-p3",
        chunks: ["Sie", "liest", "abends", "ein", "Buch."],
        translation: "She reads a book in the evening.",
        explanationEn:
          "After the verb liest in position 2, the time adverb abends comes before the object phrase ein Buch.",
        explanationDe:
          "Nach dem Verb liest auf Position 2 steht die Zeitangabe abends vor der Objektgruppe ein Buch.",
        hint: "Keep the object phrase ein Buch together at the end.",
      },
    ],
  },
  {
    id: "vorfeld-inversion",
    title: "Vorfeld inversion",
    titleDe: "Vorfeld und Inversion",
    goal: {
      en: "Start with a time or place expression and move the subject after the verb.",
      de: "Mit einer Zeit- oder Ortsangabe beginnen und das Subjekt nach dem Verb stellen.",
    },
    formula: "Vorfeld + Verb + Subjekt + Rest",
    explanationEn:
      "The first part of a German statement is the Vorfeld. Only one element fills position 1. The finite verb always stays in position 2, so the subject moves after the verb when something else comes first.",
    explanationDe:
      "Der erste Teil eines deutschen Aussagesatzes ist das Vorfeld. Nur ein Element besetzt Position 1. Das konjugierte Verb bleibt immer auf Position 2, deshalb rutscht das Subjekt nach dem Verb, wenn etwas anderes zuerst steht.",
    examples: [
      {
        de: "Heute lerne ich Deutsch.",
        en: "Today I am learning German.",
        breakdown: [
          {
            text: "Heute",
            roleEn: "Vorfeld: time (position 1)",
            roleDe: "Vorfeld: Zeit (Position 1)",
            detailEn: "The time word takes the first slot.",
            detailDe: "Die Zeitangabe besetzt die erste Stelle.",
          },
          {
            text: "lerne",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The verb stays in position 2 even though Heute is first.",
            detailDe: "Das Verb bleibt auf Position 2, obwohl Heute zuerst steht.",
          },
          {
            text: "ich",
            roleEn: "Subject after the verb",
            roleDe: "Subjekt nach dem Verb",
            detailEn: "The subject moves behind the verb.",
            detailDe: "Das Subjekt rutscht hinter das Verb.",
          },
          {
            text: "Deutsch",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "The object stays at the end.",
            detailDe: "Das Objekt bleibt am Ende.",
          },
        ],
        whyEn:
          "Heute ich lerne Deutsch is wrong because the verb must stay in position 2. With Heute in position 1, ich follows lerne.",
        whyDe:
          "Heute ich lerne Deutsch ist falsch, weil das Verb auf Position 2 bleiben muss. Mit Heute auf Position 1 folgt ich nach lerne.",
      },
      {
        de: "Morgen fahren wir nach Berlin.",
        en: "Tomorrow we are going to Berlin.",
        breakdown: [
          {
            text: "Morgen",
            roleEn: "Vorfeld: time (position 1)",
            roleDe: "Vorfeld: Zeit (Position 1)",
            detailEn: "The time word fills position 1.",
            detailDe: "Die Zeitangabe besetzt Position 1.",
          },
          {
            text: "fahren",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The conjugated verb stays in position 2.",
            detailDe: "Das konjugierte Verb bleibt auf Position 2.",
          },
          {
            text: "wir",
            roleEn: "Subject after the verb",
            roleDe: "Subjekt nach dem Verb",
            detailEn: "The subject follows the verb.",
            detailDe: "Das Subjekt folgt nach dem Verb.",
          },
          {
            text: "nach Berlin",
            roleEn: "Direction / place",
            roleDe: "Richtung / Ort",
            detailEn: "The destination stays at the end.",
            detailDe: "Das Ziel bleibt am Ende.",
          },
        ],
        whyEn:
          "Morgen occupies position 1, so the finite verb fahren comes next and the subject wir follows it.",
        whyDe:
          "Morgen besetzt Position 1, deshalb folgt das konjugierte Verb fahren, und das Subjekt wir steht danach.",
      },
      {
        de: "Am Abend kocht meine Mutter eine Suppe.",
        en: "In the evening my mother cooks a soup.",
        breakdown: [
          {
            text: "Am Abend",
            roleEn: "Vorfeld: time phrase (position 1)",
            roleDe: "Vorfeld: Zeitangabe (Position 1)",
            detailEn: "The whole time phrase is one element in position 1.",
            detailDe: "Die ganze Zeitangabe ist ein Element auf Position 1.",
          },
          {
            text: "kocht",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The verb follows the time phrase.",
            detailDe: "Das Verb folgt nach der Zeitangabe.",
          },
          {
            text: "meine Mutter",
            roleEn: "Subject after the verb",
            roleDe: "Subjekt nach dem Verb",
            detailEn: "The subject moves behind the verb.",
            detailDe: "Das Subjekt rutscht hinter das Verb.",
          },
          {
            text: "eine Suppe",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "The object closes the sentence.",
            detailDe: "Das Objekt schließt den Satz ab.",
          },
        ],
        whyEn:
          "Am Abend fills position 1 as one time phrase. The verb kocht stays in position 2 and the subject meine Mutter follows.",
        whyDe:
          "Am Abend besetzt Position 1 als eine Zeitangabe. Das Verb kocht bleibt auf Position 2, und das Subjekt meine Mutter folgt.",
      },
    ],
    practice: [
      {
        id: "vorfeld-inversion-p1",
        chunks: ["Heute", "lerne", "ich", "Deutsch."],
        translation: "Today I am learning German.",
        explanationEn:
          "Heute fills position 1. The finite verb lerne must stay in position 2, so the subject ich follows the verb and Deutsch comes last.",
        explanationDe:
          "Heute besetzt Position 1. Das konjugierte Verb lerne muss auf Position 2 bleiben, deshalb folgt das Subjekt ich nach dem Verb und Deutsch steht am Ende.",
        hint: "Start with the time word. The verb stays in position 2 and the subject moves after it.",
      },
      {
        id: "vorfeld-inversion-p2",
        chunks: ["Morgen", "besuchen", "wir", "unsere", "Oma."],
        translation: "Tomorrow we are visiting our grandma.",
        explanationEn:
          "The time word Morgen occupies position 1. The verb besuchen stays in position 2 and the subject wir moves after it.",
        explanationDe:
          "Die Zeitangabe Morgen besetzt Position 1. Das Verb besuchen bleibt auf Position 2, und das Subjekt wir rutscht nach dem Verb.",
        hint: "The time word goes first, then the verb, then the subject.",
      },
      {
        id: "vorfeld-inversion-p3",
        chunks: ["Am", "Abend", "trinkt", "er", "Tee."],
        translation: "In the evening he drinks tea.",
        explanationEn:
          "Am Abend fills position 1 as one time phrase. The verb trinkt stays in position 2 and the subject er follows the verb.",
        explanationDe:
          "Am Abend besetzt Position 1 als eine Zeitangabe. Das Verb trinkt bleibt auf Position 2, und das Subjekt er steht nach dem Verb.",
        hint: "The time phrase Am Abend is one block in position 1.",
      },
    ],
  },
  {
    id: "negation",
    title: "Negation with nicht and kein",
    titleDe: "Verneinung mit nicht und kein",
    goal: {
      en: "Negate verbs and statements with nicht, and negate nouns with kein.",
      de: "Verben und Aussagen mit nicht verneinen und Nomen mit kein verneinen.",
    },
    formula: "Subjekt + Verb + ... + nicht / kein + Nomen",
    explanationEn:
      "Use nicht to negate a verb, an adjective, or a whole statement. Use kein to negate a noun that has an indefinite article (ein) or no article. Kein takes the same endings as ein.",
    explanationDe:
      "Mit nicht verneint man ein Verb, ein Adjektiv oder einen ganzen Satz. Mit kein verneint man ein Nomen mit unbestimmtem Artikel (ein) oder ohne Artikel. Kein hat dieselben Endungen wie ein.",
    examples: [
      {
        de: "Ich lerne heute nicht.",
        en: "I am not learning today.",
        breakdown: [
          {
            text: "Ich",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Who is not learning? Ich.",
            detailDe: "Wer lernt nicht? Ich.",
          },
          {
            text: "lerne",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The verb stays in position 2.",
            detailDe: "Das Verb bleibt auf Position 2.",
          },
          {
            text: "heute",
            roleEn: "Time expression",
            roleDe: "Zeitangabe",
            detailEn: "Comes before nicht.",
            detailDe: "Steht vor nicht.",
          },
          {
            text: "nicht",
            roleEn: "Negation",
            roleDe: "Verneinung",
            detailEn: "Negates the action or the whole statement.",
            detailDe: "Verneint die Handlung oder den ganzen Satz.",
          },
        ],
        whyEn:
          "The verb stays in position 2. The word nicht comes after the time expression and negates the action.",
        whyDe:
          "Das Verb bleibt auf Position 2. Das Wort nicht steht nach der Zeitangabe und verneint die Handlung.",
      },
      {
        de: "Ich habe keine Zeit.",
        en: "I have no time.",
        breakdown: [
          {
            text: "Ich",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Who has no time? Ich.",
            detailDe: "Wer hat keine Zeit? Ich.",
          },
          {
            text: "habe",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "Here haben means to have, as a main verb.",
            detailDe: "Hier bedeutet haben besitzen und ist das Hauptverb.",
          },
          {
            text: "keine",
            roleEn: "Negation before a noun",
            roleDe: "Verneinung vor einem Nomen",
            detailEn: "The feminine accusative form of kein.",
            detailDe: "Die feminine Akkusativform von kein.",
          },
          {
            text: "Zeit",
            roleEn: "Noun",
            roleDe: "Nomen",
            detailEn: "Feminine noun: die Zeit.",
            detailDe: "Feminines Nomen: die Zeit.",
          },
        ],
        whyEn: "Zeit is feminine (die Zeit), so kein becomes keine in the accusative.",
        whyDe: "Zeit ist feminin (die Zeit), deshalb wird kein im Akkusativ zu keine.",
      },
      {
        de: "Er trinkt keinen Kaffee.",
        en: "He drinks no coffee.",
        breakdown: [
          {
            text: "Er",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Who drinks no coffee? Er.",
            detailDe: "Wer trinkt keinen Kaffee? Er.",
          },
          {
            text: "trinkt",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The verb stays in position 2.",
            detailDe: "Das Verb bleibt auf Position 2.",
          },
          {
            text: "keinen",
            roleEn: "Negation before a noun",
            roleDe: "Verneinung vor einem Nomen",
            detailEn: "The masculine accusative form of kein.",
            detailDe: "Die maskuline Akkusativform von kein.",
          },
          {
            text: "Kaffee",
            roleEn: "Noun",
            roleDe: "Nomen",
            detailEn: "Masculine noun: der Kaffee.",
            detailDe: "Maskulines Nomen: der Kaffee.",
          },
        ],
        whyEn:
          "Kaffee is masculine (der Kaffee), so kein takes the accusative ending -en: keinen.",
        whyDe:
          "Kaffee ist maskulin (der Kaffee), deshalb bekommt kein die Akkusativendung -en: keinen.",
      },
    ],
    practice: [
      {
        id: "negation-p1",
        chunks: ["Ich", "lerne", "heute", "nicht."],
        translation: "I am not learning today.",
        explanationEn:
          "The verb lerne stays in position 2. The negation nicht comes after the time word heute and negates the whole action.",
        explanationDe:
          "Das Verb lerne bleibt auf Position 2. Die Verneinung nicht steht nach der Zeitangabe heute und verneint die ganze Handlung.",
        hint: "nicht goes after the time expression and negates the action.",
      },
      {
        id: "negation-p2",
        chunks: ["Ich", "habe", "keine", "Zeit."],
        translation: "I have no time.",
        explanationEn:
          "Zeit is feminine (die Zeit), so the negating article kein becomes keine in the accusative.",
        explanationDe:
          "Zeit ist feminin (die Zeit), deshalb wird aus dem verneinenden Artikel kein im Akkusativ keine.",
        hint: "Zeit is feminine, so kein takes the ending -e.",
      },
      {
        id: "negation-p3",
        chunks: ["Er", "trinkt", "keinen", "Kaffee."],
        translation: "He drinks no coffee.",
        explanationEn:
          "Kaffee is masculine (der Kaffee), so kein takes the accusative ending -en: keinen.",
        explanationDe:
          "Kaffee ist maskulin (der Kaffee), deshalb bekommt kein die Akkusativendung -en: keinen.",
        hint: "Kaffee is masculine, so use keinen in the accusative.",
      },
    ],
  },
  {
    id: "modal-bracket",
    title: "Modal verb bracket",
    titleDe: "Satzklammer mit Modalverb",
    goal: {
      en: "Use a modal verb in position 2 and put the main verb as an infinitive at the end.",
      de: "Ein Modalverb auf Position 2 verwenden und das Hauptverb als Infinitiv ans Ende stellen.",
    },
    formula: "Subjekt + Modalverb + ... + Infinitiv",
    explanationEn:
      "Modal verbs like können, müssen, wollen, sollen, dürfen, and mögen express ability, necessity, or wishes. In a statement the modal verb is conjugated in position 2, and the main verb stays as an infinitive at the end. The two verbs form a sentence bracket.",
    explanationDe:
      "Modalverben wie können, müssen, wollen, sollen, dürfen und mögen drücken Fähigkeit, Notwendigkeit oder Wünsche aus. Im Aussagesatz steht das Modalverb konjugiert auf Position 2, und das Hauptverb bleibt als Infinitiv am Ende. Die beiden Verben bilden eine Satzklammer.",
    examples: [
      {
        de: "Ich kann Deutsch lernen.",
        en: "I can learn German.",
        breakdown: [
          {
            text: "Ich",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Who can learn? Ich.",
            detailDe: "Wer kann lernen? Ich.",
          },
          {
            text: "kann",
            roleEn: "Modal verb (position 2)",
            roleDe: "Modalverb (Position 2)",
            detailEn: "Conjugated form of können for ich.",
            detailDe: "Konjugierte Form von können für ich.",
          },
          {
            text: "Deutsch",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "Sits inside the bracket.",
            detailDe: "Steht in der Satzklammer.",
          },
          {
            text: "lernen",
            roleEn: "Infinitive (end)",
            roleDe: "Infinitiv (Ende)",
            detailEn: "Closes the bracket and stays unconjugated.",
            detailDe: "Schließt die Klammer und bleibt unkonjugiert.",
          },
        ],
        whyEn:
          "The modal verb kann is conjugated in position 2, and the main verb lernen stays as an infinitive at the end. Ich kann lernen Deutsch is wrong because the infinitive must close the bracket.",
        whyDe:
          "Das Modalverb kann steht konjugiert auf Position 2, und das Hauptverb lernen bleibt als Infinitiv am Ende. Ich kann lernen Deutsch ist falsch, weil der Infinitiv die Klammer schließen muss.",
      },
      {
        de: "Du musst heute arbeiten.",
        en: "You have to work today.",
        breakdown: [
          {
            text: "Du",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Who has to work? Du.",
            detailDe: "Wer muss arbeiten? Du.",
          },
          {
            text: "musst",
            roleEn: "Modal verb (position 2)",
            roleDe: "Modalverb (Position 2)",
            detailEn: "Conjugated form of müssen for du.",
            detailDe: "Konjugierte Form von müssen für du.",
          },
          {
            text: "heute",
            roleEn: "Time expression",
            roleDe: "Zeitangabe",
            detailEn: "Sits inside the bracket.",
            detailDe: "Steht in der Satzklammer.",
          },
          {
            text: "arbeiten",
            roleEn: "Infinitive (end)",
            roleDe: "Infinitiv (Ende)",
            detailEn: "Closes the bracket at the end.",
            detailDe: "Schließt die Klammer am Ende.",
          },
        ],
        whyEn:
          "The modal verb musst opens the bracket in position 2, heute sits inside it, and the infinitive arbeiten closes it at the end.",
        whyDe:
          "Das Modalverb musst eröffnet die Satzklammer auf Position 2, heute steht darin, und der Infinitiv arbeiten schließt sie am Ende.",
      },
      {
        de: "Wir möchten einen Kaffee trinken.",
        en: "We would like to drink a coffee.",
        breakdown: [
          {
            text: "Wir",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Who would like to drink? Wir.",
            detailDe: "Wer möchte trinken? Wir.",
          },
          {
            text: "möchten",
            roleEn: "Modal verb (position 2)",
            roleDe: "Modalverb (Position 2)",
            detailEn: "The polite form of mögen for wir.",
            detailDe: "Die höfliche Form von mögen für wir.",
          },
          {
            text: "einen Kaffee",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "Sits inside the bracket.",
            detailDe: "Steht in der Satzklammer.",
          },
          {
            text: "trinken",
            roleEn: "Infinitive (end)",
            roleDe: "Infinitiv (Ende)",
            detailEn: "Closes the bracket at the end.",
            detailDe: "Schließt die Klammer am Ende.",
          },
        ],
        whyEn:
          "Möchten is the conjugated modal verb in position 2. The object einen Kaffee stays inside the bracket, and trinken closes it at the end.",
        whyDe:
          "Möchten ist das konjugierte Modalverb auf Position 2. Das Objekt einen Kaffee bleibt in der Satzklammer, und trinken schließt sie am Ende.",
      },
    ],
    practice: [
      {
        id: "modal-bracket-p1",
        chunks: ["Ich", "kann", "Deutsch", "lernen."],
        translation: "I can learn German.",
        explanationEn:
          "The modal verb kann is conjugated in position 2. The main verb lernen stays in the infinitive at the end and closes the sentence bracket.",
        explanationDe:
          "Das Modalverb kann steht konjugiert auf Position 2. Das Hauptverb lernen bleibt als Infinitiv am Ende und schließt die Satzklammer.",
        hint: "The modal verb is conjugated in position 2, and the main verb stays as an infinitive at the end.",
      },
      {
        id: "modal-bracket-p2",
        chunks: ["Du", "musst", "heute", "arbeiten."],
        translation: "You have to work today.",
        explanationEn:
          "The modal verb musst opens the bracket in position 2, heute sits inside it, and the infinitive arbeiten closes it at the end.",
        explanationDe:
          "Das Modalverb musst eröffnet die Satzklammer auf Position 2, heute steht darin, und der Infinitiv arbeiten schließt sie am Ende.",
        hint: "Time can sit inside the bracket, but the infinitive closes it.",
      },
      {
        id: "modal-bracket-p3",
        chunks: ["Wir", "möchten", "einen", "Kaffee", "trinken."],
        translation: "We would like to drink a coffee.",
        explanationEn:
          "The modal verb möchten sits in position 2. The object einen Kaffee stays inside the bracket, and the infinitive trinken closes it at the end.",
        explanationDe:
          "Das Modalverb möchten steht auf Position 2. Das Objekt einen Kaffee bleibt in der Satzklammer, und der Infinitiv trinken schließt sie am Ende.",
        hint: "Keep einen Kaffee together between the modal verb and the infinitive.",
      },
    ],
  },
  {
    id: "perfekt-bracket",
    title: "Perfekt bracket",
    titleDe: "Satzklammer im Perfekt",
    goal: {
      en: "Talk about the past with haben or sein in position 2 and a participle at the end.",
      de: "Mit haben oder sein auf Position 2 und einem Partizip am Ende über die Vergangenheit sprechen.",
    },
    formula: "Subjekt + haben/sein + ... + Partizip II",
    explanationEn:
      "The Perfekt is the common spoken past tense. Conjugate haben or sein in position 2 and place the participle (Partizip II) at the end. Most verbs use haben; verbs that show movement or a change of state often use sein.",
    explanationDe:
      "Das Perfekt ist die häufige Vergangenheitsform in der gesprochenen Sprache. Haben oder sein steht konjugiert auf Position 2, und das Partizip II steht am Ende. Die meisten Verben nehmen haben; Verben der Bewegung oder der Zustandsänderung nehmen oft sein.",
    examples: [
      {
        de: "Ich habe gestern Deutsch gelernt.",
        en: "I learned German yesterday.",
        breakdown: [
          {
            text: "Ich",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Who learned? Ich.",
            detailDe: "Wer hat gelernt? Ich.",
          },
          {
            text: "habe",
            roleEn: "Auxiliary (position 2)",
            roleDe: "Hilfsverb (Position 2)",
            detailEn: "Conjugated form of haben for ich.",
            detailDe: "Konjugierte Form von haben für ich.",
          },
          {
            text: "gestern",
            roleEn: "Time expression",
            roleDe: "Zeitangabe",
            detailEn: "Sits inside the bracket.",
            detailDe: "Steht in der Satzklammer.",
          },
          {
            text: "Deutsch",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "Sits inside the bracket.",
            detailDe: "Steht in der Satzklammer.",
          },
          {
            text: "gelernt",
            roleEn: "Participle II (end)",
            roleDe: "Partizip II (Ende)",
            detailEn: "Regular participle with ge- and -t.",
            detailDe: "Regelmäßiges Partizip mit ge- und -t.",
          },
        ],
        whyEn:
          "The auxiliary habe is in position 2 and the participle gelernt is at the end. Regular verbs usually form the participle with ge- and -t.",
        whyDe:
          "Das Hilfsverb habe steht auf Position 2 und das Partizip gelernt am Ende. Regelmäßige Verben bilden das Partizip meist mit ge- und -t.",
      },
      {
        de: "Sie ist nach Berlin gefahren.",
        en: "She went to Berlin.",
        breakdown: [
          {
            text: "Sie",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Here Sie means she.",
            detailDe: "Hier bedeutet Sie sie.",
          },
          {
            text: "ist",
            roleEn: "Auxiliary (position 2)",
            roleDe: "Hilfsverb (Position 2)",
            detailEn: "Form of sein, used for movement.",
            detailDe: "Form von sein, verwendet für Bewegung.",
          },
          {
            text: "nach Berlin",
            roleEn: "Destination",
            roleDe: "Ziel",
            detailEn: "Sits inside the bracket.",
            detailDe: "Steht in der Satzklammer.",
          },
          {
            text: "gefahren",
            roleEn: "Participle II (end)",
            roleDe: "Partizip II (Ende)",
            detailEn: "Participle of fahren, a verb of movement.",
            detailDe: "Partizip von fahren, einem Verb der Bewegung.",
          },
        ],
        whyEn:
          "Fahren shows movement, so the auxiliary is sein: ist. The participle gefahren closes the bracket at the end.",
        whyDe:
          "Fahren drückt Bewegung aus, deshalb steht das Hilfsverb sein: ist. Das Partizip gefahren schließt die Klammer am Ende.",
      },
      {
        de: "Die Kinder haben im Park gespielt.",
        en: "The children played in the park.",
        breakdown: [
          {
            text: "Die Kinder",
            roleEn: "Subject (one block)",
            roleDe: "Subjekt (ein Block)",
            detailEn: "The whole subject fills position 1.",
            detailDe: "Das ganze Subjekt besetzt Position 1.",
          },
          {
            text: "haben",
            roleEn: "Auxiliary (position 2)",
            roleDe: "Hilfsverb (Position 2)",
            detailEn: "Conjugated form of haben for a plural subject.",
            detailDe: "Konjugierte Form von haben für ein Pluralobjekt.",
          },
          {
            text: "im Park",
            roleEn: "Place",
            roleDe: "Ort",
            detailEn: "Sits inside the bracket.",
            detailDe: "Steht in der Satzklammer.",
          },
          {
            text: "gespielt",
            roleEn: "Participle II (end)",
            roleDe: "Partizip II (Ende)",
            detailEn: "Regular participle with ge- and -t.",
            detailDe: "Regelmäßiges Partizip mit ge- und -t.",
          },
        ],
        whyEn:
          "Die Kinder fills position 1 as one block, haben opens the bracket in position 2, and the participle gespielt closes it at the end.",
        whyDe:
          "Die Kinder besetzt Position 1 als ein Block, haben eröffnet die Klammer auf Position 2, und das Partizip gespielt schließt sie am Ende.",
      },
    ],
    practice: [
      {
        id: "perfekt-bracket-p1",
        chunks: ["Ich", "habe", "gestern", "Deutsch", "gelernt."],
        translation: "I learned German yesterday.",
        explanationEn:
          "The auxiliary habe opens the Perfekt bracket in position 2. The time gestern and object Deutsch sit inside it, and the participle gelernt closes it at the end.",
        explanationDe:
          "Das Hilfsverb habe eröffnet die Perfektklammer auf Position 2. Die Zeitangabe gestern und das Objekt Deutsch stehen darin, und das Partizip gelernt schließt sie am Ende.",
        hint: "The auxiliary habe is in position 2 and the participle goes to the end.",
      },
      {
        id: "perfekt-bracket-p2",
        chunks: ["Sie", "ist", "nach", "Berlin", "gefahren."],
        translation: "She went to Berlin.",
        explanationEn:
          "The verb fahren shows movement, so the auxiliary is sein: ist. The participle gefahren closes the bracket at the end.",
        explanationDe:
          "Das Verb fahren drückt Bewegung aus, deshalb steht das Hilfsverb sein: ist. Das Partizip gefahren schließt die Klammer am Ende.",
        hint: "Movement uses sein as the auxiliary. The participle closes the bracket.",
      },
      {
        id: "perfekt-bracket-p3",
        chunks: ["Die", "Kinder", "haben", "im", "Park", "gespielt."],
        translation: "The children played in the park.",
        explanationEn:
          "The subject Die Kinder fills position 1 as one block, haben opens the bracket in position 2, and the participle gespielt closes it at the end.",
        explanationDe:
          "Das Subjekt Die Kinder besetzt Position 1 als ein Block, haben eröffnet die Klammer auf Position 2, und das Partizip gespielt schließt sie am Ende.",
        hint: "The subject Die Kinder is one block before the auxiliary haben.",
      },
    ],
  },
  {
    id: "subordinate-clauses",
    title: "Subordinate clauses with verb at end",
    titleDe: "Nebensätze mit Verb am Ende",
    goal: {
      en: "Join two clauses with a subordinator such as weil, dass, wenn, or obwohl and send the finite verb to the end.",
      de: "Zwei Teilsätze mit einer Konjunktion wie weil, dass, wenn oder obwohl verbinden und das konjugierte Verb ans Ende stellen.",
    },
    formula: "Hauptsatz, + Konjunktion + Subjekt + ... + Verb",
    explanationEn:
      "Subordinating conjunctions such as weil, dass, wenn, obwohl, bevor, nachdem, als, and ob introduce a subordinate clause. In that clause the conjugated verb moves to the very end. The main clause keeps the verb in position 2.",
    explanationDe:
      "Unterordnende Konjunktionen wie weil, dass, wenn, obwohl, bevor, nachdem, als und ob leiten einen Nebensatz ein. In diesem Nebensatz steht das konjugierte Verb ganz am Ende. Im Hauptsatz bleibt das Verb auf Position 2.",
    examples: [
      {
        de: "Ich bleibe zu Hause, weil ich krank bin.",
        en: "I am staying at home because I am sick.",
        breakdown: [
          {
            text: "Ich",
            roleEn: "Subject of the main clause",
            roleDe: "Subjekt des Hauptsatzes",
            detailEn: "Who stays at home? Ich.",
            detailDe: "Wer bleibt zu Hause? Ich.",
          },
          {
            text: "bleibe",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The main clause keeps the verb in position 2.",
            detailDe: "Der Hauptsatz behält das Verb auf Position 2.",
          },
          {
            text: "zu Hause",
            roleEn: "Place",
            roleDe: "Ort",
            detailEn: "Sits inside the main clause.",
            detailDe: "Steht im Hauptsatz.",
          },
          {
            text: "weil",
            roleEn: "Subordinating connector",
            roleDe: "Unterordnende Konjunktion",
            detailEn: "Introduces the subordinate clause and sends the verb to the end.",
            detailDe: "Leitet den Nebensatz ein und schickt das Verb ans Ende.",
          },
          {
            text: "ich",
            roleEn: "Subject of the subordinate clause",
            roleDe: "Subjekt des Nebensatzes",
            detailEn: "Follows the connector.",
            detailDe: "Folgt nach der Konjunktion.",
          },
          {
            text: "krank",
            roleEn: "Adjective",
            roleDe: "Adjektiv",
            detailEn: "Describes the subject with sein.",
            detailDe: "Beschreibt das Subjekt mit sein.",
          },
          {
            text: "bin",
            roleEn: "Finite verb (end)",
            roleDe: "Konjugiertes Verb (Ende)",
            detailEn: "The finite verb of the subordinate clause goes to the end.",
            detailDe: "Das konjugierte Verb des Nebensatzes steht am Ende.",
          },
        ],
        whyEn:
          "Weil opens the subordinate clause and sends the finite verb bin to the end: weil ich krank bin, not weil ich bin krank.",
        whyDe:
          "Weil leitet den Nebensatz ein und schickt das konjugierte Verb bin ans Ende: weil ich krank bin, nicht weil ich bin krank.",
      },
      {
        de: "Sie sagt, dass sie morgen kommt.",
        en: "She says that she is coming tomorrow.",
        breakdown: [
          {
            text: "Sie",
            roleEn: "Subject of the main clause",
            roleDe: "Subjekt des Hauptsatzes",
            detailEn: "Who says it? She.",
            detailDe: "Wer sagt es? Sie.",
          },
          {
            text: "sagt",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The main clause verb stays in position 2.",
            detailDe: "Das Verb des Hauptsatzes bleibt auf Position 2.",
          },
          {
            text: "dass",
            roleEn: "Subordinating connector",
            roleDe: "Unterordnende Konjunktion",
            detailEn: "Introduces the subordinate clause.",
            detailDe: "Leitet den Nebensatz ein.",
          },
          {
            text: "sie",
            roleEn: "Subject of the subordinate clause",
            roleDe: "Subjekt des Nebensatzes",
            detailEn: "Refers back to Sie.",
            detailDe: "Bezieht sich auf Sie.",
          },
          {
            text: "morgen",
            roleEn: "Time expression",
            roleDe: "Zeitangabe",
            detailEn: "Stays before the final verb.",
            detailDe: "Bleibt vor dem Verb am Ende.",
          },
          {
            text: "kommt",
            roleEn: "Finite verb (end)",
            roleDe: "Konjugiertes Verb (Ende)",
            detailEn: "Closes the subordinate clause.",
            detailDe: "Schließt den Nebensatz ab.",
          },
        ],
        whyEn:
          "After dass, the finite verb kommt moves to the end of the subordinate clause: dass sie morgen kommt. The comma separates the two clauses.",
        whyDe:
          "Nach dass steht das konjugierte Verb kommt am Ende des Nebensatzes: dass sie morgen kommt. Das Komma trennt die beiden Teilsätze.",
      },
      {
        de: "Wenn ich Zeit habe, gehe ich ins Kino.",
        en: "When I have time, I go to the cinema.",
        breakdown: [
          {
            text: "Wenn",
            roleEn: "Subordinating connector",
            roleDe: "Unterordnende Konjunktion",
            detailEn: "Introduces the subordinate clause first.",
            detailDe: "Leitet den Nebensatz zuerst ein.",
          },
          {
            text: "ich",
            roleEn: "Subject of the subordinate clause",
            roleDe: "Subjekt des Nebensatzes",
            detailEn: "Who has time? Ich.",
            detailDe: "Wer hat Zeit? Ich.",
          },
          {
            text: "Zeit",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "What is available.",
            detailDe: "Was vorhanden ist.",
          },
          {
            text: "habe",
            roleEn: "Finite verb (end)",
            roleDe: "Konjugiertes Verb (Ende)",
            detailEn: "Closes the subordinate clause.",
            detailDe: "Schließt den Nebensatz ab.",
          },
          {
            text: "gehe",
            roleEn: "Finite verb of the main clause",
            roleDe: "Konjugiertes Verb des Hauptsatzes",
            detailEn: "Comes first in the main clause because the subordinate clause fills position 1.",
            detailDe: "Steht zuerst im Hauptsatz, weil der Nebensatz Position 1 besetzt.",
          },
          {
            text: "ich",
            roleEn: "Subject of the main clause",
            roleDe: "Subjekt des Hauptsatzes",
            detailEn: "Follows the verb.",
            detailDe: "Folgt nach dem Verb.",
          },
          {
            text: "ins Kino",
            roleEn: "Destination",
            roleDe: "Ziel",
            detailEn: "Where the speaker goes.",
            detailDe: "Wohin die Person geht.",
          },
        ],
        whyEn:
          "The subordinate clause Wenn ich Zeit habe fills position 1, so the main clause starts with the verb gehe and the subject ich follows it.",
        whyDe:
          "Der Nebensatz Wenn ich Zeit habe besetzt Position 1, deshalb beginnt der Hauptsatz mit dem Verb gehe, und das Subjekt ich folgt danach.",
      },
    ],
    practice: [
      {
        id: "subordinate-clauses-p1",
        chunks: ["Ich", "bleibe", "zu", "Hause,", "weil", "ich", "krank", "bin."],
        translation: "I am staying at home because I am sick.",
        explanationEn:
          "The main clause keeps bleibe in position 2. The connector weil opens the subordinate clause, and its finite verb bin moves to the end.",
        explanationDe:
          "Der Hauptsatz behält bleibe auf Position 2. Die Konjunktion weil leitet den Nebensatz ein, und sein konjugiertes Verb bin steht am Ende.",
        hint: "The verb in the weil clause goes to the very end.",
      },
      {
        id: "subordinate-clauses-p2",
        chunks: ["Sie", "sagt,", "dass", "sie", "morgen", "kommt."],
        translation: "She says that she is coming tomorrow.",
        explanationEn:
          "After dass, the conjugated verb kommt moves to the end of the subordinate clause: dass sie morgen kommt. The comma separates the two clauses.",
        explanationDe:
          "Nach dass steht das konjugierte Verb kommt am Ende des Nebensatzes: dass sie morgen kommt. Das Komma trennt die beiden Teilsätze.",
        hint: "dass sends the finite verb kommt to the end of its clause.",
      },
      {
        id: "subordinate-clauses-p3",
        chunks: [
          "Ich",
          "trinke",
          "einen",
          "Kaffee,",
          "bevor",
          "ich",
          "zur",
          "Arbeit",
          "gehe.",
        ],
        translation: "I drink a coffee before I go to work.",
        explanationEn:
          "The main clause has trinke in position 2. The connector bevor introduces the subordinate clause, where the finite verb gehe stands at the end.",
        explanationDe:
          "Im Hauptsatz steht trinke auf Position 2. Die Konjunktion bevor leitet den Nebensatz ein, in dem das konjugierte Verb gehe am Ende steht.",
        hint: "bevor introduces the subordinate clause and the verb gehe goes to the end.",
      },
    ],
  },
  {
    id: "questions-imperatives",
    title: "Questions and imperatives",
    titleDe: "Fragen und Imperative",
    goal: {
      en: "Ask yes/no questions with the verb first, W-questions with the question word first, and give commands with the verb first.",
      de: "Ja/Nein-Fragen mit dem Verb zuerst stellen, W-Fragen mit dem Fragewort zuerst und Befehle mit dem Verb zuerst geben.",
    },
    formula: "Verb + Subjekt ... ? / W-Wort + Verb + Subjekt ... ? / Verb ... !",
    explanationEn:
      "In a yes/no question the finite verb moves to position 1 and the subject follows it. In a W-question the question word fills position 1 and the verb stays in position 2. In an imperative the verb comes first and the subject is usually omitted.",
    explanationDe:
      "In einer Ja/Nein-Frage steht das konjugierte Verb auf Position 1, und das Subjekt folgt danach. In einer W-Frage besetzt das Fragewort Position 1, und das Verb bleibt auf Position 2. Im Imperativ steht das Verb zuerst, und das Subjekt wird meist weggelassen.",
    examples: [
      {
        de: "Kannst du mir helfen?",
        en: "Can you help me?",
        breakdown: [
          {
            text: "Kannst",
            roleEn: "Finite verb (position 1)",
            roleDe: "Konjugiertes Verb (Position 1)",
            detailEn: "A yes/no question starts with the finite verb.",
            detailDe: "Eine Ja/Nein-Frage beginnt mit dem konjugierten Verb.",
          },
          {
            text: "du",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Follows the verb.",
            detailDe: "Folgt nach dem Verb.",
          },
          {
            text: "mir",
            roleEn: "Dative object",
            roleDe: "Dativobjekt",
            detailEn: "To whom is the help given? Mir.",
            detailDe: "Wem wird geholfen? Mir.",
          },
          {
            text: "helfen",
            roleEn: "Infinitive (end)",
            roleDe: "Infinitiv (Ende)",
            detailEn: "Closes the bracket at the end.",
            detailDe: "Schließt die Klammer am Ende.",
          },
        ],
        whyEn:
          "A yes/no question starts with the finite verb Kannst. The subject du follows, and the infinitive helfen closes the bracket at the end.",
        whyDe:
          "Eine Ja/Nein-Frage beginnt mit dem konjugierten Verb Kannst. Danach folgt das Subjekt du, und der Infinitiv helfen schließt die Klammer am Ende.",
      },
      {
        de: "Wo wohnst du?",
        en: "Where do you live?",
        breakdown: [
          {
            text: "Wo",
            roleEn: "Question word (position 1)",
            roleDe: "Fragewort (Position 1)",
            detailEn: "A W-question word asks for information.",
            detailDe: "Ein W-Fragewort fragt nach Information.",
          },
          {
            text: "wohnst",
            roleEn: "Finite verb (position 2)",
            roleDe: "Konjugiertes Verb (Position 2)",
            detailEn: "The verb stays in position 2 after the question word.",
            detailDe: "Das Verb bleibt nach dem Fragewort auf Position 2.",
          },
          {
            text: "du",
            roleEn: "Subject",
            roleDe: "Subjekt",
            detailEn: "Follows the verb.",
            detailDe: "Folgt nach dem Verb.",
          },
        ],
        whyEn:
          "The question word Wo fills position 1 and the finite verb wohnst stays in position 2. The subject du follows.",
        whyDe:
          "Das Fragewort Wo besetzt Position 1, und das konjugierte Verb wohnst bleibt auf Position 2. Das Subjekt du folgt.",
      },
      {
        de: "Lern jeden Tag Deutsch!",
        en: "Learn German every day!",
        breakdown: [
          {
            text: "Lern",
            roleEn: "Imperative verb (position 1)",
            roleDe: "Imperativverb (Position 1)",
            detailEn: "The du-imperative of lernen drops the -e ending.",
            detailDe: "Der du-Imperativ von lernen lässt die Endung -e weg.",
          },
          {
            text: "jeden Tag",
            roleEn: "Time expression",
            roleDe: "Zeitangabe",
            detailEn: "How often? Every day.",
            detailDe: "Wie oft? Jeden Tag.",
          },
          {
            text: "Deutsch",
            roleEn: "Object",
            roleDe: "Objekt",
            detailEn: "What to learn.",
            detailDe: "Was gelernt werden soll.",
          },
        ],
        whyEn:
          "An imperative starts with the verb. Here the du-form drops the -e ending: Lern! The pronoun du is not spoken.",
        whyDe:
          "Ein Imperativ beginnt mit dem Verb. Hier entfällt bei der du-Form das -e: Lern! Das Pronomen du wird nicht ausgesprochen.",
      },
    ],
    practice: [
      {
        id: "questions-imperatives-p1",
        chunks: ["Kannst", "du", "mir", "helfen?"],
        translation: "Can you help me?",
        explanationEn:
          "The yes/no question begins with the finite verb Kannst. The subject du follows it, and the infinitive helfen closes the bracket at the end.",
        explanationDe:
          "Die Ja/Nein-Frage beginnt mit dem konjugierten Verb Kannst. Danach folgt das Subjekt du, und der Infinitiv helfen schließt die Klammer am Ende.",
        hint: "A yes/no question starts with the conjugated verb.",
      },
      {
        id: "questions-imperatives-p2",
        chunks: ["Wo", "wohnst", "du?"],
        translation: "Where do you live?",
        explanationEn:
          "The question word Wo fills position 1. The finite verb wohnst stays in position 2 and the subject du follows.",
        explanationDe:
          "Das Fragewort Wo besetzt Position 1. Das konjugierte Verb wohnst bleibt auf Position 2, und das Subjekt du folgt.",
        hint: "The question word is position 1 and the verb stays in position 2.",
      },
      {
        id: "questions-imperatives-p3",
        chunks: ["Lern", "jeden", "Tag", "Deutsch!"],
        translation: "Learn German every day!",
        explanationEn:
          "The imperative starts with the verb Lern. The pronoun du is left out, and jeden Tag Deutsch follows the verb.",
        explanationDe:
          "Der Imperativ beginnt mit dem Verb Lern. Das Pronomen du entfällt, und jeden Tag Deutsch folgt nach dem Verb.",
        hint: "An imperative starts with the verb. The subject du is omitted.",
      },
    ],
  },
];
