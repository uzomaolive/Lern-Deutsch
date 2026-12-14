import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const grammarBatch2: Lesson[] = [
  {
    id: "relativsaetze-dativ",
    title: "Relativsätze: Dativ",
    summary:
      "Relative clauses in the dative: dem, der, dem, denen. Choose gender and number from the antecedent and dative from the verb or preposition inside the clause.",
    status: "ready",
    sections: [
      {
        heading: "Wann brauchen wir den Dativ?",
        blocks: [
          {
            type: "paragraph",
            text: "A relative clause gives more information about a noun. The relative pronoun agrees with that noun in gender and number, but its case comes from its role inside the relative clause. If the verb or a preposition in the relative clause requires the dative, the relative pronoun takes a dative form.",
          },
          {
            type: "table",
            caption: "Relativpronomen: Nominativ, Akkusativ und Dativ",
            head: ["Genus", "Nominativ", "Akkusativ", "Dativ"],
            rows: [
              ["maskulin", "der", "den", "dem"],
              ["feminin", "die", "die", "der"],
              ["neutrum", "das", "das", "dem"],
              ["Plural", "die", "die", "denen"],
            ],
          },
          {
            type: "example",
            de: "Der Mann, dem ich helfe, ist mein Nachbar.",
            en: "The man whom I help is my neighbor.",
          },
          {
            type: "tip",
            text: "Ask two questions. Which noun does the relative pronoun refer to? That gives gender and number. What role does the pronoun play in the relative clause? A dative verb or dative preposition requires the dative.",
          },
        ],
      },
      {
        heading: "Das Relativpronomen im Dativ",
        blocks: [
          {
            type: "paragraph",
            text: "The dative forms are dem for masculine and neuter, der for feminine, and denen for plural. The plural form denen is especially important because it clearly differs from the feminine form der.",
          },
          {
            type: "table",
            caption: "Dativformen mit Beispielen",
            head: ["Genus", "Relativpronomen", "Beispiel"],
            rows: [
              ["maskulin", "dem", "Der Mann, dem ich helfe, ist mein Nachbar."],
              ["feminin", "der", "Die Frau, der ich danke, ist meine Lehrerin."],
              ["neutrum", "dem", "Das Kind, dem ich das Buch gebe, ist müde."],
              ["Plural", "denen", "Die Freunde, denen ich schreibe, wohnen in Hamburg."],
            ],
          },
          {
            type: "example",
            de: "Die Kollegin, der ich ein Geschenk kaufe, hat morgen Geburtstag.",
            en: "The colleague for whom I am buying a present has her birthday tomorrow.",
          },
          {
            type: "tip",
            text: "Common dative verbs include helfen, danken, gefallen, gehören, schreiben, antworten, folgen, begegnen, passen, and gratulieren. Learn the verb together with its dative object.",
          },
        ],
      },
      {
        heading: "Präpositionen mit Dativ",
        blocks: [
          {
            type: "paragraph",
            text: "Many prepositions always take the dative: mit, nach, aus, von, zu, bei, seit, and gegenüber. The preposition comes before the relative pronoun. With two-way prepositions such as in, the dative appears when the clause describes a place or location.",
          },
          {
            type: "table",
            caption: "Präposition plus Relativpronomen",
            head: ["Genus", "Beispiel", "Präposition"],
            rows: [
              ["maskulin", "Der Kollege, mit dem ich arbeite, ist sehr nett.", "mit + Dativ"],
              ["feminin", "Die Stadt, in der ich lebe, ist klein und ruhig.", "in + Dativ (Ort)"],
              ["neutrum", "Das Hotel, in dem wir wohnen, liegt am Meer.", "in + Dativ (Ort)"],
              ["Plural", "Die Nachbarn, bei denen wir frühstücken, sind freundlich.", "bei + Dativ"],
            ],
          },
          {
            type: "example",
            de: "Das ist die Freundin, von der ich dir erzählt habe.",
            en: "That is the friend I told you about.",
          },
          {
            type: "tip",
            text: "Never drop the preposition. In German you say mit dem, mit der, or bei denen. The preposition and the relative pronoun stay together at the start of the relative clause.",
          },
        ],
      },
      {
        heading: "Satzbau und Kommas",
        blocks: [
          {
            type: "paragraph",
            text: "A relative clause stands directly after the noun it describes and is separated by commas. The conjugated verb goes to the end of the relative clause. If the relative clause sits inside the main clause, the main clause continues after a second comma.",
          },
          {
            type: "table",
            caption: "Der Relativsatz im Hauptsatz",
            head: ["Vorne", "Relativsatz", "Hinten"],
            rows: [
              ["Der Mann,", "dem ich helfe,", "wohnt neben mir."],
              ["Die Kollegen,", "denen ich das Projekt zeige,", "sind zufrieden."],
              ["Das Kind,", "dem wir ein Eis kaufen,", "lacht."],
              ["Die Freundin,", "der ich schreibe,", "kommt aus Wien."],
            ],
          },
          {
            type: "example",
            de: "Der Mann, dem ich helfe, wohnt neben mir.",
            en: "The man whom I help lives next to me.",
          },
          {
            type: "example",
            de: "Die Kollegen, denen ich das Projekt zeige, sind zufrieden.",
            en: "The colleagues to whom I am showing the project are satisfied.",
          },
          {
            type: "tip",
            text: "Check the verb at the end of the relative clause. In dem ich helfe, the verb helfe is last, so the clause is correct.",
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
                "Der Mann, den ich helfe, ist mein Nachbar.",
                "Der Mann, dem ich helfe, ist mein Nachbar.",
                "helfen takes the dative, so masculine uses dem.",
              ],
              [
                "Die Frau, die ich danke, ist meine Lehrerin.",
                "Die Frau, der ich danke, ist meine Lehrerin.",
                "danken takes the dative, and feminine dative is der.",
              ],
              [
                "Die Freunde, die wir helfen, sind nett.",
                "Die Freunde, denen wir helfen, sind nett.",
                "Plural dative of the relative pronoun is denen.",
              ],
              [
                "Das Hotel, in der wir wohnen, ist schön.",
                "Das Hotel, in dem wir wohnen, ist schön.",
                "das Hotel is neuter, so in plus dative is in dem.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "der-mann", de: "der Mann", en: "the man", part: "noun m.", plural: "die Männer", audio: true },
      { id: "die-frau", de: "die Frau", en: "the woman", part: "noun f.", plural: "die Frauen", audio: true },
      { id: "das-kind", de: "das Kind", en: "the child", part: "noun n.", plural: "die Kinder", audio: true },
      {
        id: "der-nachbar",
        de: "der Nachbar",
        en: "the neighbor",
        part: "noun m.",
        plural: "die Nachbarn",
        audio: true,
      },
      { id: "helfen", de: "helfen", en: "to help", part: "verb", audio: true, tip: "helfen + Dativ" },
      { id: "danken", de: "danken", en: "to thank", part: "verb", audio: true, tip: "danken + Dativ" },
      {
        id: "gefallen",
        de: "gefallen",
        en: "to please, to appeal to",
        part: "verb",
        audio: true,
        tip: "Etwas gefällt jemandem. The person is in the dative.",
      },
      { id: "gehoeren", de: "gehören", en: "to belong to", part: "verb", audio: true, tip: "gehören + Dativ" },
      {
        id: "die-freundin",
        de: "die Freundin",
        en: "the female friend",
        part: "noun f.",
        plural: "die Freundinnen",
        audio: true,
      },
      { id: "das-hotel", de: "das Hotel", en: "the hotel", part: "noun n.", plural: "die Hotels", audio: true },
      { id: "die-stadt", de: "die Stadt", en: "the city", part: "noun f.", plural: "die Städte", audio: true },
      { id: "mit", de: "mit", en: "with", part: "preposition", audio: true, tip: "mit + Dativ" },
    ],
    exercises: [
      mc(
        "rd01",
        "Übung 1: Die Frau",
        "Wählen Sie das richtige Relativpronomen.",
        "Die Frau, ___ ich danke, ist meine Lehrerin.",
        ["der", "die", "dem", "den"],
        0,
        "danken takes the dative, and the antecedent die Frau is feminine. Feminine dative is der.",
      ),
      mc(
        "rd02",
        "Übung 2: Die Nachbarn",
        "Wählen Sie das richtige Relativpronomen.",
        "Die Nachbarn, ___ wir helfen, sind sehr freundlich.",
        ["die", "denen", "der", "dem"],
        1,
        "helfen takes the dative, and die Nachbarn is plural. Plural dative is denen.",
      ),
      fill1(
        "rd03",
        "Übung 3: Der Mann",
        "Ergänzen Sie das Relativpronomen im Dativ.",
        "Der Mann, ___ ich helfe, ist mein Nachbar.",
        "dem",
        "helfen requires the dative. Masculine dative relative pronoun is dem.",
        "helfen + Dativ, maskulin",
        "The man whom I help is my neighbor.",
      ),
      fill1(
        "rd04",
        "Übung 4: Das Hotel",
        "Ergänzen Sie das Relativpronomen im Dativ.",
        "Das Hotel, in ___ wir wohnen, ist sehr ruhig.",
        "dem",
        "das Hotel is neuter. The place in dem wir wohnen uses in with the dative, so the pronoun is dem.",
        "das Hotel, Ort mit in + Dativ",
        "The hotel in which we are staying is very quiet.",
      ),
      wo(
        "rd05",
        "Übung 5: Die Kollegin",
        "Bauen Sie den Satz.",
        ["Die", "Kollegin,", "mit", "der", "ich", "arbeite,", "kommt", "aus", "Spanien."],
        "mit takes the dative. Die Kollegin is feminine, so the form is mit der. The verb arbeite is at the end of the relative clause.",
        "The colleague with whom I work comes from Spain.",
      ),
      wo(
        "rd06",
        "Übung 6: Das Kind",
        "Bauen Sie den Satz.",
        ["Das", "Kind,", "dem", "ich", "das Buch", "gebe,", "heißt", "Paul."],
        "geben has a dative person and an accusative thing. Das Kind is neuter, so the dative relative pronoun is dem.",
        "The child to whom I give the book is called Paul.",
      ),
      listen(
        "rd07",
        "Übung 7: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Der Kollege, mit dem ich arbeite, ist sehr nett.",
        [
          "Der Kollege, mit dem ich arbeite, ist sehr nett.",
          "Der Kollege, mit der ich arbeite, ist sehr nett.",
          "Der Kollege, mit denen ich arbeite, ist sehr nett.",
        ],
        0,
        "Der Kollege is masculine. After mit we need the dative, so the relative pronoun is dem.",
      ),
      {
        ...cards(
          "rd08",
          "Übung 8: Sätze üben",
          "Sagen Sie jeden Satz laut, dann drehen Sie die Karte um.",
          [
            {
              front: "Der Mann, dem ich helfe, ist mein Nachbar.",
              back: "The man whom I help is my neighbor.",
            },
            {
              front: "Die Frau, der ich danke, ist meine Lehrerin.",
              back: "The woman whom I thank is my teacher.",
            },
            {
              front: "Das Kind, dem ich das Buch gebe, ist müde.",
              back: "The child to whom I give the book is tired.",
            },
            {
              front: "Die Freunde, denen ich schreibe, wohnen in Hamburg.",
              back: "The friends to whom I write live in Hamburg.",
            },
          ],
        ),
        explain:
          "Check gender and number in the antecedent and dative case in the relative clause: dem, der, dem, denen.",
      },
    ],
  },
  {
    id: "relativsaetze-genitiv",
    title: "Relativsätze: Genitiv",
    summary:
      "Relative clauses in the genitive with dessen and deren: say whose something is, and keep the noun after the relative pronoun free of articles.",
    status: "ready",
    sections: [
      {
        heading: "Wessen? Der Genitiv im Relativsatz",
        blocks: [
          {
            type: "paragraph",
            text: "A genitive relative clause expresses possession or belonging. In English it often translates as whose. The relative pronoun agrees with the antecedent in gender and number, and the genitive forms are dessen for masculine and neuter and deren for feminine and plural.",
          },
          {
            type: "table",
            caption: "Relativpronomen im Genitiv",
            head: ["Genus", "Genitivform", "Beispiel"],
            rows: [
              ["maskulin", "dessen", "Der Mann, dessen Hund bellt, ist mein Nachbar."],
              ["feminin", "deren", "Die Frau, deren Auto vor der Tür steht, ist meine Nachbarin."],
              ["neutrum", "dessen", "Das Mädchen, dessen Fahrrad kaputt ist, weint."],
              ["Plural", "deren", "Die Kinder, deren Eltern im Ausland leben, wohnen bei ihrer Großmutter."],
            ],
          },
          {
            type: "example",
            de: "Der Lehrer, dessen Kurs sehr beliebt ist, arbeitet hier.",
            en: "The teacher whose course is very popular works here.",
          },
          {
            type: "tip",
            text: "Ask Wessen Hund? or Wessen Auto? The answer tells you who owns the thing. dessen and deren replace a possessive word such as sein, ihr, or ihre.",
          },
        ],
      },
      {
        heading: "Dessen und deren benutzen",
        blocks: [
          {
            type: "paragraph",
            text: "The noun after dessen or deren takes no article and no possessive word. der Mann, dessen Sohn means the man whose son. dessen already contains the meaning his, so the noun Sohn stands alone.",
          },
          {
            type: "table",
            caption: "Richtig und falsch",
            head: ["Richtig", "Falsch", "Bedeutung"],
            rows: [
              ["der Mann, dessen Sohn in Köln lebt", "der Mann, dessen sein Sohn in Köln lebt", "the man whose son lives in Cologne"],
              ["die Frau, deren Auto rot ist", "die Frau, deren ihr Auto rot ist", "the woman whose car is red"],
              ["das Kind, dessen Ball weg ist", "das Kind, dessen sein Ball weg ist", "the child whose ball is missing"],
              ["die Nachbarn, deren Garten groß ist", "die Nachbarn, deren ihr Garten groß ist", "the neighbors whose garden is big"],
            ],
          },
          {
            type: "example",
            de: "Das ist die Kollegin, deren Mann in Berlin arbeitet.",
            en: "That is the colleague whose husband works in Berlin.",
          },
          {
            type: "example",
            de: "Das ist der Autor, dessen Bücher ich gern lese.",
            en: "That is the author whose books I like reading.",
          },
          {
            type: "tip",
            text: "The relative clause still has verb-final word order. In dessen Hund bellt, the verb bellt is the last word of the clause.",
          },
        ],
      },
      {
        heading: "Dessen und deren in der Schriftsprache",
        blocks: [
          {
            type: "paragraph",
            text: "Genitive relative clauses are common in formal writing, news, reports, and stories. In everyday speech, people often use two shorter sentences instead. For A2, you mainly need to recognize dessen and deren when you read and use them in simple written sentences.",
          },
          {
            type: "table",
            caption: "Ein Satz oder zwei Sätze",
            head: ["Genitiv-Relativsatz", "Zwei einfache Sätze", "English"],
            rows: [
              ["Der Mann, dessen Hund bellt, ist mein Nachbar.", "Das ist der Mann. Sein Hund bellt.", "The man whose dog is barking is my neighbor."],
              ["Die Frau, deren Auto rot ist, wohnt hier.", "Das ist die Frau. Ihr Auto ist rot.", "The woman whose car is red lives here."],
              ["Das Kind, dessen Ball weg ist, weint.", "Das ist das Kind. Sein Ball ist weg.", "The child whose ball is missing is crying."],
              ["Die Kinder, deren Eltern arbeiten, sind bei Oma.", "Das sind die Kinder. Ihre Eltern arbeiten.", "The children whose parents work are at grandma's."],
            ],
          },
          {
            type: "example",
            de: "Die Firma, deren Chef krank ist, bleibt heute geschlossen.",
            en: "The company whose boss is sick is closed today.",
          },
          {
            type: "tip",
            text: "For a short spoken sentence, two sentences with sein or ihr are often easier. For a formal report, dessen or deren saves words and sounds more polished.",
          },
        ],
      },
      {
        heading: "Satzbau und Bezugswort",
        blocks: [
          {
            type: "paragraph",
            text: "The relative clause comes right after the noun it describes. The genitive pronoun refers back to that noun, while the noun inside the relative clause belongs to it. Always check both nouns: the antecedent decides dessen or deren, and the second noun stays bare.",
          },
          {
            type: "table",
            caption: "Wer besitzt was?",
            head: ["Bezugswort", "Relativpronomen", "Besitz im Relativsatz"],
            rows: [
              ["der Mann", "dessen", "das Haus"],
              ["die Frau", "deren", "der Garten"],
              ["das Kind", "dessen", "die Spielsachen"],
              ["die Eltern", "deren", "das Auto"],
            ],
          },
          {
            type: "example",
            de: "Der Mann, dessen Haus am See steht, ist mein Onkel.",
            en: "The man whose house is by the lake is my uncle.",
          },
          {
            type: "example",
            de: "Die Frau, deren Garten so schön ist, gärtnert jeden Tag.",
            en: "The woman whose garden is so beautiful gardens every day.",
          },
          {
            type: "tip",
            text: "Use a comma before the relative pronoun and another comma after the relative clause when the main sentence continues.",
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
                "Der Mann, dessen sein Hund bellt, ist mein Nachbar.",
                "Der Mann, dessen Hund bellt, ist mein Nachbar.",
                "No possessive article after dessen. dessen already means his.",
              ],
              [
                "Die Frau, dessen Auto rot ist, wohnt hier.",
                "Die Frau, deren Auto rot ist, wohnt hier.",
                "Feminine antecedents take deren, not dessen.",
              ],
              [
                "Das Kind, deren Ball weg ist, weint.",
                "Das Kind, dessen Ball weg ist, weint.",
                "Neuter antecedents take dessen, not deren.",
              ],
              [
                "Die Kinder, dessen Eltern arbeiten, sind bei Oma.",
                "Die Kinder, deren Eltern arbeiten, sind bei Oma.",
                "Plural antecedents take deren, not dessen.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      {
        id: "dessen",
        de: "dessen",
        en: "whose (masculine and neuter)",
        part: "relative pronoun (genitive)",
        audio: true,
      },
      {
        id: "deren",
        de: "deren",
        en: "whose (feminine and plural)",
        part: "relative pronoun (genitive)",
        audio: true,
      },
      { id: "das-auto", de: "das Auto", en: "the car", part: "noun n.", plural: "die Autos", audio: true },
      {
        id: "das-fahrrad",
        de: "das Fahrrad",
        en: "the bicycle",
        part: "noun n.",
        plural: "die Fahrräder",
        audio: true,
      },
      { id: "der-hund", de: "der Hund", en: "the dog", part: "noun m.", plural: "die Hunde", audio: true },
      { id: "die-eltern", de: "die Eltern", en: "the parents", part: "noun pl.", plural: "die Eltern", audio: true },
      { id: "der-garten", de: "der Garten", en: "the garden", part: "noun m.", plural: "die Gärten", audio: true },
      { id: "die-firma", de: "die Firma", en: "the company", part: "noun f.", plural: "die Firmen", audio: true },
      { id: "der-chef", de: "der Chef", en: "the boss", part: "noun m.", plural: "die Chefs", audio: true },
      { id: "das-dach", de: "das Dach", en: "the roof", part: "noun n.", plural: "die Dächer", audio: true },
      {
        id: "der-besitzer",
        de: "der Besitzer",
        en: "the owner",
        part: "noun m.",
        plural: "die Besitzer",
        audio: true,
      },
      {
        id: "die-tochter",
        de: "die Tochter",
        en: "the daughter",
        part: "noun f.",
        plural: "die Töchter",
        audio: true,
      },
    ],
    exercises: [
      mc(
        "rg01",
        "Übung 1: Die Frau",
        "Wählen Sie das richtige Genitiv-Relativpronomen.",
        "Die Frau, ___ Auto vor der Tür steht, ist meine Nachbarin.",
        ["deren", "dessen", "der", "die"],
        0,
        "Die Frau is feminine. The genitive relative pronoun for feminine antecedents is deren.",
      ),
      mc(
        "rg02",
        "Übung 2: Das Kind",
        "Wählen Sie das richtige Genitiv-Relativpronomen.",
        "Das Kind, ___ Fahrrad kaputt ist, weint.",
        ["deren", "dessen", "dem", "das"],
        1,
        "Das Kind is neuter. The genitive relative pronoun for neuter antecedents is dessen.",
      ),
      fill1(
        "rg03",
        "Übung 3: Der Mann",
        "Ergänzen Sie das Genitiv-Relativpronomen.",
        "Der Mann, ___ Hund bellt, ist mein Nachbar.",
        "dessen",
        "The antecedent der Mann is masculine, so the genitive relative pronoun is dessen. Hund takes no article after it.",
        "maskulin, Genitiv",
        "The man whose dog is barking is my neighbor.",
      ),
      fill1(
        "rg04",
        "Übung 4: Die Kinder",
        "Ergänzen Sie das Genitiv-Relativpronomen.",
        "Die Kinder, ___ Eltern im Ausland leben, wohnen bei ihrer Großmutter.",
        "deren",
        "Die Kinder is plural, so the genitive relative pronoun is deren. Eltern takes no article after it.",
        "Plural, Genitiv",
        "The children whose parents live abroad stay with their grandmother.",
      ),
      wo(
        "rg05",
        "Übung 5: Die Frau",
        "Bauen Sie den Satz.",
        ["Die", "Frau,", "deren", "Auto", "rot", "ist,", "wohnt", "hier."],
        "deren refers to die Frau and is followed directly by the noun Auto without an article. The verb ist stands at the end of the relative clause.",
        "The woman whose car is red lives here.",
      ),
      {
        ...match(
          "rg06",
          "Übung 6: Bedeutung",
          "Verbinden Sie den deutschen Satz mit der englischen Übersetzung.",
          [
            ["Der Mann, dessen Sohn Arzt ist.", "The man whose son is a doctor."],
            ["Die Frau, deren Tochter singt.", "The woman whose daughter is singing."],
            ["Das Haus, dessen Dach alt ist.", "The house whose roof is old."],
            ["Die Kinder, deren Eltern arbeiten.", "The children whose parents work."],
          ],
        ),
        explain: "Use dessen for masculine and neuter antecedents, and deren for feminine and plural antecedents.",
      },
      listen(
        "rg07",
        "Übung 7: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Die Firma, deren Chef krank ist, bleibt heute geschlossen.",
        [
          "Die Firma, deren Chef krank ist, bleibt heute geschlossen.",
          "Die Firma, dessen Chef krank ist, bleibt heute geschlossen.",
          "Die Firma, deren Chef krank ist, bleiben heute geschlossen.",
        ],
        0,
        "die Firma is feminine, so the genitive relative pronoun is deren. The subject is singular, so the main verb is bleibt.",
      ),
      {
        ...cards(
          "rg08",
          "Übung 8: Sätze üben",
          "Sagen Sie jeden Satz laut, dann drehen Sie die Karte um.",
          [
            {
              front: "Der Mann, dessen Hund bellt, ist mein Nachbar.",
              back: "The man whose dog is barking is my neighbor.",
            },
            {
              front: "Die Frau, deren Auto rot ist, wohnt hier.",
              back: "The woman whose car is red lives here.",
            },
            {
              front: "Das Kind, dessen Ball weg ist, weint.",
              back: "The child whose ball is missing is crying.",
            },
            {
              front: "Die Kinder, deren Eltern arbeiten, sind bei Oma.",
              back: "The children whose parents work are at grandma's.",
            },
          ],
        ),
        explain:
          "Use dessen for masculine and neuter, and deren for feminine and plural. The noun after the relative pronoun takes no article.",
      },
    ],
  },
  {
    id: "relativpronomen-wer-was",
    title: "Relativpronomen: wer und was",
    summary:
      "Free relative clauses with wer and was: talk about people in general and about things or whole statements.",
    status: "ready",
    sections: [
      {
        heading: "Was sind freie Relativsätze?",
        blocks: [
          {
            type: "paragraph",
            text: "A free relative clause has no noun before it. The clause itself stands for a person or a thing. Wer refers to people in general, and was refers to things, actions, or whole statements. In English, these clauses often begin with whoever or what.",
          },
          {
            type: "example",
            de: "Wer viel übt, spricht besser Deutsch.",
            en: "Anyone who practices a lot speaks better German.",
          },
          {
            type: "example",
            de: "Was du sagst, ist richtig.",
            en: "What you say is right.",
          },
          {
            type: "tip",
            text: "Look at the comma. If there is no noun directly before the relative pronoun, the clause is free. Wer and was already carry the meaning of the missing noun.",
          },
        ],
      },
      {
        heading: "Wer: Personen im Allgemeinen",
        blocks: [
          {
            type: "paragraph",
            text: "Wer refers to a person or to people in general. The verb in the wer clause is singular: Wer viel lernt, hat Erfolg. When the person is the object inside the clause, the pronoun changes to wen in the accusative or wem in the dative.",
          },
          {
            type: "table",
            caption: "Formen von wer",
            head: ["Kasus", "Form", "Beispiel"],
            rows: [
              ["Nominativ", "wer", "Wer viel übt, spricht besser Deutsch."],
              ["Akkusativ", "wen", "Wen du fragst, der antwortet dir gern."],
              ["Dativ", "wem", "Wem du hilfst, der dankt dir."],
            ],
          },
          {
            type: "example",
            de: "Wer keine Zeit hat, kommt nicht mit.",
            en: "Anyone who has no time is not coming along.",
          },
          {
            type: "example",
            de: "Wer fleißig ist, bekommt ein Lob.",
            en: "Anyone who works hard gets praise.",
          },
          {
            type: "tip",
            text: "When the person is the object inside the clause, the main clause often picks the person up again with der: Wen du fragst, der antwortet dir gern.",
          },
        ],
      },
      {
        heading: "Was: Sachen und allgemeine Aussagen",
        blocks: [
          {
            type: "paragraph",
            text: "Was refers to things, actions, or whole statements. It is also used after indefinite words such as alles, etwas, nichts, and vieles, and after neuter superlatives such as das Beste. After a specific neuter noun, use das instead of was.",
          },
          {
            type: "table",
            caption: "Typische Verbindungen mit was",
            head: ["Kontext", "Beispiel", "English"],
            rows: [
              ["allgemeine Sache", "Was du brauchst, kann ich dir geben.", "What you need, I can give you."],
              ["ganze Aussage", "Was er sagt, stimmt.", "What he says is true."],
              ["nach alles", "Alles, was ich sehe, ist neu.", "Everything I see is new."],
              ["nach etwas", "Ich habe etwas, was dir gefällt.", "I have something you like."],
              ["nach nichts", "Er hat nichts, was ihn interessiert.", "He has nothing that interests him."],
              ["nach Superlativ", "Das Beste, was wir machen können, ist warten.", "The best thing we can do is wait."],
            ],
          },
          {
            type: "example",
            de: "Alles, was ich sehe, ist neu.",
            en: "Everything I see is new.",
          },
          {
            type: "tip",
            text: "Compare: Das Buch, das ich lese, ist spannend. The specific noun das Buch needs das. Alles, was ich lese, ist spannend. The indefinite alles needs was.",
          },
        ],
      },
      {
        heading: "Satzbau und Wortstellung",
        blocks: [
          {
            type: "paragraph",
            text: "The verb in a wer or was clause goes to the end. When the free relative clause comes first, it occupies position 1, so the main clause begins with its conjugated verb. Do not add a subject like er or sie after the comma.",
          },
          {
            type: "table",
            caption: "Wortstellung mit wer und was",
            head: ["Struktur", "Beispiel", "English"],
            rows: [
              ["freier Relativsatz zuerst, dann das Verb", "Wer viel liest, lernt viele Wörter.", "Anyone who reads a lot learns many words."],
              ["freier Relativsatz zuerst, dann das Verb", "Was du sagst, stimmt.", "What you say is true."],
              ["Hauptsatz zuerst, freier Relativsatz am Ende", "Ich verstehe nicht, was du meinst.", "I do not understand what you mean."],
              ["freier Relativsatz als Objekt", "Wir nehmen, was wir brauchen.", "We take what we need."],
            ],
          },
          {
            type: "example",
            de: "Wer viel liest, lernt viele Wörter.",
            en: "Anyone who reads a lot learns many words.",
          },
          {
            type: "example",
            de: "Ich verstehe nicht, was du meinst.",
            en: "I do not understand what you mean.",
          },
          {
            type: "tip",
            text: "A comma separates the free relative clause from the main clause. The conjugated verb of the relative clause is always at the end: was du meinst, wer viel liest.",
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
                "Wer viel lernt, er hat Erfolg.",
                "Wer viel lernt, hat Erfolg.",
                "The fronted free relative clause occupies position 1, so the main verb comes directly after the comma.",
              ],
              [
                "Wer du fragst, antwortet dir gern.",
                "Wen du fragst, der antwortet dir gern.",
                "fragen takes the accusative, so the person is wen. The main clause picks the person up with der.",
              ],
              [
                "Alles, das ich sehe, ist neu.",
                "Alles, was ich sehe, ist neu.",
                "After alles, etwas, and nichts, German uses was.",
              ],
              [
                "Das Buch, was ich lese, ist spannend.",
                "Das Buch, das ich lese, ist spannend.",
                "A specific neuter noun takes das, not was.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "wer", de: "wer", en: "who, anyone who", part: "pronoun", audio: true, tip: "Refers to people in general." },
      { id: "was", de: "was", en: "what, whatever", part: "pronoun", audio: true, tip: "Refers to things or statements." },
      { id: "wen", de: "wen", en: "whom (accusative)", part: "pronoun", audio: true },
      { id: "wem", de: "wem", en: "whom (dative)", part: "pronoun", audio: true },
      { id: "alles", de: "alles", en: "everything", part: "pronoun", audio: true },
      { id: "etwas", de: "etwas", en: "something", part: "pronoun", audio: true },
      { id: "nichts", de: "nichts", en: "nothing", part: "pronoun", audio: true },
      { id: "die-leute", de: "die Leute", en: "the people", part: "noun pl.", plural: "die Leute", audio: true },
      { id: "die-aussage", de: "die Aussage", en: "the statement", part: "noun f.", plural: "die Aussagen", audio: true },
      { id: "das-ergebnis", de: "das Ergebnis", en: "the result", part: "noun n.", plural: "die Ergebnisse", audio: true },
      { id: "die-regel", de: "die Regel", en: "the rule", part: "noun f.", plural: "die Regeln", audio: true },
      { id: "der-mensch", de: "der Mensch", en: "the person, the human", part: "noun m.", plural: "die Menschen", audio: true },
    ],
    exercises: [
      mc(
        "rw01",
        "Übung 1: Personen",
        "Wählen Sie das richtige Wort.",
        "___ viel übt, spricht immer besser Deutsch.",
        ["Wer", "Wen", "Was", "Wem"],
        0,
        "The clause refers to a person and wer is the subject of übt, so the form is wer.",
      ),
      mc(
        "rw02",
        "Übung 2: Eine Aussage",
        "Wählen Sie das richtige Wort.",
        "___ du sagst, stimmt.",
        ["Wer", "Was", "Wen", "Wem"],
        1,
        "The clause refers to a statement or thing, so German uses was.",
      ),
      fill1(
        "rw03",
        "Übung 3: Alles",
        "Ergänzen Sie das Relativpronomen.",
        "Alles, ___ ich sehe, ist neu.",
        "was",
        "After indefinite words such as alles, etwas, and nichts, the relative pronoun is was.",
        "nach alles",
        "Everything I see is new.",
      ),
      fill1(
        "rw04",
        "Übung 4: Fragen",
        "Ergänzen Sie das Relativpronomen.",
        "___ du fragst, der antwortet dir gern.",
        "Wen",
        "fragen takes the accusative, so the person in the free relative clause is wen. The main clause picks the person up with der.",
        "fragen + Akkusativ, Person",
        "Whoever you ask will gladly answer you.",
      ),
      wo(
        "rw05",
        "Übung 5: Lesen",
        "Bauen Sie den Satz.",
        ["Wer", "viel", "liest,", "lernt", "viele", "neue", "Wörter."],
        "The free relative clause Wer viel liest occupies position 1. The main clause starts with the verb lernt.",
        "Anyone who reads a lot learns many new words.",
      ),
      wo(
        "rw06",
        "Übung 6: Verstehen",
        "Bauen Sie den Satz.",
        ["Ich", "verstehe", "nicht,", "was", "du", "meinst."],
        "The was clause is the object of verstehen. Inside the clause, the conjugated verb meinst is at the end.",
        "I do not understand what you mean.",
      ),
      listen(
        "rw07",
        "Übung 7: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Was du brauchst, kann ich dir geben.",
        [
          "Was du brauchst, kann ich dir geben.",
          "Wer du brauchst, kann ich dir geben.",
          "Was du brauchst, ich kann dir geben.",
        ],
        0,
        "Was refers to a thing. The fronted clause occupies position 1, so the main verb kann comes directly after the comma.",
      ),
      {
        ...cards(
          "rw08",
          "Übung 8: Sätze üben",
          "Sagen Sie jeden Satz laut, dann drehen Sie die Karte um.",
          [
            { front: "Wer viel lernt, hat Erfolg.", back: "Anyone who studies a lot is successful." },
            { front: "Was du sagst, ist richtig.", back: "What you say is right." },
            { front: "Alles, was ich sehe, ist neu.", back: "Everything I see is new." },
            {
              front: "Wen du fragst, der antwortet dir gern.",
              back: "Whoever you ask will gladly answer you.",
            },
          ],
        ),
        explain:
          "Use wer for people in general and was for things or statements. After alles, etwas, and nichts, use was.",
      },
    ],
  },
  {
    id: "indefinite-pronomen",
    title: "Indefinitpronomen",
    summary:
      "Indefinite pronouns: etwas, nichts, jemand, niemand, alle, manche, jeder, beide, and man.",
    status: "ready",
    sections: [
      {
        heading: "Dinge: etwas, nichts, alles",
        blocks: [
          {
            type: "paragraph",
            text: "etwas means something or a little, nichts means nothing, and alles means everything. These three pronouns do not change their ending. They often stand alone or before an adjective used as a noun, such as etwas Gutes or nichts Neues.",
          },
          {
            type: "table",
            caption: "Dinge und unbestimmte Mengen",
            head: ["Pronomen", "Bedeutung", "Beispiel"],
            rows: [
              ["etwas", "something, a little", "Ich möchte etwas trinken."],
              ["nichts", "nothing", "Ich habe nichts gesagt."],
              ["alles", "everything", "Alles ist gut."],
              ["etwas Gutes", "something good", "Ich suche etwas Gutes zum Lesen."],
              ["nichts Neues", "nothing new", "Er hat nichts Neues erzählt."],
            ],
          },
          {
            type: "example",
            de: "Ich möchte etwas trinken.",
            en: "I would like something to drink.",
          },
          {
            type: "example",
            de: "Alles ist gut.",
            en: "Everything is fine.",
          },
          {
            type: "tip",
            text: "Do not confuse alles with alle. Alles is singular and means everything. Alle is plural and means all people or all things.",
          },
        ],
      },
      {
        heading: "Personen: jemand, niemand, man",
        blocks: [
          {
            type: "paragraph",
            text: "jemand means someone and niemand means nobody. Both refer to people. In the accusative they usually add -en: jemanden, niemanden. In the dative they add -em: jemandem, niemandem. The pronoun man means one, you, or people in general and is only used in the nominative.",
          },
          {
            type: "table",
            caption: "Personen: Kasusformen",
            head: ["Kasus", "jemand", "niemand", "Beispiel"],
            rows: [
              ["Nominativ", "jemand", "niemand", "Jemand hat angerufen. Niemand ist da."],
              ["Akkusativ", "jemanden", "niemanden", "Ich habe niemanden gesehen."],
              ["Dativ", "jemandem", "niemandem", "Ich habe mit jemandem gesprochen."],
            ],
          },
          {
            type: "example",
            de: "Man sollte jeden Tag Wasser trinken.",
            en: "One should drink water every day.",
          },
          {
            type: "example",
            de: "In Deutschland isst man viel Brot.",
            en: "In Germany people eat a lot of bread.",
          },
          {
            type: "tip",
            text: "man is not der Mann. It always takes a third person singular verb: man ist, man hat, man geht.",
          },
        ],
      },
      {
        heading: "Jeder, manche, alle",
        blocks: [
          {
            type: "paragraph",
            text: "jeder means every or each and is used only in the singular. It declines like a definite article: jeder Mann, jede Frau, jedes Kind. alle means all and is used only in the plural. manche means some and is most often used in the plural, for example manche Leute or manche Kinder.",
          },
          {
            type: "table",
            caption: "jeder, manche und alle",
            head: ["Pronomen", "Form", "Beispiel"],
            rows: [
              ["jeder", "Singular mit Endung: jeder, jede, jedes", "Jeder Schüler hat ein Buch."],
              ["jeder", "Singular mit Endung: jeder, jede, jedes", "Jedes Kind spielt gern."],
              ["manche", "meist Plural", "Manche Leute kommen später."],
              ["manche", "Singular mit Endung möglich", "Mancher Mensch lernt langsam."],
              ["alle", "nur Plural", "Alle Schüler haben ein Buch."],
            ],
          },
          {
            type: "example",
            de: "Jeder Schüler hat ein Buch.",
            en: "Every pupil has a book.",
          },
          {
            type: "example",
            de: "Alle Schüler haben ein Buch.",
            en: "All pupils have a book.",
          },
          {
            type: "tip",
            text: "Watch the verb. Jeder Schüler hat is singular. Alle Schüler haben is plural. The pronoun and the verb must match.",
          },
        ],
      },
      {
        heading: "Beide und die Endungen",
        blocks: [
          {
            type: "paragraph",
            text: "beide means both and is always plural. You can use beide before a plural noun or with the definite article: beide Kinder or die beiden Kinder. When beide stands alone, it means both of them: Beide spielen im Garten. In the dative plural without an article it takes -en: mit beiden Kindern.",
          },
          {
            type: "table",
            caption: "beide in Beispielen",
            head: ["Form", "Beispiel", "English"],
            rows: [
              ["beide + Plural", "Beide Kinder spielen im Garten.", "Both children are playing in the garden."],
              ["die beiden", "Die beiden spielen im Garten.", "The two of them are playing in the garden."],
              ["mit beiden + Dativ", "Wir gehen mit beiden Kindern spazieren.", "We are going for a walk with both children."],
              ["beide allein", "Ich habe beide eingeladen.", "I invited both of them."],
            ],
          },
          {
            type: "example",
            de: "Beide Kinder spielen im Garten.",
            en: "Both children are playing in the garden.",
          },
          {
            type: "example",
            de: "Die beiden spielen im Garten.",
            en: "The two of them are playing in the garden.",
          },
          {
            type: "tip",
            text: "Use alle for three or more and beide for exactly two. Both words need a plural verb.",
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
              ["Alle ist gut.", "Alles ist gut.", "alles means everything. alle is plural."],
              [
                "Jeder Kinder spielen draußen.",
                "Alle Kinder spielen draußen.",
                "jeder is singular. With plural Kinder, use alle.",
              ],
              ["Man haben viel Zeit.", "Man hat viel Zeit.", "man always takes a singular verb."],
              [
                "Ich habe mit jemand gesprochen.",
                "Ich habe mit jemandem gesprochen.",
                "mit takes the dative, so jemand becomes jemandem.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "etwas", de: "etwas", en: "something", part: "pronoun", audio: true },
      { id: "nichts", de: "nichts", en: "nothing", part: "pronoun", audio: true },
      {
        id: "jemand",
        de: "jemand",
        en: "someone",
        part: "pronoun",
        audio: true,
        tip: "Akkusativ: jemanden, Dativ: jemandem",
      },
      {
        id: "niemand",
        de: "niemand",
        en: "nobody",
        part: "pronoun",
        audio: true,
        tip: "Akkusativ: niemanden, Dativ: niemandem",
      },
      { id: "alle", de: "alle", en: "all (plural)", part: "pronoun", audio: true },
      { id: "manche", de: "manche", en: "some (plural)", part: "pronoun", audio: true },
      { id: "jeder", de: "jeder", en: "every, each", part: "pronoun", audio: true },
      { id: "beide", de: "beide", en: "both", part: "pronoun", audio: true },
      {
        id: "man",
        de: "man",
        en: "one, you (general)",
        part: "pronoun",
        audio: true,
        tip: "Always takes a third person singular verb.",
      },
      { id: "alles", de: "alles", en: "everything", part: "pronoun", audio: true },
      { id: "die-leute", de: "die Leute", en: "the people", part: "noun pl.", plural: "die Leute", audio: true },
      { id: "das-geschenk", de: "das Geschenk", en: "the present", part: "noun n.", plural: "die Geschenke", audio: true },
    ],
    exercises: [
      mc(
        "ip01",
        "Übung 1: Niemand",
        "Wählen Sie die richtige Form.",
        "Ich habe ___ gesehen. Die Wohnung ist leer.",
        ["niemanden", "niemand", "nichts", "jemand"],
        0,
        "The sentence refers to a person and sehen takes the accusative, so the form is niemanden.",
      ),
      mc(
        "ip02",
        "Übung 2: Alles",
        "Wählen Sie das richtige Wort.",
        "___ ist gut. Wir können gehen.",
        ["Alles", "Alle", "Jeder", "Beide"],
        0,
        "The sentence means everything is fine, so the singular pronoun alles is correct.",
      ),
      fill1(
        "ip03",
        "Übung 3: Man",
        "Ergänzen Sie das Verb in der richtigen Form.",
        "Man ___ in Deutschland viel Brot.",
        "isst",
        "man always takes a third person singular verb. The verb essen becomes isst.",
        "essen, man, Präsens",
        "People eat a lot of bread in Germany.",
      ),
      fill1(
        "ip04",
        "Übung 4: Mit jemand",
        "Ergänzen Sie die richtige Form von jemand.",
        "Ich habe mit ___ gesprochen.",
        "jemandem",
        "mit takes the dative, so jemand adds -em: mit jemandem.",
        "mit + Dativ, Person",
        "I spoke with someone.",
      ),
      mc(
        "ip05",
        "Übung 5: Kinder",
        "Wählen Sie das richtige Wort.",
        "___ Kinder spielen im Garten.",
        ["Alle", "Alles", "Jeder", "Man"],
        0,
        "Kinder is plural, so the matching pronoun is alle.",
      ),
      wo(
        "ip06",
        "Übung 6: Jeder Schüler",
        "Bauen Sie den Satz.",
        ["Jeder", "Schüler", "hat", "ein", "eigenes", "Buch."],
        "jeder stands before a singular noun and takes a singular verb. Jeder Schüler hat is singular.",
        "Every pupil has his or her own book.",
      ),
      {
        ...match(
          "ip07",
          "Übung 7: Bedeutung",
          "Verbinden Sie das Pronomen mit der englischen Bedeutung.",
          [
            ["etwas", "something"],
            ["nichts", "nothing"],
            ["jemand", "someone"],
            ["niemand", "nobody"],
            ["alle", "all (plural)"],
            ["beide", "both"],
          ],
        ),
        explain:
          "etwas and nichts are for things. jemand and niemand are for people. alle and beide are plural.",
      },
      listen(
        "ip08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Beide Kinder spielen im Garten.",
        [
          "Beide Kinder spielen im Garten.",
          "Beide Kinder spielt im Garten.",
          "Beides Kinder spielen im Garten.",
        ],
        0,
        "beide is always plural, so the verb spielen is plural. Beides is not the correct pronoun here.",
      ),
    ],
  },
  {
    id: "praeteritum-regelmaessig",
    title: "Präteritum: regelmäßige Verben",
    summary:
      "Regular simple past forms: stem plus -te endings, extra e for stems in -t or -d, and separable prefixes at the end.",
    status: "ready",
    sections: [
      {
        heading: "Wann benutzt man das Präteritum?",
        blocks: [
          {
            type: "paragraph",
            text: "The Präteritum is the simple past tense. It is used mainly in written German: stories, reports, newspapers, and biographies. In everyday speech, regular verbs often use the Perfekt instead, but you will still see the Präteritum all the time in writing.",
          },
          {
            type: "example",
            de: "Gestern machte ich die Hausaufgaben.",
            en: "Yesterday I did the homework.",
          },
          {
            type: "example",
            de: "Sie arbeitete zehn Jahre in Berlin.",
            en: "She worked in Berlin for ten years.",
          },
          {
            type: "example",
            de: "Wir kauften am Samstag ein.",
            en: "We went shopping on Saturday.",
          },
          {
            type: "tip",
            text: "In a message to a friend, you can say Gestern habe ich die Hausaufgaben gemacht. In a story or report, use Gestern machte ich die Hausaufgaben.",
          },
        ],
      },
      {
        heading: "Die Endungen",
        blocks: [
          {
            type: "paragraph",
            text: "For regular verbs, take the stem of the infinitive and add -te plus the personal ending. The ich form and the er, sie, es form have no extra ending after -te. The wir form and the sie, Sie form end in -ten, and the ihr form ends in -tet.",
          },
          {
            type: "table",
            caption: "Regelmäßige Verben im Präteritum",
            head: ["Person", "machen", "wohnen", "arbeiten"],
            rows: [
              ["ich", "machte", "wohnte", "arbeitete"],
              ["du", "machtest", "wohntest", "arbeitetest"],
              ["er, sie, es", "machte", "wohnte", "arbeitete"],
              ["wir", "machten", "wohnten", "arbeiteten"],
              ["ihr", "machtet", "wohntet", "arbeitetet"],
              ["sie, Sie", "machten", "wohnten", "arbeiteten"],
            ],
          },
          {
            type: "example",
            de: "Wir wohnten früher in einem kleinen Dorf.",
            en: "We used to live in a small village.",
          },
          {
            type: "example",
            de: "Du lerntest schnell Deutsch.",
            en: "You learned German quickly.",
          },
          {
            type: "tip",
            text: "Find the stem first: machen becomes mach, wohnen becomes wohn, lernen becomes lern. Then add the ending.",
          },
        ],
      },
      {
        heading: "Verben mit -t oder -d am Stammende",
        blocks: [
          {
            type: "paragraph",
            text: "When the stem ends in -t or -d, German adds an extra e before the past ending. This makes the forms easier to pronounce: arbeitete, wartete, redete. Verbs such as öffnen and regnen also take an extra e in the past: öffnete, regnete.",
          },
          {
            type: "table",
            caption: "Stämme mit -t und -d",
            head: ["Infinitiv", "Stamm", "ich", "er, sie, es"],
            rows: [
              ["arbeiten", "arbeit-", "arbeitete", "arbeitete"],
              ["warten", "wart-", "wartete", "wartete"],
              ["reden", "red-", "redete", "redete"],
              ["baden", "bad-", "badete", "badete"],
              ["kosten", "kost-", "kostete", "kostete"],
            ],
          },
          {
            type: "example",
            de: "Sie redete lange mit ihrer Freundin.",
            en: "She talked with her friend for a long time.",
          },
          {
            type: "example",
            de: "Das Buch kostete zwölf Euro.",
            en: "The book cost twelve euros.",
          },
          {
            type: "tip",
            text: "If the stem ends in -t or -d, say the extra e out loud: ar-bei-te-te, war-te-te, re-de-te. It helps you remember the spelling.",
          },
        ],
      },
      {
        heading: "Trennbare Verben im Präteritum",
        blocks: [
          {
            type: "paragraph",
            text: "Separable verbs keep their prefix separate in the Präteritum. The conjugated verb stands in position 2, and the prefix goes to the end of the sentence. For example, einkaufen becomes kaufte ... ein, and aufmachen becomes machte ... auf.",
          },
          {
            type: "table",
            caption: "Trennbare Verben",
            head: ["Infinitiv", "Präteritum", "Beispiel"],
            rows: [
              ["einkaufen", "kaufte ... ein", "Ich kaufte am Freitag ein."],
              ["aufmachen", "machte ... auf", "Sie machte die Tür auf."],
              ["zuhören", "hörte ... zu", "Wir hörten dem Lehrer zu."],
              ["vorbereiten", "bereitete ... vor", "Er bereitete das Essen vor."],
            ],
          },
          {
            type: "example",
            de: "Ich kaufte im Supermarkt ein.",
            en: "I went shopping at the supermarket.",
          },
          {
            type: "example",
            de: "Er bereitete das Abendessen vor.",
            en: "He prepared dinner.",
          },
          {
            type: "tip",
            text: "The prefix must be the last part of the sentence: Ich machte das Fenster auf. Not Ich aufmachte das Fenster.",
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
                "Ich arbeite gestern bis sechs.",
                "Ich arbeitete gestern bis sechs.",
                "The past tense of arbeiten is arbeitete.",
              ],
              [
                "Er machtete die Hausaufgaben.",
                "Er machte die Hausaufgaben.",
                "Regular verbs add -te to the stem. machen becomes machte, not machtete.",
              ],
              [
                "Sie redte lange.",
                "Sie redete lange.",
                "Stems ending in -d take the extra e: red- becomes redete.",
              ],
              [
                "Ich einkaufte im Supermarkt.",
                "Ich kaufte im Supermarkt ein.",
                "einkaufen is separable. The prefix ein goes to the end.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "machen", de: "machen", en: "to do, to make", part: "verb", audio: true },
      { id: "wohnen", de: "wohnen", en: "to live, to reside", part: "verb", audio: true },
      { id: "lernen", de: "lernen", en: "to learn", part: "verb", audio: true },
      { id: "kaufen", de: "kaufen", en: "to buy", part: "verb", audio: true },
      { id: "arbeiten", de: "arbeiten", en: "to work", part: "verb", audio: true, tip: "Präteritum: arbeitete" },
      { id: "warten", de: "warten", en: "to wait", part: "verb", audio: true, tip: "Präteritum: wartete" },
      { id: "reden", de: "reden", en: "to talk, to speak", part: "verb", audio: true, tip: "Präteritum: redete" },
      { id: "aufmachen", de: "aufmachen", en: "to open", part: "verb", audio: true, tip: "Separable: machte ... auf" },
      { id: "einkaufen", de: "einkaufen", en: "to go shopping", part: "verb", audio: true, tip: "Separable: kaufte ... ein" },
      { id: "zuhoeren", de: "zuhören", en: "to listen", part: "verb", audio: true, tip: "Separable: hörte ... zu" },
      { id: "gestern", de: "gestern", en: "yesterday", part: "adverb", audio: true },
      { id: "die-geschichte", de: "die Geschichte", en: "the story", part: "noun f.", plural: "die Geschichten", audio: true },
    ],
    exercises: [
      mc(
        "pr01",
        "Übung 1: Arbeiten",
        "Wählen Sie die richtige Präteritumform.",
        "Ich ___ gestern drei Stunden.",
        ["arbeitete", "arbeitet", "arbeitetet", "gearbeitet"],
        0,
        "arbeiten has a stem ending in -t, so it takes -ete. The ich form is arbeitete.",
      ),
      mc(
        "pr02",
        "Übung 2: Einkaufen",
        "Wählen Sie die richtige Präteritumform.",
        "Wir ___ am Samstag im Supermarkt ein.",
        ["kauften", "kaufte", "kauftet", "einkauften"],
        0,
        "einkaufen is separable. The wir form is kauften, and the prefix ein stands at the end.",
      ),
      fill1(
        "pr03",
        "Übung 3: Aufmachen",
        "Ergänzen Sie das Verb im Präteritum.",
        "Er ___ die Tür auf.",
        "machte",
        "aufmachen is separable. The er form is machte, and the prefix auf stays at the end.",
        "aufmachen, er, Präteritum",
        "He opened the door.",
      ),
      fill1(
        "pr04",
        "Übung 4: Warten",
        "Ergänzen Sie das Verb im Präteritum.",
        "Die Kinder ___ lange auf den Bus.",
        "warteten",
        "warten has a stem ending in -t, so it takes -ete. The plural form for die Kinder is warteten.",
        "warten, sie (Plural), Präteritum",
        "The children waited a long time for the bus.",
      ),
      wo(
        "pr05",
        "Übung 5: Das Fenster",
        "Bauen Sie den Satz.",
        ["Ich", "machte", "das", "Fenster", "auf."],
        "aufmachen is separable. The conjugated verb machte stands in position 2, and the prefix auf goes to the end.",
        "I opened the window.",
      ),
      wo(
        "pr06",
        "Übung 6: In Berlin",
        "Bauen Sie den Satz.",
        ["Sie", "arbeitete", "zehn", "Jahre", "in", "Berlin."],
        "arbeiten ends in -t, so the Präteritum stem takes -ete: arbeitete. The verb stands in position 2.",
        "She worked in Berlin for ten years.",
      ),
      {
        ...match(
          "pr07",
          "Übung 7: Formen erkennen",
          "Verbinden Sie die deutsche Präteritumform mit der englischen Bedeutung.",
          [
            ["ich machte", "I did, I made"],
            ["du wohntest", "you lived"],
            ["er arbeitete", "he worked"],
            ["wir kauften ein", "we went shopping"],
            ["ihr wartetet", "you (plural) waited"],
          ],
        ),
        explain:
          "The regular endings are -te, -test, -te, -ten, -tet, -ten. Stems in -t or -d add an extra e, as in arbeitete and wartetet.",
      },
      listen(
        "pr08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Lisa machte am Abend ihre Hausaufgaben.",
        [
          "Lisa machte am Abend ihre Hausaufgaben.",
          "Lisa macht am Abend ihre Hausaufgaben.",
          "Lisa machtet am Abend ihre Hausaufgaben.",
        ],
        0,
        "machen is regular. The third person singular in the Präteritum is machte, with no extra ending after -te.",
      ),
    ],
  },
  {
    id: "praeteritum-unregelmaessig",
    title: "Präteritum: unregelmäßige Verben",
    summary:
      "Irregular simple past forms: stem changes without -te, the core verbs sein, haben, and werden, and common strong verbs.",
    status: "ready",
    sections: [
      {
        heading: "Was ist anders als bei regelmäßigen Verben?",
        blocks: [
          {
            type: "paragraph",
            text: "Irregular verbs, also called strong verbs, change their stem vowel in the Präteritum and do not take the regular -te ending. Many common German verbs are irregular, so learn their past forms early. The ich form and the er, sie, es form are always the same.",
          },
          {
            type: "example",
            de: "Ich ging gestern ins Kino.",
            en: "I went to the cinema yesterday.",
          },
          {
            type: "example",
            de: "Sie schrieb eine E-Mail.",
            en: "She wrote an email.",
          },
          {
            type: "example",
            de: "Wir aßen um acht Uhr zu Abend.",
            en: "We ate dinner at eight o'clock.",
          },
          {
            type: "tip",
            text: "Learn two forms together: ich ging and er ging. If you know one, you know both. Then add -st for du, -en for wir and sie, and -t for ihr.",
          },
        ],
      },
      {
        heading: "Die Endungen",
        blocks: [
          {
            type: "paragraph",
            text: "In the Präteritum, irregular verbs use these endings: no ending for ich and er, sie, es; -st for du; -en for wir and sie, Sie; and -t for ihr. Some verbs add an e before the ending for easier pronunciation, for example du lasest and du aßest.",
          },
          {
            type: "table",
            caption: "Endungen bei unregelmäßigen Verben",
            head: ["Person", "gehen", "sein", "haben"],
            rows: [
              ["ich", "ging", "war", "hatte"],
              ["du", "gingst", "warst", "hattest"],
              ["er, sie, es", "ging", "war", "hatte"],
              ["wir", "gingen", "waren", "hatten"],
              ["ihr", "gingt", "wart", "hattet"],
              ["sie, Sie", "gingen", "waren", "hatten"],
            ],
          },
          {
            type: "example",
            de: "Wir gingen nach dem Essen nach Hause.",
            en: "We went home after the meal.",
          },
          {
            type: "example",
            de: "Du warst gestern sehr müde.",
            en: "You were very tired yesterday.",
          },
          {
            type: "tip",
            text: "Do not add -te to irregular verbs. The correct forms are ging, kam, schrieb, war, and hatte. Forms like gehte, kamte, schriebte, or habte do not exist.",
          },
        ],
      },
      {
        heading: "Sein, haben und werden",
        blocks: [
          {
            type: "paragraph",
            text: "sein, haben, and werden are the three most important irregular verbs. Their Präteritum forms are used constantly, even in spoken German where other verbs often use the Perfekt.",
          },
          {
            type: "table",
            caption: "sein, haben und werden im Präteritum",
            head: ["Infinitiv", "ich", "du", "er, sie, es", "wir", "ihr", "sie, Sie"],
            rows: [
              ["sein", "war", "warst", "war", "waren", "wart", "waren"],
              ["haben", "hatte", "hattest", "hatte", "hatten", "hattet", "hatten"],
              ["werden", "wurde", "wurdest", "wurde", "wurden", "wurdet", "wurden"],
            ],
          },
          {
            type: "example",
            de: "Meine Kindheit war sehr schön.",
            en: "My childhood was very nice.",
          },
          {
            type: "example",
            de: "Wir hatten früher einen Hund.",
            en: "We used to have a dog.",
          },
          {
            type: "example",
            de: "Es wurde schnell dunkel.",
            en: "It got dark quickly.",
          },
          {
            type: "tip",
            text: "In conversation you will hear Ich war zu Hause and Ich hatte keine Zeit much more often than the Perfekt forms bin gewesen and habe gehabt.",
          },
        ],
      },
      {
        heading: "Weitere wichtige Verben",
        blocks: [
          {
            type: "paragraph",
            text: "Here are common strong verbs that appear in stories, reports, and everyday conversation. The table shows the ich form and the er, sie, es form, which are identical. Learn each past form with a short example sentence.",
          },
          {
            type: "table",
            caption: "Häufige unregelmäßige Verben",
            head: ["Infinitiv", "ich", "er, sie, es", "Beispiel"],
            rows: [
              ["gehen", "ging", "ging", "Ich ging nach Hause."],
              ["kommen", "kam", "kam", "Er kam zu spät."],
              ["bleiben", "blieb", "blieb", "Wir blieben zu Hause."],
              ["fahren", "fuhr", "fuhr", "Sie fuhr nach Berlin."],
              ["sehen", "sah", "sah", "Ich sah einen Film."],
              ["lesen", "las", "las", "Er las ein Buch."],
              ["schreiben", "schrieb", "schrieb", "Ich schrieb eine Nachricht."],
              ["sprechen", "sprach", "sprach", "Sie sprach mit mir."],
              ["essen", "aß", "aß", "Wir aßen Pizza."],
              ["trinken", "trank", "trank", "Er trank Kaffee."],
              ["nehmen", "nahm", "nahm", "Ich nahm den Bus."],
              ["geben", "gab", "gab", "Sie gab mir das Buch."],
              ["finden", "fand", "fand", "Ich fand den Schlüssel nicht."],
              ["helfen", "half", "half", "Er half mir."],
              ["treffen", "traf", "traf", "Wir trafen Freunde."],
              ["schlafen", "schlief", "schlief", "Das Kind schlief acht Stunden."],
            ],
          },
          {
            type: "table",
            caption: "Trennbare unregelmäßige Verben",
            head: ["Infinitiv", "Präteritum", "Beispiel"],
            rows: [
              ["aufstehen", "stand ... auf", "Ich stand um sieben Uhr auf."],
              ["anfangen", "fing ... an", "Der Film fing um acht Uhr an."],
              ["einladen", "lud ... ein", "Wir luden Freunde ein."],
              ["einschlafen", "schlief ... ein", "Das Kind schlief schnell ein."],
            ],
          },
          {
            type: "example",
            de: "Der Film fing um acht Uhr an.",
            en: "The film started at eight o'clock.",
          },
          {
            type: "tip",
            text: "Read short stories aloud and mark the past forms. The more often you see ging, kam, sah, and schrieb in context, the easier they become.",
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
                "Ich gehte gestern ins Kino.",
                "Ich ging gestern ins Kino.",
                "gehen is irregular. The Präteritum is ging, without -te.",
              ],
              [
                "Er habte keine Zeit.",
                "Er hatte keine Zeit.",
                "haben uses the irregular Präteritum form hatte.",
              ],
              [
                "Sie schreibte einen Brief.",
                "Sie schrieb einen Brief.",
                "schreiben becomes schrieb in the Präteritum.",
              ],
              [
                "Wir sind gestern ins Kino gingen.",
                "Wir gingen gestern ins Kino.",
                "The Präteritum needs no auxiliary verb. gingen is already the full past form.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "gehen", de: "gehen", en: "to go", part: "verb", audio: true, tip: "Präteritum: ging" },
      { id: "kommen", de: "kommen", en: "to come", part: "verb", audio: true, tip: "Präteritum: kam" },
      { id: "bleiben", de: "bleiben", en: "to stay", part: "verb", audio: true, tip: "Präteritum: blieb" },
      { id: "fahren", de: "fahren", en: "to go, to drive", part: "verb", audio: true, tip: "Präteritum: fuhr" },
      { id: "sehen", de: "sehen", en: "to see", part: "verb", audio: true, tip: "Präteritum: sah" },
      { id: "schreiben", de: "schreiben", en: "to write", part: "verb", audio: true, tip: "Präteritum: schrieb" },
      { id: "sprechen", de: "sprechen", en: "to speak", part: "verb", audio: true, tip: "Präteritum: sprach" },
      { id: "essen", de: "essen", en: "to eat", part: "verb", audio: true, tip: "Präteritum: aß" },
      { id: "trinken", de: "trinken", en: "to drink", part: "verb", audio: true, tip: "Präteritum: trank" },
      { id: "nehmen", de: "nehmen", en: "to take", part: "verb", audio: true, tip: "Präteritum: nahm" },
      { id: "sein", de: "sein", en: "to be", part: "verb", audio: true, tip: "Präteritum: ich war, du warst, er war" },
      { id: "haben", de: "haben", en: "to have", part: "verb", audio: true, tip: "Präteritum: ich hatte, du hattest, er hatte" },
    ],
    exercises: [
      mc(
        "pu01",
        "Übung 1: Sein",
        "Wählen Sie die richtige Präteritumform.",
        "Ich ___ gestern zu Hause.",
        ["war", "warst", "waren", "wurde"],
        0,
        "sein has the Präteritum form war in the ich form. warst is for du, and waren is for wir or sie.",
      ),
      mc(
        "pu02",
        "Übung 2: Fahren",
        "Wählen Sie die richtige Präteritumform.",
        "Wir ___ am Wochenende nach Hamburg.",
        ["fuhren", "fahrt", "fuhrt", "gefahren"],
        0,
        "fahren becomes fuhr in the Präteritum. The wir form adds -en: fuhren.",
      ),
      fill1(
        "pu03",
        "Übung 3: Schreiben",
        "Ergänzen Sie das Verb im Präteritum.",
        "Er ___ eine lange E-Mail.",
        "schrieb",
        "schreiben is irregular. The er form in the Präteritum is schrieb.",
        "schreiben, er, Präteritum",
        "He wrote a long email.",
      ),
      fill1(
        "pu04",
        "Übung 4: Lesen",
        "Ergänzen Sie das Verb im Präteritum.",
        "Er ___ gestern Abend ein Buch.",
        "las",
        "lesen changes its stem vowel in the Präteritum. The er form is las.",
        "lesen, er, Präteritum",
        "Yesterday evening he read a book.",
      ),
      wo(
        "pu05",
        "Übung 5: Essen",
        "Bauen Sie den Satz.",
        ["Wir", "aßen", "um", "acht", "Uhr", "zusammen."],
        "aßen is the Präteritum of essen for wir. The verb stands in position 2.",
        "We ate together at eight o'clock.",
      ),
      wo(
        "pu06",
        "Übung 6: Der Film",
        "Bauen Sie den Satz.",
        ["Der", "Film", "fing", "um", "acht", "Uhr", "an."],
        "anfangen is separable and irregular. The conjugated form fing stands in position 2, and the prefix an goes to the end.",
        "The film started at eight o'clock.",
      ),
      {
        ...match(
          "pu07",
          "Übung 7: Formen erkennen",
          "Verbinden Sie die deutsche Präteritumform mit der englischen Bedeutung.",
          [
            ["ich ging", "I went"],
            ["du warst", "you were"],
            ["er schrieb", "he wrote"],
            ["sie aß", "she ate"],
            ["wir nahmen", "we took"],
          ],
        ),
        explain:
          "Irregular verbs change their stem and take no -te ending. The ich form and the er, sie, es form are the same.",
      },
      listen(
        "pu08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Das Kind schlief schnell ein.",
        [
          "Das Kind schlief schnell ein.",
          "Das Kind schlafte schnell ein.",
          "Das Kind schliefte schnell ein.",
        ],
        0,
        "einschlafen is irregular and separable. The Präteritum is schlief, and the prefix ein stands at the end.",
      ),
    ],
  },
  {
    id: "als-nebensatz",
    title: "Nebensätze mit als",
    summary:
      "Clauses with als for one-time past events: verb-final word order, inversion in the main clause, and the contrast with wenn.",
    status: "ready",
    sections: [
      {
        heading: "Wann benutzt man als?",
        blocks: [
          {
            type: "paragraph",
            text: "Use als for a single event or a single period in the past. In English it often translates as when. The action happened once and is finished now, so the sentence usually uses the Präteritum.",
          },
          {
            type: "example",
            de: "Als ich Kind war, wohnte ich auf dem Land.",
            en: "When I was a child, I lived in the countryside.",
          },
          {
            type: "example",
            de: "Als wir nach Berlin zogen, war ich zehn Jahre alt.",
            en: "When we moved to Berlin, I was ten years old.",
          },
          {
            type: "example",
            de: "Ich sah ihn, als ich aus dem Bus stieg.",
            en: "I saw him when I got off the bus.",
          },
          {
            type: "tip",
            text: "Ask yourself: did this happen once in the past? If yes, use als. If it happened repeatedly, or if it is present or future, use wenn.",
          },
        ],
      },
      {
        heading: "Als oder wenn?",
        blocks: [
          {
            type: "paragraph",
            text: "Both als and wenn can mean when in English, but German separates them clearly. als is only for the past and only for a one-time event or period. wenn is for repeated past events, for the present, and for the future.",
          },
          {
            type: "table",
            caption: "als und wenn im Vergleich",
            head: ["Situation", "Wort", "Beispiel"],
            rows: [
              ["einmalige Situation in der Vergangenheit", "als", "Als ich zwölf war, lernte ich Klavier."],
              ["wiederholte Situation in der Vergangenheit", "wenn", "Immer wenn wir im Urlaub waren, gingen wir schwimmen."],
              ["Gegenwart", "wenn", "Wenn ich Zeit habe, rufe ich dich an."],
              ["Zukunft", "wenn", "Wenn ich morgen fertig bin, komme ich vorbei."],
            ],
          },
          {
            type: "example",
            de: "Immer wenn wir Ferien hatten, fuhren wir zu unseren Großeltern.",
            en: "Whenever we had holidays, we went to our grandparents.",
          },
          {
            type: "tip",
            text: "wann is used in questions such as Wann kommst du? It is not the conjunction for when clauses.",
          },
        ],
      },
      {
        heading: "Das Verb am Ende",
        blocks: [
          {
            type: "paragraph",
            text: "als introduces a subordinate clause, so the conjugated verb goes to the end. Separable prefixes join the verb at the end: ankam, aufstand, anfing. The main clause can come before or after the als clause.",
          },
          {
            type: "table",
            caption: "Hauptsatz und als-Satz",
            head: ["Hauptsatz", "Nebensatz mit als"],
            rows: [
              ["Ich spielte viel Fußball,", "als ich ein Kind war."],
              ["Wir machten das Licht aus,", "als der Film begann."],
              ["Sie rief ihre Mutter an,", "als sie in München ankam."],
              ["Er wachte auf,", "als der Wecker klingelte."],
            ],
          },
          {
            type: "example",
            de: "Wir machten das Licht aus, als der Film begann.",
            en: "We turned off the light when the film started.",
          },
          {
            type: "example",
            de: "Sie rief ihre Mutter an, als sie in München ankam.",
            en: "She called her mother when she arrived in Munich.",
          },
          {
            type: "tip",
            text: "Look at the end of the als clause. The verb must be the last word: als ich ein Kind war, als der Film begann, als sie ankam.",
          },
        ],
      },
      {
        heading: "Als am Satzanfang",
        blocks: [
          {
            type: "paragraph",
            text: "When the als clause comes first, it occupies position 1 of the whole sentence. The main clause then starts with its conjugated verb, followed by the subject. Do not put the subject directly after the comma.",
          },
          {
            type: "table",
            caption: "Inversion nach dem als-Satz",
            head: ["als-Satz zuerst", "Hauptsatz mit dem Verb zuerst"],
            rows: [
              ["Als ich ein Kind war,", "spielte ich gern draußen."],
              ["Als wir in Köln lebten,", "besuchten wir oft den Dom."],
              ["Als der Film begann,", "machten wir das Licht aus."],
              ["Als sie nach Hause kam,", "war sie sehr müde."],
            ],
          },
          {
            type: "example",
            de: "Als ich ein Kind war, spielte ich gern draußen.",
            en: "When I was a child, I liked playing outside.",
          },
          {
            type: "example",
            de: "Als wir ankamen, war das Hotel geschlossen.",
            en: "When we arrived, the hotel was closed.",
          },
          {
            type: "tip",
            text: "Compare the two orders: Ich spielte gern draußen, als ich ein Kind war. Als ich ein Kind war, spielte ich gern draußen. In both sentences the als clause keeps the verb at the end.",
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
                "Wenn ich Kind war, spielte ich viel Fußball.",
                "Als ich Kind war, spielte ich viel Fußball.",
                "This is one period in the past, so German uses als.",
              ],
              [
                "Als ich zwölf war, ich lernte Klavier.",
                "Als ich zwölf war, lernte ich Klavier.",
                "After a fronted als clause, the main verb comes before the subject.",
              ],
              [
                "Immer als wir im Urlaub waren, gingen wir schwimmen.",
                "Immer wenn wir im Urlaub waren, gingen wir schwimmen.",
                "A repeated past situation takes wenn.",
              ],
              [
                "Als wir ankamen, das Hotel war geschlossen.",
                "Als wir ankamen, war das Hotel geschlossen.",
                "The fronted als clause occupies position 1, so the main verb war comes next.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      {
        id: "als",
        de: "als",
        en: "when (one-time past event)",
        part: "conjunction",
        audio: true,
        tip: "Only for a single event or period in the past.",
      },
      {
        id: "wenn",
        de: "wenn",
        en: "when, whenever, if",
        part: "conjunction",
        audio: true,
        tip: "For repeated past events, present, and future.",
      },
      {
        id: "die-kindheit",
        de: "die Kindheit",
        en: "the childhood",
        part: "noun f.",
        plural: "die Kindheiten",
        audio: true,
      },
      { id: "der-wecker", de: "der Wecker", en: "the alarm clock", part: "noun m.", plural: "die Wecker", audio: true },
      { id: "klingeln", de: "klingeln", en: "to ring", part: "verb", audio: true },
      { id: "aufstehen", de: "aufstehen", en: "to get up", part: "verb", audio: true, tip: "Präteritum: stand auf" },
      { id: "ankommen", de: "ankommen", en: "to arrive", part: "verb", audio: true, tip: "Präteritum: kam an" },
      { id: "das-licht", de: "das Licht", en: "the light", part: "noun n.", plural: "die Lichter", audio: true },
      { id: "der-urlaub", de: "der Urlaub", en: "the holiday, the vacation", part: "noun m.", plural: "die Urlaube", audio: true },
      { id: "der-film", de: "der Film", en: "the film", part: "noun m.", plural: "die Filme", audio: true },
      { id: "die-schule", de: "die Schule", en: "the school", part: "noun f.", plural: "die Schulen", audio: true },
      { id: "das-spiel", de: "das Spiel", en: "the game", part: "noun n.", plural: "die Spiele", audio: true },
    ],
    exercises: [
      mc(
        "al01",
        "Übung 1: Als oder wenn?",
        "Wählen Sie das richtige Wort.",
        "___ ich ein Kind war, wohnte ich auf dem Land.",
        ["Als", "Wenn", "Wann", "Wie"],
        0,
        "The sentence describes one period in the past, so German uses als.",
      ),
      mc(
        "al02",
        "Übung 2: Immer",
        "Wählen Sie das richtige Wort.",
        "Immer ___ wir im Urlaub waren, gingen wir schwimmen.",
        ["als", "wenn", "wann", "dass"],
        1,
        "The word immer signals a repeated past situation, so the conjunction is wenn.",
      ),
      fill1(
        "al03",
        "Übung 3: Kindheit",
        "Ergänzen Sie die Konjunktion.",
        "___ ich zwölf war, lernte ich Klavier.",
        "Als",
        "This is a one-time period in the past. Use als at the start of the clause.",
        "einmalige Situation in der Vergangenheit",
        "When I was twelve, I learned piano.",
      ),
      fill1(
        "al04",
        "Übung 4: Nach Hause",
        "Ergänzen Sie die Konjunktion.",
        "Ich war sehr müde, ___ ich nach Hause kam.",
        "als",
        "The sentence describes one event in the past: coming home. Use als in the subordinate clause.",
        "einmaliges Ereignis in der Vergangenheit",
        "I was very tired when I came home.",
      ),
      wo(
        "al05",
        "Übung 5: Als Kind",
        "Bauen Sie den Satz.",
        ["Als ich", "Kind", "war,", "spielte ich", "viel", "Fußball."],
        "The als clause comes first. The main clause starts with the verb spielte, followed by the subject ich.",
        "When I was a child, I played a lot of football.",
      ),
      wo(
        "al06",
        "Übung 6: Der Film",
        "Bauen Sie den Satz.",
        ["Wir", "machten", "das", "Licht", "aus,", "als", "der", "Film", "begann."],
        "In the main clause, aus is the separable prefix of ausmachen. In the als clause, the conjugated verb begann stands at the end.",
        "We turned off the light when the film started.",
      ),
      {
        ...match(
          "al07",
          "Übung 7: Bedeutung",
          "Verbinden Sie den deutschen Satz mit der englischen Übersetzung.",
          [
            [
              "Als ich Kind war, spielte ich viel Fußball.",
              "When I was a child, I played a lot of football.",
            ],
            [
              "Immer wenn wir im Urlaub waren, gingen wir schwimmen.",
              "Whenever we were on holiday, we went swimming.",
            ],
            [
              "Als der Film begann, machten wir das Licht aus.",
              "When the film started, we turned off the light.",
            ],
            [
              "Wenn ich morgen Zeit habe, rufe ich dich an.",
              "If I have time tomorrow, I will call you.",
            ],
          ],
        ),
        explain:
          "Use als for a one-time past event. Use wenn for repeated past events, for the present, and for the future.",
      },
      listen(
        "al08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Als wir ankamen, war das Hotel geschlossen.",
        [
          "Als wir ankamen, war das Hotel geschlossen.",
          "Als wir ankamen, das Hotel war geschlossen.",
          "Wenn wir ankamen, war das Hotel geschlossen.",
        ],
        0,
        "The arrival was one event in the past, so the conjunction is als. After the fronted clause, the main verb war comes before the subject das Hotel.",
      ),
    ],
  },
  {
    id: "kindheit",
    title: "Wie war Ihre Kindheit?",
    summary:
      "Describe childhood with Präteritum and Perfekt, als and wenn, and useful phrases for school, games, family, and memories.",
    status: "ready",
    sections: [
      {
        heading: "Über die Kindheit sprechen: Zeitformen",
        blocks: [
          {
            type: "paragraph",
            text: "When you talk about your childhood, you describe past situations and past events. Use the Präteritum for states, routines, and background: war, hatte, wohnte, spielte. Use the Perfekt in conversation for single experiences: Ich habe Fußball gespielt. Wir sind ans Meer gefahren.",
          },
          {
            type: "table",
            caption: "Präteritum und Perfekt bei Kindheitserinnerungen",
            head: ["Funktion", "Zeitform", "Beispiel"],
            rows: [
              ["Zustand oder Gewohnheit beschreiben", "Präteritum", "Wir wohnten auf dem Land. Ich hatte viele Freunde."],
              ["Einzelne Erlebnisse im Gespräch erzählen", "Perfekt", "Ich habe in der Schule viel gelernt. Wir sind ans Meer gefahren."],
              ["Einmaliges Ereignis mit als", "als + Präteritum", "Als ich sieben war, kam ich in die Schule."],
            ],
          },
          {
            type: "example",
            de: "Meine Kindheit war sehr schön.",
            en: "My childhood was very nice.",
          },
          {
            type: "example",
            de: "Wir wohnten in einem kleinen Dorf.",
            en: "We lived in a small village.",
          },
          {
            type: "example",
            de: "Im Sommer sind wir oft ans Meer gefahren.",
            en: "In summer we often went to the sea.",
          },
          {
            type: "tip",
            text: "Set the scene with two or three Präteritum sentences, then tell individual experiences in the tense that feels natural. In spoken German, Perfekt is very common for single actions.",
          },
        ],
      },
      {
        heading: "Als, wenn und damals",
        blocks: [
          {
            type: "paragraph",
            text: "Childhood memories often combine als, wenn, früher, and damals. Use als for a one-time past period or event, and wenn for something that happened again and again. früher and damals are adverbs that place the action in the past.",
          },
          {
            type: "table",
            caption: "Zeit und Wiederholung in der Vergangenheit",
            head: ["Ausdruck", "Bedeutung", "Beispiel"],
            rows: [
              ["als", "einmalige Situation in der Vergangenheit", "Als ich sechs war, lernte ich schwimmen."],
              ["wenn", "wiederholte Situation in der Vergangenheit", "Wenn wir Ferien hatten, fuhren wir zu Oma."],
              ["früher", "in der Vergangenheit allgemein", "Früher spielten wir viel draußen."],
              ["damals", "zu jener Zeit", "Damals wohnten wir in Hamburg."],
            ],
          },
          {
            type: "example",
            de: "Als ich klein war, spielte ich jeden Tag im Garten.",
            en: "When I was little, I played in the garden every day.",
          },
          {
            type: "example",
            de: "Immer wenn wir Ferien hatten, fuhren wir zu meinen Großeltern.",
            en: "Whenever we had holidays, we went to my grandparents.",
          },
          {
            type: "example",
            de: "Damals gab es noch kein Internet.",
            en: "Back then there was no internet yet.",
          },
          {
            type: "tip",
            text: "When früher or damals comes first, the verb follows immediately: Früher spielten wir viel draußen. Damals wohnten wir in Hamburg.",
          },
        ],
      },
      {
        heading: "Schule, Spiele und Freizeit",
        blocks: [
          {
            type: "paragraph",
            text: "Useful phrases help you talk about everyday life as a child. Combine topics such as school, games, family, and daily routines with the past tense. Add frequency words like oft, jeden Tag, manchmal, immer, and nie to make your story more natural.",
          },
          {
            type: "table",
            caption: "Wortfelder für die Kindheit",
            head: ["Thema", "Ausdrücke", "Beispiel"],
            rows: [
              ["Schule", "zur Schule gehen, Hausaufgaben machen, Unterricht haben", "Ich ging gern zur Schule."],
              ["Spiele", "Fußball spielen, Fahrrad fahren, Verstecken spielen", "Wir spielten jeden Nachmittag Fußball."],
              ["Familie", "die Großeltern besuchen, mit den Eltern verreisen", "Im Sommer besuchten wir unsere Großeltern."],
              ["Tagesablauf", "aufstehen, frühstücken, schlafen gehen", "Ich stand um sieben Uhr auf."],
            ],
          },
          {
            type: "example",
            de: "Ich stand um sieben Uhr auf und frühstückte mit meiner Familie.",
            en: "I got up at seven o'clock and had breakfast with my family.",
          },
          {
            type: "example",
            de: "Am Nachmittag spielten wir oft Fußball im Park.",
            en: "In the afternoon we often played football in the park.",
          },
          {
            type: "example",
            de: "Manchmal besuchten wir unsere Großeltern auf dem Land.",
            en: "Sometimes we visited our grandparents in the countryside.",
          },
          {
            type: "tip",
            text: "For single events in conversation, switch to Perfekt: Wir haben im Garten Verstecken gespielt. Ich habe meine Großeltern besucht.",
          },
        ],
      },
      {
        heading: "Eine Kindheit beschreiben: Muster und Redemittel",
        blocks: [
          {
            type: "paragraph",
            text: "A short talk or text about childhood can follow five simple steps: introduction, family, school, free time, and a final feeling. This structure works well in speaking exams and in short written texts.",
          },
          {
            type: "table",
            caption: "Aufbau einer Kindheitsbeschreibung",
            head: ["Abschnitt", "Frage", "Beispielsätze"],
            rows: [
              ["Einleitung", "Wo und wann?", "Ich bin in einem kleinen Dorf aufgewachsen. Ich hatte eine glückliche Kindheit."],
              ["Familie", "Wer war da?", "Ich hatte einen Bruder und eine Schwester. Meine Eltern arbeiteten viel."],
              ["Schule", "Wie war die Schule?", "Als ich sechs war, kam ich in die Schule. Ich ging gern zur Schule."],
              ["Freizeit", "Was hast du gemacht?", "In meiner Freizeit spielte ich Fußball und fuhr Fahrrad. Im Sommer besuchten wir oft unsere Großeltern."],
              ["Fazit", "Wie war es?", "Meine Kindheit war sehr schön. Ich denke gern daran zurück."],
            ],
          },
          {
            type: "example",
            de: "Als ich Kind war, wohnten wir in einem kleinen Haus mit einem großen Garten.",
            en: "When I was a child, we lived in a small house with a big garden.",
          },
          {
            type: "example",
            de: "Ich habe viele schöne Erinnerungen an diese Zeit.",
            en: "I have many nice memories of this time.",
          },
          {
            type: "tip",
            text: "Start with two or three Präteritum sentences to set the scene, add details in Perfekt or Präteritum, and finish with your feelings.",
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
                "Als ich Kind war, ich spielte jeden Tag im Garten.",
                "Als ich Kind war, spielte ich jeden Tag im Garten.",
                "After a fronted als clause, the main verb comes before the subject.",
              ],
              [
                "Wir sind in einem Dorf gewohnt.",
                "Wir haben in einem Dorf gewohnt.",
                "wohnen takes haben in the Perfekt. The Präteritum wohnten is also correct.",
              ],
              [
                "Immer als wir Ferien hatten, fuhren wir ans Meer.",
                "Immer wenn wir Ferien hatten, fuhren wir ans Meer.",
                "A repeated past situation takes wenn.",
              ],
              [
                "Ich war in die Schule gegangen.",
                "Ich bin in die Schule gegangen.",
                "gehen uses sein in the Perfekt because it expresses movement.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      {
        id: "die-kindheit",
        de: "die Kindheit",
        en: "the childhood",
        part: "noun f.",
        plural: "die Kindheiten",
        audio: true,
      },
      {
        id: "die-erinnerung",
        de: "die Erinnerung",
        en: "the memory",
        part: "noun f.",
        plural: "die Erinnerungen",
        audio: true,
      },
      { id: "das-dorf", de: "das Dorf", en: "the village", part: "noun n.", plural: "die Dörfer", audio: true },
      { id: "der-garten", de: "der Garten", en: "the garden", part: "noun m.", plural: "die Gärten", audio: true },
      {
        id: "die-grosseltern",
        de: "die Großeltern",
        en: "the grandparents",
        part: "noun pl.",
        plural: "die Großeltern",
        audio: true,
      },
      { id: "die-schule", de: "die Schule", en: "the school", part: "noun f.", plural: "die Schulen", audio: true },
      { id: "der-freund", de: "der Freund", en: "the friend", part: "noun m.", plural: "die Freunde", audio: true },
      {
        id: "die-freundin",
        de: "die Freundin",
        en: "the female friend",
        part: "noun f.",
        plural: "die Freundinnen",
        audio: true,
      },
      { id: "die-ferien", de: "die Ferien", en: "the holidays", part: "noun pl.", plural: "die Ferien", audio: true },
      { id: "spielen", de: "spielen", en: "to play", part: "verb", audio: true },
      {
        id: "aufwachsen",
        de: "aufwachsen",
        en: "to grow up",
        part: "verb",
        audio: true,
        tip: "Präteritum: wuchs auf",
      },
      { id: "besuchen", de: "besuchen", en: "to visit", part: "verb", audio: true },
    ],
    exercises: [
      mc(
        "ki01",
        "Übung 1: Die Kindheit",
        "Wählen Sie die richtige Präteritumform.",
        "Meine Kindheit ___ sehr schön.",
        ["war", "bin", "ist", "hat"],
        0,
        "The sentence describes a past state, and sein has the Präteritum form war.",
      ),
      mc(
        "ki02",
        "Übung 2: Ans Meer",
        "Wählen Sie die richtige Form.",
        "Im Sommer ___ wir ans Meer gefahren.",
        ["sind", "haben", "waren", "hatten"],
        0,
        "fahren expresses movement, so the Perfekt uses sein: wir sind gefahren.",
      ),
      fill1(
        "ki03",
        "Übung 3: Als ich sechs war",
        "Ergänzen Sie das Verb im Präteritum.",
        "Als ich sechs ___, kam ich in die Schule.",
        "war",
        "The sentence describes a past state with sein. The ich form in the Präteritum is war.",
        "sein, ich, Präteritum",
        "When I was six, I started school.",
      ),
      fill1(
        "ki04",
        "Übung 4: Im Dorf",
        "Ergänzen Sie das Verb im Präteritum.",
        "Wir ___ in einem kleinen Dorf.",
        "wohnten",
        "wohnen is regular. The wir form in the Präteritum adds -ten to the stem: wohnten.",
        "wohnen, wir, Präteritum",
        "We lived in a small village.",
      ),
      wo(
        "ki05",
        "Übung 5: Im Garten",
        "Bauen Sie den Satz.",
        ["Als ich", "klein", "war,", "spielte ich", "jeden", "Tag", "im", "Garten."],
        "The als clause comes first. The main clause starts with the verb spielte, followed by the subject ich.",
        "When I was little, I played in the garden every day.",
      ),
      wo(
        "ki06",
        "Übung 6: Im Sommer",
        "Bauen Sie den Satz.",
        ["Im", "Sommer", "fuhren", "wir", "oft", "zu", "unseren", "Großeltern."],
        "Im Sommer occupies position 1, so the verb fuhren comes before the subject wir. fahren has the Präteritum form fuhren.",
        "In summer we often went to our grandparents.",
      ),
      {
        ...match(
          "ki07",
          "Übung 7: Bedeutung",
          "Verbinden Sie den deutschen Satz mit der englischen Übersetzung.",
          [
            ["Ich bin in einem Dorf aufgewachsen.", "I grew up in a village."],
            ["Ich hatte viele Freunde in der Schule.", "I had many friends at school."],
            ["Im Sommer fuhren wir ans Meer.", "In summer we went to the sea."],
            [
              "Als ich klein war, spielte ich viel draußen.",
              "When I was little, I played outside a lot.",
            ],
            ["Meine Kindheit war sehr glücklich.", "My childhood was very happy."],
          ],
        ),
        explain:
          "Childhood stories often use war, hatte, and Präteritum forms such as wohnten, spielten, and fuhren.",
      },
      listen(
        "ki08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Als ich Kind war, wohnten wir in einem kleinen Dorf.",
        [
          "Als ich Kind war, wohnten wir in einem kleinen Dorf.",
          "Als ich Kind war, wir wohnten in einem kleinen Dorf.",
          "Wenn ich Kind war, wohnten wir in einem kleinen Dorf.",
        ],
        0,
        "The sentence describes one period in the past, so it uses als. After the fronted clause, the verb wohnten comes before the subject wir.",
      ),
    ],
  },
];
