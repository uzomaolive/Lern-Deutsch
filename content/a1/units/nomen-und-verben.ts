import type { Lesson } from "../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../../a2/units/lesson-helpers";

/**
 * A complete beginner-to-confident A1 lesson on nouns and verbs.
 * Every grammar rule is explained in plain English first, then shown in
 * German examples and practised with varied, explained exercises.
 */
export const nomenUndVerben: Lesson = {
  id: "nomen-und-verben",
  title: "Nomen und Verben",
  summary:
    "A complete, beginner-friendly guide to German nouns and verbs: gender, articles, plurals, cases, conjugation, sein and haben, strong verbs, every modal verb, separable verbs, word order, everyday sentences, and a final revision test.",
  status: "ready",
  sections: [
    {
      heading: "Was ist ein Nomen? Menschen, Tiere, Dinge, Orte und Gefühle",
      blocks: [
        {
          type: "paragraph",
          text: "A noun is a naming word. It names a person, an animal, a thing, a place, a feeling, or an idea. In English, nouns are words such as mother, dog, table, school, love, or freedom. In German, the same kind of words are nouns: die Mutter, der Hund, der Tisch, die Schule, die Liebe, die Freiheit. You can recognise a German noun by its capital letter and by its article.",
        },
        {
          type: "table",
          caption: "What nouns name",
          head: ["Category", "English examples", "German examples"],
          rows: [
            ["People", "mother, father, friend, teacher", "die Mutter, der Vater, der Freund, der Lehrer"],
            ["Animals", "cat, dog, bird, horse", "die Katze, der Hund, der Vogel, das Pferd"],
            ["Places", "school, house, office, hospital", "die Schule, das Haus, das Büro, das Krankenhaus"],
            ["Objects", "phone, table, book, chair", "das Handy, der Tisch, das Buch, der Stuhl"],
            ["Food and drink", "bread, rice, apple, water", "das Brot, der Reis, der Apfel, das Wasser"],
            ["Feelings", "happiness, love, sadness", "das Glück, die Liebe, die Traurigkeit"],
            ["Ideas", "freedom, education, time", "die Freiheit, die Bildung, die Zeit"],
          ],
        },
        {
          type: "table",
          caption: "Fifteen everyday nouns",
          head: ["English", "German", "Plural"],
          rows: [
            ["mother", "die Mutter", "die Mütter"],
            ["father", "der Vater", "die Väter"],
            ["friend", "der Freund / die Freundin", "die Freunde / die Freundinnen"],
            ["teacher", "der Lehrer / die Lehrerin", "die Lehrer / die Lehrerinnen"],
            ["cat", "die Katze", "die Katzen"],
            ["dog", "der Hund", "die Hunde"],
            ["school", "die Schule", "die Schulen"],
            ["house", "das Haus", "die Häuser"],
            ["phone", "das Handy", "die Handys"],
            ["book", "das Buch", "die Bücher"],
            ["bread", "das Brot", "die Brote"],
            ["water", "das Wasser", "die Wasser (rare, usually no plural)"],
            ["love", "die Liebe", "die Lieben (rare)"],
            ["happiness", "das Glück", "usually no plural"],
            ["time", "die Zeit", "die Zeiten"],
          ],
        },
        {
          type: "paragraph",
          text: "Every German noun carries three pieces of information: gender (der, die, das), number (singular or plural), and case (the job it does in the sentence). The noun itself often changes very little. The article in front of it does most of the work. That is why you should learn each noun as one package: article + noun + plural, for example der Tisch, die Tische.",
        },
        {
          type: "gloss",
          de: "Der Hund schläft.",
          en: "The dog is sleeping.",
          words: [
            { word: "Der", pos: "Artikel", en: "the", detail: "Definite article, masculine nominative" },
            { word: "Hund", pos: "Nomen", en: "dog", detail: "Noun, masculine" },
            { word: "schläft", pos: "Verb", en: "sleeps", detail: "Verb in position 2" },
          ],
        },
        {
          type: "tip",
          text: "When you meet a new noun, write it down three times: der Tisch, ein Tisch, die Tische. The article tells you the gender, and the plural tells you the noun class.",
        },
      ],
    },
    {
      heading: "Die Großschreibung: Nomen schreibt man groß",
      blocks: [
        {
          type: "paragraph",
          text: "Every German noun begins with a capital letter, wherever it stands in the sentence. This is one of the kindest rules in German: the capital letter is a sign saying this word is a noun. In English, only names of people, places, and days are capitalized. In German, all nouns are capitalized: das Buch, die Schule, der Mann, die Freundin.",
        },
        {
          type: "table",
          caption: "Correct and incorrect capitalization",
          head: ["Incorrect", "Correct", "English"],
          rows: [
            ["Ich habe ein buch.", "Ich habe ein Buch.", "I have a book."],
            ["Meine mutter ist nett.", "Meine Mutter ist nett.", "My mother is nice."],
            ["Das kind spielt.", "Das Kind spielt.", "The child is playing."],
            ["Ich trinke wasser.", "Ich trinke Wasser.", "I drink water."],
            ["Die katze schläft.", "Die Katze schläft.", "The cat is sleeping."],
            ["Am montag habe ich einen termin.", "Am Montag habe ich einen Termin.", "On Monday I have an appointment."],
          ],
        },
        {
          type: "paragraph",
          text: "Verbs and adjectives are usually lowercase: ich lerne, das Buch ist neu. When a verb or an adjective becomes a noun, it gets a capital letter and the article das. Compare: Ich möchte essen. (I want to eat.) Das Essen ist lecker. (The food is delicious.) Ich gehe schwimmen. (I am going swimming.) Das Schwimmen macht Spaß. (Swimming is fun.)",
        },
        {
          type: "table",
          caption: "Verbs and adjectives used as nouns",
          head: ["Word class", "Sentence", "English"],
          rows: [
            ["Verb", "Ich möchte essen.", "I want to eat."],
            ["Noun", "Das Essen ist lecker.", "The food is delicious."],
            ["Verb", "Ich gehe schwimmen.", "I am going swimming."],
            ["Noun", "Das Schwimmen macht Spaß.", "Swimming is fun."],
            ["Adjective", "Das Wetter ist schön.", "The weather is beautiful."],
            ["Noun", "Das Neue ist interessant.", "The new thing is interesting."],
          ],
        },
        {
          type: "tip",
          text: "Check every sentence for lowercase nouns and wrongly capitalized verbs. Common beginner mistakes are buch, mutter, or kind (correct: Buch, Mutter, Kind) and capitalized verbs such as Lernen in Ich möchte Lernen (correct: Ich möchte lernen, but Das Lernen ist wichtig).",
        },
      ],
    },
    {
      heading: "Der, die, das: das grammatische Geschlecht",
      blocks: [
        {
          type: "paragraph",
          text: "German nouns have a grammatical gender: masculine (der), feminine (die), or neuter (das). Grammatical gender is not the same as biological sex. Der Tisch (the table) is masculine, die Lampe (the lamp) is feminine, and das Buch (the book) is neuter. This is a property of the word, not of the object. Think of der, die, das as part of the word itself.",
        },
        {
          type: "table",
          caption: "Thirty common nouns by gender",
          head: ["der (masculine)", "die (feminine)", "das (neuter)"],
          rows: [
            ["der Mann", "die Frau", "das Kind"],
            ["der Vater", "die Mutter", "das Baby"],
            ["der Bruder", "die Schwester", "das Mädchen"],
            ["der Sohn", "die Tochter", "das Haus"],
            ["der Tisch", "die Tür", "das Fenster"],
            ["der Stuhl", "die Lampe", "das Bett"],
            ["der Apfel", "die Banane", "das Brot"],
            ["der Kaffee", "die Milch", "das Wasser"],
            ["der Lehrer", "die Lehrerin", "das Buch"],
            ["der Hund", "die Katze", "das Pferd"],
          ],
        },
        {
          type: "paragraph",
          text: "Some endings give a useful clue. Most nouns ending in -ung, -heit, -keit, -schaft, -ion, or -tät are feminine. Diminutives ending in -chen or -lein are neuter. Nouns ending in -ment, -um, or -ling often have a predictable gender too. These patterns cover many words, but they are clues, not laws. Learn the article with every new noun.",
        },
        {
          type: "table",
          caption: "Endings as gender clues",
          head: ["Ending", "Usual gender", "Examples"],
          rows: [
            ["-ung", "die", "die Wohnung, die Zeitung, die Rechnung"],
            ["-heit / -keit", "die", "die Freiheit, die Gesundheit, die Möglichkeit, die Freundlichkeit"],
            ["-schaft", "die", "die Freundschaft, die Mannschaft, die Gesellschaft"],
            ["-ion / -tät", "die", "die Information, die Situation, die Universität"],
            ["-chen / -lein", "das", "das Mädchen, das Brötchen, das Büchlein"],
            ["-ment / -um", "das", "das Dokument, das Instrument, das Museum, das Zentrum"],
            ["-ling", "der", "der Frühling, der Schmetterling, der Liebling"],
            ["-er (person or tool)", "der", "der Lehrer, der Computer, der Koffer"],
            ["-e (most nouns)", "die", "die Lampe, die Tasse, die Frage"],
          ],
        },
        {
          type: "tip",
          text: "Exceptions exist: das Mädchen is neuter because of -chen, and die Mutter is feminine even though it ends in -er. The ending is a hint. The dictionary or vocabulary list gives the final answer: der Tisch, die Tische.",
        },
      ],
    },
    {
      heading: "Bestimmte und unbestimmte Artikel",
      blocks: [
        {
          type: "paragraph",
          text: "An article is the small word before a noun. English has the (definite: a specific thing) and a or an (indefinite: one of many). German has the same idea, but the article changes with gender and case. The most important fact for a beginner is this: der, die, das mean the, and ein, eine, ein mean a or an.",
        },
        {
          type: "table",
          caption: "Definite and indefinite articles in the nominative",
          head: ["Gender", "Definite (the)", "Indefinite (a / an)", "Example"],
          rows: [
            ["Masculine", "der", "ein", "der Mann / ein Mann"],
            ["Feminine", "die", "eine", "die Frau / eine Frau"],
            ["Neuter", "das", "ein", "das Kind / ein Kind"],
            ["Plural", "die", "no ein form", "die Kinder / Kinder"],
          ],
        },
        {
          type: "table",
          caption: "The same nouns with definite and indefinite articles",
          head: ["German", "English", "Note"],
          rows: [
            ["Das ist ein Mann.", "That is a man.", "ein + masculine"],
            ["Das ist eine Frau.", "That is a woman.", "eine + feminine"],
            ["Das ist ein Kind.", "That is a child.", "ein + neuter"],
            ["Der Mann ist nett.", "The man is nice.", "specific person"],
            ["Die Frau ist nett.", "The woman is nice.", "specific person"],
            ["Das Kind ist nett.", "The child is nice.", "specific person"],
            ["Das sind Kinder.", "Those are children.", "plural has no indefinite article"],
            ["Die Kinder spielen.", "The children are playing.", "plural definite article is die"],
          ],
        },
        {
          type: "tip",
          text: "In the plural there is no word for a or an. Kinder means children or some children. The definite plural is die Kinder. For a negative plural, use keine Kinder.",
        },
      ],
    },
    {
      heading: "Negationsartikel: kein, keine, keinen",
      blocks: [
        {
          type: "paragraph",
          text: "To say not a or no before a noun, German uses kein. It behaves like ein and takes the same endings. Ich habe ein Auto. (I have a car.) Ich habe kein Auto. (I have no car.) Use kein for nouns; use nicht for verbs, adjectives, or whole statements. Ich arbeite nicht. (I am not working.)",
        },
        {
          type: "table",
          caption: "kein in the nominative and accusative",
          head: ["Gender", "Nominative", "Accusative", "Example"],
          rows: [
            ["Masculine", "kein", "keinen", "Ich habe keinen Hund."],
            ["Feminine", "keine", "keine", "Ich habe keine Katze."],
            ["Neuter", "kein", "kein", "Ich habe kein Auto."],
            ["Plural", "keine", "keine", "Ich habe keine Kinder."],
          ],
        },
        {
          type: "table",
          caption: "kein and nicht in everyday sentences",
          head: ["Sentence", "English", "Explanation"],
          rows: [
            ["Ich habe kein Auto.", "I do not have a car.", "kein negates the noun Auto."],
            ["Ich habe keine Katze.", "I do not have a cat.", "keine negates the feminine noun Katze."],
            ["Ich habe keinen Hund.", "I do not have a dog.", "keinen is masculine accusative."],
            ["Ich habe keine Zeit.", "I have no time.", "keine negates the feminine noun Zeit."],
            ["Ich arbeite nicht.", "I am not working.", "nicht negates the verb."],
            ["Das Wetter ist nicht schön.", "The weather is not nice.", "nicht negates the adjective."],
          ],
        },
        {
          type: "tip",
          text: "Ask: is there a noun directly after the negation? If yes, use kein (in the right form). If the next word is a verb, adjective, or adverb, use nicht.",
        },
      ],
    },
    {
      heading: "Singular und Plural: die fünf Muster",
      blocks: [
        {
          type: "paragraph",
          text: "German forms the plural in five main ways. The plural article is always die. The noun ending changes, and sometimes the vowel gets an umlaut. A good dictionary or vocabulary list gives the plural with the noun: das Buch, die Bücher. You do not have to guess.",
        },
        {
          type: "table",
          caption: "Pattern 1: no ending or umlaut only",
          head: ["Singular", "Plural", "English"],
          rows: [
            ["der Vater", "die Väter", "father, fathers"],
            ["die Mutter", "die Mütter", "mother, mothers"],
            ["der Apfel", "die Äpfel", "apple, apples"],
            ["der Garten", "die Gärten", "garden, gardens"],
            ["das Fenster", "die Fenster", "window, windows"],
          ],
        },
        {
          type: "table",
          caption: "Pattern 2: ending -e, sometimes with umlaut",
          head: ["Singular", "Plural", "English"],
          rows: [
            ["der Tisch", "die Tische", "table, tables"],
            ["der Hund", "die Hunde", "dog, dogs"],
            ["der Tag", "die Tage", "day, days"],
            ["der Arm", "die Arme", "arm, arms"],
            ["der Schuh", "die Schuhe", "shoe, shoes"],
          ],
        },
        {
          type: "table",
          caption: "Pattern 3: ending -er, often with umlaut",
          head: ["Singular", "Plural", "English"],
          rows: [
            ["das Kind", "die Kinder", "child, children"],
            ["das Buch", "die Bücher", "book, books"],
            ["das Haus", "die Häuser", "house, houses"],
            ["das Bild", "die Bilder", "picture, pictures"],
            ["der Mann", "die Männer", "man, men"],
          ],
        },
        {
          type: "table",
          caption: "Pattern 4: ending -n or -en",
          head: ["Singular", "Plural", "English"],
          rows: [
            ["die Frau", "die Frauen", "woman, women"],
            ["die Wohnung", "die Wohnungen", "apartment, apartments"],
            ["die Straße", "die Straßen", "street, streets"],
            ["der Student", "die Studenten", "student, students"],
            ["das Auge", "die Augen", "eye, eyes"],
          ],
        },
        {
          type: "table",
          caption: "Pattern 5: ending -s",
          head: ["Singular", "Plural", "English"],
          rows: [
            ["das Auto", "die Autos", "car, cars"],
            ["das Hotel", "die Hotels", "hotel, hotels"],
            ["das Handy", "die Handys", "mobile phone, phones"],
            ["das Ticket", "die Tickets", "ticket, tickets"],
            ["das Café", "die Cafés", "café, cafés"],
          ],
        },
        {
          type: "paragraph",
          text: "Notice that the verb changes when the subject becomes plural. Der Hund ist klein. (The dog is small.) Die Hunde sind klein. (The dogs are small.) Noch ein Beispiel: Das Buch ist neu. Die Bücher sind neu. The subject and the verb always agree in number.",
        },
        {
          type: "example",
          de: "Der Tisch ist neu. Die Tische sind neu. Das Kind spielt. Die Kinder spielen.",
          en: "The table is new. The tables are new. The child is playing. The children are playing.",
        },
        {
          type: "tip",
          text: "The plural article is always die. In the dative plural the noun adds -n if it does not already end in -n or -s: mit den Kindern, in den Häusern.",
        },
      ],
    },
    {
      heading: "Umlaute: ä, ö und ü aussprechen",
      blocks: [
        {
          type: "paragraph",
          text: "A Umlaut is the two little dots over a vowel: ä, ö, ü. It changes the sound of the vowel. ä sounds like the e in bed, ö sounds like the e in bed but with rounded lips, and ü sounds like the ee in see but with rounded lips. Umlauts often build plurals or change a word's meaning, so they are part of the word.",
        },
        {
          type: "table",
          caption: "The three umlauts",
          head: ["Umlaut", "Sound", "Examples"],
          rows: [
            ["ä", "like e in bed", "die Äpfel, die Mädchen, kälter"],
            ["ö", "like e in bed, rounded lips", "hören, schön, können, möchten"],
            ["ü", "like ee in see, rounded lips", "über, die Tür, fünf, müde"],
          ],
        },
        {
          type: "table",
          caption: "Umlauts in plurals",
          head: ["Singular", "Plural", "Change"],
          rows: [
            ["der Apfel", "die Äpfel", "a to ä"],
            ["die Mutter", "die Mütter", "u to ü"],
            ["das Buch", "die Bücher", "u to ü and -er"],
            ["der Vater", "die Väter", "a to ä"],
            ["die Stadt", "die Städte", "a to ä and -e"],
            ["die Tochter", "die Töchter", "o to ö"],
          ],
        },
        {
          type: "example",
          de: "Der Apfel ist rot. Die Äpfel sind rot.",
          en: "The apple is red. The apples are red.",
        },
        {
          type: "tip",
          text: "Say the singular and plural aloud together: Apfel, Äpfel; Mutter, Mütter; Buch, Bücher. The rhythm helps you remember the umlaut.",
        },
      ],
    },
    {
      heading: "Die vier Fälle: Rollen im Satz",
      blocks: [
        {
          "type": "paragraph",
          "text": "A case is the job a noun does in a sentence. English shows these jobs mostly through word order: The man sees the dog and The dog sees the man are different scenes because the words swap places. German can move words around, so it changes the article in front of the noun instead. The article is like a badge that tells you the noun's job. German has four cases: nominative, accusative, dative, and genitive."
        },
        {
          "type": "paragraph",
          "text": "Think of a sentence as a small scene. In Der Mann gibt dem Kind einen Apfel, three nouns have three different jobs. Der Mann is the giver and the subject (nominative). Dem Kind is the receiver (dative). Einen Apfel is the thing being given and the direct object (accusative). Look at the labels before you read the tables."
        },
        {
          "type": "table",
          "caption": "One sentence, three cases",
          "head": [
            "Part of the sentence",
            "Question",
            "Job in the scene",
            "Case"
          ],
          "rows": [
            [
              "Der Mann",
              "Wer gibt den Apfel?",
              "giver / subject",
              "Nominativ"
            ],
            [
              "dem Kind",
              "Wem gibt er den Apfel?",
              "receiver",
              "Dativ"
            ],
            [
              "einen Apfel",
              "Was gibt er?",
              "thing being given / direct object",
              "Akkusativ"
            ]
          ]
        },
        {
          "type": "gloss",
          "de": "Der Mann gibt dem Kind einen Apfel.",
          "en": "The man gives the child an apple.",
          "words": [
            {
              "word": "Der",
              "pos": "Artikel",
              "en": "the",
              "detail": "Definite article, masculine nominative; signals the subject"
            },
            {
              "word": "Mann",
              "pos": "Nomen",
              "en": "man",
              "detail": "Noun, masculine; the giver and subject"
            },
            {
              "word": "gibt",
              "pos": "Verb",
              "en": "gives",
              "detail": "Conjugated verb in position 2; describes the action"
            },
            {
              "word": "dem",
              "pos": "Artikel",
              "en": "the",
              "detail": "Definite article, neuter dative; signals the receiver"
            },
            {
              "word": "Kind",
              "pos": "Nomen",
              "en": "child",
              "detail": "Noun, neuter; the receiver"
            },
            {
              "word": "einen",
              "pos": "Artikel",
              "en": "a",
              "detail": "Indefinite article, masculine accusative; signals the direct object"
            },
            {
              "word": "Apfel",
              "pos": "Nomen",
              "en": "apple",
              "detail": "Noun, masculine; the thing being given"
            }
          ]
        },
        {
          "type": "table",
          "caption": "The same nouns in all four cases",
          "head": [
            "Case",
            "Masculine",
            "Feminine",
            "Neuter",
            "Plural"
          ],
          "rows": [
            [
              "Nominativ (subject)",
              "der Mann",
              "die Frau",
              "das Kind",
              "die Kinder"
            ],
            [
              "Akkusativ (direct object)",
              "den Mann",
              "die Frau",
              "das Kind",
              "die Kinder"
            ],
            [
              "Dativ (receiver)",
              "dem Mann",
              "der Frau",
              "dem Kind",
              "den Kindern"
            ],
            [
              "Genitiv (owner)",
              "des Mannes",
              "der Frau",
              "des Kindes",
              "der Kinder"
            ]
          ]
        },
        {
          "type": "paragraph",
          "text": "Read the table by row. In the accusative, only the masculine article changes: der becomes den. In the dative, every gender changes: der, die, das, die become dem, der, dem, den. In the genitive, masculine and neuter nouns add -s or -es. Feminine, neuter, and plural often look the same in the nominative and accusative. When that happens, use the verb and the meaning to find the job."
        },
        {
          "type": "table",
          "caption": "Four steps to find the case",
          "head": [
            "Step",
            "Question to ask",
            "What you find"
          ],
          "rows": [
            [
              "1. Find the verb",
              "Where is the conjugated verb?",
              "The verb shows the action and helps you find the other parts."
            ],
            [
              "2. Find the subject",
              "Wer oder was + verb?",
              "The subject is nominative."
            ],
            [
              "3. Find the direct object",
              "Wen oder was + verb?",
              "The direct object is accusative."
            ],
            [
              "4. Find the receiver",
              "Wem + verb?",
              "The receiver is dative."
            ],
            [
              "Check the owner",
              "Wessen?",
              "The owner is genitive; at A1 you mainly recognise it."
            ]
          ]
        },
        {
          "type": "example",
          "de": "Der Hund beißt den Mann. Den Hund beißt der Mann.",
          "en": "The dog bites the man. The man bites the dog."
        },
        {
          "type": "paragraph",
          "text": "The two sentences use exactly the same words, but the articles tell you who bites and who is bitten. In the second sentence, den Hund is still the direct object and der Mann is still the subject, even though den Hund comes first. German can move the subject behind the verb, but the case stays the same."
        },
        {
          "type": "tip",
          "text": "Do not rely on English word order. Find the verb, ask the question, and read the article. If two nouns could both be the subject, the article decides which one is nominative and which one is accusative."
        },
      ],
    },
    {
      heading: "Nominativ: Wer oder was? (das Subjekt)",
      blocks: [
        {
          "type": "paragraph",
          "text": "The nominative is the case of the subject. The subject is the person or thing that does the action, or the person or thing that is described. Ask Wer oder was? with the verb: Wer schläft? Der Mann. Was ist rot? Der Apfel. The subject also controls the verb ending: Der Mann schläft (singular), Die Männer schlafen (plural)."
        },
        {
          "type": "table",
          "caption": "Articles in the nominative",
          "head": [
            "Gender",
            "Definite",
            "Indefinite",
            "Negative",
            "Example"
          ],
          "rows": [
            [
              "Masculine",
              "der",
              "ein",
              "kein",
              "Der Mann ist nett."
            ],
            [
              "Feminine",
              "die",
              "eine",
              "keine",
              "Die Frau ist nett."
            ],
            [
              "Neuter",
              "das",
              "ein",
              "kein",
              "Das Kind ist nett."
            ],
            [
              "Plural",
              "die",
              "no indefinite",
              "keine",
              "Die Kinder spielen."
            ]
          ]
        },
        {
          "type": "example",
          "de": "Der Mann schläft. Die Frau arbeitet. Das Kind spielt. Die Katze trinkt Milch. Der Apfel ist rot. Die Kinder spielen im Garten.",
          "en": "The man is sleeping. The woman is working. The child is playing. The cat is drinking milk. The apple is red. The children are playing in the garden."
        },
        {
          "type": "table",
          "caption": "The subject is not always first",
          "head": [
            "Sentence",
            "Question",
            "Subject (nominative)",
            "Why"
          ],
          "rows": [
            [
              "Der Bus kommt heute.",
              "Wer kommt?",
              "der Bus",
              "The subject is first."
            ],
            [
              "Heute kommt der Bus.",
              "Wer kommt?",
              "der Bus",
              "Heute is position 1, the verb is position 2, and the subject comes after the verb."
            ],
            [
              "Im Garten spielen die Kinder.",
              "Wer spielt?",
              "die Kinder",
              "The subject comes after the verb; spielen is plural."
            ],
            [
              "Die Kinder spielen im Garten.",
              "Wer spielt?",
              "die Kinder",
              "The subject is first and the verb still agrees."
            ]
          ]
        },
        {
          "type": "paragraph",
          "text": "German statements keep the conjugated verb in position 2. Position 1 can be the subject or another idea such as a time or place. If another idea comes first, the subject moves behind the verb, but its case does not change. Heute kommt der Bus still has der Bus in the nominative because der Bus is the subject."
        },
        {
          "type": "gloss",
          "de": "Die Frau trinkt Kaffee.",
          "en": "The woman is drinking coffee.",
          "words": [
            {
              "word": "Die",
              "pos": "Artikel",
              "en": "the",
              "detail": "Definite article, feminine nominative"
            },
            {
              "word": "Frau",
              "pos": "Nomen",
              "en": "woman",
              "detail": "Noun, feminine, subject"
            },
            {
              "word": "trinkt",
              "pos": "Verb",
              "en": "drinks",
              "detail": "Verb in position 2"
            },
            {
              "word": "Kaffee",
              "pos": "Nomen",
              "en": "coffee",
              "detail": "Noun, masculine, direct object; the article is left out in this short sentence"
            }
          ]
        },
        {
          "type": "tip",
          "text": "First find the verb, then ask Wer oder was? + verb. The answer is the nominative subject. Check the verb ending too: singular verbs often end in -t, plural verbs in -en."
        },
      ],
    },
    {
      heading: "Akkusativ: Wen oder was? (das direkte Objekt)",
      blocks: [
        {
          "type": "paragraph",
          "text": "The accusative is the case of the direct object. The direct object is the person or thing that receives the action directly. Ask Wen oder was? after the verb. In Ich sehe den Mann, I see whom? den Mann. In Ich kaufe einen Apfel, I buy what? einen Apfel. English does not change the article for this job, so German learners must train their eye to watch der, ein, and kein when the noun is masculine."
        },
        {
          "type": "table",
          "caption": "Articles in the accusative",
          "head": [
            "Gender",
            "Definite",
            "Indefinite",
            "Negative",
            "Example"
          ],
          "rows": [
            [
              "Masculine",
              "den",
              "einen",
              "keinen",
              "Ich sehe den Mann."
            ],
            [
              "Feminine",
              "die",
              "eine",
              "keine",
              "Ich kaufe eine Banane."
            ],
            [
              "Neuter",
              "das",
              "ein",
              "kein",
              "Sie liest das Buch."
            ],
            [
              "Plural",
              "die",
              "no indefinite",
              "keine",
              "Er kauft keine Äpfel."
            ]
          ]
        },
        {
          "type": "example",
          "de": "Ich sehe den Hund. Sie liest das Buch. Er trinkt einen Kaffee. Wir kaufen einen Apfel. Ich habe keinen Hund.",
          "en": "I see the dog. She is reading the book. He is drinking a coffee. We are buying an apple. I do not have a dog."
        },
        {
          "type": "paragraph",
          "text": "Common accusative verbs: haben, kaufen, sehen, essen, trinken, lesen, brauchen, suchen, finden, kennen, nehmen, machen, schreiben, lieben. Common prepositions that always take the accusative: durch, für, gegen, ohne, um. Learn the verb and its object as one chunk: etwas kaufen, etwas sehen, etwas lesen."
        },
        {
          "type": "gloss",
          "de": "Ich kaufe einen Apfel.",
          "en": "I am buying an apple.",
          "words": [
            {
              "word": "Ich",
              "pos": "Pronomen",
              "en": "I",
              "detail": "Subject pronoun, nominative"
            },
            {
              "word": "kaufe",
              "pos": "Verb",
              "en": "buy",
              "detail": "Verb in position 2"
            },
            {
              "word": "einen",
              "pos": "Artikel",
              "en": "an",
              "detail": "Indefinite article, masculine accusative"
            },
            {
              "word": "Apfel",
              "pos": "Nomen",
              "en": "apple",
              "detail": "Noun, masculine, direct object"
            }
          ]
        },
        {
          "type": "tip",
          "text": "Ask Wen oder was? after the verb. Only the masculine article changes visibly in the accusative: der becomes den, ein becomes einen, kein becomes keinen. Feminine, neuter, and plural articles look the same as in the nominative, so use the verb and meaning when the article does not change."
        },
      ],
    },
    {
      heading: "Dativ: Wem? (der Empfänger)",
      blocks: [
        {
          "type": "paragraph",
          "text": "The dative is the case of the receiver. It answers Wem? (to whom? for whom?). The receiver is the person who gets something or for whom something is done. In Ich gebe dem Kind ein Buch, the book goes to the child, so dem Kind is the receiver and stands in the dative. Compare Ich sehe das Kind (accusative: I see the child) with Ich helfe dem Kind (dative: I help the child)."
        },
        {
          "type": "table",
          "caption": "Direct object or receiver?",
          "head": [
            "Sentence",
            "Question",
            "Role",
            "Case"
          ],
          "rows": [
            [
              "Ich sehe das Kind.",
              "Wen sehe ich?",
              "direct object",
              "Akkusativ: das Kind"
            ],
            [
              "Ich helfe dem Kind.",
              "Wem helfe ich?",
              "person helped",
              "Dativ: dem Kind"
            ],
            [
              "Ich gebe dem Kind ein Buch.",
              "Wem gebe ich das Buch?",
              "receiver",
              "Dativ: dem Kind"
            ],
            [
              "Ich spiele mit dem Kind.",
              "Mit wem spiele ich?",
              "person after mit",
              "Dativ: mit dem Kind"
            ]
          ]
        },
        {
          "type": "table",
          "caption": "Articles in the dative",
          "head": [
            "Gender",
            "Definite",
            "Indefinite",
            "Negative",
            "Example"
          ],
          "rows": [
            [
              "Masculine",
              "dem",
              "einem",
              "keinem",
              "Ich helfe dem Mann."
            ],
            [
              "Feminine",
              "der",
              "einer",
              "keiner",
              "Ich danke der Frau."
            ],
            [
              "Neuter",
              "dem",
              "einem",
              "keinem",
              "Ich spiele mit dem Kind."
            ],
            [
              "Plural",
              "den (+n)",
              "no indefinite",
              "keinen (+n)",
              "Ich helfe den Kindern."
            ]
          ]
        },
        {
          "type": "example",
          "de": "Ich sehe den Mann. Ich helfe dem Mann. Ich danke der Frau. Ich spiele mit dem Kind. Ich gebe dem Kind ein Buch. Das Buch gefällt mir.",
          "en": "I see the man. I help the man. I thank the woman. I play with the child. I give the child a book. I like the book (literally: the book pleases me)."
        },
        {
          "type": "paragraph",
          "text": "Certain verbs always take a dative person: helfen (to help), danken (to thank), antworten (to answer), gefallen (to appeal to), gehören (to belong to), passen (to fit), schmecken (to taste good to), glauben (to believe). Certain prepositions always take the dative: mit (with), nach (after, to), aus (from, out of), zu (to), von (from), bei (at), seit (since). The article after these verbs and prepositions is dative."
        },
        {
          "type": "table",
          "caption": "Dative pronouns",
          "head": [
            "Person",
            "Nominative",
            "Dative",
            "Example"
          ],
          "rows": [
            [
              "I",
              "ich",
              "mir",
              "Das Buch gefällt mir."
            ],
            [
              "you (informal)",
              "du",
              "dir",
              "Ich helfe dir."
            ],
            [
              "he",
              "er",
              "ihm",
              "Ich danke ihm."
            ],
            [
              "she",
              "sie",
              "ihr",
              "Ich helfe ihr."
            ],
            [
              "it",
              "es",
              "ihm",
              "Ich helfe ihm."
            ],
            [
              "we",
              "wir",
              "uns",
              "Das passt uns."
            ],
            [
              "you (plural)",
              "ihr",
              "euch",
              "Ich helfe euch."
            ],
            [
              "they",
              "sie",
              "ihnen",
              "Ich danke ihnen."
            ],
            [
              "you (formal)",
              "Sie",
              "Ihnen",
              "Ich helfe Ihnen."
            ]
          ]
        },
        {
          "type": "paragraph",
          "text": "In the dative plural, the noun adds -n if it does not already end in -n or -s: die Kinder becomes mit den Kindern; die Häuser becomes in den Häusern; die Autos stays mit den Autos because it already ends in -s. Learn dative verbs as chunks: helfen + Dativ, danken + Dativ, gefallen + Dativ."
        },
        {
          "type": "gloss",
          "de": "Ich gebe dem Kind ein Buch.",
          "en": "I give the child a book.",
          "words": [
            {
              "word": "Ich",
              "pos": "Pronomen",
              "en": "I",
              "detail": "Subject, nominative"
            },
            {
              "word": "gebe",
              "pos": "Verb",
              "en": "give",
              "detail": "Verb in position 2"
            },
            {
              "word": "dem",
              "pos": "Artikel",
              "en": "the",
              "detail": "Definite article, neuter dative; signals the receiver"
            },
            {
              "word": "Kind",
              "pos": "Nomen",
              "en": "child",
              "detail": "Noun, neuter, receiver"
            },
            {
              "word": "ein",
              "pos": "Artikel",
              "en": "a",
              "detail": "Indefinite article, neuter accusative; signals the direct object"
            },
            {
              "word": "Buch",
              "pos": "Nomen",
              "en": "book",
              "detail": "Noun, neuter; the thing given"
            }
          ]
        },
        {
          "type": "tip",
          "text": "Two quick contrasts to remember: Ich sehe dich (accusative: I see you) but Ich helfe dir (dative: I help you). Das Buch gefällt mir uses mir, not ich. If a preposition such as mit, bei, zu, von, nach, aus, or seit comes before the noun, the article is dative."
        },
      ],
    },
    {
      heading: "Genitiv: Wessen? (Besitz erkennen)",
      blocks: [
        {
          "type": "paragraph",
          "text": "The genitive is the fourth case. It answers Wessen? (whose?) and shows possession or belonging. In das Auto des Mannes, des Mannes means of the man. In die Tasche der Frau, der Frau means of the woman. Masculine and neuter nouns usually add -s or -es, and the article is des or eines. Feminine and plural nouns use der. Some prepositions also take the genitive: wegen, trotz, während, statt."
        },
        {
          "type": "table",
          "caption": "Genitive forms for recognition",
          "head": [
            "Gender",
            "Article",
            "Noun change",
            "Example"
          ],
          "rows": [
            [
              "Masculine",
              "des / eines",
              "add -s or -es",
              "das Auto des Mannes"
            ],
            [
              "Feminine",
              "der / einer",
              "no change",
              "die Tasche der Frau"
            ],
            [
              "Neuter",
              "des / eines",
              "add -s or -es",
              "das Zimmer des Kindes"
            ],
            [
              "Plural",
              "der",
              "no change",
              "die Bücher der Kinder"
            ]
          ]
        },
        {
          "type": "example",
          "de": "Das ist das Auto meines Bruders. Die Tasche der Frau ist blau. Das ist das Zimmer des Kindes. Die Bücher der Kinder sind neu. Wessen Auto ist das?",
          "en": "This is my brother's car. The woman's bag is blue. This is the child's room. The children's books are new. Whose car is that?"
        },
        {
          "type": "paragraph",
          "text": "In everyday German, possession is also expressed with von + dative: das Auto von meinem Bruder, die Tasche von der Frau. Both are correct. The genitive is common in formal writing and in signs; the von form is common in speech. For A1, focus on recognising the genitive when you read it: des Mannes, der Frau, des Kindes, der Kinder."
        },
        {
          "type": "tip",
          "text": "When you write your own sentences, use von + dative: das Auto von meinem Bruder. When you read a sign or a formal text, look for des or der and the noun ending -s or -es. Ask Wessen? to find the owner."
        },
      ],
    },
    {
      heading: "Was ist ein Verb?",
      blocks: [
        {
          type: "paragraph",
          text: "A verb is the word that says what happens, what someone does, or what something is. Every complete German sentence needs a conjugated verb. In Ich lerne Deutsch (I learn German), lerne is the verb. In Das Wetter ist schön (The weather is beautiful), ist is the verb.",
        },
        {
          type: "table",
          caption: "Kinds of verbs",
          head: ["Type", "German", "English", "Example"],
          rows: [
            ["Action verb", "laufen", "to run", "Ich laufe schnell."],
            ["Action verb", "essen", "to eat", "Ich esse Brot."],
            ["Action verb", "schreiben", "to write", "Ich schreibe einen Brief."],
            ["State verb", "schlafen", "to sleep", "Das Kind schläft."],
            ["State verb", "wohnen", "to live", "Ich wohne in Nigeria."],
            ["Being verb", "sein", "to be", "Ich bin müde."],
            ["Possession verb", "haben", "to have", "Ich habe ein Buch."],
          ],
        },
        {
          type: "example",
          de: "Ich esse Brot. Ich schreibe einen Brief. Ich schlafe. Ich wohne in Nigeria. Ich bin müde. Ich habe ein Buch.",
          en: "I eat bread. I write a letter. I sleep. I live in Nigeria. I am tired. I have a book.",
        },
        {
          type: "paragraph",
          text: "The verb also tells you who acts, because its ending changes with the subject. Ich lerne, du lernst, er lernt. It also decides the word order: in a simple statement the conjugated verb stands in position 2, and with a modal verb the second verb waits at the end: Ich kann Deutsch lernen.",
        },
        {
          type: "tip",
          text: "Every German sentence has a verb in position 2, except yes/no questions and imperatives. If you cannot find the verb, you cannot understand the sentence. Look for the word that changes with who or what acts.",
        },
      ],
    },
    {
      heading: "Infinitive, Stamm und Endung",
      blocks: [
        {
          type: "paragraph",
          text: "The infinitive is the dictionary form of a verb. It ends in -en, or sometimes just -n. English says to learn, to live, to work. German says lernen, wohnen, arbeiten. When you conjugate a verb, you remove the infinitive ending and add the personal ending to the stem.",
        },
        {
          type: "table",
          caption: "Infinitive = stem + ending",
          head: ["Infinitive", "Stem", "Meaning", "Ending"],
          rows: [
            ["lernen", "lern-", "to learn", "-en"],
            ["machen", "mach-", "to do, to make", "-en"],
            ["wohnen", "wohn-", "to live", "-en"],
            ["spielen", "spiel-", "to play", "-en"],
            ["kaufen", "kauf-", "to buy", "-en"],
            ["fragen", "frag-", "to ask", "-en"],
            ["arbeiten", "arbeit-", "to work", "-en"],
            ["sammeln", "sammel-", "to collect", "-n"],
          ],
        },
        {
          type: "paragraph",
          text: "Take lernen. Remove -en and the stem lern- remains. That stem carries the basic meaning. Now add the personal ending: ich lern-e, du lern-st, er/sie/es lern-t, wir lern-en, ihr lern-t, sie/Sie lern-en. The verb ending tells you who acts, so German often does not need a pronoun in every context. The pronoun is still normal and clear: ich lerne, du lernst.",
        },
        {
          type: "table",
          caption: "The six present-tense endings",
          head: ["Person", "Ending", "lernen", "arbeiten"],
          rows: [
            ["ich", "-e", "lerne", "arbeite"],
            ["du", "-st", "lernst", "arbeitest"],
            ["er / sie / es", "-t", "lernt", "arbeitet"],
            ["wir", "-en", "lernen", "arbeiten"],
            ["ihr", "-t", "lernt", "arbeitet"],
            ["sie / Sie", "-en", "lernen", "arbeiten"],
          ],
        },
        {
          type: "tip",
          text: "If the stem ends in -t or -d (arbeiten, warten, finden, reden), add an extra -e before -st and -t: du arbeitest, er arbeitet. This makes pronunciation easier. The pattern is still regular.",
        },
      ],
    },
    {
      heading: "Personalpronomen: ich, du, er, sie, es, wir, ihr, sie, Sie",
      blocks: [
        {
          type: "paragraph",
          text: "A personal pronoun replaces a noun: Anna becomes sie (she), Peter becomes er (he), the book becomes es (it). German has three ways to say you: du for one person you know well, ihr for several people you know well, and Sie for one or more people in formal situations. Always capitalize the formal Sie in writing.",
        },
        {
          type: "table",
          caption: "Personal pronouns as subjects",
          head: ["German", "English", "Example"],
          rows: [
            ["ich", "I", "Ich lerne Deutsch."],
            ["du", "you (informal, one person)", "Du lernst Deutsch."],
            ["er", "he", "Er lernt Deutsch."],
            ["sie", "she", "Sie lernt Deutsch."],
            ["es", "it", "Es funktioniert."],
            ["wir", "we", "Wir lernen Deutsch."],
            ["ihr", "you (informal, several people)", "Ihr lernt Deutsch."],
            ["sie", "they", "Sie lernen Deutsch."],
            ["Sie", "you (formal, one or more people)", "Sie lernen Deutsch."],
          ],
        },
        {
          type: "example",
          de: "Ich lerne Deutsch. Du lernst Englisch. Er wohnt in Berlin. Sie arbeitet im Büro. Wir kaufen ein Brot.",
          en: "I am learning German. You are learning English. He lives in Berlin. She works in the office. We are buying a loaf of bread.",
        },
        {
          type: "tip",
          text: "Capitalize Sie when it means you (formal). Lowercase sie means she or they. The verb form for both sie and Sie is the same: sie lernen, Sie lernen. Context tells you which one is meant.",
        },
      ],
    },
    {
      heading: "Regelmäßige Verben: die Konjugation",
      blocks: [
        {
          type: "paragraph",
          text: "Regular verbs keep the stem and add the personal endings. The endings are -e, -st, -t, -en, -t, -en. Once you know the pattern, you can use it with hundreds of verbs: machen, wohnen, spielen, kaufen, fragen, lernen, arbeiten, warten.",
        },
        {
          type: "table",
          caption: "Regular verbs in the present tense",
          head: ["Person", "lernen", "machen", "wohnen", "spielen", "kaufen", "arbeiten"],
          rows: [
            ["ich", "lerne", "mache", "wohne", "spiele", "kaufe", "arbeite"],
            ["du", "lernst", "machst", "wohnst", "spielst", "kaufst", "arbeitest"],
            ["er/sie/es", "lernt", "macht", "wohnt", "spielt", "kauft", "arbeitet"],
            ["wir", "lernen", "machen", "wohnen", "spielen", "kaufen", "arbeiten"],
            ["ihr", "lernt", "macht", "wohnt", "spielt", "kauft", "arbeitet"],
            ["sie/Sie", "lernen", "machen", "wohnen", "spielen", "kaufen", "arbeiten"],
          ],
        },
        {
          type: "example",
          de: "Ich lerne Deutsch. Du arbeitest im Büro. Wir wohnen in Berlin. Ihr spielt Fußball. Sie kauft ein Brot.",
          en: "I am learning German. You work in the office. We live in Berlin. You (plural) play football. She is buying a loaf of bread.",
        },
        {
          type: "table",
          caption: "Verbs ending in -t or -d",
          head: ["Infinitive", "ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"],
          rows: [
            ["arbeiten", "arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitet", "arbeiten"],
            ["warten", "warte", "wartest", "wartet", "warten", "wartet", "warten"],
            ["finden", "finde", "findest", "findet", "finden", "findet", "finden"],
            ["reden", "rede", "redest", "redet", "reden", "redet", "reden"],
          ],
        },
        {
          type: "tip",
          text: "Read the table aloud in rows, not columns: ich mache, du machst, er macht. Your mouth learns the rhythm and your memory learns the pattern.",
        },
      ],
    },
    {
      heading: "sein und haben",
      blocks: [
        {
          type: "paragraph",
          text: "sein (to be) and haben (to have) are the two most important verbs in German. They are irregular, so learn their six forms by heart. Use sein for identity, origin, condition, location, and description. Use haben for possession, family, time, and feelings in fixed expressions.",
        },
        {
          type: "table",
          caption: "sein and haben in the present tense",
          head: ["Person", "sein", "haben", "Example with sein", "Example with haben"],
          rows: [
            ["ich", "bin", "habe", "Ich bin Olive.", "Ich habe ein Buch."],
            ["du", "bist", "hast", "Du bist nett.", "Du hast eine Katze."],
            ["er/sie/es", "ist", "hat", "Er ist Student.", "Er hat einen Bruder."],
            ["wir", "sind", "haben", "Wir sind Freunde.", "Wir haben Zeit."],
            ["ihr", "seid", "habt", "Ihr seid müde.", "Ihr habt Hunger."],
            ["sie/Sie", "sind", "haben", "Sie sind zu Hause.", "Sie haben ein Auto."],
          ],
        },
        {
          type: "table",
          caption: "When to use sein and haben",
          head: ["Use", "sein (to be)", "haben (to have)"],
          rows: [
            ["Identity", "Ich bin Anna.", "Ich habe einen Namen."],
            ["Nationality or origin", "Ich bin aus Nigeria.", "Ich habe eine Wohnung in Berlin."],
            ["Condition", "Ich bin müde.", "Ich habe Hunger."],
            ["Location", "Wir sind zu Hause.", "Wir haben ein Haus."],
            ["Description", "Das Wetter ist schön.", "Das Haus hat einen Garten."],
            ["Possession", "Das Buch ist meins.", "Ich habe ein Buch."],
          ],
        },
        {
          type: "example",
          de: "Ich bin glücklich. Du bist Student. Sie ist Lehrerin. Wir sind aus Berlin. Ich habe ein Buch. Wir haben Zeit. Sie hat einen Bruder. Ihr habt Hunger.",
          en: "I am happy. You are a student. She is a teacher. We are from Berlin. I have a book. We have time. She has a brother. You (plural) are hungry.",
        },
        {
          type: "paragraph",
          text: "Compare Ich bin hungrig. (I am hungry.) and Ich habe Hunger. (I have hunger, I am hungry.) Both are understandable. German speakers usually say Ich habe Hunger, and the same pattern appears in Ich habe Durst (I am thirsty) and Ich habe Zeit (I have time).",
        },
        {
          type: "tip",
          text: "Chant the forms: bin, bist, ist, sind, seid, sind. Habe, hast, hat, haben, habt, haben. Then use them in full sentences immediately: Ich bin müde. Ich habe ein Buch.",
        },
      ],
    },
    {
      heading: "Starke Verben: Vokalwechsel",
      blocks: [
        {
          type: "paragraph",
          text: "Strong verbs change the vowel in the du-form and the er/sie/es-form. The three common patterns at A1 are a to ä, e to i, and e to ie. The ich, wir, ihr, and sie/Sie forms keep the original vowel. These changes are not random; learn the verb in threes: infinitive, du-form, er-form.",
        },
        {
          type: "table",
          caption: "Pattern a to ä",
          head: ["Infinitive", "du", "er/sie/es", "Example"],
          rows: [
            ["fahren", "fährst", "fährt", "Er fährt nach Berlin."],
            ["schlafen", "schläfst", "schläft", "Das Kind schläft."],
            ["laufen", "läufst", "läuft", "Sie läuft schnell."],
            ["tragen", "trägst", "trägt", "Ich trage eine Tasche."],
            ["waschen", "wäschst", "wäscht", "Er wäscht die Tasse."],
          ],
        },
        {
          type: "table",
          caption: "Pattern e to i or ie",
          head: ["Infinitive", "du", "er/sie/es", "Example"],
          rows: [
            ["sprechen", "sprichst", "spricht", "Er spricht Deutsch."],
            ["essen", "isst", "isst", "Sie isst einen Apfel."],
            ["helfen", "hilfst", "hilft", "Er hilft seiner Mutter."],
            ["nehmen", "nimmst", "nimmt", "Ich nehme den Bus."],
            ["lesen", "liest", "liest", "Er liest ein Buch."],
            ["sehen", "siehst", "sieht", "Sie sieht den Hund."],
          ],
        },
        {
          type: "example",
          de: "Ich fahre nach Berlin. Du fährst nach Berlin. Er fährt nach Berlin. Ich spreche Deutsch. Du sprichst Deutsch. Sie spricht Deutsch.",
          en: "I drive to Berlin. You drive to Berlin. He drives to Berlin. I speak German. You speak German. She speaks German.",
        },
        {
          type: "tip",
          text: "The vowel change happens only in the du and er/sie/es forms. Wir fahren, ihr fahrt, sie fahren stay regular. Learn fahren, du fährst, er fährt as one rhythm.",
        },
      ],
    },
    {
      heading: "Modalverben 1: können, müssen und dürfen",
      blocks: [
        {
          type: "paragraph",
          text: "Modal verbs change the mood of a sentence: ability, necessity, permission. A modal verb is conjugated in position 2, and the main verb stays in the infinitive at the end. Ich kann Deutsch sprechen. (I can speak German.) The modal tells us how; the infinitive tells us what.",
        },
        {
          type: "table",
          caption: "können (can, to be able to)",
          head: ["Person", "Form", "Example"],
          rows: [
            ["ich", "kann", "Ich kann schwimmen."],
            ["du", "kannst", "Du kannst gut kochen."],
            ["er/sie/es", "kann", "Er kann Auto fahren."],
            ["wir", "können", "Wir können heute lernen."],
            ["ihr", "könnt", "Könnt ihr mir helfen?"],
            ["sie/Sie", "können", "Sie können Deutsch sprechen."],
          ],
        },
        {
          type: "paragraph",
          text: "können means can or to be able to. Use it for abilities (Ich kann schwimmen), possibilities (Das kann stimmen), and polite questions (Kannst du mir helfen?). The main verb goes to the end: Ich kann Deutsch sprechen, not Ich kann sprechen Deutsch.",
        },
        {
          type: "table",
          caption: "müssen (must, to have to)",
          head: ["Person", "Form", "Example"],
          rows: [
            ["ich", "muss", "Ich muss lernen."],
            ["du", "musst", "Du musst früh aufstehen."],
            ["er/sie/es", "muss", "Er muss zur Schule gehen."],
            ["wir", "müssen", "Wir müssen warten."],
            ["ihr", "müsst", "Ihr müsst die Hausaufgaben machen."],
            ["sie/Sie", "müssen", "Sie müssen einen Termin machen."],
          ],
        },
        {
          type: "paragraph",
          text: "müssen means must or to have to. It expresses necessity or obligation: Ich muss lernen. (I have to study.) In the negative, nicht müssen means do not have to, not must not: Du musst nicht kommen. (You do not have to come.)",
        },
        {
          type: "table",
          caption: "dürfen (may, to be allowed to)",
          head: ["Person", "Form", "Example"],
          rows: [
            ["ich", "darf", "Darf ich gehen?"],
            ["du", "darfst", "Du darfst das machen."],
            ["er/sie/es", "darf", "Er darf nicht rauchen."],
            ["wir", "dürfen", "Wir dürfen hier parken."],
            ["ihr", "dürft", "Ihr dürft nicht laut sein."],
            ["sie/Sie", "dürfen", "Sie dürfen das nicht."],
          ],
        },
        {
          type: "paragraph",
          text: "dürfen means may or to be allowed to. Use it for permission (Darf ich hereinkommen?) and for rules (Hier darf man nicht rauchen. You are not allowed to smoke here.) nicht dürfen means must not: Du darfst nicht rauchen.",
        },
        {
          type: "tip",
          text: "The modal is the verb in position 2. The main verb is an infinitive at the end: Ich muss heute lernen. In questions, the modal comes first: Kannst du mir helfen?",
        },
      ],
    },
    {
      heading: "Modalverben 2: sollen, wollen und möchten",
      blocks: [
        {
          type: "paragraph",
          text: "sollen, wollen, and möchten are also modal verbs. sollen means should or to be supposed to. wollen means to want to. möchten means would like to. Like können, müssen, and dürfen, each one conjugates in position 2 and puts a second verb in the infinitive at the end.",
        },
        {
          type: "table",
          caption: "sollen (should, to be supposed to)",
          head: ["Person", "Form", "Example"],
          rows: [
            ["ich", "soll", "Ich soll mehr schlafen."],
            ["du", "sollst", "Du sollst schlafen."],
            ["er/sie/es", "soll", "Er soll kommen."],
            ["wir", "sollen", "Wir sollen warten."],
            ["ihr", "sollt", "Ihr sollt leise sein."],
            ["sie/Sie", "sollen", "Sie sollen unterschreiben."],
          ],
        },
        {
          type: "paragraph",
          text: "sollen means should or to be supposed to. It often reports what another person expects or advises: Der Arzt sagt, ich soll mehr trinken. (The doctor says I should drink more.) It is softer than müssen.",
        },
        {
          type: "table",
          caption: "wollen (to want to)",
          head: ["Person", "Form", "Example"],
          rows: [
            ["ich", "will", "Ich will essen."],
            ["du", "willst", "Du willst nach Berlin fahren."],
            ["er/sie/es", "will", "Er will ein Auto kaufen."],
            ["wir", "wollen", "Wir wollen ein Haus kaufen."],
            ["ihr", "wollt", "Ihr wollt Fußball spielen."],
            ["sie/Sie", "wollen", "Sie wollen ein Buch lesen."],
          ],
        },
        {
          type: "paragraph",
          text: "wollen means to want to. It is strong and direct: Ich will nach Hause. (I want to go home.) It expresses a strong wish or plan. In polite requests, möchten is usually better than wollen: Ich möchte ein Wasser, bitte.",
        },
        {
          type: "table",
          caption: "möchten (would like to)",
          head: ["Person", "Form", "Example"],
          rows: [
            ["ich", "möchte", "Ich möchte einen Kaffee trinken."],
            ["du", "möchtest", "Möchtest du ein Wasser?"],
            ["er/sie/es", "möchte", "Er möchte ein Brot."],
            ["wir", "möchten", "Wir möchten bezahlen."],
            ["ihr", "möchtet", "Möchtet ihr Kuchen?"],
            ["sie/Sie", "möchten", "Möchten Sie einen Tee?"],
          ],
        },
        {
          type: "paragraph",
          text: "möchten means would like to. It is the polite form for wishes and requests: Ich möchte einen Kaffee. Möchten Sie etwas trinken? It works like a modal when another verb follows: Ich möchte Wasser trinken. (I would like to drink water.)",
        },
        {
          type: "tip",
          text: "Compare the moods: können = ability, müssen = necessity, dürfen = permission, sollen = advice or expectation, wollen = strong desire, möchten = polite wish. All six hold position 2 and send the infinitive to the end.",
        },
      ],
    },
    {
      heading: "Verben mit Akkusativ, Dativ und beiden",
      blocks: [
        {
          type: "paragraph",
          text: "Every verb decides which case its object takes. Most everyday verbs take the accusative. A small but important group takes the dative. Some verbs take both: a person in the dative and a thing in the accusative. Learn the verb together with its case pattern.",
        },
        {
          type: "table",
          caption: "Verbs with an accusative object",
          head: ["Verb", "Meaning", "Example", "English"],
          rows: [
            ["kaufen", "to buy", "Ich kaufe einen Apfel.", "I buy an apple."],
            ["sehen", "to see", "Ich sehe den Hund.", "I see the dog."],
            ["essen", "to eat", "Ich esse ein Brot.", "I eat bread."],
            ["trinken", "to drink", "Er trinkt einen Kaffee.", "He drinks a coffee."],
            ["lesen", "to read", "Sie liest das Buch.", "She reads the book."],
            ["brauchen", "to need", "Wir brauchen einen Tisch.", "We need a table."],
            ["suchen", "to look for", "Ich suche den Schlüssel.", "I am looking for the key."],
            ["finden", "to find", "Er findet das Handy.", "He finds the phone."],
          ],
        },
        {
          type: "table",
          caption: "Verbs with a dative object",
          head: ["Verb", "Meaning", "Example", "English"],
          rows: [
            ["helfen", "to help", "Ich helfe meiner Mutter.", "I help my mother."],
            ["danken", "to thank", "Ich danke meinem Lehrer.", "I thank my teacher."],
            ["antworten", "to answer", "Er antwortet dem Mann.", "He answers the man."],
            ["gefallen", "to be liked by", "Das Buch gefällt mir.", "I like the book."],
            ["gehören", "to belong to", "Das Auto gehört meinem Vater.", "The car belongs to my father."],
            ["passen", "to fit, to suit", "Die Hose passt mir.", "The trousers fit me."],
            ["schmecken", "to taste good to", "Die Suppe schmeckt dem Kind.", "The child likes the soup."],
          ],
        },
        {
          type: "paragraph",
          text: "Look closely at gefallen. English says I like the book, with I as the subject. German says Das Buch gefällt mir: the book is the subject and mir is the dative receiver. The same pattern appears with schmecken and passen: Das schmeckt mir. Die Hose passt mir.",
        },
        {
          type: "table",
          caption: "Verbs with dative and accusative",
          head: ["Verb", "Meaning", "Dative person", "Accusative thing", "Example"],
          rows: [
            ["geben", "to give", "dem Kind", "einen Apfel", "Ich gebe dem Kind einen Apfel."],
            ["schenken", "to give as a gift", "meiner Mutter", "eine Blume", "Ich schenke meiner Mutter eine Blume."],
            ["zeigen", "to show", "meinem Freund", "das Foto", "Ich zeige meinem Freund das Foto."],
            ["schicken", "to send", "dem Mann", "eine E-Mail", "Ich schicke dem Mann eine E-Mail."],
            ["bringen", "to bring", "der Frau", "ein Glas Wasser", "Ich bringe der Frau ein Glas Wasser."],
          ],
        },
        {
          type: "tip",
          text: "When both objects are present, the dative person usually comes before the accusative thing: Ich gebe dem Kind einen Apfel. If the thing is a pronoun (es), it comes before the dative: Ich gebe es dem Kind.",
        },
      ],
    },
    {
      heading: "Trennbare Verben: der Präfix wandert ans Ende",
      blocks: [
        {
          type: "paragraph",
          text: "Some verbs have a prefix that carries meaning: aufstehen (to get up), einkaufen (to shop), anrufen (to call), aufräumen (to tidy up), mitkommen (to come along), fernsehen (to watch TV). In a main clause, the conjugated verb stays in position 2 and the prefix moves to the end of the sentence. The prefix and the verb belong together.",
        },
        {
          type: "table",
          caption: "Separable verbs in sentences",
          head: ["Infinitive", "Meaning", "Main clause", "English"],
          rows: [
            ["aufstehen", "to get up", "Ich stehe um sieben Uhr auf.", "I get up at seven."],
            ["einkaufen", "to shop", "Ich kaufe heute ein.", "I am shopping today."],
            ["anrufen", "to call", "Ich rufe dich an.", "I am calling you."],
            ["aufräumen", "to tidy up", "Ich räume mein Zimmer auf.", "I am tidying my room."],
            ["mitkommen", "to come along", "Kommst du mit?", "Are you coming along?"],
            ["fernsehen", "to watch TV", "Ich sehe abends fern.", "I watch TV in the evening."],
          ],
        },
        {
          type: "paragraph",
          text: "With a modal verb, the separable verb stays in the infinitive at the end, and the prefix stays attached: Ich muss früh aufstehen. (I have to get up early.) Compare: Ich stehe früh auf. (I get up early.) The modal fills position 2, so the whole infinitive aufstehen sits at the end.",
        },
        {
          type: "table",
          caption: "With and without a modal verb",
          head: ["No modal", "With modal", "English"],
          rows: [
            ["Ich stehe früh auf.", "Ich muss früh aufstehen.", "I get up early. I have to get up early."],
            ["Ich kaufe heute ein.", "Ich möchte heute einkaufen.", "I shop today. I would like to shop today."],
            ["Ich rufe dich an.", "Ich kann dich anrufen.", "I am calling you. I can call you."],
            ["Ich räume auf.", "Ich muss aufräumen.", "I am tidying up. I have to tidy up."],
          ],
        },
        {
          type: "tip",
          text: "Learn separable verbs with a sample sentence, not just the infinitive. Say it aloud: Ich stehe um sieben Uhr auf. The prefix at the end sounds natural after one or two repetitions.",
        },
      ],
    },
    {
      heading: "Wortstellung: das Verb an Position 2",
      blocks: [
        {
          type: "paragraph",
          text: "In a German statement, the conjugated verb is always in position 2. Position 1 can be the subject, a time expression, or a place. If something other than the subject comes first, the subject moves behind the verb. This is called inversion. Heute lerne ich Deutsch. (Today I learn German.) Compare Ich lerne heute Deutsch. The verb stays in position 2 in both sentences.",
        },
        {
          type: "table",
          caption: "Verb position in statements",
          head: ["Position 1", "Position 2 (verb)", "Rest", "English"],
          rows: [
            ["Ich", "lerne", "heute Deutsch.", "I am learning German today."],
            ["Heute", "lerne", "ich Deutsch.", "Today I am learning German."],
            ["Meine Schwester", "wohnt", "in Berlin.", "My sister lives in Berlin."],
            ["In Berlin", "wohnt", "meine Schwester.", "In Berlin my sister lives."],
          ],
        },
        {
          type: "paragraph",
          text: "When a verb has two parts, the sentence bracket (Satzklammer) opens in position 2 and closes at the end: the modal or helper verb is in position 2, and the infinitive, participle, or separable prefix stands at the end. Ich habe gestern Pizza gegessen. Ich möchte morgen früh aufstehen. Ich stehe um sieben Uhr auf.",
        },
        {
          type: "table",
          caption: "The sentence bracket",
          head: ["Sentence", "Position 2", "End of sentence", "Type"],
          rows: [
            ["Ich lerne Deutsch.", "lerne", "Deutsch", "one verb"],
            ["Ich habe Pizza gegessen.", "habe", "gegessen", "Perfekt"],
            ["Ich möchte Wasser trinken.", "möchte", "trinken", "modal + infinitive"],
            ["Ich stehe um sieben auf.", "stehe", "auf", "separable verb"],
          ],
        },
        {
          type: "tip",
          text: "Do not put the verb in position 3. Heute ich lerne Deutsch is wrong. Heute lerne ich Deutsch is right. Find the conjugated verb first, then build the sentence around it.",
        },
      ],
    },
    {
      heading: "Fragen und Imperativ: Verb am Anfang",
      blocks: [
        {
          type: "paragraph",
          text: "A yes/no question starts with the conjugated verb: Kommst du? Lernst du Deutsch? Hat sie Zeit? A W-question starts with the question word (wo, wann, wie, was, wer, warum) and the verb stays in position 2: Wo wohnst du? Wann beginnt der Kurs? The imperative is a command or request. It usually starts with the verb and leaves out the subject du: Komm! Lern! Sprich! For polite requests, use Sie: Kommen Sie bitte!",
        },
        {
          type: "table",
          caption: "Questions and imperatives",
          head: ["Type", "Structure", "Example", "English"],
          rows: [
            ["Yes/no question", "Verb + subject + rest?", "Kommst du heute?", "Are you coming today?"],
            ["W-question", "W-word + verb + subject?", "Wo wohnst du?", "Where do you live?"],
            ["Polite question", "Verb + Sie + rest?", "Können Sie mir helfen?", "Can you help me?"],
            ["Imperative du", "Verb stem (+ e)", "Komm! Lern! Lies!", "Come! Learn! Read!"],
            ["Imperative ihr", "Verb stem + t", "Kommt! Lernt!", "Come! Learn! (to several people)"],
            ["Imperative Sie", "Verb + Sie", "Kommen Sie!", "Come! (formal)"],
          ],
        },
        {
          type: "example",
          de: "Wo wohnst du? Ich wohne in Berlin. Wann beginnt der Kurs? Der Kurs beginnt um neun Uhr. Lern jeden Tag Deutsch!",
          en: "Where do you live? I live in Berlin. When does the course start? The course starts at nine. Learn German every day!",
        },
        {
          type: "tip",
          text: "The question word comes first, the verb comes second, and the subject comes third: Wo wohnst du? Do not say Wo du wohnst? as a direct question. That word order is used for an indirect question: Ich weiß nicht, wo du wohnst.",
        },
      ],
    },
    {
      heading: "Nomen und Verben im Alltag verbinden",
      blocks: [
        {
          type: "paragraph",
          text: "Nouns and verbs work together. The noun gives the person or thing; the verb gives the action; the article shows the gender and case. Read these everyday examples aloud. Notice how the verb changes with the subject and how the article changes with the role in the sentence.",
        },
        {
          type: "table",
          caption: "Everyday sentences with nouns and verbs",
          head: ["Situation", "German", "English", "Grammar focus"],
          rows: [
            ["Introducing yourself", "Ich bin Lehrer und wohne in Berlin.", "I am a teacher and live in Berlin.", "sein + wohnen"],
            ["Family", "Meine Mutter kocht das Abendessen.", "My mother cooks dinner.", "die Mutter, das Abendessen"],
            ["Shopping", "Ich kaufe einen Apfel und ein Brot.", "I buy an apple and a loaf of bread.", "accusative objects"],
            ["Food and drink", "Das Kind trinkt Milch.", "The child drinks milk.", "das Kind, die Milch"],
            ["Work", "Der Lehrer arbeitet in der Schule.", "The teacher works at the school.", "der Lehrer, die Schule"],
            ["Home", "Wir wohnen in einer kleinen Wohnung.", "We live in a small apartment.", "dative after in (location)"],
            ["Hobbies", "Am Wochenende spielen wir Fußball.", "At the weekend we play football.", "time first, verb 2"],
            ["Daily routine", "Ich stehe um sieben Uhr auf und frühstücke.", "I get up at seven and have breakfast.", "separable verb"],
            ["Plans", "Ich möchte am Samstag meine Freundin besuchen.", "I would like to visit my friend on Saturday.", "modal + infinitive"],
          ],
        },
        {
          type: "example",
          de: "Meine Mutter kocht das Abendessen. Ich kaufe einen Apfel. Der Lehrer arbeitet in der Schule. Am Wochenende spielen wir Fußball.",
          en: "My mother cooks dinner. I buy an apple. The teacher works at the school. At the weekend we play football.",
        },
        {
          type: "example",
          de: "Ich stehe um sieben Uhr auf und frühstücke. Ich möchte am Samstag meine Freundin besuchen.",
          en: "I get up at seven and have breakfast. I would like to visit my friend on Saturday.",
        },
        {
          type: "tip",
          text: "Build your own sentences by choosing a subject, a verb, and an object: Ich + kaufe + einen Apfel. Then add a time: Ich kaufe heute einen Apfel. Then move the time to the front: Heute kaufe ich einen Apfel. One pattern, many sentences.",
        },
      ],
    },
    {
      heading: "Alltagsausdrücke: Hunger, Es geht, Es gibt",
      blocks: [
        {
          type: "paragraph",
          text: "Some everyday expressions do not translate word for word. Learn them as fixed chunks. Ich habe Hunger literally means I have hunger, but it means I am hungry. Mir geht es gut literally means to me goes it well, but it means I am fine. Es gibt means there is or there are. These phrases are used constantly in Germany.",
        },
        {
          type: "table",
          caption: "Everyday expressions",
          head: ["German", "English", "Literal idea"],
          rows: [
            ["Ich habe Hunger.", "I am hungry.", "I have hunger."],
            ["Ich habe Durst.", "I am thirsty.", "I have thirst."],
            ["Ich habe Zeit.", "I have time.", "I have time."],
            ["Mir geht es gut.", "I am fine.", "To me it goes well."],
            ["Wie geht es dir?", "How are you? (informal)", "How goes it to you?"],
            ["Wie geht es Ihnen?", "How are you? (formal)", "How goes it to you?"],
            ["Es gibt einen Supermarkt hier.", "There is a supermarket here.", "It gives a supermarket here."],
            ["Es gibt Milch und Brot.", "There is milk and bread.", "It gives milk and bread."],
            ["Ich bin müde.", "I am tired.", "I am tired."],
            ["Ich bin hungrig.", "I am hungry.", "I am hungry."],
          ],
        },
        {
          type: "example",
          de: "Mir geht es gut, danke. Ich habe Hunger. Es gibt einen Supermarkt in der Nähe. Wie geht es Ihnen?",
          en: "I am fine, thanks. I am hungry. There is a supermarket nearby. How are you? (formal)",
        },
        {
          type: "tip",
          text: "Use mir in Mir geht es gut, not ich. The question uses dir for a friend and Ihnen for a stranger: Wie geht es dir? Wie geht es Ihnen? Answer with the matching pronoun: Mir geht es gut. Und dir? Ihnen?",
        },
      ],
    },
    {
      heading: "Die häufigsten Fehler",
      blocks: [
        {
          type: "table",
          caption: "Common mistakes and corrections",
          head: ["Mistake", "Correction", "Why"],
          rows: [
            ["Ich habe ein buch.", "Ich habe ein Buch.", "All nouns are capitalized."],
            ["Die Mann ist nett.", "Der Mann ist nett.", "Mann is masculine: der Mann."],
            ["Ich kaufe ein Apfel.", "Ich kaufe einen Apfel.", "Apfel is masculine accusative: einen."],
            ["Ich helfe dich.", "Ich helfe dir.", "helfen takes the dative: dir."],
            ["Ich bin Hunger.", "Ich habe Hunger.", "German says Ich habe Hunger."],
            ["Heute ich lerne Deutsch.", "Heute lerne ich Deutsch.", "The verb stays in position 2."],
            ["Ich kann sprechen Deutsch.", "Ich kann Deutsch sprechen.", "The infinitive goes to the end."],
            ["Ich stehe auf um sieben.", "Ich stehe um sieben auf.", "The separable prefix goes to the end."],
            ["Du fahrst nach Berlin.", "Du fährst nach Berlin.", "fahren changes a to ä in the du-form."],
            ["Wir ist müde.", "Wir sind müde.", "With wir, sein becomes sind."],
            ["Das ist der Buch.", "Das ist das Buch.", "Buch is neuter: das Buch."],
            ["Ich habe keine Hund.", "Ich habe keinen Hund.", "Hund is masculine accusative: keinen."],
          ],
        },
        {
          type: "tip",
          text: "When you make a mistake, ask which rule was broken: gender, article, case, verb ending, vowel change, separable prefix, or word order. One clear question fixes more than ten quick corrections.",
        },
      ],
    },
    {
      heading: "Schnelle Wiederholung: das Wichtigste auf einen Blick",
      blocks: [
        {
          type: "table",
          caption: "Articles in the four cases",
          head: ["Case", "der", "die", "das", "Plural"],
          rows: [
            ["Nominativ", "der", "die", "das", "die"],
            ["Akkusativ", "den", "die", "das", "die"],
            ["Dativ", "dem", "der", "dem", "den (+n)"],
            ["Genitiv", "des (+s/-es)", "der", "des (+s/-es)", "der"],
          ],
        },
        {
          type: "table",
          caption: "Verb endings in the present tense",
          head: ["Person", "Regular verb", "Example"],
          rows: [
            ["ich", "-e", "lerne"],
            ["du", "-st", "lernst"],
            ["er / sie / es", "-t", "lernt"],
            ["wir", "-en", "lernen"],
            ["ihr", "-t", "lernt"],
            ["sie / Sie", "-en", "lernen"],
          ],
        },
        {
          type: "table",
          caption: "Five questions to ask about every sentence",
          head: ["Question", "What it helps you find", "Example"],
          rows: [
            ["Where is the conjugated verb?", "Position 2 or position 1 for questions", "Heute lerne ich Deutsch."],
            ["Who or what is the subject?", "Nominative", "Ich"],
            ["Is there an object?", "Accusative or dative", "einen Apfel, dem Kind"],
            ["Is there a second verb or prefix?", "Infinitive, participle, or prefix at the end", "kann ... lernen, stehe ... auf"],
            ["Is there a time or place first?", "Inversion of subject and verb", "Heute ... ich."],
          ],
        },
        {
          type: "tip",
          text: "Your goal is not to memorize tables for their own sake. The goal is to look at a real sentence, find the verb, identify the case, and understand who does what. Use the tables as tools, then build your own sentences every day.",
        },
      ],
    },
  ],
  vocab: [
    { id: "das-nomen", de: "das Nomen", en: "the noun", part: "noun n.", plural: "die Nomen", audio: true },
    { id: "das-substantiv", de: "das Substantiv", en: "the substantive, the noun", part: "noun n.", plural: "die Substantive", audio: true },
    { id: "das-verb", de: "das Verb", en: "the verb", part: "noun n.", plural: "die Verben", audio: true },
    { id: "die-grossschreibung", de: "die Großschreibung", en: "capitalization", part: "noun f.", audio: true },
    { id: "das-genus", de: "das Genus", en: "the grammatical gender", part: "noun n.", plural: "die Genera", audio: true },
    { id: "der-artikel", de: "der Artikel", en: "the article", part: "noun m.", plural: "die Artikel", audio: true },
    { id: "der-bestimmte-artikel", de: "der bestimmte Artikel", en: "the definite article", part: "noun m.", plural: "die bestimmten Artikel", audio: true },
    { id: "der-unbestimmte-artikel", de: "der unbestimmte Artikel", en: "the indefinite article", part: "noun m.", plural: "die unbestimmten Artikel", audio: true },
    { id: "der-plural", de: "der Plural", en: "the plural", part: "noun m.", plural: "die Plurale", audio: true },
    { id: "der-singular", de: "der Singular", en: "the singular", part: "noun m.", plural: "die Singulare", audio: true },
    { id: "der-umlaut", de: "der Umlaut", en: "the umlaut", part: "noun m.", plural: "die Umlaute", audio: true },
    { id: "der-kasus", de: "der Kasus", en: "the case", part: "noun m.", plural: "die Kasus", audio: true },
    { id: "der-nominativ", de: "der Nominativ", en: "the nominative", part: "noun m.", plural: "die Nominative", audio: true },
    { id: "der-akkusativ", de: "der Akkusativ", en: "the accusative", part: "noun m.", plural: "die Akkusative", audio: true },
    { id: "der-dativ", de: "der Dativ", en: "the dative", part: "noun m.", plural: "die Dative", audio: true },
    { id: "der-genitiv", de: "der Genitiv", en: "the genitive", part: "noun m.", plural: "die Genitive", audio: true },
    { id: "der-stamm", de: "der Stamm", en: "the stem", part: "noun m.", plural: "die Stämme", audio: true },
    { id: "der-infinitiv", de: "der Infinitiv", en: "the infinitive", part: "noun m.", plural: "die Infinitive", audio: true },
    { id: "die-endung", de: "die Endung", en: "the ending", part: "noun f.", plural: "die Endungen", audio: true },
    { id: "die-konjugation", de: "die Konjugation", en: "the conjugation", part: "noun f.", plural: "die Konjugationen", audio: true },
    { id: "das-personalpronomen", de: "das Personalpronomen", en: "the personal pronoun", part: "noun n.", plural: "die Personalpronomen", audio: true },
    { id: "das-hilfsverb", de: "das Hilfsverb", en: "the auxiliary verb", part: "noun n.", plural: "die Hilfsverben", audio: true },
    { id: "das-modalverb", de: "das Modalverb", en: "the modal verb", part: "noun n.", plural: "die Modalverben", audio: true },
    { id: "das-trennbare-verb", de: "das trennbare Verb", en: "the separable verb", part: "noun n.", plural: "die trennbaren Verben", audio: true },
    { id: "die-satzklammer", de: "die Satzklammer", en: "the sentence bracket", part: "noun f.", plural: "die Satzklammern", audio: true },
    { id: "die-wortstellung", de: "die Wortstellung", en: "the word order", part: "noun f.", audio: true },
    { id: "der-imperativ", de: "der Imperativ", en: "the imperative", part: "noun m.", plural: "die Imperative", audio: true },
    { id: "konjugieren", de: "konjugieren", en: "to conjugate", part: "verb", audio: true },
    { id: "regelmaessig", de: "regelmäßig", en: "regular", part: "adjective", audio: true },
    { id: "unregelmaessig", de: "unregelmäßig", en: "irregular", part: "adjective", audio: true },
    { id: "stark", de: "stark", en: "strong (verb)", part: "adjective", audio: true },
    { id: "trennbar", de: "trennbar", en: "separable", part: "adjective", audio: true },
    { id: "die-mutter", de: "die Mutter", en: "the mother", part: "noun f.", plural: "die Mütter", audio: true },
    { id: "der-vater", de: "der Vater", en: "the father", part: "noun m.", plural: "die Väter", audio: true },
    { id: "das-kind", de: "das Kind", en: "the child", part: "noun n.", plural: "die Kinder", audio: true },
    { id: "der-tisch", de: "der Tisch", en: "the table", part: "noun m.", plural: "die Tische", audio: true },
    { id: "die-frau", de: "die Frau", en: "the woman", part: "noun f.", plural: "die Frauen", audio: true },
    { id: "das-buch", de: "das Buch", en: "the book", part: "noun n.", plural: "die Bücher", audio: true },
    { id: "das-wasser", de: "das Wasser", en: "the water", part: "noun n.", plural: "die Wasser", audio: true },
    { id: "der-apfel", de: "der Apfel", en: "the apple", part: "noun m.", plural: "die Äpfel", audio: true },
    { id: "die-wohnung", de: "die Wohnung", en: "the apartment", part: "noun f.", plural: "die Wohnungen", audio: true },
  ],
  exercises: [
    mc("nu01", "Übung 1: Nomen erkennen", "Welches Wort ist ein Nomen?", "Welches Wort ist ein Nomen?", ["das Buch", "lesen", "schnell"], 0, "EN: das Buch names a thing and begins with a capital letter. DE: das Buch ist ein Nomen und wird großgeschrieben."),
    mc("nu02", "Übung 2: Großschreibung", "Welcher Satz ist richtig?", "Wählen Sie den korrekt geschriebenen Satz.", ["Meine mutter ist nett.", "Meine Mutter ist nett.", "meine Mutter ist nett."], 1, "EN: Mutter is a noun and must be capitalized; the sentence begins with a capital letter. DE: Mutter ist ein Nomen und wird großgeschrieben; der Satz beginnt ebenfalls groß."),
    mc("nu03", "Übung 3: Nomen oder Verb?", "Welches Wort ist ein Verb?", "Welches Wort ist ein Verb?", ["die Schule", "trinken", "der Hund"], 1, "EN: trinken is an action word, so it is a verb. DE: trinken ist ein Tätigkeitswort, also ein Verb."),
    mc("nu04", "Übung 4: der, die oder das?", "Wählen Sie den richtigen Artikel.", "___ Tisch", ["der", "die", "das"], 0, "EN: Tisch is masculine: der Tisch. DE: Tisch ist maskulin: der Tisch."),
    mc("nu05", "Übung 5: der, die oder das?", "Wählen Sie den richtigen Artikel.", "___ Wohnung", ["der", "die", "das"], 1, "EN: Nouns ending in -ung are usually feminine: die Wohnung. DE: Nomen auf -ung sind meistens feminin: die Wohnung."),
    mc("nu06", "Übung 6: der, die oder das?", "Wählen Sie den richtigen Artikel.", "___ Buch", ["der", "die", "das"], 2, "EN: Buch is neuter: das Buch; plural die Bücher. DE: Buch ist neutrum: das Buch; Plural die Bücher."),
    mc("nu07", "Übung 7: Endungen als Hinweis", "Welche Endung zeigt meistens feminin?", "Welche Endung ist ein Hinweis auf die?", ["-chen", "-ung", "-ment"], 1, "EN: -ung is a strong feminine clue: die Wohnung, die Zeitung. DE: -ung ist ein starkes feminines Signal: die Wohnung, die Zeitung."),
    mc("nu08", "Übung 8: Artikel", "Welcher Satz ist richtig?", "Wählen Sie den Satz mit dem richtigen Artikel.", ["Das ist ein Frau.", "Das ist eine Frau.", "Das ist eine Mann."], 1, "EN: Frau is feminine and takes eine. DE: Frau ist feminin und bekommt eine."),
    mc("nu09", "Übung 9: Negation", "Wählen Sie die richtige Negation.", "Ich habe ___ Hund.", ["kein", "keine", "keinen"], 2, "EN: Hund is masculine and the object is accusative, so keinen. DE: Hund ist maskulin und steht im Akkusativ, deshalb keinen."),
    mc("nu10", "Übung 10: kein oder nicht?", "Wählen Sie die richtige Negation.", "Ich arbeite ___.", ["kein", "nicht", "keine"], 1, "EN: nicht negates the verb arbeiten. DE: nicht verneint das Verb arbeiten."),
    fill1("nu11", "Übung 11: Plural mit -e", "Bilden Sie den Plural.", "der Tisch -> die ___", "Tische", "EN: der Tisch becomes die Tische. DE: der Tisch wird zu die Tische.", "+ -e", "the table -> the tables"),
    fill1("nu12", "Übung 12: Plural mit -er und Umlaut", "Bilden Sie den Plural.", "das Buch -> die ___", "Bücher", "EN: das Buch becomes die Bücher, with an umlaut and -er. DE: das Buch wird zu die Bücher, mit Umlaut und -er.", "-er + Umlaut", "the book -> the books"),
    fill1("nu13", "Übung 13: Plural mit -n", "Bilden Sie den Plural.", "die Frau -> die ___", "Frauen", "EN: die Frau becomes die Frauen with -n. DE: die Frau wird zu die Frauen mit -n.", "+ -n", "the woman -> the women"),
    fill1("nu14", "Übung 14: Plural mit -s", "Bilden Sie den Plural.", "das Auto -> die ___", "Autos", "EN: das Auto becomes die Autos with -s. DE: das Auto wird zu die Autos mit -s.", "+ -s", "the car -> the cars"),
    {
      ...match("nu15", "Übung 15: Pluralpaare", "Verbinden Sie Singular und Plural.", [["der Apfel", "die Äpfel"], ["die Mutter", "die Mütter"], ["das Kind", "die Kinder"], ["die Wohnung", "die Wohnungen"], ["das Hotel", "die Hotels"]]),
      explainEn: "Match each singular with its plural by the ending and any umlaut: der Apfel becomes die Äpfel, die Mutter becomes die Mütter, das Kind becomes die Kinder, die Wohnung becomes die Wohnungen, and das Hotel becomes die Hotels.",
      explainDe: "Ordnen Sie Singular und Plural nach Endung und Umlaut zu: der Apfel wird zu die Äpfel, die Mutter zu die Mütter, das Kind zu die Kinder, die Wohnung zu die Wohnungen und das Hotel zu die Hotels.",
    },
    mc("nu16", "Übung 16: Verb und Subjekt", "Wählen Sie die richtige Verbform.", "Die Kinder ___ Fußball.", ["spielt", "spielen", "spielst"], 1, "EN: Die Kinder is plural, so the verb is spielen. DE: Die Kinder ist Plural, deshalb heißt das Verb spielen."),
    mc("nu17", "Übung 17: Nominativ", "Welches Wort ist das Subjekt?", "Der Hund bellt. Welches Wort ist das Subjekt?", ["Der Hund", "bellt", "keins"], 0, "EN: Der Hund answers Wer bellt? and is the nominative subject. DE: Der Hund antwortet auf Wer bellt? und ist das Nominativsubjekt."),
    mc("nu18", "Übung 18: Akkusativ", "Wählen Sie den richtigen Artikel.", "Ich kaufe ___ Apfel.", ["ein", "einen", "einem"], 1, "EN: Apfel is masculine and the direct object is accusative: einen Apfel. DE: Apfel ist maskulin und das direkte Objekt steht im Akkusativ: einen Apfel."),
    mc("nu19", "Übung 19: Dativ", "Wählen Sie den richtigen Artikel.", "Ich helfe ___ Mann.", ["den", "dem", "der"], 1, "EN: helfen takes the dative, and Mann is masculine: dem Mann. DE: helfen verlangt den Dativ, und Mann ist maskulin: dem Mann."),
    mc("nu20", "Übung 20: Genitiv erkennen", "Welche Form ist Genitiv?", "Welche Form bedeutet 'the child's room'?", ["das Zimmer das Kind", "das Zimmer des Kindes", "das Zimmer dem Kind"], 1, "EN: The genitive of das Kind is des Kindes: das Zimmer des Kindes. DE: Der Genitiv von das Kind ist des Kindes: das Zimmer des Kindes."),
    fill1("nu21", "Übung 21: Akkusativ", "Ergänzen Sie den Artikel.", "Sie liest ___ Buch.", "das", "EN: Buch is neuter; the accusative neuter article is das. DE: Buch ist neutrum; der Akkusativartikel im Neutrum ist das.", "Buch, neuter", "She reads the book."),
    fill1("nu22", "Übung 22: Dativ", "Ergänzen Sie den Artikel.", "Ich spiele mit ___ Kind.", "dem", "EN: mit takes the dative; das Kind becomes dem Kind. DE: mit verlangt den Dativ; das Kind wird zu dem Kind.", "mit + Dativ", "I play with the child."),
    fill1("nu23", "Übung 23: Dativ Plural", "Ergänzen Sie das Nomen im Dativ Plural.", "Ich helfe den ___ (Kinder).", "Kindern", "EN: In the dative plural, add -n to the noun: den Kindern. DE: Im Dativ Plural bekommt das Nomen ein -n: den Kindern.", "die Kinder", "I help the children."),
    mc("nu24", "Übung 24: Infinitiv und Stamm", "Was ist der Stamm von 'machen'?", "Welcher Teil bleibt nach dem Entfernen von -en?", ["mach-", "machen-", "ma-"], 0, "EN: machen minus -en leaves the stem mach-. DE: machen ohne -en ergibt den Stamm mach-."),
    {
      ...match("nu25", "Übung 25: Personalpronomen", "Verbinden Sie das Pronomen mit der Bedeutung.", [["ich", "I"], ["du", "you (informal singular)"], ["er", "he"], ["sie", "she"], ["wir", "we"], ["ihr", "you (informal plural)"], ["Sie", "you (formal)"]]),
      explainEn: "English has one word for you, but German has three: du for one person you know well, ihr for several people you know well, and Sie for formal situations with one or more people.",
      explainDe: "Englisch hat ein Wort für you, Deutsch hat drei: du für eine bekannte Person, ihr für mehrere bekannte Personen und Sie für formelle Situationen mit einer oder mehreren Personen.",
    },
    mc("nu26", "Übung 26: du, ihr oder Sie?", "Welche Anrede ist informell für mehrere Personen?", "Sie sprechen mit zwei Freunden. Welches Pronomen passt?", ["du", "ihr", "Sie"], 1, "EN: ihr is the informal plural you for several people you know. DE: ihr ist die informelle Mehrzahl für mehrere bekannte Personen."),
    fill1("nu27", "Übung 27: lernen", "Ergänzen Sie die Verbform.", "Ich ___ Deutsch.", "lerne", "EN: The ich-form of lernen ends in -e: ich lerne. DE: Die ich-Form von lernen endet auf -e: ich lerne.", "lernen, ich", "I am learning German."),
    fill1("nu28", "Übung 28: arbeiten", "Ergänzen Sie die Verbform.", "Du ___ im Büro.", "arbeitest", "EN: arbeiten adds an extra e before -st: du arbeitest. DE: arbeiten bekommt vor -st ein zusätzliches e: du arbeitest.", "arbeiten, du", "You work in the office."),
    fill1("nu29", "Übung 29: wohnen", "Ergänzen Sie die Verbform.", "Er ___ in Berlin.", "wohnt", "EN: The er-form of wohnen ends in -t: er wohnt. DE: Die er-Form von wohnen endet auf -t: er wohnt.", "wohnen, er", "He lives in Berlin."),
    mc("nu30", "Übung 30: sein", "Wählen Sie die richtige Form.", "Ich ___ müde.", ["bin", "bist", "ist"], 0, "EN: sein with ich is bin: Ich bin müde. DE: sein bei ich ist bin: Ich bin müde."),
    mc("nu31", "Übung 31: haben", "Wählen Sie die richtige Form.", "Wir ___ Zeit.", ["habt", "haben", "hast"], 1, "EN: haben with wir is haben: Wir haben Zeit. DE: haben bei wir ist haben: Wir haben Zeit."),
    mc("nu32", "Übung 32: starkes Verb fahren", "Wählen Sie die du-Form.", "fahr___ (du)", ["fährst", "fahrst", "fahrt"], 0, "EN: fahren changes a to ä in the du-form: du fährst. DE: fahren ändert a zu ä in der du-Form: du fährst."),
    mc("nu33", "Übung 33: starkes Verb sprechen", "Wählen Sie die er-Form.", "sprechen (er): ___", ["spricht", "sprichst", "sprecht"], 0, "EN: sprechen changes e to i in the er-form: er spricht. DE: sprechen ändert e zu i in der er-Form: er spricht."),
    fill1("nu34", "Übung 34: starkes Verb essen", "Ergänzen Sie die Verbform.", "Sie ___ einen Apfel.", "isst", "EN: essen changes to isst in the er/sie/es form. DE: essen wird in der er/sie/es-Form zu isst.", "essen, sie", "She is eating an apple."),
    mc("nu35", "Übung 35: können", "Was bedeutet können?", "können", ["must", "can, to be able to", "would like"], 1, "EN: können means can or to be able to. DE: können bedeutet können oder imstande sein."),
    fill1("nu36", "Übung 36: müssen", "Ergänzen Sie die Modalform.", "Ich ___ heute lernen.", "muss", "EN: müssen with ich is muss; the infinitive lernen stays at the end. DE: müssen bei ich ist muss; der Infinitiv lernen steht am Ende.", "müssen, ich", "I have to study today."),
    mc("nu37", "Übung 37: dürfen", "Wählen Sie die höfliche Frage.", "___ ich bitte hereinkommen?", ["Darf", "Darfst", "Dürfen"], 0, "EN: dürfen with ich is darf: Darf ich ...? means May I ...? DE: dürfen bei ich ist darf: Darf ich ...? bedeutet May I ...?"),
    mc("nu38", "Übung 38: sollen", "Wählen Sie die richtige Form.", "Du ___ mehr schlafen.", ["sollst", "soll", "sollen"], 0, "EN: sollen with du is sollst: Du sollst mehr schlafen. DE: sollen bei du ist sollst: Du sollst mehr schlafen."),
    mc("nu39", "Übung 39: wollen", "Wählen Sie die richtige Form.", "Wir ___ nach Berlin fahren.", ["wollt", "wollen", "will"], 1, "EN: wollen with wir is wollen. DE: wollen bei wir ist wollen."),
    mc("nu40", "Übung 40: möchten", "Welche Form ist höflich?", "Ich ___ einen Kaffee trinken.", ["will", "möchte", "musst"], 1, "EN: möchten is the polite form for I would like to. DE: möchten ist die höfliche Form für ich möchte."),
    mc("nu41", "Übung 41: Akkusativverb", "Welches Verb nimmt den Akkusativ?", "Welches Verb passt zum Satz Ich ___ den Apfel?", ["helfe", "kaufe", "danke"], 1, "EN: kaufen takes the accusative: Ich kaufe den Apfel. DE: kaufen verlangt den Akkusativ: Ich kaufe den Apfel."),
    mc("nu42", "Übung 42: Dativverb", "Welches Verb nimmt den Dativ?", "Ich ___ meiner Mutter.", ["sehe", "helfe", "kaufe"], 1, "EN: helfen takes the dative: Ich helfe meiner Mutter. DE: helfen verlangt den Dativ: Ich helfe meiner Mutter."),
    fill1("nu43", "Übung 43: gefallen", "Ergänzen Sie das Dativpronomen.", "Das Buch gefällt ___ (ich).", "mir", "EN: gefallen takes the dative; ich becomes mir. DE: gefallen verlangt den Dativ; ich wird zu mir.", "gefallen + Dativ", "I like the book."),
    mc("nu44", "Übung 44: zwei Objekte", "Welche Satzstellung ist richtig?", "Wählen Sie den richtigen Satz.", ["Ich gebe einen Apfel dem Kind.", "Ich gebe dem Kind einen Apfel.", "Ich gebe dem Kind ein Apfel."], 1, "EN: The dative person comes before the accusative thing, and Apfel is masculine: dem Kind einen Apfel. DE: Die Dativperson steht vor der Akkusativsache, und Apfel ist maskulin: dem Kind einen Apfel."),
    wo("nu45", "Übung 45: trennbares Verb", "Bauen Sie den Satz.", ["Ich", "rufe", "dich", "heute", "an."], "EN: The separable prefix an goes to the end: Ich rufe dich heute an. DE: Die Vorsilbe an steht am Ende: Ich rufe dich heute an.", "I am calling you today."),
    wo("nu46", "Übung 46: Modalverb und trennbares Verb", "Bauen Sie den Satz.", ["Ich", "muss", "morgen", "früh", "aufstehen."], "EN: The modal muss is in position 2 and the infinitive aufstehen is at the end. DE: Das Modalverb muss steht an Position 2 und der Infinitiv aufstehen am Ende.", "I have to get up early tomorrow."),
    wo("nu47", "Übung 47: Inversion", "Bauen Sie den Satz.", ["Heute", "lerne", "ich", "Deutsch."], "EN: The time expression Heute is in position 1, so the verb comes next and the subject follows it. DE: Die Zeitangabe Heute steht an Position 1, deshalb folgt das Verb und danach das Subjekt.", "Today I am learning German."),
    wo("nu48", "Übung 48: W-Frage", "Bauen Sie die Frage.", ["Wo", "wohnst", "du?"], "EN: A W-question begins with the question word, then the verb, then the subject. DE: Eine W-Frage beginnt mit dem Fragewort, dann folgt das Verb und danach das Subjekt.", "Where do you live?"),
    listen("nu49", "Übung 49: Hören: Artikel", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Die Frau trinkt einen Kaffee.", ["The woman is drinking a coffee.", "The man is drinking a coffee.", "The woman is buying a coffee."], 0, "EN: Die Frau means the woman; trinkt means drinks; einen Kaffee means a coffee. DE: Die Frau bedeutet the woman; trinkt heißt drinks; einen Kaffee heißt a coffee."),
    listen("nu50", "Übung 50: Hören: Verbform", "Hören Sie den Satz und wählen Sie die richtige Verbform.", "Die Kinder spielen im Garten.", ["spielen", "spielt", "spielst"], 0, "EN: With plural Die Kinder, the verb ends in -en: spielen. DE: Bei plural Die Kinder endet das Verb auf -en: spielen."),
    {
      ...match("nu51", "Übung 51: Alltagsausdrücke", "Verbinden Sie den Ausdruck mit der Bedeutung.", [["Ich habe Hunger.", "I am hungry."], ["Ich habe Durst.", "I am thirsty."], ["Mir geht es gut.", "I am fine."], ["Es gibt einen Supermarkt.", "There is a supermarket."], ["Wie geht es Ihnen?", "How are you? (formal)"]]),
      explainEn: "These are fixed expressions. Ich habe Hunger means I am hungry, Mir geht es gut means I am fine, Es gibt means there is or there are, and Wie geht es Ihnen? is the formal way to ask how someone is.",
      explainDe: "Das sind feste Ausdrücke. Ich habe Hunger bedeutet I am hungry, Mir geht es gut bedeutet I am fine, Es gibt bedeutet there is oder there are, und Wie geht es Ihnen? ist die formelle Frage nach dem Befinden.",
    },
    {
      ...write("nu52", "Übung 52: Über deine Familie schreiben", "Schreiben Sie fünf Sätze über Ihre Familie oder Ihre Wohnung. Benutzen Sie mindestens drei verschiedene Nomen mit Artikel und drei verschiedene Verben.", "Beschreiben Sie Ihre Familie oder Ihre Wohnung in fünf Sätzen.", ["Nennen Sie mindestens drei Nomen mit Artikel.", "Benutzen Sie mindestens drei verschiedene Verben.", "Achten Sie auf Großschreibung und die Verbposition."], "Meine Mutter heißt Maria. Sie wohnt in Berlin. Mein Vater arbeitet in einer Schule. Wir haben eine kleine Wohnung. Die Wohnung ist hell und schön.", "circa 45 Wörter"),
      explainEn: "Check your text against the model: every noun needs a capital letter, every article must match the noun's gender and case, and the conjugated verb belongs in position 2. Read your sentences aloud to hear whether each verb agrees with its subject.",
      explainDe: "Prüfen Sie Ihren Text mit dem Muster: Jedes Nomen wird großgeschrieben, jeder Artikel passt zu Genus und Kasus, und das konjugierte Verb steht an Position 2. Lesen Sie laut, ob das Verb zum Subjekt passt.",
    },
    {
      ...write("nu53", "Übung 53: Dein Alltag", "Schreiben Sie fünf Sätze über Ihren Tag. Benutzen Sie ein trennbares Verb, ein Modalverb und eine Zeitangabe am Satzanfang.", "Beschreiben Sie Ihren Alltag in fünf Sätzen.", ["Ein trennbares Verb im Satz.", "Ein Modalverb mit Infinitiv am Ende.", "Ein Satz beginnt mit einer Zeitangabe."], "Ich stehe um sieben Uhr auf. Ich muss früh zur Arbeit gehen. Heute lerne ich Deutsch. Am Abend kaufe ich im Supermarkt ein. Ich möchte um zehn Uhr schlafen.", "circa 45 Wörter"),
      explainEn: "Look for three things: the separable prefix at the end of its clause (stehe ... auf, kaufe ... ein), the infinitive at the end after a modal verb (muss ... gehen, möchte ... schlafen), and time-first sentences where the verb comes before the subject (Heute lerne ich, Am Abend kaufe ich).",
      explainDe: "Achten Sie auf drei Dinge: die trennbare Vorsilbe am Satzende (stehe ... auf, kaufe ... ein), den Infinitiv am Ende nach dem Modalverb (muss ... gehen, möchte ... schlafen) und Sätze mit Zeitangabe am Anfang, in denen das Verb vor dem Subjekt steht (Heute lerne ich, Am Abend kaufe ich).",
    },
    cards("nu54", "Übung 54: Karteikarten", "Sagen Sie die Form laut, dann drehen Sie die Karte um.", [{ front: "der Tisch", back: "die Tische" }, { front: "das Buch", back: "die Bücher" }, { front: "die Frau", back: "die Frauen" }, { front: "der Mann", back: "den Mann / dem Mann" }, { front: "ich lerne", back: "I learn" }, { front: "du arbeitest", back: "you work" }, { front: "er spricht", back: "he speaks" }, { front: "ich kann", back: "I can" }, { front: "ich muss", back: "I have to" }, { front: "ich möchte", back: "I would like to" }, { front: "Ich stehe auf.", back: "I get up." }, { front: "Ich rufe dich an.", back: "I am calling you." }]),
    mc("nu55", "Geschlechts-Spiel 1", "Wählen Sie den richtigen Artikel.", "___ Katze", ["der", "die", "das"], 1, "EN: Katze is feminine: die Katze. DE: Katze ist feminin: die Katze."),
    mc("nu56", "Geschlechts-Spiel 2", "Wählen Sie den richtigen Artikel.", "___ Haus", ["der", "die", "das"], 2, "EN: Haus is neuter: das Haus. DE: Haus ist neutrum: das Haus."),
    mc("nu57", "Geschlechts-Spiel 3", "Wählen Sie den richtigen Artikel.", "___ Hund", ["der", "die", "das"], 0, "EN: Hund is masculine: der Hund. DE: Hund ist maskulin: der Hund."),
    mc("nu58", "Geschlechts-Spiel 4", "Wählen Sie den richtigen Artikel.", "___ Schule", ["der", "die", "das"], 1, "EN: Schule is feminine: die Schule. DE: Schule ist feminin: die Schule."),
    mc("nu59", "Geschlechts-Spiel 5", "Wählen Sie den richtigen Artikel.", "___ Wasser", ["der", "die", "das"], 2, "EN: Wasser is neuter: das Wasser. DE: Wasser ist neutrum: das Wasser."),
    mc("nu60", "Geschlechts-Spiel 6", "Wählen Sie den richtigen Artikel.", "___ Lehrer", ["der", "die", "das"], 0, "EN: Lehrer is masculine: der Lehrer. DE: Lehrer ist maskulin: der Lehrer."),
    mc("nu61", "Geschlechts-Spiel 7", "Wählen Sie den richtigen Artikel.", "___ Mädchen", ["der", "die", "das"], 2, "EN: Nouns ending in -chen are neuter: das Mädchen. DE: Nomen auf -chen sind neutrum: das Mädchen."),
    mc("nu62", "Geschlechts-Spiel 8", "Wählen Sie den richtigen Artikel.", "___ Zeitung", ["der", "die", "das"], 1, "EN: Zeitung ends in -ung, so it is feminine: die Zeitung. DE: Zeitung endet auf -ung und ist deshalb feminin: die Zeitung."),
    fill1("nu63", "Konjugations-Training 1", "Ergänzen Sie die Verbform.", "Du ___ Deutsch. (lernen)", "lernst", "EN: The du-form ends in -st: du lernst. DE: Die du-Form endet auf -st: du lernst.", "lernen, du", "You are learning German."),
    fill1("nu64", "Konjugations-Training 2", "Ergänzen Sie die Verbform.", "Wir ___ in Berlin. (wohnen)", "wohnen", "EN: The wir-form keeps the infinitive ending -en: wir wohnen. DE: Die wir-Form behält die Endung -en: wir wohnen.", "wohnen, wir", "We live in Berlin."),
    fill1("nu65", "Konjugations-Training 3", "Ergänzen Sie die Verbform.", "Ihr ___ Fußball. (spielen)", "spielt", "EN: The ihr-form ends in -t: ihr spielt. DE: Die ihr-Form endet auf -t: ihr spielt.", "spielen, ihr", "You (plural) play football."),
    fill1("nu66", "Konjugations-Training 4", "Ergänzen Sie die Verbform.", "Er ___ im Büro. (arbeiten)", "arbeitet", "EN: arbeiten adds an extra e before -t: er arbeitet. DE: arbeiten bekommt vor -t ein zusätzliches e: er arbeitet.", "arbeiten, er", "He works in the office."),
    fill1("nu67", "Konjugations-Training 5", "Ergänzen Sie die Verbform.", "Du ___ einen Apfel. (kaufen)", "kaufst", "EN: The du-form of kaufen is kaufst. DE: Die du-Form von kaufen ist kaufst.", "kaufen, du", "You are buying an apple."),
    fill1("nu68", "Konjugations-Training 6", "Ergänzen Sie die Verbform.", "Sie ___ einen Kaffee. (trinken, she)", "trinkt", "EN: For sie (she), trinken becomes trinkt. DE: Bei sie wird trinken zu trinkt.", "trinken, sie", "She is drinking a coffee."),
    mc("nu69", "Abschlusstest 1: Großschreibung", "Welcher Satz ist richtig?", "Wählen Sie den korrekten Satz.", ["Die kinder spielen im garten.", "Die Kinder spielen im Garten.", "die Kinder spielen im Garten."], 1, "EN: Every noun is capitalized, and the sentence begins with a capital letter. DE: Jedes Nomen wird großgeschrieben, und der Satz beginnt groß."),
    mc("nu70", "Abschlusstest 2: Artikel", "Wählen Sie den richtigen Artikel.", "Ich habe ___ Schwester.", ["ein", "eine", "einen"], 1, "EN: Schwester is feminine and the object is accusative: eine Schwester. DE: Schwester ist feminin und das Objekt steht im Akkusativ: eine Schwester."),
    mc("nu71", "Abschlusstest 3: Dativ", "Wählen Sie den richtigen Artikel.", "Ich danke ___ Lehrer.", ["den", "dem", "der"], 1, "EN: danken takes the dative, and Lehrer is masculine: dem Lehrer. DE: danken verlangt den Dativ, und Lehrer ist maskulin: dem Lehrer."),
    fill1("nu72", "Abschlusstest 4: Plural", "Bilden Sie den Plural.", "die Stadt -> die ___", "Städte", "EN: die Stadt becomes die Städte, with an umlaut and -e. DE: die Stadt wird zu die Städte, mit Umlaut und -e.", "Stadt, plural", "the city -> the cities"),
    fill1("nu73", "Abschlusstest 5: starkes Verb", "Ergänzen Sie die du-Form.", "Du ___ nach Berlin. (fahren)", "fährst", "EN: fahren changes a to ä with du: du fährst. DE: fahren ändert a zu ä bei du: du fährst.", "fahren, du", "You are driving to Berlin."),
    fill1("nu74", "Abschlusstest 6: Modalverb", "Ergänzen Sie das Modalverb.", "Wir ___ heute lernen. (müssen)", "müssen", "EN: wir müssen; the infinitive lernen stays at the end. DE: wir müssen; der Infinitiv lernen steht am Ende.", "müssen, wir", "We have to study today."),
    wo("nu75", "Abschlusstest 7: Satzklammer", "Bauen Sie den Satz.", ["Ich", "möchte", "morgen", "früh", "aufstehen."], "EN: möchte is in position 2 and the infinitive aufstehen is at the end. DE: möchte steht an Position 2 und der Infinitiv aufstehen am Ende.", "I would like to get up early tomorrow."),
    listen("nu76", "Abschlusstest 8: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Der Mann kauft einen Apfel.", ["The man is buying an apple.", "The woman is buying an apple.", "The man is eating an apple."], 0, "EN: Der Mann means the man; kauft means buys; einen Apfel means an apple. DE: Der Mann heißt the man; kauft heißt buys; einen Apfel heißt an apple."),
    {
      ...write("nu77", "Abschlusstest 9: Schreiben", "Schreiben Sie fünf Sätze über eine Person in Ihrer Familie. Benutzen Sie mindestens zwei Nomen mit Artikel, zwei Verben, ein Modalverb und einen Satz mit einer Zeitangabe am Anfang.", "Beschreiben Sie eine Person in Ihrer Familie in fünf Sätzen.", ["Mindestens zwei Nomen mit Artikel.", "Mindestens zwei verschiedene Verben.", "Ein Modalverb und ein Satz mit einer Zeitangabe am Anfang."], "Meine Schwester heißt Ada. Sie wohnt in Hamburg. Am Morgen arbeitet sie in einer Schule. Sie möchte Lehrerin werden. Wir besuchen sie oft am Wochenende.", "circa 45 Wörter"),
      explainEn: "Check that you included nouns with correct articles, at least two different verbs, a modal verb with its infinitive at the end, and a time expression in position 1 with the verb in position 2. Compare gender, case, and word order with the model answer.",
      explainDe: "Prüfen Sie, ob Sie Nomen mit richtigen Artikeln, mindestens zwei verschiedene Verben, ein Modalverb mit Infinitiv am Ende und eine Zeitangabe an Position 1 mit dem Verb an Position 2 verwendet haben. Vergleichen Sie Genus, Kasus und Wortstellung mit der Musterlösung.",
    },
    mc("nu78", "Fälle-Training 1: Subjekt finden", "Wählen Sie das Subjekt.", "Heute besucht meine Schwester den Arzt. Welches Wort ist das Subjekt?", ["Heute", "meine Schwester", "den Arzt"], 1, "EN: Ask Wer besucht? Meine Schwester. The subject is nominative even though it comes after the verb. Heute is a time expression and den Arzt is the direct object in the accusative. DE: Fragen Sie Wer besucht? Meine Schwester. Das Subjekt steht im Nominativ, auch wenn es nach dem Verb kommt. Heute ist eine Zeitangabe und den Arzt ist das direkte Objekt im Akkusativ."),
    mc("nu79", "Fälle-Training 2: Direktes Objekt finden", "Wählen Sie das direkte Objekt.", "Der Hund beißt den Mann. Welches Wort ist das direkte Objekt?", ["Der Hund", "den Mann", "beißt"], 1, "EN: Ask Wen beißt der Hund? Den Mann. Den Mann is the direct object and stands in the accusative; der Hund is the nominative subject. DE: Fragen Sie Wen beißt der Hund? Den Mann. Den Mann ist das direkte Objekt im Akkusativ; der Hund ist das Subjekt im Nominativ."),
    mc("nu80", "Fälle-Training 3: Artikel als Signal", "Wählen Sie das Subjekt.", "Den Hund beißt der Mann. Welches Wort ist das Subjekt?", ["Den Hund", "der Mann", "beißt"], 1, "EN: Do not trust word order alone. Den Hund is the direct object in the accusative, and der Mann is the nominative subject. The sentence means The man bites the dog. DE: Verlassen Sie sich nicht nur auf die Wortstellung. Den Hund ist das direkte Objekt im Akkusativ und der Mann ist das Subjekt im Nominativ. Der Satz bedeutet The man bites the dog."),
    fill1("nu81", "Fälle-Training 4: Dativ", "Ergänzen Sie den Artikel im Dativ.", "Ich helfe ___ Frau. (the)", "der", "EN: helfen always takes the dative. Frau is feminine, so the dative definite article is der: Ich helfe der Frau. DE: helfen verlangt immer den Dativ. Frau ist feminin, deshalb heißt der bestimmte Artikel im Dativ der: Ich helfe der Frau.", "helfen + Dativ; Frau is feminine", "I help the woman."),
    fill1("nu82", "Fälle-Training 5: Akkusativ", "Ergänzen Sie den Artikel im Akkusativ.", "Wir sehen ___ Mann. (the)", "den", "EN: sehen takes the accusative. Mann is masculine, so the accusative definite article is den: Wir sehen den Mann. DE: sehen verlangt den Akkusativ. Mann ist maskulin, deshalb heißt der bestimmte Artikel im Akkusativ den: Wir sehen den Mann.", "sehen + Akkusativ; Mann is masculine", "We see the man."),
    fill1("nu83", "Fälle-Training 6: Dativ Plural", "Ergänzen Sie den Artikel im Dativ Plural.", "Ich spiele mit ___ Kindern. (the)", "den", "EN: mit always takes the dative. The plural dative definite article is den, and Kindern already has its final -n: Ich spiele mit den Kindern. DE: mit verlangt immer den Dativ. Der bestimmte Artikel im Dativ Plural ist den, und Kindern hat bereits das Schluss-n: Ich spiele mit den Kindern.", "mit + Dativ Plural", "I play with the children."),
    mc("nu84", "Fälle-Training 7: Präposition mit Akkusativ", "Wählen Sie den richtigen Artikel.", "Ich kaufe das Geschenk für ___ Freund. (the)", ["der", "den", "dem"], 1, "EN: für always takes the accusative. Freund is masculine, so der becomes den: für den Freund. DE: für verlangt immer den Akkusativ. Freund ist maskulin, deshalb wird der zu den: für den Freund."),
    mc("nu85", "Fälle-Training 8: Präposition mit Dativ", "Wählen Sie den richtigen Artikel.", "Ich fahre mit ___ Bus. (the)", ["der", "den", "dem"], 2, "EN: mit always takes the dative. Bus is masculine, so der becomes dem: mit dem Bus. DE: mit verlangt immer den Dativ. Bus ist maskulin, deshalb wird der zu dem: mit dem Bus."),
    mc("nu86", "Fälle-Training 9: Genitiv erkennen", "Wählen Sie den richtigen Artikel.", "Das ist das Auto ___ Mannes. (the)", ["der", "den", "des"], 2, "EN: The genitive shows possession. Mann is masculine, so the genitive article is des and the noun adds -es: das Auto des Mannes. DE: Der Genitiv zeigt Besitz. Mann ist maskulin, deshalb heißt der Genitivartikel des und das Nomen bekommt -es: das Auto des Mannes."),
    fill1("nu87", "Fälle-Training 10: Dativpronomen", "Ergänzen Sie das Dativpronomen.", "Ich helfe ___ (du).", "dir", "EN: helfen takes the dative, and the dative form of du is dir: Ich helfe dir. DE: helfen verlangt den Dativ, und die Dativform von du ist dir: Ich helfe dir.", "helfen + Dativ; du becomes dir", "I help you."),
    mc("nu88", "Fälle-Training 11: Empfänger im Satz", "Wählen Sie den Empfänger.", "Der Lehrer gibt den Schülern die Bücher. Welcher Teil ist der Empfänger?", ["Der Lehrer", "den Schülern", "die Bücher"], 1, "EN: Ask Wem gibt der Lehrer die Bücher? Den Schülern. The receiver is dative plural, and die Bücher is the accusative direct object. DE: Fragen Sie Wem gibt der Lehrer die Bücher? Den Schülern. Der Empfänger steht im Dativ Plural, und die Bücher ist das direkte Objekt im Akkusativ."),
  ],
};
