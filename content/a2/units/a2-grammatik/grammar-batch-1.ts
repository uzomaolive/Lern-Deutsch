import type { Lesson } from "../../../schema";
import { mc, fill1, wo, match, listen, cards } from "../lesson-helpers";

export const grammarBatch1: Lesson[] = [
  {
    id: "adjektivendungen-dativ",
    title: "Adjektivendungen: Dativ",
    summary:
      "Adjective endings in the dative after der-words, ein-words, and without an article. In the dative, almost every adjective ends in -en.",
    status: "ready",
    sections: [
      {
        heading: "Wann brauchen wir den Dativ?",
        blocks: [
          {
            type: "paragraph",
            text: "The dative marks the indirect object, usually the person who receives something or whom an action helps or pleases. It also follows a small group of prepositions and verbs. Common dative prepositions are mit, nach, aus, zu, von, bei, seit, and gegenüber. Two-way prepositions also take the dative when they describe a location: in der Wohnung, auf dem Tisch.",
          },
          {
            type: "example",
            de: "Ich fahre mit dem Zug nach Berlin.",
            en: "I am going to Berlin by train.",
          },
          {
            type: "example",
            de: "Das Geschenk gefällt meiner Schwester.",
            en: "My sister likes the gift.",
          },
          {
            type: "tip",
            text: "Learn these verb patterns as chunks: helfen + Dativ, danken + Dativ, gefallen + Dativ, gehören + Dativ, passen + Dativ.",
          },
        ],
      },
      {
        heading: "Nach der-Wörtern: immer -en",
        blocks: [
          {
            type: "table",
            caption: "Schwache Endungen im Dativ",
            head: ["Genus", "Nominativ", "Dativ"],
            rows: [
              ["maskulin", "der gute Mann", "dem guten Mann"],
              ["feminin", "die gute Frau", "der guten Frau"],
              ["neutrum", "das gute Kind", "dem guten Kind"],
              ["Plural", "die guten Kinder", "den guten Kindern"],
            ],
          },
          {
            type: "paragraph",
            text: "After der-words such as der, die, das, dieser, jener, and welcher, every dative adjective ends in -en, in all genders and in the plural. The article already shows the case clearly, so the adjective stays weak. Note that the plural noun also adds -n: den guten Kindern.",
          },
          {
            type: "example",
            de: "Das Buch gehört dem alten Lehrer.",
            en: "The book belongs to the old teacher.",
          },
          {
            type: "example",
            de: "Das Geschenk gefällt dem kleinen Kind.",
            en: "The child likes the gift.",
          },
          {
            type: "tip",
            text: "Common contractions keep the same adjective ending: in dem becomes im, an dem becomes am, bei dem becomes beim, von dem becomes vom, zu dem becomes zum, and zu der becomes zur. For example: im kleinen Haus, beim alten Arzt.",
          },
        ],
      },
      {
        heading: "Nach ein- und kein-Wörtern: immer -en",
        blocks: [
          {
            type: "table",
            caption: "Gemischte Endungen im Dativ",
            head: ["Genus", "Nominativ", "Dativ"],
            rows: [
              ["maskulin", "ein guter Mann", "einem guten Mann"],
              ["feminin", "eine gute Frau", "einer guten Frau"],
              ["neutrum", "ein gutes Kind", "einem guten Kind"],
              ["Plural", "keine guten Kinder", "keinen guten Kindern"],
            ],
          },
          {
            type: "paragraph",
            text: "After ein-words such as ein, kein, mein, dein, sein, ihr, unser, and euer, the dative adjective also ends in -en in every gender. In the dative, the indefinite articles show the case: einem, einer, einem, keinen. The adjective simply follows with -en.",
          },
          {
            type: "example",
            de: "Wir wohnen in einer kleinen Wohnung.",
            en: "We live in a small apartment.",
          },
          {
            type: "example",
            de: "Ich helfe meiner kleinen Schwester.",
            en: "I help my little sister.",
          },
          {
            type: "example",
            de: "Sie kommt mit ihren freundlichen Eltern.",
            en: "She is coming with her friendly parents.",
          },
        ],
      },
      {
        heading: "Ohne Artikel: -em, -er, -en",
        blocks: [
          {
            type: "table",
            caption: "Starke Endungen im Dativ",
            head: ["Genus", "Beispiel", "Endung"],
            rows: [
              ["maskulin", "mit gutem Wein", "-em"],
              ["feminin", "mit guter Milch", "-er"],
              ["neutrum", "mit gutem Brot", "-em"],
              ["Plural", "mit guten Freunden", "-en"],
            ],
          },
          {
            type: "paragraph",
            text: "Without an article, the adjective has to show the case itself. In the dative it looks like the definite article: -em for masculine and neuter, -er for feminine, and -en for plural. Masculine and neuter share -em, and plural still takes -en.",
          },
          {
            type: "example",
            de: "Wir feiern mit guten Freunden.",
            en: "We are celebrating with good friends.",
          },
          {
            type: "example",
            de: "Sie kommt aus einer kleinen Stadt.",
            en: "She comes from a small town.",
          },
          {
            type: "tip",
            text: "Without an article, check the gender of the noun first, then choose -em, -er, or -en. In the plural, the noun also adds -n: mit guten Freunden.",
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
                "Ich fahre mit dem neue Zug.",
                "Ich fahre mit dem neuen Zug.",
                "After dem in the dative, the adjective takes -en.",
              ],
              [
                "Wir wohnen in einer kleine Wohnung.",
                "Wir wohnen in einer kleinen Wohnung.",
                "After einer in the dative, the adjective takes -en.",
              ],
              [
                "Sie hilft ihrer kleine Schwester.",
                "Sie hilft ihrer kleinen Schwester.",
                "Dative feminine after ihrer also takes -en.",
              ],
              [
                "Mit guten Freunde ist es schön.",
                "Mit guten Freunden ist es schön.",
                "In the dative plural, the noun also adds -n.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "die-wohnung", de: "die Wohnung", en: "the apartment", part: "noun f.", plural: "die Wohnungen", audio: true },
      { id: "der-freund", de: "der Freund", en: "the friend", part: "noun m.", plural: "die Freunde", audio: true },
      { id: "das-haus", de: "das Haus", en: "the house", part: "noun n.", plural: "die Häuser", audio: true },
      { id: "das-auto", de: "das Auto", en: "the car", part: "noun n.", plural: "die Autos", audio: true },
      { id: "die-stadt", de: "die Stadt", en: "the city", part: "noun f.", plural: "die Städte", audio: true },
      { id: "der-zug", de: "der Zug", en: "the train", part: "noun m.", plural: "die Züge", audio: true },
      { id: "die-arbeit", de: "die Arbeit", en: "the work", part: "noun f.", plural: "die Arbeiten", audio: true },
      { id: "das-geschenk", de: "das Geschenk", en: "the gift", part: "noun n.", plural: "die Geschenke", audio: true },
      { id: "helfen", de: "helfen", en: "to help", part: "verb", audio: true },
      { id: "gefallen", de: "gefallen", en: "to please, to be liked by", part: "verb", audio: true },
      { id: "freundlich", de: "freundlich", en: "friendly", part: "adjective", audio: true },
      { id: "schoen", de: "schön", en: "beautiful, nice", part: "adjective", audio: true },
    ],
    exercises: [
      mc(
        "dad01",
        "Übung 1: Nach dem",
        "Wählen Sie die richtige Endung.",
        "Ich fahre mit dem neu___ Zug.",
        ["-en", "-er", "-e"],
        0,
        "After dem in the dative, the adjective takes -en: mit dem neuen Zug.",
      ),
      mc(
        "dad02",
        "Übung 2: Nach einer",
        "Wählen Sie die richtige Endung.",
        "Wir wohnen in einer klein___ Wohnung.",
        ["-e", "-en", "-er"],
        1,
        "After einer in the dative, the adjective also takes -en: in einer kleinen Wohnung.",
      ),
      fill1(
        "dad03",
        "Übung 3: Nach dem",
        "Ergänzen Sie das Adjektiv.",
        "Ich helfe dem ___ Mann.",
        "freundlichen",
        "helfen takes the dative, and after dem the adjective ends in -en: dem freundlichen Mann.",
        "helfen + Dativ",
        "I help the friendly man.",
      ),
      fill1(
        "dad04",
        "Übung 4: Ohne Artikel",
        "Ergänzen Sie das Adjektiv.",
        "Wir spielen mit ___ Kindern.",
        "freundlichen",
        "Without an article in the dative plural, the adjective takes -en: mit freundlichen Kindern.",
        "mit + Dativ Plural",
        "We are playing with friendly children.",
      ),
      {
        ...match(
          "dad05",
          "Übung 5: Dativ erkennen",
          "Verbinden Sie den deutschen Ausdruck mit der englischen Übersetzung.",
          [
            ["mit dem neuen Zug", "with the new train"],
            ["in einer kleinen Wohnung", "in a small apartment"],
            ["nach dem langen Tag", "after the long day"],
            ["mit guten Freunden", "with good friends"],
          ],
        ),
        explain: "Every phrase is dative. After der- and ein-words the adjective ends in -en, and without an article the ending is -em, -er, or -en.",
      },
      wo(
        "dad06",
        "Übung 6: Die Schwester",
        "Bauen Sie den Satz.",
        ["Ich", "helfe", "meiner", "kleinen", "Schwester."],
        "helfen takes the dative. After meiner, the adjective takes -en: meiner kleinen Schwester.",
        "I help my little sister.",
      ),
      wo(
        "dad07",
        "Übung 7: Das neue Auto",
        "Bauen Sie den Satz.",
        ["Wir", "fahren", "mit", "dem", "neuen", "Auto", "in", "die", "Stadt."],
        "mit + dative: dem neuen Auto. The adjective after dem ends in -en.",
        "We are driving to the city in the new car.",
      ),
      {
        ...cards(
          "dad08",
          "Übung 8: Dativ üben",
          "Sagen Sie die Form laut, dann drehen Sie die Karte um.",
          [
            { front: "dem kleinen Kind", back: "to the small child (dative)" },
            { front: "einer guten Freundin", back: "to a good friend (dative)" },
            { front: "mit gutem Wein", back: "with good wine (dative)" },
            { front: "mit freundlichen Kindern", back: "with friendly children (dative plural)" },
          ],
        ),
        explain: "After dem and einer the adjective takes -en. Without an article, use -em for masculine and neuter, -er for feminine, and -en for plural.",
      },
    ],
  },
  {
    id: "genitiv",
    title: "Der Genitiv",
    summary:
      "The fourth case: possession with des and der, noun endings, von + dative as an alternative, and the most common genitive prepositions.",
    status: "ready",
    sections: [
      {
        heading: "Was ist der Genitiv?",
        blocks: [
          {
            type: "paragraph",
            text: "The genitive shows possession and close belonging. It answers the question Wessen? (whose?). Instead of saying the car of my brother, German puts the owner in the genitive: das Auto meines Bruders. The genitive is common in written German and in formal speech.",
          },
          {
            type: "example",
            de: "Das ist das Auto meines Bruders.",
            en: "This is my brother's car.",
          },
          {
            type: "example",
            de: "Die Tasche der Frau ist blau.",
            en: "The woman's bag is blue.",
          },
          {
            type: "tip",
            text: "Ask Wessen? to find the genitive. The genitive phrase usually stands directly after the thing it describes.",
          },
        ],
      },
      {
        heading: "Artikel im Genitiv",
        blocks: [
          {
            type: "table",
            caption: "Der Genitiv mit der-Wörtern und ein-Wörtern",
            head: ["Genus", "Nominativ", "Genitiv mit der-Wort", "Genitiv mit ein-Wort"],
            rows: [
              ["maskulin", "der Mann", "des Mannes", "eines Mannes"],
              ["feminin", "die Frau", "der Frau", "einer Frau"],
              ["neutrum", "das Kind", "des Kindes", "eines Kindes"],
              ["Plural", "die Kinder", "der Kinder", "keiner Kinder"],
            ],
          },
          {
            type: "paragraph",
            text: "Masculine and neuter nouns add -s or -es in the genitive: des Mannes, des Kindes, des Autos, des Bruders. Feminine and plural nouns do not change. The feminine genitive article der looks like the dative feminine article, so the article alone does not tell you the case. Look at the noun and the context.",
          },
          {
            type: "example",
            de: "Das ist das Zimmer des Kindes.",
            en: "This is the child's room.",
          },
          {
            type: "example",
            de: "Die Türen der Wohnung sind weiß.",
            en: "The doors of the apartment are white.",
          },
          {
            type: "tip",
            text: "Short masculine and neuter nouns often take -es: des Kindes, des Mannes, des Hauses. Many longer nouns take -s: des Autos, des Bruders, des Fensters.",
          },
        ],
      },
      {
        heading: "Genitiv oder von + Dativ?",
        blocks: [
          {
            type: "paragraph",
            text: "In everyday speech, German often uses von + dative instead of the genitive: das Auto von meinem Bruder. Both forms are correct, but the genitive is shorter and sounds more formal. In exams and formal writing, prefer the genitive for possession.",
          },
          {
            type: "table",
            caption: "Zwei Wege für den Besitz",
            head: ["Genitiv", "von + Dativ"],
            rows: [
              ["das Auto meines Bruders", "das Auto von meinem Bruder"],
              ["die Tasche meiner Schwester", "die Tasche von meiner Schwester"],
              ["die Farbe des Autos", "die Farbe von dem Auto"],
            ],
          },
          {
            type: "example",
            de: "Die Wohnung meiner Eltern ist groß.",
            en: "My parents' apartment is big.",
          },
          {
            type: "example",
            de: "Die Wohnung von meinen Eltern ist groß.",
            en: "My parents' apartment is big.",
          },
          {
            type: "tip",
            text: "Do not mix the two forms. Use either meines Bruders or von meinem Bruder. A form like von meines Bruders is wrong.",
          },
        ],
      },
      {
        heading: "Genitiv nach Präpositionen",
        blocks: [
          {
            type: "paragraph",
            text: "A few prepositions take the genitive: wegen (because of), trotz (despite), statt (instead of), and während (during). They are typical of written and formal German.",
          },
          {
            type: "table",
            caption: "Präpositionen mit Genitiv",
            head: ["Präposition", "Beispiel", "Bedeutung"],
            rows: [
              ["wegen", "wegen des Regens", "because of the rain"],
              ["trotz", "trotz der Kälte", "despite the cold"],
              ["statt", "statt des Autos", "instead of the car"],
              ["während", "während des Kurses", "during the course"],
            ],
          },
          {
            type: "example",
            de: "Ich bleibe wegen des Regens zu Hause.",
            en: "I am staying at home because of the rain.",
          },
          {
            type: "example",
            de: "Während des Kurses sprechen wir nur Deutsch.",
            en: "During the course we speak only German.",
          },
          {
            type: "tip",
            text: "In casual speech you may hear wegen dem Regen. In standard German and in exams, use wegen des Regens.",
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
                "Das ist das Auto von meines Bruders.",
                "Das ist das Auto meines Bruders.",
                "Do not combine von with the genitive. Use the genitive alone or von + dative: von meinem Bruder.",
              ],
              [
                "Die Tasche der Mann ist neu.",
                "Die Tasche des Mannes ist neu.",
                "Der Mann becomes des Mannes in the genitive.",
              ],
              [
                "Das ist das Zimmer des Kind.",
                "Das ist das Zimmer des Kindes.",
                "Masculine and neuter nouns take -es or -s in the genitive.",
              ],
              [
                "Ich bleibe wegen dem Regen zu Hause.",
                "Ich bleibe wegen des Regens zu Hause.",
                "The preposition wegen takes the genitive in standard German.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "der-bruder", de: "der Bruder", en: "the brother", part: "noun m.", plural: "die Brüder", audio: true },
      { id: "die-schwester", de: "die Schwester", en: "the sister", part: "noun f.", plural: "die Schwestern", audio: true },
      { id: "der-freund", de: "der Freund", en: "the friend", part: "noun m.", plural: "die Freunde", audio: true },
      { id: "das-auto", de: "das Auto", en: "the car", part: "noun n.", plural: "die Autos", audio: true },
      { id: "das-buch", de: "das Buch", en: "the book", part: "noun n.", plural: "die Bücher", audio: true },
      { id: "die-tasche", de: "die Tasche", en: "the bag", part: "noun f.", plural: "die Taschen", audio: true },
      { id: "die-farbe", de: "die Farbe", en: "the color", part: "noun f.", plural: "die Farben", audio: true },
      { id: "die-tuer", de: "die Tür", en: "the door", part: "noun f.", plural: "die Türen", audio: true },
      { id: "das-fenster", de: "das Fenster", en: "the window", part: "noun n.", plural: "die Fenster", audio: true },
      { id: "die-wohnung", de: "die Wohnung", en: "the apartment", part: "noun f.", plural: "die Wohnungen", audio: true },
      { id: "wessen", de: "wessen", en: "whose", part: "question word", audio: true },
      { id: "wegen", de: "wegen", en: "because of", part: "preposition", audio: true },
    ],
    exercises: [
      mc(
        "gen01",
        "Übung 1: Maskulin",
        "Wählen Sie die richtige Form.",
        "Das ist das Auto ___ Bruders.",
        ["mein", "meines", "meinem"],
        1,
        "Bruder is masculine, and the genitive form of mein is meines: meines Bruders.",
      ),
      mc(
        "gen02",
        "Übung 2: Feminin",
        "Wählen Sie den richtigen Artikel.",
        "Die Tasche ___ Frau ist schön.",
        ["der", "des", "dem"],
        0,
        "Frau is feminine, so the genitive article is der: der Frau.",
      ),
      fill1(
        "gen03",
        "Übung 3: Neutrum",
        "Ergänzen Sie den Artikel.",
        "Das ist das Zimmer ___ Kindes.",
        "des",
        "Kind is neuter, so the genitive article is des: des Kindes.",
        "das Kind im Genitiv",
        "This is the child's room.",
      ),
      fill1(
        "gen04",
        "Übung 4: Feminin",
        "Ergänzen Sie den Artikel.",
        "Die Farbe ___ Wand ist weiß.",
        "der",
        "Wand is feminine, so the genitive article is der: der Wand.",
        "die Wand im Genitiv",
        "The color of the wall is white.",
      ),
      {
        ...match(
          "gen05",
          "Übung 5: Genitiv erkennen",
          "Verbinden Sie den deutschen Ausdruck mit der englischen Übersetzung.",
          [
            ["das Buch meines Bruders", "my brother's book"],
            ["die Tasche meiner Schwester", "my sister's bag"],
            ["die Farbe des Autos", "the color of the car"],
            ["die Türen der Wohnung", "the doors of the apartment"],
          ],
        ),
        explain: "Each phrase answers Wessen? or describes what belongs to something. Masculine and neuter use des, feminine uses der, and plural uses der.",
      },
      wo(
        "gen06",
        "Übung 6: Die Farbe",
        "Bauen Sie den Satz.",
        ["Die", "Farbe", "des", "Autos", "ist", "rot."],
        "The genitive phrase des Autos stands between the noun and the verb: Die Farbe des Autos ist rot.",
        "The color of the car is red.",
      ),
      listen(
        "gen07",
        "Übung 7: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Das ist das Zimmer meines Bruders.",
        [
          "Das ist das Zimmer meines Bruders.",
          "Das ist das Zimmer meinem Bruder.",
          "Das ist das Zimmer mein Bruder.",
        ],
        0,
        "The possessive precedes the masculine noun Bruder in the genitive: meines Bruders.",
      ),
      {
        ...cards(
          "gen08",
          "Übung 8: Genitiv üben",
          "Sagen Sie die Form laut, dann drehen Sie die Karte um.",
          [
            { front: "meines Bruders", back: "of my brother (genitive)" },
            { front: "meiner Schwester", back: "of my sister (genitive)" },
            { front: "des Kindes", back: "of the child (genitive)" },
            { front: "der Wohnung", back: "of the apartment (genitive)" },
          ],
        ),
        explain: "Masculine and neuter nouns add -s or -es and use des or eines. Feminine and plural nouns stay unchanged and use der or einer.",
      },
    ],
  },
  {
    id: "adjektivendungen-genitiv",
    title: "Adjektivendungen: Genitiv",
    summary:
      "Adjective endings in the genitive: always -en after articles, and -en or -er without an article.",
    status: "ready",
    sections: [
      {
        heading: "Die Regel im Überblick",
        blocks: [
          {
            type: "paragraph",
            text: "In the genitive, the adjective almost always ends in -en. That is true after der-words and after ein-words, in every gender and in the plural. Only adjectives without an article have a different ending in the feminine and plural.",
          },
          {
            type: "example",
            de: "Das ist das Auto meines guten Freundes.",
            en: "This is my good friend's car.",
          },
          {
            type: "example",
            de: "Die Farbe der alten Wand gefällt mir.",
            en: "I like the color of the old wall.",
          },
          {
            type: "tip",
            text: "If there is an article before the adjective in the genitive, the ending is -en. You do not need to check the gender first.",
          },
        ],
      },
      {
        heading: "Nach der-Wörtern: immer -en",
        blocks: [
          {
            type: "table",
            caption: "Schwache Endungen im Genitiv",
            head: ["Genus", "Beispiel", "Endung"],
            rows: [
              ["maskulin", "des guten Mannes", "-en"],
              ["feminin", "der guten Frau", "-en"],
              ["neutrum", "des guten Kindes", "-en"],
              ["Plural", "der guten Freunde", "-en"],
            ],
          },
          {
            type: "paragraph",
            text: "After des, der, and the other der-words, the genitive adjective always takes -en. The noun still carries the masculine or neuter genitive ending -es or -s: des guten Mannes, des guten Kindes. Feminine and plural nouns do not change: der guten Frau, der guten Freunde.",
          },
          {
            type: "example",
            de: "Die Tasche der freundlichen Frau ist neu.",
            en: "The friendly woman's bag is new.",
          },
          {
            type: "example",
            de: "Die Fenster des alten Hauses sind groß.",
            en: "The windows of the old house are big.",
          },
        ],
      },
      {
        heading: "Nach ein- und kein-Wörtern: immer -en",
        blocks: [
          {
            type: "table",
            caption: "Gemischte Endungen im Genitiv",
            head: ["Genus", "Beispiel", "Endung"],
            rows: [
              ["maskulin", "eines guten Mannes", "-en"],
              ["feminin", "einer guten Frau", "-en"],
              ["neutrum", "eines guten Kindes", "-en"],
              ["Plural", "keiner guten Freunde", "-en"],
            ],
          },
          {
            type: "paragraph",
            text: "After ein-words in the genitive such as eines, einer, keines, meines, deines, and seiner, the adjective also takes -en. The article changes, but the adjective ending stays the same in every gender.",
          },
          {
            type: "example",
            de: "Das ist das Buch meiner guten Freundin.",
            en: "This is my good friend's book.",
          },
          {
            type: "example",
            de: "Das ist das Zimmer meines kleinen Bruders.",
            en: "This is my little brother's room.",
          },
        ],
      },
      {
        heading: "Ohne Artikel: -en und -er",
        blocks: [
          {
            type: "table",
            caption: "Starke Endungen im Genitiv",
            head: ["Genus", "Beispiel", "Endung"],
            rows: [
              ["maskulin", "der Geschmack guten Weines", "-en"],
              ["feminin", "der Geruch frischer Luft", "-er"],
              ["neutrum", "ein Glas kalten Wassers", "-en"],
              ["Plural", "die Hilfe guter Freunde", "-er"],
            ],
          },
          {
            type: "paragraph",
            text: "Without an article, the adjective carries part of the case signal. Masculine and neuter take -en, because the noun already shows the genitive with -es or -s. Feminine and plural take -er. This structure appears mainly in formal writing and fixed phrases.",
          },
          {
            type: "example",
            de: "Der Geruch frischen Brotes ist wunderbar.",
            en: "The smell of fresh bread is wonderful.",
          },
          {
            type: "example",
            de: "Die Hilfe guter Freunde ist wichtig.",
            en: "The help of good friends is important.",
          },
          {
            type: "tip",
            text: "Learn these phrases as patterns: ein Glas kalten Wassers, der Geschmack guten Weines, die Hilfe guter Freunde.",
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
                "die Farbe des neuer Autos",
                "die Farbe des neuen Autos",
                "After des in the genitive, the adjective takes -en.",
              ],
              [
                "das Buch meiner gute Schwester",
                "das Buch meiner guten Schwester",
                "After meiner in the genitive, the adjective takes -en.",
              ],
              [
                "der Geschmack gutes Weines",
                "der Geschmack guten Weines",
                "Without an article, masculine and neuter genitive adjectives take -en.",
              ],
              [
                "die Hilfe einer guter Freundin",
                "die Hilfe einer guten Freundin",
                "After einer in the genitive, the adjective takes -en.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "das-auto", de: "das Auto", en: "the car", part: "noun n.", plural: "die Autos", audio: true },
      { id: "die-farbe", de: "die Farbe", en: "the color", part: "noun f.", plural: "die Farben", audio: true },
      { id: "das-buch", de: "das Buch", en: "the book", part: "noun n.", plural: "die Bücher", audio: true },
      { id: "die-tasche", de: "die Tasche", en: "the bag", part: "noun f.", plural: "die Taschen", audio: true },
      { id: "die-wohnung", de: "die Wohnung", en: "the apartment", part: "noun f.", plural: "die Wohnungen", audio: true },
      { id: "der-garten", de: "der Garten", en: "the garden", part: "noun m.", plural: "die Gärten", audio: true },
      { id: "das-fenster", de: "das Fenster", en: "the window", part: "noun n.", plural: "die Fenster", audio: true },
      { id: "die-arbeit", de: "die Arbeit", en: "the work", part: "noun f.", plural: "die Arbeiten", audio: true },
      { id: "gut", de: "gut", en: "good", part: "adjective", audio: true },
      { id: "neu", de: "neu", en: "new", part: "adjective", audio: true },
      { id: "alt", de: "alt", en: "old", part: "adjective", audio: true },
      { id: "ruhig", de: "ruhig", en: "quiet, calm", part: "adjective", audio: true },
    ],
    exercises: [
      mc(
        "gad01",
        "Übung 1: Nach des",
        "Wählen Sie die richtige Endung.",
        "Das ist das Auto des ___ Mannes.",
        ["gute", "guten", "guter"],
        1,
        "After des in the genitive, the adjective takes -en: des guten Mannes.",
      ),
      mc(
        "gad02",
        "Übung 2: Ohne Artikel",
        "Wählen Sie die richtige Endung.",
        "Der Geruch ___ Brotes ist lecker.",
        ["frisches", "frischen", "frischer"],
        1,
        "Without an article, a masculine or neuter adjective in the genitive takes -en: frischen Brotes. The noun already carries the genitive ending -es.",
      ),
      fill1(
        "gad03",
        "Übung 3: Das Haus",
        "Ergänzen Sie das Adjektiv.",
        "Die Farbe des ___ Hauses gefällt mir.",
        "neuen",
        "After des in the genitive, the adjective takes -en: des neuen Hauses.",
        "das Haus im Genitiv",
        "I like the color of the new house.",
      ),
      fill1(
        "gad04",
        "Übung 4: Die Wohnung",
        "Ergänzen Sie das Adjektiv.",
        "Die Miete einer ___ Wohnung ist hoch.",
        "ruhigen",
        "After einer in the genitive, the adjective takes -en: einer ruhigen Wohnung.",
        "eine Wohnung im Genitiv",
        "The rent for a quiet apartment is high.",
      ),
      {
        ...match(
          "gad05",
          "Übung 5: Genitiv erkennen",
          "Verbinden Sie den deutschen Ausdruck mit der englischen Übersetzung.",
          [
            ["das Auto meines guten Freundes", "my good friend's car"],
            ["die Tasche meiner kleinen Schwester", "my little sister's bag"],
            ["die Farbe des neuen Autos", "the color of the new car"],
            ["die Fenster der alten Wohnung", "the windows of the old apartment"],
          ],
        ),
        explain: "In all four phrases the adjective comes before a noun in the genitive. After a der-word or ein-word in the genitive, the adjective ends in -en.",
      },
      wo(
        "gad06",
        "Übung 6: Die Fenster",
        "Bauen Sie den Satz.",
        ["Die", "Fenster", "der", "alten", "Wohnung", "sind", "groß."],
        "der alten Wohnung is genitive feminine: die Wohnung becomes der Wohnung, and the adjective takes -en.",
        "The windows of the old apartment are big.",
      ),
      listen(
        "gad07",
        "Übung 7: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Das ist das Buch meiner guten Freundin.",
        [
          "meiner guten Freundin",
          "meiner gute Freundin",
          "meiner guter Freundin",
        ],
        0,
        "In the genitive feminine after meiner, the adjective takes -en: meiner guten Freundin.",
      ),
      {
        ...cards(
          "gad08",
          "Übung 8: Endungen üben",
          "Sagen Sie die Form laut, dann drehen Sie die Karte um.",
          [
            { front: "des neuen Autos", back: "of the new car (genitive)" },
            { front: "der alten Wohnung", back: "of the old apartment (genitive)" },
            { front: "meines guten Freundes", back: "of my good friend (genitive)" },
            { front: "einer ruhigen Straße", back: "of a quiet street (genitive)" },
          ],
        ),
        explain: "After articles in the genitive, adjectives end in -en in every gender. Without an article, masculine and neuter also take -en, while feminine and plural take -er.",
      },
    ],
  },
  {
    id: "obwohl",
    title: "Nebensätze mit obwohl",
    summary:
      "Contrast clauses with obwohl and verb-final word order, plus the difference between obwohl and trotzdem.",
    status: "ready",
    sections: [
      {
        heading: "Was bedeutet obwohl?",
        blocks: [
          {
            type: "paragraph",
            text: "Obwohl means although or even though. It introduces a contrast: the main clause says something you would not expect from the obwohl clause. Obwohl es regnet, gehe ich spazieren. It is raining, and still I go for a walk.",
          },
          {
            type: "example",
            de: "Obwohl ich müde bin, lerne ich Deutsch.",
            en: "Although I am tired, I am learning German.",
          },
          {
            type: "example",
            de: "Er kommt nicht, obwohl er Zeit hat.",
            en: "He is not coming, although he has time.",
          },
          {
            type: "tip",
            text: "Obwohl introduces a contrast, not a reason. If you want to give a reason, use weil: Ich bleibe zu Hause, weil es regnet.",
          },
        ],
      },
      {
        heading: "Wortstellung: das Verb am Ende",
        blocks: [
          {
            type: "paragraph",
            text: "Obwohl is a subordinating conjunction. The conjugated verb moves to the end of the obwohl clause. If the obwohl clause comes first, the main clause follows with its verb in position one and the subject after it.",
          },
          {
            type: "table",
            caption: "Zwei Reihenfolgen",
            head: ["Reihenfolge", "Beispiel"],
            rows: [
              ["Nebensatz zuerst", "Obwohl es regnet, gehe ich spazieren."],
              ["Hauptsatz zuerst", "Ich gehe spazieren, obwohl es regnet."],
            ],
          },
          {
            type: "example",
            de: "Obwohl das Essen teuer war, hat es gut geschmeckt.",
            en: "Although the meal was expensive, it tasted good.",
          },
          {
            type: "example",
            de: "Ich gehe spazieren, obwohl es regnet.",
            en: "I am going for a walk although it is raining.",
          },
          {
            type: "tip",
            text: "Put a comma between the two clauses. After a fronted obwohl clause, do not start the main clause with ich or er. Start with the verb: Obwohl ich müde bin, lerne ich Deutsch.",
          },
        ],
      },
      {
        heading: "obwohl oder trotzdem?",
        blocks: [
          {
            type: "paragraph",
            text: "Both words express a contrast, but they work differently. Obwohl connects a subordinate clause and sends the verb to the end. Trotzdem is an adverb in a main clause and pushes the verb to position two.",
          },
          {
            type: "table",
            caption: "obwohl und trotzdem",
            head: ["Wort", "Satzbau", "Beispiel"],
            rows: [
              ["obwohl", "Nebensatz, Verb am Ende", "Obwohl es regnet, gehe ich spazieren."],
              ["trotzdem", "Hauptsatz, Verb in Position 2", "Es regnet. Trotzdem gehe ich spazieren."],
              ["weil", "Nebensatz, Verb am Ende", "Ich bleibe zu Hause, weil es regnet."],
            ],
          },
          {
            type: "example",
            de: "Es regnet. Trotzdem gehe ich spazieren.",
            en: "It is raining. Nevertheless, I am going for a walk.",
          },
          {
            type: "example",
            de: "Ich bin müde. Trotzdem lerne ich Deutsch.",
            en: "I am tired. Nevertheless, I am learning German.",
          },
          {
            type: "tip",
            text: "Use either obwohl or trotzdem to connect the contrast, not both in the same sentence. Say Obwohl es regnet, gehe ich spazieren or Es regnet, trotzdem gehe ich spazieren. A sentence like Obwohl es regnet, trotzdem gehe ich spazieren is wrong in careful German.",
          },
        ],
      },
      {
        heading: "Sätze mit obwohl bauen",
        blocks: [
          {
            type: "paragraph",
            text: "To build a sentence, start with the two facts and choose the surprising one for the obwohl clause. Keep the conjugated verb at the end of that clause. If the obwohl clause comes first, put a comma after it and begin the main clause with its verb.",
          },
          {
            type: "example",
            de: "Obwohl der Kurs schwer ist, macht er Spaß.",
            en: "Although the course is difficult, it is fun.",
          },
          {
            type: "example",
            de: "Wir gehen heute aus, obwohl wir viel Arbeit haben.",
            en: "We are going out today although we have a lot of work.",
          },
          {
            type: "tip",
            text: "Check the verb at the end of the obwohl clause. If it is not last, the sentence is wrong: Obwohl ich müde bin, not Obwohl ich bin müde.",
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
                "Obwohl ich bin müde, lerne ich Deutsch.",
                "Obwohl ich müde bin, lerne ich Deutsch.",
                "In an obwohl clause, the conjugated verb goes to the end.",
              ],
              [
                "Obwohl es regnet, trotzdem gehe ich spazieren.",
                "Obwohl es regnet, gehe ich spazieren.",
                "Use one contrast connector, not both obwohl and trotzdem.",
              ],
              [
                "Obwohl ich müde bin, ich lerne Deutsch.",
                "Obwohl ich müde bin, lerne ich Deutsch.",
                "After a fronted subordinate clause, the main clause starts with its verb.",
              ],
              [
                "Er kommt nicht, obwohl er hat Zeit.",
                "Er kommt nicht, obwohl er Zeit hat.",
                "The conjugated verb hat stands at the end of the obwohl clause.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "obwohl", de: "obwohl", en: "although, even though", part: "conjunction", audio: true },
      { id: "trotzdem", de: "trotzdem", en: "nevertheless, anyway", part: "adverb", audio: true },
      { id: "regnen", de: "regnen", en: "to rain", part: "verb", audio: true },
      { id: "muede", de: "müde", en: "tired", part: "adjective", audio: true },
      { id: "teuer", de: "teuer", en: "expensive", part: "adjective", audio: true },
      { id: "wichtig", de: "wichtig", en: "important", part: "adjective", audio: true },
      { id: "die-pruefung", de: "die Prüfung", en: "the exam", part: "noun f.", plural: "die Prüfungen", audio: true },
      { id: "das-gewitter", de: "das Gewitter", en: "the thunderstorm", part: "noun n.", plural: "die Gewitter", audio: true },
      { id: "der-regenschirm", de: "der Regenschirm", en: "the umbrella", part: "noun m.", plural: "die Regenschirme", audio: true },
      { id: "die-arbeit", de: "die Arbeit", en: "the work", part: "noun f.", plural: "die Arbeiten", audio: true },
      { id: "das-essen", de: "das Essen", en: "the meal, the food", part: "noun n.", plural: "die Essen", audio: true },
      { id: "der-freund", de: "der Freund", en: "the friend", part: "noun m.", plural: "die Freunde", audio: true },
    ],
    exercises: [
      mc(
        "obw01",
        "Übung 1: Welches Wort?",
        "Wählen Sie das richtige Wort.",
        "___ es regnet, gehe ich spazieren.",
        ["Obwohl", "Trotzdem", "Deshalb"],
        0,
        "Obwohl introduces a contrast clause and sends the verb to the end. Trotzdem and deshalb need a main clause with the verb in position two.",
      ),
      mc(
        "obw02",
        "Übung 2: Das Verb am Ende",
        "Welche Verbform passt?",
        "Ich gehe spazieren, obwohl es ___.",
        ["regnet", "regnen", "regne"],
        0,
        "In the obwohl clause the conjugated verb goes to the end: es regnet.",
      ),
      fill1(
        "obw03",
        "Übung 3: Müde",
        "Ergänzen Sie das Verb.",
        "Obwohl ich müde ___, lerne ich Deutsch.",
        "bin",
        "The verb of the obwohl clause goes to the end: Obwohl ich müde bin.",
        "sein, ich",
        "Although I am tired, I am learning German.",
      ),
      fill1(
        "obw04",
        "Übung 4: Keine Zeit",
        "Ergänzen Sie das Verb.",
        "Er kommt nicht, obwohl er Zeit ___.",
        "hat",
        "In the subordinate clause the conjugated verb stands at the end: obwohl er Zeit hat.",
        "haben, er",
        "He is not coming although he has time.",
      ),
      {
        ...match(
          "obw05",
          "Übung 5: Sätze verbinden",
          "Verbinden Sie die Satzteile zu sinnvollen Sätzen.",
          [
            ["Obwohl es regnet,", "gehe ich spazieren."],
            ["Obwohl ich müde bin,", "lerne ich Deutsch."],
            ["Obwohl das Essen teuer war,", "hat es gut geschmeckt."],
            ["Er kommt nicht,", "obwohl er Zeit hat."],
          ],
        ),
        explain: "Each obwohl clause has its verb at the end. When the obwohl clause comes first, the main clause starts with its verb.",
      },
      wo(
        "obw06",
        "Übung 6: Kalt",
        "Bauen Sie den Satz.",
        ["Obwohl", "es", "kalt", "ist,", "gehe", "ich", "schwimmen."],
        "In the obwohl clause the verb ist stands at the end. After the fronted clause, the main clause starts with gehe, then the subject ich.",
        "Although it is cold, I go swimming.",
      ),
      wo(
        "obw07",
        "Übung 7: Deutsch lernen",
        "Bauen Sie den Satz.",
        ["Ich", "lerne", "Deutsch,", "obwohl", "ich", "müde", "bin."],
        "The main clause comes first, then obwohl introduces the subordinate clause with the verb bin at the end.",
        "I am learning German although I am tired.",
      ),
      listen(
        "obw08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Obwohl es regnet, gehe ich spazieren.",
        [
          "Obwohl es regnet, gehe ich spazieren.",
          "Obwohl es regnet, ich gehe spazieren.",
          "Obwohl regnet es, gehe ich spazieren.",
        ],
        0,
        "Obwohl sends the verb to the end (es regnet), and the main clause then starts with its verb: gehe ich spazieren.",
      ),
    ],
  },
  {
    id: "indirekte-fragen",
    title: "Indirekte Fragen",
    summary:
      "Polite indirect questions: keep the question word or use ob for yes/no questions, and move the conjugated verb to the end.",
    status: "ready",
    sections: [
      {
        heading: "Was ist eine indirekte Frage?",
        blocks: [
          {
            type: "paragraph",
            text: "An indirect question reports or asks a question inside a larger sentence. Direct: Wo ist der Bahnhof? Indirect: Können Sie mir sagen, wo der Bahnhof ist? Indirect questions sound polite and are very common in everyday German.",
          },
          {
            type: "example",
            de: "Können Sie mir sagen, wo der Bahnhof ist?",
            en: "Can you tell me where the station is?",
          },
          {
            type: "example",
            de: "Ich weiß nicht, wann der Zug kommt.",
            en: "I do not know when the train comes.",
          },
          {
            type: "tip",
            text: "An indirect question is a subordinate clause. That means the conjugated verb moves to the end.",
          },
        ],
      },
      {
        heading: "W-Wort bleibt, Verb ans Ende",
        blocks: [
          {
            type: "paragraph",
            text: "If the direct question begins with a question word such as wo, wann, wie, was, wer, woher, or wohin, keep that word. It becomes the connector of the subordinate clause, and the verb goes to the end.",
          },
          {
            type: "table",
            caption: "Direkte und indirekte W-Fragen",
            head: ["Direkte Frage", "Indirekte Frage"],
            rows: [
              ["Wo ist der Bahnhof?", "Können Sie mir sagen, wo der Bahnhof ist?"],
              ["Wann kommt der Zug?", "Ich weiß nicht, wann der Zug kommt."],
              ["Wie heißt die Straße?", "Weißt du, wie die Straße heißt?"],
              ["Wo wohnst du?", "Darf ich fragen, wo du wohnst?"],
            ],
          },
          {
            type: "example",
            de: "Können Sie mir sagen, wo das Hotel ist?",
            en: "Can you tell me where the hotel is?",
          },
          {
            type: "example",
            de: "Weißt du, wie die Straße heißt?",
            en: "Do you know what the street is called?",
          },
          {
            type: "tip",
            text: "Do not keep the verb in position two. Say Kannst du mir sagen, wo das Hotel ist, not wo ist das Hotel.",
          },
        ],
      },
      {
        heading: "Ja-Nein-Fragen mit ob",
        blocks: [
          {
            type: "paragraph",
            text: "If the direct question has no question word, use ob (whether or if). The clause still has the verb at the end. Use ob only for yes/no questions.",
          },
          {
            type: "table",
            caption: "Direkte Ja-Nein-Frage und indirekte Frage",
            head: ["Direkte Frage", "Indirekte Frage"],
            rows: [
              ["Kommt der Bus?", "Können Sie mir sagen, ob der Bus kommt?"],
              ["Ist das Museum offen?", "Weißt du, ob das Museum offen ist?"],
              ["Hat er Zeit?", "Ich frage, ob er Zeit hat."],
            ],
          },
          {
            type: "example",
            de: "Ich möchte wissen, ob der Zug pünktlich kommt.",
            en: "I would like to know whether the train arrives on time.",
          },
          {
            type: "example",
            de: "Weißt du, ob das Museum heute offen ist?",
            en: "Do you know whether the museum is open today?",
          },
          {
            type: "tip",
            text: "Use ob, not wenn, for an indirect yes/no question. Wenn introduces a condition or a repeated event: Wenn es regnet, bleibe ich zu Hause.",
          },
        ],
      },
      {
        heading: "Höfliche Redemittel",
        blocks: [
          {
            type: "paragraph",
            text: "Indirect questions are useful for polite requests because they sound softer than a direct question. Start with a phrase such as Können Sie mir sagen, Wissen Sie, Weißt du, Darf ich fragen, or Ich möchte wissen. Then add the indirect question with the verb at the end.",
          },
          {
            type: "table",
            caption: "Höfliche Einleitungen",
            head: ["Einleitung", "Beispiel"],
            rows: [
              ["Können Sie mir sagen, ...?", "Können Sie mir sagen, wo der Bahnhof ist?"],
              ["Wissen Sie, ...?", "Wissen Sie, ob der Bus kommt?"],
              ["Weißt du, ...?", "Weißt du, wann der Zug kommt?"],
              ["Ich möchte wissen, ...", "Ich möchte wissen, wie die Straße heißt."],
            ],
          },
          {
            type: "example",
            de: "Entschuldigung, können Sie mir sagen, wo das Hotel ist?",
            en: "Excuse me, can you tell me where the hotel is?",
          },
          {
            type: "example",
            de: "Darf ich fragen, woher Sie kommen?",
            en: "May I ask where you are from?",
          },
          {
            type: "tip",
            text: "The comma before the indirect question is required. The whole sentence takes a question mark only when the main clause is a question: Können Sie mir sagen, wo das Hotel ist? When the main clause is a statement, use a period: Ich weiß nicht, wo das Hotel ist.",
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
                "Können Sie mir sagen, wo ist der Bahnhof?",
                "Können Sie mir sagen, wo der Bahnhof ist?",
                "An indirect question is a subordinate clause, so the verb goes to the end.",
              ],
              [
                "Ich weiß nicht, wenn der Zug kommt.",
                "Ich weiß nicht, wann der Zug kommt.",
                "For a question about time, use wann. Wenn introduces a condition or a repeated event.",
              ],
              [
                "Weißt du, kommt der Bus?",
                "Weißt du, ob der Bus kommt?",
                "A yes/no question becomes an ob clause with the verb at the end.",
              ],
              [
                "Ich frage, ob kommt er.",
                "Ich frage, ob er kommt.",
                "The subject follows ob, and the conjugated verb stands at the end.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "die-frage", de: "die Frage", en: "the question", part: "noun f.", plural: "die Fragen", audio: true },
      { id: "die-antwort", de: "die Antwort", en: "the answer", part: "noun f.", plural: "die Antworten", audio: true },
      { id: "der-bahnhof", de: "der Bahnhof", en: "the train station", part: "noun m.", plural: "die Bahnhöfe", audio: true },
      { id: "das-hotel", de: "das Hotel", en: "the hotel", part: "noun n.", plural: "die Hotels", audio: true },
      { id: "das-museum", de: "das Museum", en: "the museum", part: "noun n.", plural: "die Museen", audio: true },
      { id: "die-strasse", de: "die Straße", en: "the street", part: "noun f.", plural: "die Straßen", audio: true },
      { id: "der-bus", de: "der Bus", en: "the bus", part: "noun m.", plural: "die Busse", audio: true },
      { id: "der-zug", de: "der Zug", en: "the train", part: "noun m.", plural: "die Züge", audio: true },
      { id: "wissen", de: "wissen", en: "to know", part: "verb", audio: true },
      { id: "fragen", de: "fragen", en: "to ask", part: "verb", audio: true },
      { id: "ob", de: "ob", en: "whether, if", part: "conjunction", audio: true },
      { id: "wann", de: "wann", en: "when", part: "question word", audio: true },
    ],
    exercises: [
      mc(
        "inf01",
        "Übung 1: Wo ist der Bahnhof?",
        "Wählen Sie die richtige Wortstellung.",
        "Können Sie mir sagen, wo ___?",
        ["ist der Bahnhof", "der Bahnhof ist", "der Bahnhof sein"],
        1,
        "The indirect question is a subordinate clause, so the conjugated verb ist goes to the end: wo der Bahnhof ist.",
      ),
      mc(
        "inf02",
        "Übung 2: Ja oder Nein?",
        "Wählen Sie das richtige Wort.",
        "Ich weiß nicht, ___ der Bus kommt oder nicht.",
        ["ob", "wenn", "wo"],
        0,
        "Ob introduces an indirect yes/no question. The verb kommt stands at the end.",
      ),
      fill1(
        "inf03",
        "Übung 3: Der Zug",
        "Ergänzen Sie das Verb.",
        "Ich weiß nicht, wann der Zug ___.",
        "kommt",
        "In the indirect question the conjugated verb goes to the end: wann der Zug kommt.",
        "kommen, der Zug",
        "I do not know when the train comes.",
      ),
      fill1(
        "inf04",
        "Übung 4: Das Museum",
        "Ergänzen Sie das Wort.",
        "Weißt du, ___ das Museum offen ist?",
        "ob",
        "A direct yes/no question becomes an indirect question with ob. The verb ist stays at the end.",
        "yes/no question",
        "Do you know whether the museum is open?",
      ),
      {
        ...match(
          "inf05",
          "Übung 5: Direkt und indirekt",
          "Verbinden Sie die direkte Frage mit der indirekten Frage.",
          [
            ["Wo ist der Bahnhof?", "Können Sie mir sagen, wo der Bahnhof ist?"],
            ["Kommt der Bus?", "Weißt du, ob der Bus kommt?"],
            ["Wann beginnt der Kurs?", "Ich weiß nicht, wann der Kurs beginnt."],
            ["Wie heißt die Straße?", "Kannst du mir sagen, wie die Straße heißt?"],
          ],
        ),
        explain: "Direct questions become subordinate clauses with the verb at the end. Yes/no questions use ob, and W-questions keep their question word.",
      },
      wo(
        "inf06",
        "Übung 6: Das Hotel",
        "Bauen Sie den Satz.",
        ["Können", "Sie", "mir", "sagen,", "wo", "das", "Hotel", "ist?"],
        "The indirect question wo das Hotel ist has the verb ist at the end.",
        "Can you tell me where the hotel is?",
      ),
      wo(
        "inf07",
        "Übung 7: Pünktlich",
        "Bauen Sie den Satz.",
        ["Ich", "möchte", "wissen,", "ob", "der", "Zug", "pünktlich", "kommt."],
        "After ob, the subject der Zug comes before the verb kommt at the end.",
        "I would like to know whether the train arrives on time.",
      ),
      listen(
        "inf08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Weißt du, wo der Bahnhof ist?",
        [
          "Weißt du, wo der Bahnhof ist?",
          "Weißt du, wo ist der Bahnhof?",
          "Weißt du, wo der Bahnhof sein?",
        ],
        0,
        "The indirect question has verb-final word order: wo der Bahnhof ist.",
      ),
    ],
  },
  {
    id: "waehrend-bevor",
    title: "Nebensätze mit während und bevor",
    summary:
      "Simultaneous and prior actions with während and bevor, verb-final word order, tense choices, and the difference from prepositions.",
    status: "ready",
    sections: [
      {
        heading: "Zwei Zeitverhältnisse",
        blocks: [
          {
            type: "paragraph",
            text: "Während means while: two actions happen at the same time. Bevor means before: the action in the main clause happens first, and the action in the bevor clause happens later. Both are subordinating conjunctions, so the verb goes to the end of the subordinate clause.",
          },
          {
            type: "example",
            de: "Während ich koche, hört mein Bruder Musik.",
            en: "While I am cooking, my brother is listening to music.",
          },
          {
            type: "example",
            de: "Bevor ich zur Arbeit gehe, frühstücke ich.",
            en: "Before I go to work, I have breakfast.",
          },
          {
            type: "tip",
            text: "Check the order of events with bevor. In Bevor ich schlafe, lese ich ein Buch, the reading happens first and sleeping happens second.",
          },
        ],
      },
      {
        heading: "Wortstellung: Verb am Ende",
        blocks: [
          {
            type: "paragraph",
            text: "Both während and bevor introduce a subordinate clause with the conjugated verb at the end. If the subordinate clause comes first, the main clause begins with its verb, then the subject.",
          },
          {
            type: "table",
            caption: "Zwei Reihenfolgen",
            head: ["Reihenfolge", "Beispiel"],
            rows: [
              ["Nebensatz zuerst", "Während ich lerne, hört meine Schwester Musik."],
              ["Hauptsatz zuerst", "Meine Schwester hört Musik, während ich lerne."],
              ["Nebensatz zuerst", "Bevor ich schlafe, lese ich ein Buch."],
              ["Hauptsatz zuerst", "Ich lese ein Buch, bevor ich schlafe."],
            ],
          },
          {
            type: "example",
            de: "Während sie kocht, deckt er den Tisch.",
            en: "While she is cooking, he sets the table.",
          },
          {
            type: "example",
            de: "Bevor wir essen, waschen wir uns die Hände.",
            en: "Before we eat, we wash our hands.",
          },
          {
            type: "tip",
            text: "Remember the comma between the clauses. After a fronted während or bevor clause, the main clause starts with its verb: Während ich lerne, hört sie Musik.",
          },
        ],
      },
      {
        heading: "Zeiten in während- und bevor-Sätzen",
        blocks: [
          {
            type: "paragraph",
            text: "Während and bevor work with different tenses. Use the same tense when both actions happen in the same time frame. In the Perfekt, the conjugated auxiliary haben or sein goes to the very end of the subordinate clause.",
          },
          {
            type: "table",
            caption: "Präsens, Präteritum und Perfekt",
            head: ["Zeit", "Beispiel"],
            rows: [
              ["Präsens", "Während ich lerne, hört sie Musik."],
              ["Präteritum", "Während ich lernte, hörte sie Musik."],
              ["Perfekt", "Während ich gelernt habe, hat sie Musik gehört."],
              ["Perfekt mit bevor", "Bevor ich gegessen habe, wasche ich mir die Hände."],
            ],
          },
          {
            type: "example",
            de: "Bevor ich eingeschlafen bin, habe ich ein Buch gelesen.",
            en: "Before I fell asleep, I read a book.",
          },
          {
            type: "example",
            de: "Während wir aßen, sprach niemand.",
            en: "While we were eating, nobody spoke.",
          },
          {
            type: "tip",
            text: "In Perfekt clauses, the auxiliary goes last: Bevor ich gegessen habe, not Bevor ich habe gegessen.",
          },
        ],
      },
      {
        heading: "während und bevor mit Nomen",
        blocks: [
          {
            type: "paragraph",
            text: "Während also exists as a preposition with the genitive, and before plus a noun uses vor with the dative. A prepositional phrase is not a clause: it has no conjugated verb and no comma before the main clause.",
          },
          {
            type: "table",
            caption: "Konjunktion oder Präposition",
            head: ["Funktion", "Beispiel"],
            rows: [
              ["während als Konjunktion", "Während ich lerne, hört sie Musik."],
              ["während mit Genitiv", "Während des Kurses hört sie Musik."],
              ["bevor als Konjunktion", "Bevor ich esse, wasche ich mir die Hände."],
              ["vor mit Dativ", "Vor dem Essen wasche ich mir die Hände."],
            ],
          },
          {
            type: "example",
            de: "Während des Kurses sprechen wir nur Deutsch.",
            en: "During the course we speak only German.",
          },
          {
            type: "example",
            de: "Vor dem Frühstück trinke ich ein Glas Wasser.",
            en: "Before breakfast I drink a glass of water.",
          },
          {
            type: "tip",
            text: "Compare: Während ich frühstücke, lese ich die Zeitung (clause with verb) and Während des Frühstücks lese ich die Zeitung (noun phrase with genitive).",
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
                "Während ich koche, sie hört Musik.",
                "Während ich koche, hört sie Musik.",
                "After a fronted subordinate clause, the main clause starts with its verb.",
              ],
              [
                "Bevor ich gehe ins Kino, kaufe ich Popcorn.",
                "Bevor ich ins Kino gehe, kaufe ich Popcorn.",
                "In the bevor clause the conjugated verb goes to the end.",
              ],
              [
                "Bevor ich habe gegessen, wasche ich mir die Hände.",
                "Bevor ich gegessen habe, wasche ich mir die Hände.",
                "In Perfekt clauses the auxiliary stands at the very end.",
              ],
              [
                "Während des Kurses, ich lerne viel.",
                "Während des Kurses lerne ich viel.",
                "Während with the genitive is a prepositional phrase, not a subordinate clause. Do not add a comma.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "waehrend", de: "während", en: "while, during", part: "conjunction", audio: true },
      { id: "bevor", de: "bevor", en: "before", part: "conjunction", audio: true },
      { id: "kochen", de: "kochen", en: "to cook", part: "verb", audio: true },
      { id: "fruehstuecken", de: "frühstücken", en: "to have breakfast", part: "verb", audio: true },
      { id: "einschlafen", de: "einschlafen", en: "to fall asleep", part: "verb", audio: true },
      { id: "anrufen", de: "anrufen", en: "to call (on the phone)", part: "verb", audio: true },
      { id: "die-zeitung", de: "die Zeitung", en: "the newspaper", part: "noun f.", plural: "die Zeitungen", audio: true },
      { id: "das-fruehstueck", de: "das Frühstück", en: "the breakfast", part: "noun n.", plural: "die Frühstücke", audio: true },
      { id: "das-essen", de: "das Essen", en: "the meal, the food", part: "noun n.", plural: "die Essen", audio: true },
      { id: "der-film", de: "der Film", en: "the film, the movie", part: "noun m.", plural: "die Filme", audio: true },
      { id: "das-kino", de: "das Kino", en: "the cinema", part: "noun n.", plural: "die Kinos", audio: true },
      { id: "der-kaffee", de: "der Kaffee", en: "the coffee", part: "noun m.", plural: "die Kaffees", audio: true },
    ],
    exercises: [
      mc(
        "wbv01",
        "Übung 1: Gleichzeitig",
        "Wählen Sie das richtige Wort.",
        "___ ich koche, hört mein Bruder Musik.",
        ["Während", "Bevor", "Obwohl"],
        0,
        "Both actions happen at the same time: while I cook, my brother listens to music. Während introduces the simultaneous action.",
      ),
      mc(
        "wbv02",
        "Übung 2: Vorher",
        "Wählen Sie das richtige Wort.",
        "Ich frühstücke, ___ ich zur Arbeit gehe.",
        ["während", "bevor", "obwohl"],
        1,
        "The breakfast happens first and going to work happens second. Bevor introduces the later action: Ich frühstücke, bevor ich zur Arbeit gehe.",
      ),
      fill1(
        "wbv03",
        "Übung 3: Lernen",
        "Ergänzen Sie das Verb.",
        "Während ich ___, spielt mein Bruder Fußball.",
        "lerne",
        "In the während clause the conjugated verb goes to the end: Während ich lerne.",
        "lernen, ich",
        "While I am studying, my brother is playing football.",
      ),
      fill1(
        "wbv04",
        "Übung 4: Einschlafen",
        "Ergänzen Sie das Verb.",
        "Bevor du ___, rufst du deine Mutter an.",
        "einschläfst",
        "In the bevor clause the verb goes to the end. The separable verb einschlafen stays together in a subordinate clause: du einschläfst.",
        "einschlafen, du",
        "Before you fall asleep, you call your mother.",
      ),
      {
        ...match(
          "wbv05",
          "Übung 5: Sätze verbinden",
          "Verbinden Sie die Satzteile zu sinnvollen Sätzen.",
          [
            ["Während ich lerne,", "hört mein Bruder Musik."],
            ["Bevor ich schlafe,", "lese ich ein Buch."],
            ["Während sie kocht,", "deckt er den Tisch."],
            ["Bevor wir essen,", "waschen wir uns die Hände."],
          ],
        ),
        explain: "In each subordinate clause the conjugated verb stands at the end. The main clause then starts with its verb.",
      },
      wo(
        "wbv06",
        "Übung 6: Die Zeitung",
        "Bauen Sie den Satz.",
        ["Während", "ich", "frühstücke,", "liest", "meine", "Frau", "die", "Zeitung."],
        "In the während clause the verb frühstücke stands at the end. The main clause starts with liest, then comes the subject meine Frau.",
        "While I have breakfast, my wife reads the newspaper.",
      ),
      wo(
        "wbv07",
        "Übung 7: Ins Kino",
        "Bauen Sie den Satz.",
        ["Bevor", "wir", "ins", "Kino", "gehen,", "esse", "ich", "ein", "Sandwich."],
        "The verb gehen stands at the end of the bevor clause. The main clause follows with its verb esse in position one.",
        "Before we go to the cinema, I eat a sandwich.",
      ),
      listen(
        "wbv08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Während ich koche, hört meine Frau Musik.",
        [
          "Während ich koche, hört meine Frau Musik.",
          "Während ich koche, meine Frau hört Musik.",
          "Während ich koche, meine Frau Musik hört.",
        ],
        0,
        "The während clause has the verb koche at the end, and the main clause starts with hört: hört meine Frau Musik.",
      ),
    ],
  },
  {
    id: "relativsaetze-nominativ",
    title: "Relativsätze: Nominativ",
    summary:
      "Relative clauses with der, die, das, and die as the subject. Gender and number come from the noun, and the verb goes to the end.",
    status: "ready",
    sections: [
      {
        heading: "Was ist ein Relativsatz?",
        blocks: [
          {
            type: "paragraph",
            text: "A relative clause describes a noun more closely. It usually stands directly after that noun and begins with a relative pronoun such as der, die, or das. The relative pronoun has the same gender and number as the noun it refers to, but its case comes from its role inside the relative clause.",
          },
          {
            type: "example",
            de: "Der Mann, der dort steht, ist mein Lehrer.",
            en: "The man who is standing there is my teacher.",
          },
          {
            type: "example",
            de: "Das Buch, das auf dem Tisch liegt, ist spannend.",
            en: "The book that is lying on the table is exciting.",
          },
          {
            type: "tip",
            text: "First find the noun the relative clause describes. That noun gives you gender and number for the relative pronoun.",
          },
        ],
      },
      {
        heading: "Relativpronomen im Nominativ",
        blocks: [
          {
            type: "paragraph",
            text: "When the relative pronoun is the subject of the relative clause, it is in the nominative. The nominative forms are exactly the same as the definite articles: der, die, das, die.",
          },
          {
            type: "table",
            caption: "Relativpronomen im Nominativ",
            head: ["Bezugswort", "Relativpronomen", "Beispiel"],
            rows: [
              ["maskulin: der Mann", "der", "Der Mann, der dort steht, ist mein Lehrer."],
              ["feminin: die Frau", "die", "Die Frau, die dort arbeitet, ist nett."],
              ["neutrum: das Kind", "das", "Das Kind, das im Garten spielt, ist müde."],
              ["Plural: die Leute", "die", "Die Leute, die hier warten, sind Touristen."],
            ],
          },
          {
            type: "example",
            de: "Die Frau, die neben mir wohnt, heißt Anna.",
            en: "The woman who lives next to me is called Anna.",
          },
          {
            type: "example",
            de: "Ich habe einen Freund, der in Berlin wohnt.",
            en: "I have a friend who lives in Berlin.",
          },
          {
            type: "tip",
            text: "The verb in the relative clause agrees with the relative pronoun: Der Mann, der steht. Die Leute, die warten.",
          },
        ],
      },
      {
        heading: "Satzbau: Verb am Ende",
        blocks: [
          {
            type: "paragraph",
            text: "A relative clause is a subordinate clause, so its conjugated verb goes to the end. Put a comma before and after the relative clause when the main sentence continues after it. The relative pronoun is always the first word of the relative clause.",
          },
          {
            type: "table",
            caption: "Position des Relativsatzes",
            head: ["Position", "Beispiel"],
            rows: [
              ["Relativsatz in der Mitte", "Der Mann, der dort steht, ist mein Lehrer."],
              ["Relativsatz am Ende", "Ich kenne den Mann, der dort steht."],
              ["Relativsatz mit Plural", "Die Kinder, die im Garten spielen, sind laut."],
            ],
          },
          {
            type: "example",
            de: "Wir kennen die Nachbarin, die immer freundlich ist.",
            en: "We know the neighbor who is always friendly.",
          },
          {
            type: "example",
            de: "Das ist das Hotel, das im Zentrum liegt.",
            en: "That is the hotel that is in the center.",
          },
          {
            type: "tip",
            text: "Look at Ich kenne den Mann, der dort steht. The main clause has den Mann in the accusative, but the relative pronoun is der because it is the subject of steht. The relative clause has its own case.",
          },
        ],
      },
      {
        heading: "Relativsätze erkennen und bauen",
        blocks: [
          {
            type: "paragraph",
            text: "To build a relative clause, find the noun you want to describe and decide whether the relative pronoun is the subject of the clause. If it is, use der, die, das, or die and put the verb at the end. Keep the comma even when the relative clause is short.",
          },
          {
            type: "example",
            de: "Das ist die Lehrerin, die sehr geduldig ist.",
            en: "That is the teacher who is very patient.",
          },
          {
            type: "example",
            de: "Der Freund, der mir hilft, wohnt in meiner Straße.",
            en: "The friend who helps me lives on my street.",
          },
          {
            type: "example",
            de: "Die Nachbarn, die unten wohnen, sind sehr ruhig.",
            en: "The neighbors who live downstairs are very quiet.",
          },
          {
            type: "tip",
            text: "Do not confuse the relative pronoun der with the article der. The comma and the verb at the end show that a relative clause is starting.",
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
                "Der Mann, der steht dort, ist mein Lehrer.",
                "Der Mann, der dort steht, ist mein Lehrer.",
                "In the relative clause the conjugated verb goes to the end.",
              ],
              [
                "Die Frau, der dort arbeitet, ist nett.",
                "Die Frau, die dort arbeitet, ist nett.",
                "Die Frau is feminine, so the nominative relative pronoun is die.",
              ],
              [
                "Das Kind, der spielt, ist müde.",
                "Das Kind, das spielt, ist müde.",
                "Das Kind is neuter, so the relative pronoun is das.",
              ],
              [
                "Die Leute, das hier warten, sind laut.",
                "Die Leute, die hier warten, sind laut.",
                "In the plural the nominative relative pronoun is die.",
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
      { id: "der-lehrer", de: "der Lehrer", en: "the teacher", part: "noun m.", plural: "die Lehrer", audio: true },
      { id: "die-nachbarin", de: "die Nachbarin", en: "the neighbor (female)", part: "noun f.", plural: "die Nachbarinnen", audio: true },
      { id: "das-buch", de: "das Buch", en: "the book", part: "noun n.", plural: "die Bücher", audio: true },
      { id: "das-hotel", de: "das Hotel", en: "the hotel", part: "noun n.", plural: "die Hotels", audio: true },
      { id: "der-freund", de: "der Freund", en: "the friend", part: "noun m.", plural: "die Freunde", audio: true },
      { id: "wohnen", de: "wohnen", en: "to live, to reside", part: "verb", audio: true },
      { id: "arbeiten", de: "arbeiten", en: "to work", part: "verb", audio: true },
      { id: "spielen", de: "spielen", en: "to play", part: "verb", audio: true },
      { id: "liegen", de: "liegen", en: "to lie, to be located", part: "verb", audio: true },
    ],
    exercises: [
      mc(
        "rno01",
        "Übung 1: Der Mann",
        "Wählen Sie das richtige Relativpronomen.",
        "Der Mann, ___ dort steht, ist mein Lehrer.",
        ["der", "den", "die"],
        0,
        "The relative pronoun is the subject of steht, so it is masculine nominative: der.",
      ),
      mc(
        "rno02",
        "Übung 2: Das Kind",
        "Wählen Sie das richtige Relativpronomen.",
        "Das Kind, ___ im Garten spielt, ist meine Nichte.",
        ["der", "das", "den"],
        1,
        "The relative pronoun refers to das Kind and is the subject of spielt, so it is neuter nominative: das.",
      ),
      fill1(
        "rno03",
        "Übung 3: Die Frau",
        "Ergänzen Sie das Relativpronomen.",
        "Die Frau, ___ neben mir wohnt, heißt Anna.",
        "die",
        "The relative pronoun refers to die Frau and is the subject of wohnt: feminine nominative die.",
        "feminin, Nominativ",
        "The woman who lives next to me is called Anna.",
      ),
      fill1(
        "rno04",
        "Übung 4: Das Buch",
        "Ergänzen Sie das Verb.",
        "Das Buch, das auf dem Tisch ___, ist spannend.",
        "liegt",
        "In the relative clause the conjugated verb goes to the end: das auf dem Tisch liegt.",
        "liegen, es",
        "The book that is lying on the table is exciting.",
      ),
      {
        ...match(
          "rno05",
          "Übung 5: Sätze verbinden",
          "Verbinden Sie die Satzteile zu sinnvollen Sätzen.",
          [
            ["Der Mann, der dort steht,", "ist mein Lehrer."],
            ["Die Frau, die neben mir wohnt,", "heißt Anna."],
            ["Das Kind, das im Garten spielt,", "ist meine Nichte."],
            ["Die Leute, die hier warten,", "sind Touristen."],
          ],
        ),
        explain: "Each relative pronoun is the subject of its clause and agrees with the noun before the comma: der, die, das, die. The verb stands at the end of the relative clause.",
      },
      wo(
        "rno06",
        "Übung 6: Der Lehrer",
        "Bauen Sie den Satz.",
        ["Der", "Mann,", "der", "dort", "steht,", "ist", "mein", "Lehrer."],
        "The relative clause der dort steht describes the man. Its verb steht is at the end, and the main clause continues with ist mein Lehrer.",
        "The man who is standing there is my teacher.",
      ),
      wo(
        "rno07",
        "Übung 7: Das Buch",
        "Bauen Sie den Satz.",
        ["Das", "Buch,", "das", "auf", "dem", "Tisch", "liegt,", "ist", "spannend."],
        "The relative pronoun das refers to das Buch and is the subject of liegt. The verb liegt stands at the end of the relative clause.",
        "The book that is lying on the table is exciting.",
      ),
      listen(
        "rno08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Die Frau, die dort arbeitet, ist meine Nachbarin.",
        [
          "Die Frau, die dort arbeitet, ist meine Nachbarin.",
          "Die Frau, der dort arbeitet, ist meine Nachbarin.",
          "Die Frau, die arbeitet dort, ist meine Nachbarin.",
        ],
        0,
        "Die Frau is feminine, so the nominative relative pronoun is die. The verb arbeitet stands at the end of the relative clause.",
      ),
    ],
  },
  {
    id: "relativsaetze-akkusativ",
    title: "Relativsätze: Akkusativ",
    summary:
      "Relative pronouns in the accusative: den, die, das, die. The pronoun is the direct object in the relative clause, and only the masculine form changes.",
    status: "ready",
    sections: [
      {
        heading: "Das Relativpronomen im Akkusativ",
        blocks: [
          {
            type: "paragraph",
            text: "When the relative pronoun is the direct object of the relative clause, it is in the accusative. Only the masculine form changes: der becomes den. Feminine die, neuter das, and plural die stay the same.",
          },
          {
            type: "example",
            de: "Der Mann, den ich sehe, ist mein Lehrer.",
            en: "The man whom I see is my teacher.",
          },
          {
            type: "example",
            de: "Das Buch, das ich lese, ist spannend.",
            en: "The book that I am reading is exciting.",
          },
          {
            type: "tip",
            text: "Check who does the action in the relative clause. In Der Mann, den ich sehe, the subject is ich and den is the person I see.",
          },
        ],
      },
      {
        heading: "Nominativ oder Akkusativ?",
        blocks: [
          {
            type: "paragraph",
            text: "The case of the relative pronoun depends on its role inside the relative clause, not on the case of the noun in the main clause. If the relative pronoun is the subject, use nominative. If it is the direct object, use accusative.",
          },
          {
            type: "table",
            caption: "Subjekt oder Objekt im Relativsatz",
            head: ["Fall", "Rolle im Relativsatz", "Beispiel"],
            rows: [
              ["Nominativ", "Subjekt (wer oder was?)", "Der Mann, der dort steht, ist mein Lehrer."],
              ["Akkusativ", "Direktes Objekt (wen oder was?)", "Der Mann, den ich sehe, ist mein Lehrer."],
              ["Nominativ", "Subjekt", "Die Frau, die dort arbeitet, ist nett."],
              ["Akkusativ", "Direktes Objekt", "Die Frau, die ich kenne, ist nett."],
            ],
          },
          {
            type: "example",
            de: "Das ist der Freund, den ich oft besuche.",
            en: "This is the friend whom I often visit.",
          },
          {
            type: "example",
            de: "Die Kinder, die wir einladen, kommen morgen.",
            en: "The children whom we invite are coming tomorrow.",
          },
          {
            type: "tip",
            text: "Test with a question: Der Mann, den ich sehe. Wen sehe ich? Den Mann. The answer den shows the accusative.",
          },
        ],
      },
      {
        heading: "Die Formen im Überblick",
        blocks: [
          {
            type: "table",
            caption: "Relativpronomen im Akkusativ",
            head: ["Genus", "Relativpronomen", "Beispiel"],
            rows: [
              ["maskulin", "den", "Der Mann, den ich sehe, ist mein Lehrer."],
              ["feminin", "die", "Die Frau, die ich kenne, wohnt hier."],
              ["neutrum", "das", "Das Buch, das ich lese, ist gut."],
              ["Plural", "die", "Die Kinder, die ich besuche, sind nett."],
            ],
          },
          {
            type: "paragraph",
            text: "Only masculine shows a new form: den. Feminine, neuter, and plural look the same as in the nominative. You still need to decide whether the pronoun is subject or object, because the form alone does not always show it.",
          },
          {
            type: "example",
            de: "Der Film, den wir heute sehen, ist lustig.",
            en: "The film that we are watching today is funny.",
          },
          {
            type: "example",
            de: "Die Bluse, die sie kauft, ist zu teuer.",
            en: "The blouse that she is buying is too expensive.",
          },
          {
            type: "example",
            de: "Die Freunde, die wir besuchen, wohnen in Hamburg.",
            en: "The friends whom we are visiting live in Hamburg.",
          },
        ],
      },
      {
        heading: "Satzbau und typische Verben",
        blocks: [
          {
            type: "paragraph",
            text: "The relative clause still has the verb at the end. Common verbs in accusative relative clauses are sehen, kennen, besuchen, kaufen, lesen, einladen, and treffen. In the Perfekt, the auxiliary haben goes to the very end of the relative clause.",
          },
          {
            type: "example",
            de: "Die Nachbarn, die wir eingeladen haben, kommen um acht.",
            en: "The neighbors whom we have invited are coming at eight.",
          },
          {
            type: "example",
            de: "Das Auto, das wir kaufen möchten, ist klein.",
            en: "The car that we would like to buy is small.",
          },
          {
            type: "example",
            de: "Das ist der Mann, den ich gestern getroffen habe.",
            en: "That is the man whom I met yesterday.",
          },
          {
            type: "tip",
            text: "Put a comma before the relative clause and another comma when the main sentence continues: Der Film, den wir sehen, ist gut.",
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
                "Der Mann, der ich sehe, ist mein Lehrer.",
                "Der Mann, den ich sehe, ist mein Lehrer.",
                "The relative pronoun is the direct object of sehen, so masculine accusative den is correct.",
              ],
              [
                "Das Buch, den ich lese, ist spannend.",
                "Das Buch, das ich lese, ist spannend.",
                "The neuter accusative relative pronoun is das.",
              ],
              [
                "Die Kinder, den ich besuche, sind nett.",
                "Die Kinder, die ich besuche, sind nett.",
                "The plural accusative relative pronoun is die.",
              ],
              [
                "Die Bluse, die kauft sie, ist zu teuer.",
                "Die Bluse, die sie kauft, ist zu teuer.",
                "In the relative clause the subject sie comes after die, and the verb kauft stands at the end.",
              ],
            ],
          },
        ],
      },
    ],
    vocab: [
      { id: "sehen", de: "sehen", en: "to see", part: "verb", audio: true },
      { id: "kennen", de: "kennen", en: "to know, to be acquainted with", part: "verb", audio: true },
      { id: "besuchen", de: "besuchen", en: "to visit", part: "verb", audio: true },
      { id: "kaufen", de: "kaufen", en: "to buy", part: "verb", audio: true },
      { id: "lesen", de: "lesen", en: "to read", part: "verb", audio: true },
      { id: "einladen", de: "einladen", en: "to invite", part: "verb", audio: true },
      { id: "treffen", de: "treffen", en: "to meet", part: "verb", audio: true },
      { id: "der-film", de: "der Film", en: "the film, the movie", part: "noun m.", plural: "die Filme", audio: true },
      { id: "das-auto", de: "das Auto", en: "the car", part: "noun n.", plural: "die Autos", audio: true },
      { id: "die-bluse", de: "die Bluse", en: "the blouse", part: "noun f.", plural: "die Blusen", audio: true },
      { id: "der-freund", de: "der Freund", en: "the friend", part: "noun m.", plural: "die Freunde", audio: true },
      { id: "der-nachbar", de: "der Nachbar", en: "the neighbor", part: "noun m.", plural: "die Nachbarn", audio: true },
    ],
    exercises: [
      mc(
        "rak01",
        "Übung 1: Der Mann",
        "Wählen Sie das richtige Relativpronomen.",
        "Der Mann, ___ ich sehe, ist mein Lehrer.",
        ["der", "den", "dem"],
        1,
        "The relative pronoun is the direct object of sehe, so it is masculine accusative: den.",
      ),
      mc(
        "rak02",
        "Übung 2: Das Buch",
        "Wählen Sie das richtige Relativpronomen.",
        "Das Buch, ___ ich lese, ist spannend.",
        ["der", "den", "das"],
        2,
        "The relative pronoun refers to das Buch and is the direct object of lese: neuter accusative das.",
      ),
      fill1(
        "rak03",
        "Übung 3: Die Bluse",
        "Ergänzen Sie das Relativpronomen.",
        "Die Bluse, ___ sie kauft, ist zu teuer.",
        "die",
        "Feminine relative pronouns are die in both nominative and accusative. Here die is the direct object of kauft.",
        "feminin, Akkusativ",
        "The blouse that she is buying is too expensive.",
      ),
      fill1(
        "rak04",
        "Übung 4: Die Freunde",
        "Ergänzen Sie das Relativpronomen.",
        "Die Freunde, ___ wir besuchen, wohnen in Hamburg.",
        "die",
        "The plural relative pronoun is die in both nominative and accusative. Here it is the direct object of besuchen.",
        "Plural, Akkusativ",
        "The friends whom we visit live in Hamburg.",
      ),
      {
        ...match(
          "rak05",
          "Übung 5: Sätze verbinden",
          "Verbinden Sie die Satzteile zu sinnvollen Sätzen.",
          [
            ["Der Mann, den ich sehe,", "ist mein Lehrer."],
            ["Das Buch, das ich lese,", "ist spannend."],
            ["Die Bluse, die sie kauft,", "ist zu teuer."],
            ["Die Freunde, die wir besuchen,", "wohnen in Hamburg."],
          ],
        ),
        explain: "Each relative pronoun is the direct object of the verb in its clause, so it is accusative: den, das, die, die.",
      },
      wo(
        "rak06",
        "Übung 6: Der Film",
        "Bauen Sie den Satz.",
        ["Der", "Film,", "den", "wir", "heute", "sehen,", "ist", "lustig."],
        "The relative pronoun den is masculine accusative, the direct object of sehen. The verb sehen stands at the end of the relative clause.",
        "The film that we are watching today is funny.",
      ),
      wo(
        "rak07",
        "Übung 7: Die Nachbarn",
        "Bauen Sie den Satz.",
        ["Die", "Nachbarn,", "die", "wir", "eingeladen", "haben,", "kommen", "um", "acht."],
        "The plural accusative relative pronoun is die. In the Perfekt, the auxiliary haben stands at the very end of the relative clause.",
        "The neighbors whom we have invited are coming at eight.",
      ),
      listen(
        "rak08",
        "Übung 8: Hören",
        "Hören Sie den Satz und wählen Sie die richtige Form.",
        "Der Mann, den ich kenne, wohnt in Berlin.",
        [
          "Der Mann, den ich kenne, wohnt in Berlin.",
          "Der Mann, der ich kenne, wohnt in Berlin.",
          "Der Mann, dem ich kenne, wohnt in Berlin.",
        ],
        0,
        "The relative pronoun is the direct object of kenne, so masculine accusative den is correct.",
      ),
    ],
  },
];
