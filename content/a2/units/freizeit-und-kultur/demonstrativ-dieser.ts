import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const demonstrativDieser: Lesson = {
  id: "demonstrativ-dieser",
  title: "Dieser, diese, dieses",
  summary:
    "Use dieser, diese, and dieses to point at things in the nominative, accusative, and dative, and compare them with other things.",
  status: "ready",
  sections: [
    {
      heading: "dieser, diese, dieses: Nominativ",
      blocks: [
        {
          type: "paragraph",
          text: "dieser means this and points to a specific person or thing. It is a der-word, so its endings follow the definite article: der becomes dieser, die becomes diese, das becomes dieses, and die in the plural becomes diese. Use the nominative for the subject of the sentence.",
        },
        {
          type: "table",
          caption: "dieser im Nominativ",
          head: ["Genus", "Artikel", "dieser", "Beispiel"],
          rows: [
            ["maskulin", "der", "dieser", "Dieser Film ist spannend."],
            ["feminin", "die", "diese", "Diese Tasche ist neu."],
            ["neutrum", "das", "dieses", "Dieses Buch ist interessant."],
            ["Plural", "die", "diese", "Diese Bücher sind neu."],
          ],
        },
        {
          type: "example",
          de: "Dieser Tisch ist frei.",
          en: "This table is free.",
        },
        {
          type: "example",
          de: "Diese Stadt ist sehr schön.",
          en: "This city is very beautiful.",
        },
        {
          type: "tip",
          text: "If you know the definite article, you know the form of dieser: der, die, das, die become dieser, diese, dieses, diese.",
        },
      ],
    },
    {
      heading: "Akkusativ: diesen, diese, dieses",
      blocks: [
        {
          type: "paragraph",
          text: "In the accusative, only the masculine form changes. The masculine article den makes dieser into diesen. Feminine, neuter, and plural stay the same: diese, dieses, diese. Use the accusative for the direct object, for example after kaufen, haben, sehen, or nehmen.",
        },
        {
          type: "table",
          caption: "dieser im Akkusativ",
          head: ["Genus", "Artikel", "dieser", "Beispiel"],
          rows: [
            ["maskulin", "den", "diesen", "Ich kaufe diesen Tisch."],
            ["feminin", "die", "diese", "Ich nehme diese Tasche."],
            ["neutrum", "das", "dieses", "Wir lesen dieses Buch."],
            ["Plural", "die", "diese", "Ich mag diese Filme."],
          ],
        },
        {
          type: "example",
          de: "Kennst du diesen Mann?",
          en: "Do you know this man?",
        },
        {
          type: "example",
          de: "Ich möchte dieses Buch kaufen.",
          en: "I would like to buy this book.",
        },
        {
          type: "tip",
          text: "Watch the masculine accusative: dieser Tisch is nominative, diesen Tisch is accusative. Ask Was? to find the direct object: Ich kaufe was? diesen Tisch.",
        },
      ],
    },
    {
      heading: "Dativ: diesem, dieser, diesem, diesen",
      blocks: [
        {
          type: "paragraph",
          text: "The dative forms are diesem for masculine and neuter, dieser for feminine, and diesen for plural. In the dative plural, the noun also adds -n: mit diesen Kindern. Use the dative after prepositions such as mit, nach, aus, zu, von, and bei, and after verbs such as helfen or gefallen.",
        },
        {
          type: "table",
          caption: "dieser im Dativ",
          head: ["Genus", "Artikel", "dieser", "Beispiel"],
          rows: [
            ["maskulin", "dem", "diesem", "Mit diesem Bus fahre ich zur Arbeit."],
            ["feminin", "der", "dieser", "In dieser Stadt gibt es viele Museen."],
            ["neutrum", "dem", "diesem", "Ich helfe diesem Kind."],
            ["Plural", "den", "diesen", "Wir spielen mit diesen Kindern."],
          ],
        },
        {
          type: "example",
          de: "Nach diesem Film gehen wir nach Hause.",
          en: "After this film we are going home.",
        },
        {
          type: "example",
          de: "Bei diesem Wetter bleibe ich zu Hause.",
          en: "With this weather I am staying at home.",
        },
        {
          type: "tip",
          text: "Check the preposition first. mit, nach, aus, zu, von, and bei always take the dative, so the following dieser form is diesem, dieser, diesem, or diesen.",
        },
      ],
    },
    {
      heading: "Zeigen und vergleichen",
      blocks: [
        {
          type: "paragraph",
          text: "You can use dieser to point at something near you and compare it with another thing: Dieses Haus ist größer als das alte. The word hier is often added for pointing: Ich nehme dieses Buch hier. In comparisons, the comparative stands before als: größer als, schöner als, teurer als.",
        },
        {
          type: "table",
          caption: "Vergleiche mit dieser",
          head: ["Vergleich", "Satz"],
          rows: [
            ["Größe", "Dieses Haus ist größer als das alte."],
            ["Preis", "Dieses Auto ist teurer als das alte."],
            ["Stadt", "Diese Stadt ist größer als meine Stadt."],
            ["Film", "Dieser Film ist besser als der letzte."],
          ],
        },
        {
          type: "example",
          de: "Ich möchte dieses Buch hier, nicht das da.",
          en: "I would like this book here, not that one there.",
        },
        {
          type: "example",
          de: "Diese Tasche ist schöner als die andere.",
          en: "This bag is nicer than the other one.",
        },
        {
          type: "tip",
          text: "Point with hier for things near you and da for things farther away: dieses Buch hier, das Buch da. dieser already means this, so hier adds emphasis.",
        },
      ],
    },
    {
      heading: "Die häufigsten Fehler",
      blocks: [
        {
          type: "table",
          caption: "Fehler und die Lösung",
          head: ["Fehler", "Besser", "Warum"],
          rows: [
            [
              "Dieser Frau ist meine Lehrerin.",
              "Diese Frau ist meine Lehrerin.",
              "Frau is feminine, so the nominative form is diese: Diese Frau.",
            ],
            [
              "Ich kaufe dieser Tisch.",
              "Ich kaufe diesen Tisch.",
              "Tisch is masculine and the direct object is in the accusative: diesen Tisch.",
            ],
            [
              "Mit diesem Freunden fahre ich in den Urlaub.",
              "Mit diesen Freunden fahre ich in den Urlaub.",
              "The dative plural form is diesen, and the plural noun also adds -n: mit diesen Freunden.",
            ],
            [
              "Dieses Auto ist teuerer als das alte.",
              "Dieses Auto ist teurer als das alte.",
              "The comparative of teuer is teurer. Drop the e before -er.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "dieser", de: "dieser", en: "this (masculine nominative)", part: "demonstrative pronoun", audio: true },
    { id: "diese", de: "diese", en: "this (feminine and plural)", part: "demonstrative pronoun", audio: true },
    { id: "dieses", de: "dieses", en: "this (neuter)", part: "demonstrative pronoun", audio: true },
    { id: "der-film", de: "der Film", en: "the film, the movie", part: "noun m.", plural: "die Filme", audio: true },
    { id: "das-buch", de: "das Buch", en: "the book", part: "noun n.", plural: "die Bücher", audio: true },
    { id: "die-tasche", de: "die Tasche", en: "the bag", part: "noun f.", plural: "die Taschen", audio: true },
    { id: "der-tisch", de: "der Tisch", en: "the table", part: "noun m.", plural: "die Tische", audio: true },
    { id: "das-haus", de: "das Haus", en: "the house", part: "noun n.", plural: "die Häuser", audio: true },
    { id: "die-stadt", de: "die Stadt", en: "the city", part: "noun f.", plural: "die Städte", audio: true },
    { id: "der-bus", de: "der Bus", en: "the bus", part: "noun m.", plural: "die Busse", audio: true },
    { id: "das-kind", de: "das Kind", en: "the child", part: "noun n.", plural: "die Kinder", audio: true },
    { id: "vergleichen", de: "vergleichen", en: "to compare", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "dd01",
      "Übung 1: Nominativ feminin",
      "Wählen Sie die richtige Form.",
      "___ Frau ist meine Lehrerin.",
      ["Diese", "Dieser", "Dieses"],
      0,
      "Frau is feminine, so the nominative form is diese: Diese Frau ist meine Lehrerin.",
    ),
    mc(
      "dd02",
      "Übung 2: Akkusativ maskulin",
      "Wählen Sie die richtige Form.",
      "Ich kaufe ___ Tisch.",
      ["diesen", "dieser", "diesem"],
      0,
      "Tisch is masculine and is the direct object of kaufen, so the accusative form is diesen: Ich kaufe diesen Tisch.",
    ),
    fill1(
      "dd03",
      "Übung 3: Nominativ neutrum",
      "Ergänzen Sie die Form von dieser.",
      "___ Buch ist sehr interessant.",
      "Dieses",
      "Buch is neuter, so the nominative form is dieses: Dieses Buch ist sehr interessant.",
      "das Buch, Nominativ",
      "This book is very interesting.",
    ),
    fill1(
      "dd04",
      "Übung 4: Dativ maskulin",
      "Ergänzen Sie die Form von dieser.",
      "Ich fahre mit ___ Bus zur Arbeit.",
      "diesem",
      "mit takes the dative. Bus is masculine, so the dative form is diesem: mit diesem Bus.",
      "der Bus, Dativ",
      "I take this bus to work.",
    ),
    wo(
      "dd05",
      "Übung 5: Ein Vergleich",
      "Bauen Sie den Satz.",
      ["Dieses", "Haus", "ist", "größer", "als", "das", "alte."],
      "Haus is neuter, so the nominative form is dieses. After the comparative größer, use als: größer als das alte.",
      "This house is bigger than the old one.",
    ),
    wo(
      "dd06",
      "Übung 6: In der Stadt",
      "Bauen Sie den Satz.",
      ["In", "dieser", "Stadt", "gibt", "es", "viele", "Museen."],
      "Stadt is feminine and in takes the dative here, so the form is dieser: In dieser Stadt. The phrase es gibt stays together.",
      "There are many museums in this city.",
    ),
    {
      ...match(
        "dd07",
        "Übung 7: Formen erkennen",
        "Verbinden Sie die deutsche Form mit der englischen Beschreibung.",
        [
          ["dieser Mann", "this man (nominative)"],
          ["diese Tasche", "this bag (nominative)"],
          ["dieses Kind", "this child (nominative)"],
          ["diesen Tisch", "this table (accusative)"],
          ["mit diesem Bus", "with this bus (dative)"],
        ],
      ),
      explain: "dieser, diese, and dieses are nominative forms for masculine, feminine, and neuter nouns. diesen is masculine accusative, and diesem is masculine or neuter dative.",
    },
    listen(
      "dd08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Ich nehme dieses Buch hier.",
      [
        "I will take this book here.",
        "I will take these books here.",
        "I will take that book there.",
      ],
      0,
      "dieses is neuter and points to something close: dieses Buch hier means this book here. That book there would be das Buch da.",
    ),
  ],
};
