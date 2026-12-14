import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const jahreszeiten: Lesson = {
  id: "jahreszeiten",
  title: "Jahreszeiten",
  summary:
    "Talk about the four seasons, months, weather, seasonal activities, plans, and preferences with im Winter, im Sommer, es gibt, gern, and lieber.",
  status: "ready",
  sections: [
    {
      heading: "Die vier Jahreszeiten und die Monate",
      blocks: [
        {
          type: "paragraph",
          text: "The year has four seasons: der Frühling, der Sommer, der Herbst, and der Winter. Use im + season to say in spring, in summer, in autumn, or in winter: im Frühling, im Sommer, im Herbst, im Winter. im is a short form of in dem, so the season is in the dative case.",
        },
        {
          type: "table",
          caption: "Jahreszeiten und Monate",
          head: ["Jahreszeit", "Monate", "Typisches Wetter"],
          rows: [
            ["der Frühling", "März, April, Mai", "mild, windig, oft Regen"],
            ["der Sommer", "Juni, Juli, August", "warm, heiß, sonnig"],
            ["der Herbst", "September, Oktober, November", "kühl, windig, Nebel"],
            ["der Winter", "Dezember, Januar, Februar", "kalt, Schnee, früh dunkel"],
          ],
        },
        {
          type: "example",
          de: "Im Winter ist es kalt und es schneit oft.",
          en: "In winter it is cold and it often snows.",
        },
        {
          type: "example",
          de: "Im Frühling blühen die Blumen.",
          en: "In spring the flowers bloom.",
        },
        {
          type: "tip",
          text: "Use im for seasons and months: im Sommer, im Januar. Use am for days of the week: am Montag.",
        },
      ],
    },
    {
      heading: "Wetter und es gibt",
      blocks: [
        {
          type: "paragraph",
          text: "Describe the weather with es ist + adjective or es gibt + noun. es gibt means there is or there are, and it always uses the singular verb gibt. The noun after es gibt is in the accusative. Im Herbst gibt es viel Nebel. Im Winter gibt es Schnee.",
        },
        {
          type: "table",
          caption: "Wetter beschreiben",
          head: ["Ausdruck", "Beispiel", "Bedeutung"],
          rows: [
            ["Es ist ...", "Im Sommer ist es heiß.", "It is hot in summer."],
            ["Es gibt ...", "Im Herbst gibt es viel Regen.", "There is a lot of rain in autumn."],
            ["Es regnet / schneit.", "Im Frühling regnet es oft.", "It rains often in spring."],
            ["Es gibt + Akkusativ", "Im Winter gibt es viel Schnee.", "There is a lot of snow in winter."],
          ],
        },
        {
          type: "example",
          de: "Im Sommer gibt es oft Gewitter.",
          en: "In summer there are often thunderstorms.",
        },
        {
          type: "example",
          de: "Im Herbst gibt es viel Nebel und Regen.",
          en: "In autumn there is a lot of fog and rain.",
        },
        {
          type: "tip",
          text: "Do not say es gibt kalt. Use es ist kalt for a state and es gibt + noun for things that exist: Es gibt Schnee.",
        },
      ],
    },
    {
      heading: "Aktivitäten in jeder Jahreszeit",
      blocks: [
        {
          type: "paragraph",
          text: "Each season has typical activities. When a time phrase such as Im Sommer starts the sentence, the verb is in position 2 and the subject comes after it: Im Sommer fahre ich ans Meer. This is called inversion: time phrase first, then verb, then subject.",
        },
        {
          type: "table",
          caption: "Was macht man wann?",
          head: ["Jahreszeit", "Aktivitäten", "Beispiel"],
          rows: [
            ["Frühling", "spazieren gehen, Fahrrad fahren, im Garten arbeiten", "Im Frühling gehe ich oft spazieren."],
            ["Sommer", "schwimmen, grillen, ans Meer fahren, Eis essen", "Im Sommer fahren wir ans Meer."],
            ["Herbst", "wandern, Blätter sammeln, Kastanien sammeln", "Im Herbst wandern wir im Wald."],
            ["Winter", "Ski fahren, Schlittschuh laufen, Tee trinken", "Im Winter laufen die Kinder Schlittschuh."],
          ],
        },
        {
          type: "example",
          de: "Im Sommer schwimme ich gern.",
          en: "In summer I like to swim.",
        },
        {
          type: "example",
          de: "Im Winter bleiben wir oft zu Hause.",
          en: "In winter we often stay at home.",
        },
        {
          type: "tip",
          text: "When the season comes first, do not put the subject before the verb: Im Sommer fahre ich, not Im Sommer ich fahre.",
        },
      ],
    },
    {
      heading: "Pläne und Vorlieben",
      blocks: [
        {
          type: "paragraph",
          text: "Use gern to say what you like doing, and lieber to compare two options. Use meine Lieblingsjahreszeit ist ... for your favorite season. For plans, use wollen + infinitive or a time phrase such as nächstes Jahr.",
        },
        {
          type: "table",
          caption: "Vorlieben und Pläne ausdrücken",
          head: ["Ausdruck", "Bedeutung", "Beispiel"],
          rows: [
            ["gern", "like doing something", "Im Sommer schwimme ich gern."],
            ["lieber", "prefer doing something", "Im Winter bleibe ich lieber zu Hause."],
            ["Meine Lieblingsjahreszeit ist ...", "My favorite season is ...", "Meine Lieblingsjahreszeit ist der Herbst."],
            ["Ich mag ...", "I like ...", "Ich mag den Sommer."],
            ["wollen + Infinitiv", "to want to, to plan to", "Nächsten Sommer wollen wir nach Spanien fahren."],
            ["Nächstes Jahr ...", "Next year ...", "Nächstes Jahr wandern wir in Österreich."],
          ],
        },
        {
          type: "example",
          de: "Meine Lieblingsjahreszeit ist der Herbst.",
          en: "My favorite season is autumn.",
        },
        {
          type: "example",
          de: "Nächsten Sommer wollen wir nach Italien fahren.",
          en: "Next summer we want to go to Italy.",
        },
        {
          type: "tip",
          text: "Use the accusative after mögen: Ich mag den Sommer. After a fronted season phrase, use gern after the verb: Im Sommer schwimme ich gern.",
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
              "In Winter ist es kalt.",
              "Im Winter ist es kalt.",
              "Seasons take im (in + dem): im Winter.",
            ],
            [
              "Im Sommer ich fahre ans Meer.",
              "Im Sommer fahre ich ans Meer.",
              "When the time phrase comes first, the verb stays in position 2 and the subject follows.",
            ],
            [
              "Im Herbst es gibt viel Regen.",
              "Im Herbst gibt es viel Regen.",
              "gibt is the verb in position 2, and es follows it: Im Herbst gibt es viel Regen.",
            ],
            [
              "Ich mag der Winter nicht.",
              "Ich mag den Winter nicht.",
              "mögen takes the accusative: den Winter.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "der-fruehling", de: "der Frühling", en: "the spring", part: "noun m.", plural: "die Frühlinge", audio: true },
    { id: "der-sommer", de: "der Sommer", en: "the summer", part: "noun m.", plural: "die Sommer", audio: true },
    { id: "der-herbst", de: "der Herbst", en: "the autumn", part: "noun m.", plural: "die Herbste", audio: true },
    { id: "der-winter", de: "der Winter", en: "the winter", part: "noun m.", plural: "die Winter", audio: true },
    { id: "die-jahreszeit", de: "die Jahreszeit", en: "the season", part: "noun f.", plural: "die Jahreszeiten", audio: true },
    { id: "der-monat", de: "der Monat", en: "the month", part: "noun m.", plural: "die Monate", audio: true },
    { id: "die-blume", de: "die Blume", en: "the flower", part: "noun f.", plural: "die Blumen", audio: true },
    { id: "das-gewitter", de: "das Gewitter", en: "the thunderstorm", part: "noun n.", plural: "die Gewitter", audio: true },
    { id: "das-blatt", de: "das Blatt", en: "the leaf, the sheet", part: "noun n.", plural: "die Blätter", audio: true },
    { id: "schwimmen", de: "schwimmen", en: "to swim", part: "verb", audio: true },
    { id: "wandern", de: "wandern", en: "to hike", part: "verb", audio: true },
    { id: "sonnig", de: "sonnig", en: "sunny", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "js01",
      "Übung 1: Die Jahreszeit",
      "Wählen Sie das richtige Wort.",
      "Im ___ schneit es oft und es ist kalt.",
      ["Winter", "Sommer", "Frühling"],
      0,
      "Snow and cold belong to winter. der Winter is masculine, so in + dem becomes im Winter.",
    ),
    mc(
      "js02",
      "Übung 2: Im Sommer",
      "Wählen Sie die richtige Verbform.",
      "Im Sommer ___ wir gern ans Meer.",
      ["fahren", "fahre", "fährt"],
      0,
      "Im Sommer is in position 1, so the verb fahren is in position 2. With wir, the form is fahren.",
    ),
    fill1(
      "js03",
      "Übung 3: Es gibt",
      "Ergänzen Sie das Verb.",
      "Im Herbst ___ es viel Regen.",
      "gibt",
      "es gibt means there is or there are. After the time phrase, the verb gibt is in position 2: Im Herbst gibt es viel Regen.",
      "es geben, 3. Person Singular",
      "In autumn there is a lot of rain.",
    ),
    fill1(
      "js04",
      "Übung 4: Heißes Wetter",
      "Ergänzen Sie die Jahreszeit.",
      "Im ___ ist es heiß und die Sonne scheint.",
      "Sommer",
      "Hot weather and sunshine belong to summer. der Sommer becomes im Sommer in the dative.",
      "Jahreszeit mit heißem Wetter",
      "In summer it is hot and the sun is shining.",
    ),
    wo(
      "js05",
      "Übung 5: Im Winter",
      "Bauen Sie den Satz.",
      ["Im", "Winter", "laufen", "wir", "gern", "Schlittschuh."],
      "Im Winter is in position 1, so the verb laufen is in position 2 and the subject wir follows it. Schlittschuh laufen means to ice skate.",
      "In winter we like to ice skate.",
    ),
    {
      ...match(
        "js06",
        "Übung 6: Jahreszeiten und Wetter",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        [
          ["der Frühling", "spring"],
          ["der Herbst", "autumn"],
          ["das Gewitter", "the thunderstorm"],
          ["die Blume", "the flower"],
        ],
      ),
      explain:
        "These words describe the seasons and typical weather. der Frühling is spring and der Herbst is autumn.",
    },
    listen(
      "js07",
      "Übung 7: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Im Herbst wandern wir oft im Wald und sammeln bunte Blätter.",
      [
        "In autumn we often hike in the forest and collect colorful leaves.",
        "In winter we often ski in the mountains and drink tea.",
        "In spring we often work in the garden and plant flowers.",
      ],
      0,
      "im Herbst means in autumn, wandern means to hike, and bunte Blätter are colorful leaves.",
    ),
    cards(
      "js08",
      "Übung 8: Jahreszeiten-Sätze",
      "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      [
        { front: "Im Winter schneit es oft.", back: "In winter it often snows." },
        { front: "Im Sommer fahren wir ans Meer.", back: "In summer we go to the sea." },
        { front: "Im Herbst gibt es viel Nebel.", back: "In autumn there is a lot of fog." },
        { front: "Meine Lieblingsjahreszeit ist der Frühling.", back: "My favorite season is spring." },
      ],
    ),
  ],
};
