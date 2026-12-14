import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const umziehen: Lesson = {
  id: "umziehen",
  title: "Umziehen",
  summary:
    "Talk about moving house: boxes, transport, registration, new neighbors, and the separable verb umziehen.",
  status: "ready",
  sections: [
    {
      heading: "Umziehen: ein trennbares Verb",
      blocks: [
        {
          type: "paragraph",
          text: "umziehen means to move house. It is a separable verb: in a main clause, the conjugated verb stays in position two and the prefix um goes to the end. Ich ziehe morgen nach Köln um. In the Perfekt, umziehen uses sein: Ich bin umgezogen. The opposite verbs are einziehen (to move in) and ausziehen (to move out).",
        },
        {
          type: "table",
          caption: "umziehen im Präsens",
          head: ["Person", "Form", "Beispiel"],
          rows: [
            ["ich", "ziehe ... um", "Ich ziehe um."],
            ["du", "ziehst ... um", "Wann ziehst du um?"],
            ["er/sie/es", "zieht ... um", "Er zieht in eine neue Wohnung um."],
            ["wir", "ziehen ... um", "Wir ziehen am Samstag um."],
            ["ihr", "zieht ... um", "Zieht ihr auch um?"],
            ["sie/Sie", "ziehen ... um", "Sie ziehen nächste Woche um."],
          ],
        },
        {
          type: "example",
          de: "Ich ziehe morgen nach Berlin um.",
          en: "I am moving to Berlin tomorrow.",
        },
        {
          type: "example",
          de: "Wir sind letzte Woche umgezogen.",
          en: "We moved last week.",
        },
        {
          type: "tip",
          text: "umziehen can also mean to change clothes. The context tells you which meaning is intended: Ich ziehe mich um means I am changing my clothes.",
        },
      ],
    },
    {
      heading: "Die neue Wohnung: Räume und Möbel",
      blocks: [
        {
          type: "paragraph",
          text: "Before you move, you plan the rooms and check what fits in the new apartment. Learn nouns together with their article, because the article tells you the gender and helps with cases.",
        },
        {
          type: "table",
          caption: "Wörter rund um die Wohnung",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["die Wohnung", "the apartment", "Die Wohnung hat drei Zimmer."],
            ["das Zimmer", "the room", "Das Zimmer ist hell und groß."],
            ["die Küche", "the kitchen", "Die Küche ist neu."],
            ["der Flur", "the hallway", "Die Kisten stehen im Flur."],
            ["der Keller", "the basement", "Die Fahrräder sind im Keller."],
            ["der Balkon", "the balcony", "Wir frühstücken auf dem Balkon."],
            ["der Schlüssel", "the key", "Ich bekomme morgen die Schlüssel."],
          ],
        },
        {
          type: "example",
          de: "Die neue Wohnung hat einen Balkon.",
          en: "The new apartment has a balcony.",
        },
        {
          type: "tip",
          text: "Use in + dative for a location: in der Wohnung, im Flur, im Keller. Use auf + dative with der Balkon: auf dem Balkon.",
        },
      ],
    },
    {
      heading: "Kisten packen und transportieren",
      blocks: [
        {
          type: "paragraph",
          text: "During a move you pack things into boxes, carry furniture, and organize transport. Helpful verbs are packen, tragen, and helfen. helfen takes the dative: Meine Freunde helfen mir.",
        },
        {
          type: "table",
          caption: "Beim Umzug helfen",
          head: ["Ausdruck", "Beispiel"],
          rows: [
            ["die Umzugskiste", "Ich packe die Bücher in eine Umzugskiste."],
            ["packen", "Wir packen heute die Küche."],
            ["tragen", "Kannst du die Kiste bitte tragen?"],
            ["der Transporter", "Der Transporter steht vor der Tür."],
            ["die Treppe", "Wir tragen das Sofa die Treppe hinauf."],
            ["helfen + Dativ", "Meine Freunde helfen mir beim Umzug."],
          ],
        },
        {
          type: "example",
          de: "Meine Freunde helfen mir beim Umzug.",
          en: "My friends help me with the move.",
        },
        {
          type: "example",
          de: "Der Transporter steht vor der Tür.",
          en: "The van is parked in front of the door.",
        },
        {
          type: "tip",
          text: "beim Umzug means at or during the move. beim is a short form of bei dem, and bei takes the dative.",
        },
      ],
    },
    {
      heading: "Anmelden und Nachbarn begrüßen",
      blocks: [
        {
          type: "paragraph",
          text: "After moving, you register your new address at the Bürgeramt. The verb is sich anmelden: Ich melde mich beim Bürgeramt an. Bring your ID and the confirmation from your landlord. Then say hello to your neighbors and introduce yourself.",
        },
        {
          type: "table",
          caption: "Nach dem Umzug",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["sich anmelden", "to register", "Ich melde mich beim Bürgeramt an."],
            ["das Bürgeramt", "the registration office", "Das Bürgeramt ist heute offen."],
            ["der Termin", "the appointment", "Ich habe einen Termin um 10 Uhr."],
            ["der Nachbar", "the neighbor", "Unser Nachbar heißt Herr Klein."],
            ["begrüßen", "to greet", "Wir begrüßen die neuen Nachbarn."],
            ["die Anmeldung", "the registration", "Die Anmeldung ist kostenlos."],
          ],
        },
        {
          type: "example",
          de: "Ich melde mich morgen beim Bürgeramt an.",
          en: "I am registering at the registration office tomorrow.",
        },
        {
          type: "example",
          de: "Wir begrüßen unsere neuen Nachbarn mit einem Kuchen.",
          en: "We welcome our new neighbors with a cake.",
        },
        {
          type: "tip",
          text: "In Germany you usually register your new address within two weeks. Use bei + dative with anmelden: beim Bürgeramt, bei der Stadt.",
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
              "Ich umziehe morgen.",
              "Ich ziehe morgen um.",
              "umziehen is separable. The prefix um goes to the end of the main clause.",
            ],
            [
              "Ich habe letztes Jahr umgezogen.",
              "Ich bin letztes Jahr umgezogen.",
              "umziehen uses sein in the Perfekt because it describes a change of place.",
            ],
            [
              "Der Umzugskiste ist schwer.",
              "Die Umzugskiste ist schwer.",
              "die Kiste is feminine: die Umzugskiste.",
            ],
            [
              "Ich melde mich das Bürgeramt an.",
              "Ich melde mich beim Bürgeramt an.",
              "sich anmelden uses bei + dative: beim Bürgeramt.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "umziehen", de: "umziehen", en: "to move house", part: "verb", audio: true },
    { id: "ausziehen", de: "ausziehen", en: "to move out", part: "verb", audio: true },
    { id: "einziehen", de: "einziehen", en: "to move in", part: "verb", audio: true },
    { id: "die-umzugskiste", de: "die Umzugskiste", en: "the moving box", part: "noun f.", plural: "die Umzugskisten", audio: true },
    { id: "der-umzug", de: "der Umzug", en: "the move", part: "noun m.", plural: "die Umzüge", audio: true },
    { id: "der-transporter", de: "der Transporter", en: "the van", part: "noun m.", plural: "die Transporter", audio: true },
    { id: "packen", de: "packen", en: "to pack", part: "verb", audio: true },
    { id: "tragen", de: "tragen", en: "to carry", part: "verb", audio: true },
    { id: "der-nachbar", de: "der Nachbar", en: "the neighbor", part: "noun m.", plural: "die Nachbarn", audio: true },
    { id: "sich-anmelden", de: "sich anmelden", en: "to register", part: "verb", audio: true },
    { id: "das-buergeramt", de: "das Bürgeramt", en: "the registration office", part: "noun n.", plural: "die Bürgerämter", audio: true },
    { id: "die-treppe", de: "die Treppe", en: "the stairs", part: "noun f.", plural: "die Treppen", audio: true },
  ],
  exercises: [
    mc(
      "um01",
      "Übung 1: Das trennbare Verb",
      "Wählen Sie die richtige Form.",
      "Ich ___ morgen nach Köln um.",
      ["umziehe", "ziehe", "ziehst"],
      1,
      "In a main clause, the separable prefix um stands at the end. The conjugated verb is ziehe: Ich ziehe morgen nach Köln um.",
    ),
    mc(
      "um02",
      "Übung 2: Das Perfekt",
      "Wählen Sie das richtige Hilfsverb.",
      "Wir ___ letzte Woche umgezogen.",
      ["haben", "sind", "waren"],
      1,
      "umziehen uses sein in the Perfekt: Wir sind letzte Woche umgezogen.",
    ),
    fill1(
      "um03",
      "Übung 3: Kisten packen",
      "Ergänzen Sie das Nomen.",
      "Ich packe die Bücher in eine ___.",
      "Umzugskiste",
      "die Kiste is feminine, so the accusative singular is eine Umzugskiste.",
      "Singular, die ...",
      "I pack the books into a moving box.",
    ),
    fill1(
      "um04",
      "Übung 4: Anmelden",
      "Ergänzen Sie das Reflexivpronomen.",
      "Ich melde ___ morgen beim Bürgeramt an.",
      "mich",
      "sich anmelden needs a reflexive pronoun. For ich, the accusative form is mich: Ich melde mich an.",
      "Reflexivpronomen, ich",
      "I am registering at the registration office tomorrow.",
    ),
    wo(
      "um05",
      "Übung 5: Beim Umzug",
      "Bauen Sie den Satz.",
      ["Meine", "Freunde", "helfen", "mir", "beim", "Umzug."],
      "helfen takes the dative pronoun mir, and beim is the short form of bei dem: beim Umzug.",
      "My friends help me with the move.",
    ),
    {
      ...match(
        "um06",
        "Übung 6: Wörter verbinden",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        [
          ["die Umzugskiste", "the moving box"],
          ["der Transporter", "the van"],
          ["sich beim Bürgeramt anmelden", "to register at the registration office"],
          ["der Nachbar", "the neighbor"],
        ],
      ),
      explain:
        "These phrases are useful for moving house. anmelden is reflexive and uses bei + dative.",
    },
    listen(
      "um07",
      "Übung 7: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Wir sind gestern in unsere neue Wohnung eingezogen.",
      [
        "We moved into our new apartment yesterday.",
        "We moved out of our new apartment yesterday.",
        "We are moving into our new apartment tomorrow.",
      ],
      0,
      "eingezogen is the Perfekt of einziehen (to move in), and gestern means yesterday.",
    ),
    cards(
      "um08",
      "Übung 8: Sätze zum Umzug",
      "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      [
        { front: "Ich ziehe um.", back: "I am moving house." },
        { front: "Ich bin umgezogen.", back: "I moved house." },
        { front: "Ich melde mich beim Bürgeramt an.", back: "I am registering at the registration office." },
        { front: "Die Kisten sind schwer.", back: "The boxes are heavy." },
      ],
    ),
  ],
};
