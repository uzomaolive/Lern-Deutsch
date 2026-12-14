import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const wohnungsanzeigenVerstehen: Lesson = {
  id: "wohnungsanzeigen-verstehen",
  title: "Wohnungsanzeigen verstehen",
  summary:
    "Read apartment ads and compare offers: Kaltmiete, Warmmiete, Nebenkosten, qm, Stock, provisionsfrei, and balcony.",
  status: "ready",
  sections: [
    {
      heading: "Wichtige Abkürzungen in Anzeigen",
      blocks: [
        {
          type: "paragraph",
          text: "Apartment ads in Germany are often short and full of abbreviations. Read the ad line by line and look for the key numbers: rent, size, rooms, floor, and extra costs. The abbreviation qm stands for Quadratmeter, and provisionsfrei means there is no commission for an agent.",
        },
        {
          type: "table",
          caption: "Abkürzungen und Begriffe",
          head: ["Abkürzung", "Bedeutung", "Beispiel"],
          rows: [
            ["Kaltmiete", "rent without Nebenkosten", "Kaltmiete: 700 Euro."],
            ["Warmmiete", "rent including Nebenkosten", "Warmmiete: 850 Euro."],
            ["Nebenkosten (NK)", "additional costs such as heating and water", "Nebenkosten: 150 Euro."],
            ["qm", "square meters (Quadratmeter)", "65 qm"],
            ["Stock / OG", "floor / upper floor (Etage, Obergeschoss)", "3. Stock / 2. OG"],
            ["provisionsfrei", "without an agent's commission", "Provisionsfrei!"],
            ["Balkon", "balcony", "mit Balkon"],
          ],
        },
        {
          type: "example",
          de: "Kaltmiete 700 Euro plus 150 Euro Nebenkosten ergeben 850 Euro Warmmiete.",
          en: "Cold rent of 700 euros plus 150 euros of additional costs comes to 850 euros warm rent.",
        },
        {
          type: "tip",
          text: "Kaltmiete does not include Nebenkosten. Warmmiete includes them. When you see both numbers, add the Nebenkosten to the Kaltmiete to check the Warmmiete.",
        },
      ],
    },
    {
      heading: "Die Anzeige lesen: Zimmer, Größe und Lage",
      blocks: [
        {
          type: "paragraph",
          text: "An ad describes what the apartment offers and where it is. A 3-Zimmer-Wohnung usually has three rooms plus a kitchen and a bathroom. The bathroom and kitchen are not counted as Zimmer. The size is given in qm, and the floor is given with Stock or OG. The word frei tells you when the apartment is available.",
        },
        {
          type: "table",
          caption: "Angaben in der Anzeige",
          head: ["Angabe", "Bedeutung", "Beispiel"],
          rows: [
            ["3-Zimmer-Wohnung", "apartment with three rooms", "Die Wohnung hat drei Zimmer."],
            ["75 qm", "75 square meters", "Die Wohnung ist 75 qm groß."],
            ["2. Stock", "second floor above the ground floor", "Die Wohnung liegt im zweiten Stock."],
            ["Balkon", "balcony", "Die Wohnung hat einen Balkon."],
            ["frei ab ...", "available from ...", "Die Wohnung ist ab 1. Mai frei."],
            ["ruhige Lage", "quiet location", "Die Wohnung liegt in einer ruhigen Straße."],
            ["zentral", "central", "Die Wohnung ist sehr zentral."],
          ],
        },
        {
          type: "example",
          de: "Die Wohnung hat 65 Quadratmeter und drei Zimmer.",
          en: "The apartment has 65 square meters and three rooms.",
        },
        {
          type: "example",
          de: "Sie liegt im dritten Stock und hat einen Balkon.",
          en: "It is on the third floor and has a balcony.",
        },
        {
          type: "tip",
          text: "In German buildings, the ground floor is das Erdgeschoss. The next floor is der erste Stock. So im ersten Stock means on the floor above the ground floor.",
        },
      ],
    },
    {
      heading: "Mieten vergleichen: kalt, warm und Nebenkosten",
      blocks: [
        {
          type: "paragraph",
          text: "To compare two apartments, always look at the Warmmiete. One apartment may have a lower Kaltmiete, but its Nebenkosten can be much higher. The Warmmiete shows the real monthly cost. Also check the size, the floor, and extras such as a balcony.",
        },
        {
          type: "table",
          caption: "Zwei Anzeigen im Vergleich",
          head: ["Kriterium", "Wohnung A", "Wohnung B"],
          rows: [
            ["Kaltmiete", "700 Euro", "750 Euro"],
            ["Nebenkosten", "150 Euro", "100 Euro"],
            ["Warmmiete", "850 Euro", "850 Euro"],
            ["Größe", "65 qm", "70 qm"],
            ["Stock", "2. Stock", "4. Stock"],
            ["Balkon", "ja", "nein"],
          ],
        },
        {
          type: "example",
          de: "Wohnung A und Wohnung B kosten beide 850 Euro warm.",
          en: "Apartment A and apartment B both cost 850 euros including utilities.",
        },
        {
          type: "example",
          de: "Wohnung B ist größer, aber sie hat keinen Balkon.",
          en: "Apartment B is bigger, but it does not have a balcony.",
        },
        {
          type: "tip",
          text: "Check whether heating is included in the Nebenkosten. Some ads say Heizung inklusive or warm. Ask about the Kaution too: the deposit is often three Kaltmieten.",
        },
      ],
    },
    {
      heading: "Fragen zur Anzeige stellen",
      blocks: [
        {
          type: "paragraph",
          text: "When you call about an ad, start with a clear sentence and ask about the most important points: availability, rent, size, and a viewing appointment. These phrases help you sound natural on the phone.",
        },
        {
          type: "table",
          caption: "Fragen und Antworten",
          head: ["Deutsch", "Englisch"],
          rows: [
            ["Ich rufe wegen der Anzeige an.", "I am calling about the ad."],
            ["Ist die Wohnung noch frei?", "Is the apartment still available?"],
            ["Wie hoch sind die Nebenkosten?", "How much are the additional costs?"],
            ["Ab wann ist die Wohnung frei?", "From when is the apartment available?"],
            ["Hat die Wohnung einen Balkon?", "Does the apartment have a balcony?"],
            ["Wann kann ich die Wohnung besichtigen?", "When can I view the apartment?"],
          ],
        },
        {
          type: "example",
          de: "Ich rufe wegen der Anzeige an. Ist die Wohnung noch frei?",
          en: "I am calling about the ad. Is the apartment still available?",
        },
        {
          type: "example",
          de: "Könnten Sie mir sagen, wie hoch die Warmmiete ist?",
          en: "Could you tell me how much the warm rent is?",
        },
        {
          type: "tip",
          text: "Ich interessiere mich für die Wohnung is a polite way to show serious interest. Then ask for a Besichtigung, a viewing.",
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
              "Kaltmiete ist die Miete mit Nebenkosten.",
              "Warmmiete ist die Miete mit Nebenkosten.",
              "Kaltmiete is the basic rent without Nebenkosten. Warmmiete includes them.",
            ],
            [
              "Ich vergleiche nur die Kaltmiete.",
              "Ich vergleiche die Warmmiete.",
              "Nebenkosten are different from apartment to apartment. The Warmmiete shows the real monthly cost.",
            ],
            [
              "Die Wohnung ist im drei Stock.",
              "Die Wohnung ist im dritten Stock.",
              "After im, the ordinal number takes -en: im dritten Stock.",
            ],
            [
              "provisionsfrei bedeutet mit Provision.",
              "provisionsfrei bedeutet ohne Provision.",
              "provisionsfrei means there is no agent commission to pay.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-wohnungsanzeige", de: "die Wohnungsanzeige", en: "the apartment ad", part: "noun f.", plural: "die Wohnungsanzeigen", audio: true },
    { id: "die-kaltmiete", de: "die Kaltmiete", en: "the cold rent (without utilities)", part: "noun f.", plural: "die Kaltmieten", audio: true },
    { id: "die-warmmiete", de: "die Warmmiete", en: "the warm rent (including utilities)", part: "noun f.", plural: "die Warmmieten", audio: true },
    { id: "die-nebenkosten", de: "die Nebenkosten", en: "the additional costs", part: "noun pl.", plural: "die Nebenkosten", audio: true },
    { id: "der-quadratmeter", de: "der Quadratmeter", en: "the square meter", part: "noun m.", plural: "die Quadratmeter", audio: true },
    { id: "der-stock", de: "der Stock", en: "the floor, the story", part: "noun m.", plural: "die Stockwerke", audio: true },
    { id: "provisionsfrei", de: "provisionsfrei", en: "without agent commission", part: "adjective", audio: true },
    { id: "der-balkon", de: "der Balkon", en: "the balcony", part: "noun m.", plural: "die Balkone", audio: true },
    { id: "die-besichtigung", de: "die Besichtigung", en: "the viewing", part: "noun f.", plural: "die Besichtigungen", audio: true },
    { id: "die-kaution", de: "die Kaution", en: "the deposit", part: "noun f.", plural: "die Kautionen", audio: true },
    { id: "der-mietvertrag", de: "der Mietvertrag", en: "the rental contract", part: "noun m.", plural: "die Mietverträge", audio: true },
    { id: "die-heizung", de: "die Heizung", en: "the heating", part: "noun f.", plural: "die Heizungen", audio: true },
  ],
  exercises: [
    mc(
      "wa01",
      "Übung 1: Kaltmiete",
      "Wählen Sie die richtige Bedeutung.",
      "Was bedeutet Kaltmiete?",
      ["Miete ohne Nebenkosten", "Miete mit Nebenkosten", "Miete ohne Kaution"],
      0,
      "Kaltmiete is the basic rent without Nebenkosten. Warmmiete includes Nebenkosten.",
    ),
    mc(
      "wa02",
      "Übung 2: Warmmiete berechnen",
      "Wählen Sie die richtige Zahl.",
      "Eine Wohnung kostet 700 Euro kalt und 150 Euro Nebenkosten. Wie hoch ist die Warmmiete?",
      ["700 Euro", "850 Euro", "550 Euro"],
      1,
      "Kaltmiete plus Nebenkosten equals Warmmiete: 700 + 150 = 850 Euro.",
    ),
    mc(
      "wa03",
      "Übung 3: provisionsfrei",
      "Wählen Sie die richtige Bedeutung.",
      "Was bedeutet provisionsfrei?",
      ["ohne Provision für einen Makler", "mit einer Provision für einen Makler", "ohne Nebenkosten"],
      0,
      "provisionsfrei means there is no agent commission to pay.",
    ),
    fill1(
      "wa04",
      "Übung 4: Die Größe",
      "Ergänzen Sie das Wort.",
      "Die Wohnung hat 65 ___.",
      "Quadratmeter",
      "65 qm is read as 65 Quadratmeter. After a number, Quadratmeter stays singular.",
      "qm ausgeschrieben",
      "The apartment has 65 square meters.",
    ),
    fill1(
      "wa05",
      "Übung 5: Die Etage",
      "Ergänzen Sie das Nomen.",
      "Die Wohnung ist im dritten ___.",
      "Stock",
      "im dritten Stock means on the third floor. After im, the ordinal number ends in -en.",
      "Etage",
      "The apartment is on the third floor.",
    ),
    wo(
      "wa06",
      "Übung 6: Die Miete",
      "Bauen Sie den Satz.",
      ["Die", "Wohnung", "kostet", "850", "Euro", "warm."],
      "kostet is in position 2, and warm describes the rent including Nebenkosten.",
      "The apartment costs 850 euros including utilities.",
    ),
    {
      ...match(
        "wa07",
        "Übung 7: Begriffe verbinden",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        [
          ["Kaltmiete", "rent without additional costs"],
          ["Nebenkosten", "additional costs"],
          ["provisionsfrei", "no agent commission"],
          ["Balkon", "balcony"],
        ],
      ),
      explain:
        "Kaltmiete excludes Nebenkosten, while Warmmiete includes them. provisionsfrei means there is no commission.",
    },
    listen(
      "wa08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Die Wohnung hat 75 Quadratmeter und liegt im zweiten Stock.",
      [
        "The apartment is 75 square meters and is on the second floor.",
        "The apartment is 75 square meters and is on the ground floor.",
        "The apartment has 2 rooms and costs 75 euros.",
      ],
      0,
      "Quadratmeter means square meters, and im zweiten Stock means on the second floor above the ground floor.",
    ),
  ],
};
