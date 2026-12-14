import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const adjektivdeklinationMischpraxis: Lesson = {
  id: "adjektivdeklination-mischpraxis",
  title: "Adjektivdeklination: Mischpraxis",
  summary:
    "Mixed practice with adjective endings after definite articles, indefinite articles, and with no article across the nominative, accusative, dative, and genitive.",
  status: "ready",
  sections: [
    {
      heading: "Die drei Muster im Überblick",
      blocks: [
        {
          type: "paragraph",
          text: "An adjective before a noun needs an ending. The ending depends on three things: the kind of word before the adjective (a der-word, an ein-word, or no article), the gender of the noun, and the case. There are three patterns: weak after der-words, mixed after ein-words, and strong with no article. If you know the article and the case, you can predict the adjective ending.",
        },
        {
          type: "table",
          caption: "Überblick mit dem Wein (maskulin)",
          head: ["Typ", "Nominativ", "Akkusativ", "Dativ", "Genitiv"],
          rows: [
            ["der-Wort", "der gute Wein", "den guten Wein", "dem guten Wein", "des guten Weines"],
            ["ein-Wort", "ein guter Wein", "einen guten Wein", "einem guten Wein", "eines guten Weines"],
            ["ohne Artikel", "guter Wein", "guten Wein", "gutem Wein", "guten Weines"],
          ],
        },
        {
          type: "example",
          de: "Der kalte Winter ist vorbei.",
          en: "The cold winter is over.",
        },
        {
          type: "example",
          de: "Ich kaufe mir einen warmen Mantel.",
          en: "I am buying myself a warm coat.",
        },
        {
          type: "tip",
          text: "Work in three steps: find the article type, identify the case, then check the gender. In the dative, almost every adjective ends in -en. In the genitive, adjectives after articles also end in -en. Without an article, the adjective shows the gender and case itself.",
        },
      ],
    },
    {
      heading: "Nominativ und Akkusativ",
      blocks: [
        {
          type: "paragraph",
          text: "In the nominative and accusative, only the masculine form changes visibly. After a der-word, nominative and neuter/feminine accusative take -e, while masculine accusative takes -en. After an ein-word, the adjective takes -er in the masculine nominative, -es in the neuter nominative and accusative, -e in the feminine nominative and accusative, and -en everywhere else. With no article, the adjective copies the ending of the definite article: -er, -e, -es, -en.",
        },
        {
          type: "table",
          caption: "Nominativ und Akkusativ im Vergleich",
          head: ["Typ", "maskulin", "feminin", "neutrum", "Plural"],
          rows: [
            ["der-Wort Nom.", "der gute Mann", "die gute Frau", "das gute Kind", "die guten Kinder"],
            ["der-Wort Akk.", "den guten Mann", "die gute Frau", "das gute Kind", "die guten Kinder"],
            ["ein-Wort Nom.", "ein guter Mann", "eine gute Frau", "ein gutes Kind", "keine guten Kinder"],
            ["ein-Wort Akk.", "einen guten Mann", "eine gute Frau", "ein gutes Kind", "keine guten Kinder"],
            ["ohne Artikel Nom.", "guter Wein", "gute Milch", "gutes Brot", "gute Freunde"],
            ["ohne Artikel Akk.", "guten Wein", "gute Milch", "gutes Brot", "gute Freunde"],
          ],
        },
        {
          type: "example",
          de: "Der neue Nachbar kauft einen alten Tisch.",
          en: "The new neighbor is buying an old table.",
        },
        {
          type: "example",
          de: "Ich trinke gern kaltes Wasser.",
          en: "I like drinking cold water.",
        },
        {
          type: "tip",
          text: "Watch the neuter forms after ein: ein gutes Buch, ein kleines Kind. The adjective ends in -es because ein has no ending to show the neuter. In the feminine, eine gute Frau stays -e in both nominative and accusative.",
        },
      ],
    },
    {
      heading: "Dativ und Genitiv",
      blocks: [
        {
          type: "paragraph",
          text: "In the dative, the adjective is simple: after der-words and ein-words it always ends in -en. Without an article, it takes -em for masculine and neuter, -er for feminine, and -en for plural. The plural noun also adds -n: mit guten Freunden. In the genitive, after der-words and ein-words the adjective also ends in -en. Masculine and neuter nouns add -s or -es: des guten Weines, eines guten Hauses. Without an article, the masculine and neuter genitive adjective ends in -en, while feminine and plural take -er.",
        },
        {
          type: "table",
          caption: "Dativ",
          head: ["Typ", "maskulin", "feminin", "neutrum", "Plural"],
          rows: [
            ["der-Wort", "dem guten Mann", "der guten Frau", "dem guten Kind", "den guten Kindern"],
            ["ein-Wort", "einem guten Mann", "einer guten Frau", "einem guten Kind", "keinen guten Kindern"],
            ["ohne Artikel", "gutem Wein", "guter Milch", "gutem Brot", "guten Freunden"],
          ],
        },
        {
          type: "table",
          caption: "Genitiv",
          head: ["Typ", "maskulin", "feminin", "neutrum", "Plural"],
          rows: [
            ["der-Wort", "des guten Mannes", "der guten Frau", "des guten Kindes", "der guten Kinder"],
            ["ein-Wort", "eines guten Mannes", "einer guten Frau", "eines guten Kindes", "keiner guten Kinder"],
            ["ohne Artikel", "guten Weines", "guter Milch", "guten Brotes", "guter Freunde"],
          ],
        },
        {
          type: "example",
          de: "Wir wohnen in einem kleinen Haus mit einem schönen Garten.",
          en: "We live in a small house with a nice garden.",
        },
        {
          type: "example",
          de: "Das ist das Auto meines alten Freundes.",
          en: "That is my old friend's car.",
        },
        {
          type: "tip",
          text: "Genitive prepositions such as wegen, trotz, statt, and während also trigger these endings: wegen des schlechten Wetters, trotz der langen Wartezeit. Remember that masculine and neuter nouns add -s or -es in the genitive.",
        },
      ],
    },
    {
      heading: "Mischpraxis und Kontraste",
      blocks: [
        {
          type: "paragraph",
          text: "Mixed exercises are tricky because the article type changes from sentence to sentence. Compare ein gutes Buch with das gute Buch and gutes Brot. The meaning is similar, but the adjective ending changes because the word before it changes. Read the whole phrase, not just the adjective. Check whether the determiner already shows the case, or whether the adjective has to carry the information.",
        },
        {
          type: "table",
          caption: "Kontraste, die man leicht verwechselt",
          head: ["Richtig", "Falsch", "Warum"],
          rows: [
            ["ein gutes Buch", "ein gut Buch", "After ein, neuter nominative and accusative need -es."],
            ["einen guten Apfel", "einen gute Apfel", "After einen in the masculine accusative, the adjective takes -en."],
            ["keine gute Idee", "keine guter Idee", "After keine with a feminine noun, the adjective ends in -e."],
            ["mit gutem Wein", "mit guter Wein", "Without an article, masculine dative takes -em, not -er."],
            ["des neuen Hauses", "des neu Hauses", "After des in the genitive, the adjective ends in -en and the noun adds -es."],
          ],
        },
        {
          type: "example",
          de: "Mein neuer Nachbar hat eine kleine Tochter.",
          en: "My new neighbor has a little daughter.",
        },
        {
          type: "example",
          de: "Ich habe keinen guten Apfel gefunden.",
          en: "I did not find a good apple.",
        },
        {
          type: "example",
          de: "Unser altes Haus hat einen großen Garten.",
          en: "Our old house has a big garden.",
        },
        {
          type: "tip",
          text: "If the article has no ending, the adjective must show the gender: ein guter Wein, ein gutes Bier, eine gute Suppe. If the article already ends in -e, the adjective stays -e in the singular: eine gute Suppe, keine gute Idee. In the dative and genitive, the adjective normally takes -en.",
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
              "Ich kaufe einen neue Tisch.",
              "Ich kaufe einen neuen Tisch.",
              "After einen in the masculine accusative, the adjective takes -en.",
            ],
            [
              "Das ist ein gut Buch.",
              "Das ist ein gutes Buch.",
              "After ein, a neuter noun needs the adjective ending -es: ein gutes Buch.",
            ],
            [
              "Wir wohnen in einem klein Haus.",
              "Wir wohnen in einem kleinen Haus.",
              "In the dative after einem, the adjective always ends in -en.",
            ],
            [
              "Die Tasche der neu Lehrerin ist blau.",
              "Die Tasche der neuen Lehrerin ist blau.",
              "After der in the feminine genitive, the adjective also ends in -en.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "der-apfel", de: "der Apfel", en: "the apple", part: "noun m.", plural: "die Äpfel", audio: true },
    { id: "das-buch", de: "das Buch", en: "the book", part: "noun n.", plural: "die Bücher", audio: true },
    { id: "das-geschenk", de: "das Geschenk", en: "the gift", part: "noun n.", plural: "die Geschenke", audio: true },
    { id: "die-tasche", de: "die Tasche", en: "the bag", part: "noun f.", plural: "die Taschen", audio: true },
    { id: "der-nachbar", de: "der Nachbar", en: "the neighbor", part: "noun m.", plural: "die Nachbarn", audio: true },
    { id: "das-kleid", de: "das Kleid", en: "the dress", part: "noun n.", plural: "die Kleider", audio: true },
    { id: "gut", de: "gut", en: "good", part: "adjective", audio: true },
    { id: "neu", de: "neu", en: "new", part: "adjective", audio: true },
    { id: "alt", de: "alt", en: "old", part: "adjective", audio: true },
    { id: "freundlich", de: "freundlich", en: "friendly", part: "adjective", audio: true },
    { id: "teuer", de: "teuer", en: "expensive", part: "adjective", audio: true },
    { id: "schoen", de: "schön", en: "beautiful, nice", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "adv01",
      "Übung 1: Eine ruhige Wohnung",
      "Wählen Sie die richtige Endung.",
      "Ich suche eine ___ Wohnung.",
      ["ruhige", "ruhigen", "ruhig"],
      0,
      "EN: Die Wohnung is feminine, and eine already shows the accusative feminine. The adjective takes -e: eine ruhige Wohnung. The ending -en would be wrong in the singular feminine accusative after eine, and no ending is never possible before a noun. DE: Die Wohnung ist feminin, und eine zeigt schon den Akkusativ feminin. Das Adjektiv bekommt -e: eine ruhige Wohnung. Die Endung -en wäre hier falsch, und ohne Endung steht ein Adjektiv vor einem Nomen nie.",
    ),
    mc(
      "adv02",
      "Übung 2: Einen grünen Apfel",
      "Wählen Sie die richtige Endung.",
      "Er kauft einen ___ Apfel.",
      ["grünen", "grüne", "grüner"],
      0,
      "EN: Der Apfel is masculine, and einen is the accusative masculine article. After einen, the adjective always takes -en: einen grünen Apfel. DE: Der Apfel ist maskulin, und einen ist der Akkusativartikel maskulin. Nach einen bekommt das Adjektiv immer -en: einen grünen Apfel.",
    ),
    mc(
      "adv03",
      "Übung 3: Meines älteren Bruders",
      "Wählen Sie die richtige Endung.",
      "Das ist das Auto meines ___ Bruders.",
      ["älteren", "ältere", "älterer"],
      0,
      "EN: The phrase is genitive because it shows possession: whose car? My older brother's. After the ein-word meines in the genitive, the adjective ends in -en, and the masculine noun adds -s: meines älteren Bruders. DE: Die Phrase steht im Genitiv, weil sie Besitz zeigt: Wessen Auto? Das Auto meines älteren Bruders. Nach dem Ein-Wort meines im Genitiv endet das Adjektiv auf -en, und das maskuline Nomen bekommt -s: meines älteren Bruders.",
    ),
    mc(
      "adv04",
      "Übung 4: Kaltes Wasser",
      "Wählen Sie die richtige Endung.",
      "Ich trinke gern ___ Wasser.",
      ["kaltes", "kalte", "kalten"],
      0,
      "EN: Wasser is neuter and there is no article. In the accusative neuter without an article, the adjective carries the full ending -es, like das: kaltes Wasser. DE: Wasser ist neutrum und steht ohne Artikel. Im Akkusativ neutrum ohne Artikel trägt das Adjektiv die volle Endung -es, wie bei das: kaltes Wasser.",
    ),
    mc(
      "adv05",
      "Übung 5: Dem freundlichen Nachbarn",
      "Wählen Sie die richtige Endung.",
      "Wir helfen dem ___ Nachbarn.",
      ["freundlichen", "freundliche", "freundlicher"],
      0,
      "EN: helfen takes the dative, and after dem the adjective ends in -en: dem freundlichen Nachbarn. The noun Nachbar also takes the weak noun ending -n in the dative. DE: helfen verlangt den Dativ, und nach dem endet das Adjektiv auf -en: dem freundlichen Nachbarn. Das Nomen Nachbar bekommt im Dativ außerdem die schwache Endung -n.",
    ),
    fill1(
      "adv06",
      "Übung 6: Ein gutes Buch",
      "Ergänzen Sie das Adjektiv mit Endung.",
      "Das ist ein ___ Buch.",
      "gutes",
      "EN: Buch is neuter, and ein has no ending in the neuter nominative. The adjective must show the neuter with -es: ein gutes Buch. DE: Buch ist neutrum, und ein hat im Nominativ neutrum keine Endung. Das Adjektiv muss das Neutrum mit -es zeigen: ein gutes Buch.",
      "gut + Endung, Nominativ neutrum nach ein",
      "That is a good book.",
    ),
    fill1(
      "adv07",
      "Übung 7: In einer kleinen Wohnung",
      "Ergänzen Sie das Adjektiv mit Endung.",
      "Wir wohnen in einer ___ Wohnung.",
      "kleinen",
      "EN: The preposition in shows a location here, so the phrase is dative. After einer in the dative, the adjective takes -en: in einer kleinen Wohnung. DE: Die Präposition in zeigt hier einen Ort, deshalb steht die Phrase im Dativ. Nach einer im Dativ bekommt das Adjektiv -en: in einer kleinen Wohnung.",
      "klein + Endung, Dativ feminin nach einer",
      "We live in a small apartment.",
    ),
    fill1(
      "adv08",
      "Übung 8: Meiner besten Freundin",
      "Ergänzen Sie das Adjektiv mit Endung.",
      "Die Tasche meiner ___ Freundin ist rot.",
      "besten",
      "EN: The phrase is feminine genitive because it shows whose bag it is: die Tasche meiner besten Freundin. After the genitive article meiner, the adjective ends in -en. DE: Die Phrase ist feminin im Genitiv, denn sie zeigt, wessen Tasche es ist: die Tasche meiner besten Freundin. Nach dem Genitivartikel meiner endet das Adjektiv auf -en.",
      "best + Endung, Genitiv feminin nach meiner",
      "My best friend's bag is red.",
    ),
    fill1(
      "adv09",
      "Übung 9: Mit gutem Wein",
      "Ergänzen Sie das Adjektiv mit Endung.",
      "Mit ___ Wein schmeckt das Essen besser.",
      "gutem",
      "EN: mit always takes the dative. Wein is masculine and has no article here, so the adjective takes the strong dative ending -em: mit gutem Wein. DE: mit verlangt immer den Dativ. Wein ist maskulin und steht hier ohne Artikel, deshalb trägt das Adjektiv die starke Dativendung -em: mit gutem Wein.",
      "gut + Endung, Dativ maskulin ohne Artikel",
      "The food tastes better with good wine.",
    ),
    wo(
      "adv10",
      "Übung 10: Der kleine Junge",
      "Bauen Sie den Satz.",
      ["Der", "kleine", "Junge", "spielt", "im", "Garten."],
      "EN: After the definite article der in the nominative masculine, the adjective is weak and ends in -e: der kleine Junge. The finite verb spielt is in position two. DE: Nach dem bestimmten Artikel der im Nominativ maskulin ist das Adjektiv schwach und endet auf -e: der kleine Junge. Das finite Verb spielt steht an zweiter Stelle.",
      "The little boy is playing in the garden.",
    ),
    wo(
      "adv11",
      "Übung 11: Einen neuen Freund",
      "Bauen Sie den Satz.",
      ["Ich", "habe", "einen", "neuen", "Freund", "in", "Berlin."],
      "EN: einen is masculine accusative, so the adjective takes -en: einen neuen Freund. The verb habe is in position two and the accusative object follows it. DE: einen ist maskulin im Akkusativ, deshalb bekommt das Adjektiv -en: einen neuen Freund. Das Verb habe steht an zweiter Stelle, und die Akkusativergänzung folgt danach.",
      "I have a new friend in Berlin.",
    ),
    {
      ...match(
        "adv12",
        "Übung 12: Adjektivformen verbinden",
        "Verbinden Sie den deutschen Ausdruck mit der englischen Beschreibung.",
        [
          ["der alte Mann", "the old man (nominative, der-word)"],
          ["einen alten Mann", "an old man (accusative, ein-word)"],
          ["mit altem Wein", "with old wine (dative, no article)"],
          ["des alten Hauses", "of the old house (genitive, der-word)"],
          ["eine gute Idee", "a good idea (feminine, ein-word)"],
          ["gute Freunde", "good friends (plural, no article)"],
        ],
      ),
      explain:
        "EN: After der-words the adjective is weak and shows -e or -en. After ein-words it shows -en in the masculine accusative and -e in the feminine. Without an article, the adjective carries the full ending: altem Wein, gute Freunde. DE: Nach Der-Wörtern ist das Adjektiv schwach und zeigt -e oder -en. Nach Ein-Wörtern zeigt es -en im Akkusativ maskulin und -e im Feminin. Ohne Artikel trägt das Adjektiv die volle Endung: altem Wein, gute Freunde.",
    },
    {
      ...cards(
        "adv13",
        "Übung 13: Karteikarten",
        "Sagen Sie die Form laut, dann drehen Sie die Karte um.",
        [
          { front: "der kleine Junge", back: "the little boy (nominative, der-word, -e)" },
          { front: "einen kleinen Tisch", back: "a small table (accusative, ein-word, -en)" },
          { front: "ein kleines Kind", back: "a small child (nominative, ein-word, -es)" },
          { front: "mit gutem Brot", back: "with good bread (dative, no article, -em)" },
        ],
      ),
      explain:
        "EN: The cards contrast the three patterns: weak -e after der, mixed -en or -es after ein, and strong -em without an article in the dative. DE: Die Karten zeigen die drei Muster: schwach -e nach der, gemischt -en oder -es nach ein und stark -em ohne Artikel im Dativ.",
    },
    listen(
      "adv14",
      "Übung 14: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Wir wohnen in einem kleinen Haus mit einem schönen Garten.",
      [
        "We live in a small house with a nice garden.",
        "We live in a nice house with a small garden.",
        "We are looking for a small house with a garden.",
      ],
      0,
      "EN: Both adjectives follow einem in the dative, so both end in -en: einem kleinen Haus, einem schönen Garten. The first adjective describes the house as small and the second describes the garden as nice. DE: Beide Adjektive stehen nach einem im Dativ und enden deshalb auf -en: einem kleinen Haus, einem schönen Garten. Das erste Adjektiv beschreibt das Haus als klein, das zweite den Garten als schön.",
    ),
    {
      ...write(
        "adv15",
        "Übung 15: Meine Wohnung beschreiben",
        "Beschreiben Sie Ihre Wohnung oder Ihr Zimmer in fünf Sätzen. Benutzen Sie mindestens vier Adjektive mit Endung und verschiedene Artikeltypen: ein der-Wort, ein ein-Wort und eine Form ohne Artikel.",
        "Beschreiben Sie Ihre Wohnung oder Ihr Zimmer in fünf vollständigen Sätzen.",
        [
          "Fünf vollständige Sätze auf Deutsch.",
          "Mindestens vier Adjektive mit Endung.",
          "Ein der-Wort, ein ein-Wort und eine Form ohne Artikel.",
          "Die richtigen Endungen in Nominativ, Akkusativ oder Dativ.",
        ],
        "Meine Wohnung ist hell und gemütlich. Das große Fenster geht auf einen ruhigen Hof. Ich habe ein kleines Sofa und einen alten Tisch. Im Schlafzimmer steht ein bequemes Bett. Ich trinke dort morgens heißen Tee.",
        "circa 45 Wörter",
      ),
      explain:
        "EN: The model uses a weak ending after das (das große Fenster), mixed endings after ein-words (einen ruhigen Hof, ein kleines Sofa, einen alten Tisch, ein bequemes Bett), and a strong ending without an article (heißen Tee). Match every adjective ending to its article, gender, and case. DE: Der Mustertext benutzt eine schwache Endung nach das (das große Fenster), gemischte Endungen nach Ein-Wörtern (einen ruhigen Hof, ein kleines Sofa, einen alten Tisch, ein bequemes Bett) und eine starke Endung ohne Artikel (heißen Tee). Prüfe für jede Adjektivendung Artikel, Genus und Kasus.",
    },
    {
      ...write(
        "adv16",
        "Übung 16: Ein Geschenk beschreiben",
        "Beschreiben Sie ein Geschenk für einen Freund in fünf Sätzen. Benutzen Sie mindestens zwei Adjektive im Dativ und zwei Adjektive im Akkusativ.",
        "Beschreiben Sie ein Geschenk für einen Freund in fünf Sätzen.",
        [
          "Fünf Sätze auf Deutsch.",
          "Mindestens zwei Adjektive im Dativ.",
          "Mindestens zwei Adjektive im Akkusativ.",
          "Verschiedene Artikeltypen: der-Wort, ein-Wort und ohne Artikel.",
        ],
        "Ich kaufe für meinen besten Freund ein schönes Geschenk. In einem kleinen Geschäft in der alten Stadt finde ich einen warmen Schal. Dazu nehme ich zwei gute Bücher. Mit dem neuen Schal bleibt mein Freund im Winter warm. Ich freue mich auf sein Lächeln.",
        "circa 45 Wörter",
      ),
      explain:
        "EN: The model contains dative adjectives after in and mit (in einem kleinen Geschäft, in der alten Stadt, mit dem neuen Schal) and accusative adjectives (ein schönes Geschenk, einen warmen Schal). The form gute Bücher has no article, so the adjective ends in -e in the plural. DE: Der Mustertext enthält Dativadjektive nach in und mit (in einem kleinen Geschäft, in der alten Stadt, mit dem neuen Schal) und Akkusativadjektive (ein schönes Geschenk, einen warmen Schal). Die Form gute Bücher steht ohne Artikel, deshalb endet das Adjektiv im Plural auf -e.",
    },
  ],
};
