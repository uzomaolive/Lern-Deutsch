import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc } from "../lesson-helpers";

export const relativsaetzeErkennen: Lesson = {
  id: "relativsaetze-erkennen",
  title: "Relativsätze erkennen",
  summary:
    "Recognition strategies for relative clauses in reading texts: find the Bezugswort, use commas as clues, check the case of the relative pronoun, and tell relative clauses apart from dass and weil clauses.",
  status: "ready",
  sections: [
    {
      heading: "Was ist ein Relativsatz?",
      blocks: [
        {
          type: "paragraph",
          text: "A relative clause (Relativsatz) is a subordinate clause that describes a noun more precisely. It begins with a relative pronoun such as der, die, das, den, dem, or denen and ends with the conjugated verb. The noun it describes is called the Bezugswort. In German, the relative clause usually stands directly after the Bezugswort and is separated by commas.",
        },
        {
          type: "example",
          de: "Der Mann, der dort steht, ist mein Nachbar.",
          en: "The man who is standing there is my neighbor.",
        },
        {
          type: "example",
          de: "Das Buch, das ich gerade lese, ist spannend.",
          en: "The book that I am reading right now is exciting.",
        },
        {
          type: "example",
          de: "Die Kinder, die im Garten spielen, sind laut.",
          en: "The children who are playing in the garden are loud.",
        },
        {
          type: "tip",
          text: "Look for a noun followed by a comma and a form of der, die, das. If the verb goes to the end of this part, you have found a relative clause.",
        },
      ],
    },
    {
      heading: "Das Bezugswort finden",
      blocks: [
        {
          type: "paragraph",
          text: "To understand a relative clause, first find the Bezugswort, the noun it describes. It usually stands right before the comma. Ask yourself: Which person or thing is being described in more detail? The relative pronoun matches the Bezugswort in gender and number.",
        },
        {
          type: "table",
          caption: "Bezugswort und Relativpronomen",
          head: ["Satz", "Bezugswort", "Relativpronomen"],
          rows: [
            ["Die Frau, die neben mir wohnt, ist Ärztin.", "die Frau", "die (feminin, Nominativ)"],
            ["Der Zug, den wir nehmen, fährt um acht.", "der Zug", "den (maskulin, Akkusativ)"],
            ["Das Kind, dem ich helfe, heißt Mia.", "das Kind", "dem (neutrum, Dativ)"],
            ["Die Bücher, die auf dem Tisch liegen, gehören mir.", "die Bücher", "die (Plural, Nominativ)"],
          ],
        },
        {
          type: "example",
          de: "Meine Nachbarin, die aus Spanien kommt, spricht vier Sprachen.",
          en: "My neighbor, who comes from Spain, speaks four languages.",
        },
        {
          type: "example",
          de: "Der Film, den wir gestern gesehen haben, war langweilig.",
          en: "The film that we saw yesterday was boring.",
        },
        {
          type: "tip",
          text: "The relative pronoun often gives a hint about the Bezugswort. Der points to a masculine noun, die to a feminine or plural noun, and das to a neuter noun.",
        },
      ],
    },
    {
      heading: "Komma als Lesezeichen",
      blocks: [
        {
          type: "paragraph",
          text: "Commas work like signposts in German. A relative clause starts with a comma and ends with a comma, unless it stands at the end of the sentence. If you cover the relative clause with your finger, the main sentence still makes sense. This is a fast way to check your reading.",
        },
        {
          type: "table",
          caption: "Der Hauptsatz bleibt übrig",
          head: ["Satz mit Relativsatz", "Hauptsatz ohne Relativsatz"],
          rows: [
            ["Mein Bruder, der in Berlin wohnt, kommt zu Besuch.", "Mein Bruder kommt zu Besuch."],
            ["Die Stadt, in der ich lebe, ist sehr klein.", "Die Stadt ist sehr klein."],
            ["Das Kleid, das sie trägt, ist rot.", "Das Kleid ist rot."],
            ["Die Kollegen, mit denen ich arbeite, sind freundlich.", "Die Kollegen sind freundlich."],
          ],
        },
        {
          type: "example",
          de: "Der Kuchen, den meine Oma backt, schmeckt immer gut.",
          en: "The cake that my grandma bakes always tastes good.",
        },
        {
          type: "example",
          de: "Der Mann, den ich gestern getroffen habe, wohnt in meiner Straße.",
          en: "The man whom I met yesterday lives on my street.",
        },
        {
          type: "tip",
          text: "In a relative clause the conjugated verb is at the end: das ich lese, der in Berlin wohnt, den wir gesehen haben. If the verb is not at the end, check whether the part between the commas really is a relative clause.",
        },
      ],
    },
    {
      heading: "Relativpronomen, dass oder weil?",
      blocks: [
        {
          type: "paragraph",
          text: "Not every subordinate clause is a relative clause. A dass clause or a weil clause also has the verb at the end, but it does not describe a noun. Dass connects a statement or a wish: Ich weiß, dass er kommt. Weil gives a reason: Ich bleibe zu Hause, weil ich krank bin. A relative clause always has a Bezugswort before it, and the first word is a relative pronoun.",
        },
        {
          type: "table",
          caption: "Drei Nebensätze im Vergleich",
          head: ["Satz", "Nebensatz", "Merkmal"],
          rows: [
            ["Der Mann, der krank ist, bleibt zu Hause.", "der krank ist", "Relativsatz: beschreibt der Mann, Pronomen der"],
            ["Ich weiß, dass der Mann krank ist.", "dass der Mann krank ist", "dass-Satz: kein Bezugswort, dass ist eine Konjunktion"],
            ["Der Mann bleibt zu Hause, weil er krank ist.", "weil er krank ist", "weil-Satz: nennt einen Grund, weil ist eine Konjunktion"],
          ],
        },
        {
          type: "table",
          caption: "Der Fall des Relativpronomens",
          head: ["Genus", "Nominativ", "Akkusativ", "Dativ"],
          rows: [
            ["maskulin", "der", "den", "dem"],
            ["feminin", "die", "die", "der"],
            ["neutrum", "das", "das", "dem"],
            ["Plural", "die", "die", "denen"],
          ],
        },
        {
          type: "paragraph",
          text: "The case of the relative pronoun depends on its role inside the relative clause, not on the case of the Bezugswort in the main sentence. If the relative pronoun is the subject, use the nominative. If it is a direct object, use the accusative. If the verb or a preposition needs the dative, use the dative.",
        },
        {
          type: "example",
          de: "Der Mann, den ich sehe, trägt einen Hut.",
          en: "The man whom I see is wearing a hat.",
        },
        {
          type: "example",
          de: "Die Frau, der ich helfe, ist meine Nachbarin.",
          en: "The woman whom I help is my neighbor.",
        },
        {
          type: "example",
          de: "Das Buch, das auf dem Tisch liegt, gehört mir.",
          en: "The book that is lying on the table belongs to me.",
        },
        {
          type: "tip",
          text: "First find the Bezugswort and check gender and number. Then look at the verb or preposition in the relative clause and decide the case. Finally choose the matching relative pronoun.",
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
            ["Der Mann, dem dort steht, ist mein Nachbar.", "Der Mann, der dort steht, ist mein Nachbar.", "In the relative clause the man is the subject, so the pronoun is nominative: der."],
            ["Das Buch, der ich lese, ist spannend.", "Das Buch, das ich lese, ist spannend.", "The relative pronoun must match the neuter Bezugswort das Buch and its role as direct object: das."],
            ["Die Frau, die ich helfe, ist nett.", "Die Frau, der ich helfe, ist nett.", "helfen takes the dative, so the feminine relative pronoun is der."],
            ["Das ist der Mann, dass mir geholfen hat.", "Das ist der Mann, der mir geholfen hat.", "A relative clause uses a relative pronoun such as der, not the conjunction dass. Dass does not describe a noun."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "der-relativsatz", de: "der Relativsatz", en: "the relative clause", part: "noun m.", plural: "die Relativsätze", audio: true },
    { id: "das-bezugswort", de: "das Bezugswort", en: "the noun a relative clause refers to", part: "noun n.", plural: "die Bezugswörter", audio: true },
    { id: "das-relativpronomen", de: "das Relativpronomen", en: "the relative pronoun", part: "noun n.", plural: "die Relativpronomen", audio: true },
    { id: "der-nebensatz", de: "der Nebensatz", en: "the subordinate clause", part: "noun m.", plural: "die Nebensätze", audio: true },
    { id: "das-komma", de: "das Komma", en: "the comma", part: "noun n.", plural: "die Kommas", audio: true },
    { id: "der-mann", de: "der Mann", en: "the man", part: "noun m.", plural: "die Männer", audio: true },
    { id: "die-frau", de: "die Frau", en: "the woman", part: "noun f.", plural: "die Frauen", audio: true },
    { id: "das-buch", de: "das Buch", en: "the book", part: "noun n.", plural: "die Bücher", audio: true },
    { id: "die-nachbarin", de: "die Nachbarin", en: "the neighbor (female)", part: "noun f.", plural: "die Nachbarinnen", audio: true },
    { id: "der-garten", de: "der Garten", en: "the garden", part: "noun m.", plural: "die Gärten", audio: true },
    { id: "erkennen", de: "erkennen", en: "to recognize", part: "verb", audio: true },
    { id: "beschreiben", de: "beschreiben", en: "to describe", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "re01",
      "Übung 1: Das Relativpronomen",
      "Wählen Sie das richtige Relativpronomen.",
      "Der Mann, ___ neben mir wohnt, ist mein Nachbar.",
      ["der", "den", "dem"],
      0,
      "Der Mann is the subject of the relative clause (wohnt), so the relative pronoun is nominative masculine: der.",
    ),
    mc(
      "re02",
      "Übung 2: Das Bezugswort",
      "Wählen Sie das Bezugswort des Relativsatzes.",
      "Die Frau, die ich gestern getroffen habe, arbeitet im Krankenhaus.",
      ["die Frau", "gestern", "das Krankenhaus"],
      0,
      "The relative clause die ich gestern getroffen habe stands right after the Bezugswort and describes die Frau.",
    ),
    mc(
      "re03",
      "Übung 3: Relativsatz erkennen",
      "In welchem Satz steht ein Relativsatz?",
      "Wählen Sie den Satz mit einem Relativsatz.",
      [
        "Das ist der Mann, der mir geholfen hat.",
        "Ich weiß, dass er mir geholfen hat.",
        "Ich bleibe hier, weil er mir geholfen hat.",
      ],
      0,
      "Only the first sentence describes a noun (der Mann) with a relative pronoun (der). Dass and weil are conjunctions and do not describe a noun.",
    ),
    fill1(
      "re04",
      "Übung 4: Das Buch",
      "Ergänzen Sie das Relativpronomen.",
      "Das Buch, ___ ich lese, ist spannend.",
      "das",
      "Buch is neuter, and the relative pronoun is the direct object of lese. The accusative neuter relative pronoun is das.",
      "das Buch, Akkusativ",
      "The book that I am reading is exciting.",
    ),
    fill1(
      "re05",
      "Übung 5: Die Nachbarin",
      "Ergänzen Sie das Relativpronomen.",
      "Die Frau, ___ ich helfe, ist meine Nachbarin.",
      "der",
      "helfen takes the dative, and Frau is feminine. The dative feminine relative pronoun is der.",
      "helfen + Dativ",
      "The woman whom I help is my neighbor.",
    ),
    fill1(
      "re06",
      "Übung 6: Die Bücher",
      "Ergänzen Sie das Relativpronomen.",
      "Die Bücher, ___ auf dem Tisch liegen, gehören mir.",
      "die",
      "Bücher is plural and the subject of liegen. The nominative plural relative pronoun is die.",
      "die Bücher, Plural",
      "The books that are lying on the table belong to me.",
    ),
    {
      ...match(
        "re07",
        "Übung 7: Sätze verbinden",
        "Verbinden Sie die Satzteile zu sinnvollen Sätzen.",
        [
          ["Der Zug, den wir nehmen,", "fährt um acht Uhr."],
          ["Das Kind, dem ich helfe,", "heißt Mia."],
          ["Die Frau, die dort arbeitet,", "ist meine Tante."],
          ["Die Filme, die wir sehen,", "sind sehr spannend."],
        ],
      ),
      explain:
        "Each relative clause fits its Bezugswort: der Zug takes den (accusative masculine), das Kind takes dem (dative neuter), die Frau takes die (nominative feminine), and die Filme takes die (nominative plural).",
    },
    listen(
      "re08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Form.",
      "Das ist der Freund, den ich gestern angerufen habe.",
      [
        "Das ist der Freund, den ich gestern angerufen habe.",
        "Das ist der Freund, der ich gestern angerufen habe.",
        "Das ist der Freund, dem ich gestern angerufen habe.",
      ],
      0,
      "anrufen takes a direct object in the accusative, and der Freund is masculine. The accusative masculine relative pronoun is den.",
    ),
  ],
};
