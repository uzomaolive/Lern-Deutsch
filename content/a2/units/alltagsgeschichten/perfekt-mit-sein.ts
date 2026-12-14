import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const perfektMitSein: Lesson = {
  id: "perfekt-mit-sein",
  title: "Perfekt mit sein",
  summary:
    "Use sein in the Perfekt for movement from one place to another, changes of state, and a few important exceptions.",
  status: "ready",
  sections: [
    {
      heading: "Bewegung von A nach B",
      blocks: [
        {
          type: "paragraph",
          text: "The Perfekt usually uses haben, but a small group of verbs takes sein. The largest group is verbs of movement from one place to another: gehen, fahren, kommen, fliegen, reisen, laufen, and schwimmen. The participle describes the change of location, so the auxiliary is sein: Ich bin nach Berlin gefahren.",
        },
        {
          type: "table",
          caption: "Verben der Bewegung",
          head: ["Infinitiv", "Partizip II", "Beispiel"],
          rows: [
            ["gehen", "gegangen", "Wir sind nach Hause gegangen."],
            ["fahren", "gefahren", "Ich bin mit dem Zug gefahren."],
            ["kommen", "gekommen", "Sie ist gestern angekommen."],
            ["fliegen", "geflogen", "Er ist nach Madrid geflogen."],
            ["reisen", "gereist", "Wir sind im Sommer nach Italien gereist."],
          ],
        },
        {
          type: "example",
          de: "Ich bin gestern mit dem Fahrrad zur Arbeit gefahren.",
          en: "I rode my bike to work yesterday.",
        },
        {
          type: "example",
          de: "Die Kinder sind in den Park gelaufen.",
          en: "The children ran to the park.",
        },
        {
          type: "tip",
          text: "fahren with sein describes movement: Ich bin nach Berlin gefahren. When fahren has a direct object, for example Ich habe das Auto gefahren, it takes haben.",
        },
      ],
    },
    {
      heading: "Veränderung und Zustand: aufstehen, einschlafen, bleiben",
      blocks: [
        {
          type: "paragraph",
          text: "Verbs that describe a change of state also take sein. This includes aufstehen, einschlafen, aufwachen, werden, and wachsen. Two important exceptions take sein without movement or change: bleiben and sein itself. Ich bin zu Hause geblieben. Ich bin müde gewesen.",
        },
        {
          type: "table",
          caption: "Zustandsänderungen und Ausnahmen",
          head: ["Infinitiv", "Partizip II", "Beispiel"],
          rows: [
            ["aufstehen", "aufgestanden", "Ich bin um sieben Uhr aufgestanden."],
            ["einschlafen", "eingeschlafen", "Das Kind ist schnell eingeschlafen."],
            ["aufwachen", "aufgewacht", "Wir sind um sechs Uhr aufgewacht."],
            ["werden", "geworden", "Das Wetter ist kalt geworden."],
            ["bleiben", "geblieben", "Sie ist zu Hause geblieben."],
            ["sein", "gewesen", "Ich bin gestern krank gewesen."],
          ],
        },
        {
          type: "example",
          de: "Ich bin heute Morgen um sechs Uhr aufgewacht.",
          en: "I woke up at six o'clock this morning.",
        },
        {
          type: "example",
          de: "Sie ist Ärztin geworden.",
          en: "She became a doctor.",
        },
        {
          type: "tip",
          text: "Learn sein verbs as pairs: infinitive, participle, and auxiliary, for example aufstehen, ist aufgestanden; einschlafen, ist eingeschlafen; bleiben, ist geblieben.",
        },
      ],
    },
    {
      heading: "Welche Verben nehmen sein?",
      blocks: [
        {
          type: "paragraph",
          text: "Most German verbs take haben in the Perfekt: essen, trinken, lesen, kaufen, machen, sehen, and besuchen. Use sein only for movement from A to B, for a change of state, and for the exceptions bleiben, sein, and passieren. If a verb does not express movement or change, check for haben first.",
        },
        {
          type: "table",
          caption: "haben oder sein?",
          head: ["Verb", "Hilfsverb", "Beispiel"],
          rows: [
            ["kaufen", "haben", "Ich habe ein Brot gekauft."],
            ["lesen", "haben", "Er hat ein Buch gelesen."],
            ["gehen", "sein", "Wir sind in die Stadt gegangen."],
            ["einschlafen", "sein", "Die Katze ist eingeschlafen."],
            ["passieren", "sein", "Was ist gestern passiert?"],
            ["bleiben", "sein", "Ich bin zu Hause geblieben."],
          ],
        },
        {
          type: "example",
          de: "Ich habe ein Brot gekauft und bin dann nach Hause gegangen.",
          en: "I bought a loaf of bread and then went home.",
        },
        {
          type: "example",
          de: "Was ist passiert?",
          en: "What happened?",
        },
        {
          type: "tip",
          text: "Movement with a direct object is not a change of location. Say Ich habe das Auto gefahren, not Ich bin das Auto gefahren.",
        },
      ],
    },
    {
      heading: "Perfekt in Geschichten erzählen",
      blocks: [
        {
          type: "paragraph",
          text: "In spoken German, we tell everyday stories in the Perfekt. Time expressions and connectors such as gestern, zuerst, dann, danach, and am Ende show the order of events. The verb with sein describes the movement or change, and the participle stays at the end of the sentence.",
        },
        {
          type: "table",
          caption: "Eine kleine Geschichte",
          head: ["Schritt", "Satz"],
          rows: [
            ["1", "Gestern ist Lena früh aufgestanden."],
            ["2", "Sie ist mit dem Rad zur Schule gefahren."],
            ["3", "In der Schule hat sie ihre Freundin getroffen."],
            ["4", "Am Ende sind die beiden nach Hause gegangen."],
          ],
        },
        {
          type: "example",
          de: "Gestern ist Tim erst spät aufgewacht.",
          en: "Yesterday Tim woke up late.",
        },
        {
          type: "example",
          de: "Er ist schnell zur Arbeit gelaufen.",
          en: "He quickly walked to work.",
        },
        {
          type: "tip",
          text: "In a story, put the time expression first or after the verb. If it comes first, the verb comes next: Gestern ist Lena aufgestanden. Am Ende sind sie nach Hause gegangen.",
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
              "Ich habe nach Berlin gefahren.",
              "Ich bin nach Berlin gefahren.",
              "Movement from one place to another takes sein.",
            ],
            [
              "Ich habe zu Hause geblieben.",
              "Ich bin zu Hause geblieben.",
              "bleiben always takes sein in the Perfekt.",
            ],
            [
              "Er ist das Buch gelesen.",
              "Er hat das Buch gelesen.",
              "lesen is not a verb of movement or change, so it takes haben.",
            ],
            [
              "Ich bin eingeschlafen im Kino.",
              "Ich bin im Kino eingeschlafen.",
              "The participle stands at the end. The place comes before eingeschlafen.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-geschichte", de: "die Geschichte", en: "the story", part: "noun f.", plural: "die Geschichten", audio: true },
    { id: "die-reise", de: "die Reise", en: "the journey, the trip", part: "noun f.", plural: "die Reisen", audio: true },
    { id: "fahren", de: "fahren", en: "to drive, to go (by vehicle)", part: "verb", audio: true },
    { id: "gehen", de: "gehen", en: "to go", part: "verb", audio: true },
    { id: "kommen", de: "kommen", en: "to come, to arrive", part: "verb", audio: true },
    { id: "fliegen", de: "fliegen", en: "to fly", part: "verb", audio: true },
    { id: "aufstehen", de: "aufstehen", en: "to get up", part: "verb", audio: true },
    { id: "einschlafen", de: "einschlafen", en: "to fall asleep", part: "verb", audio: true },
    { id: "bleiben", de: "bleiben", en: "to stay", part: "verb", audio: true },
    { id: "passieren", de: "passieren", en: "to happen", part: "verb", audio: true },
    { id: "werden", de: "werden", en: "to become", part: "verb", audio: true },
    { id: "nach-hause", de: "nach Hause", en: "home (direction)", part: "phrase", phrase: true, audio: true },
  ],
  exercises: [
    mc(
      "ps01",
      "Übung 1: Das Hilfsverb",
      "Wählen Sie das richtige Hilfsverb.",
      "Wir ___ gestern nach Hamburg gefahren.",
      ["sind", "haben", "waren"],
      0,
      "fahren from one place to another takes sein: Wir sind gefahren. waren is the Präteritum of sein and does not form the Perfekt here.",
    ),
    mc(
      "ps02",
      "Übung 2: Bleiben",
      "Wählen Sie die richtige Form.",
      "___ du gestern zu Hause geblieben?",
      ["Bist", "Hast", "Warst"],
      0,
      "bleiben takes sein: Bist du zu Hause geblieben?",
    ),
    fill1(
      "ps03",
      "Übung 3: Eingeschlafen",
      "Ergänzen Sie das Hilfsverb.",
      "Die Kinder ___ um acht Uhr eingeschlafen.",
      "sind",
      "einschlafen is a change of state, so the Perfekt uses sein: Die Kinder sind eingeschlafen.",
      "sein, die Kinder",
      "The children fell asleep at eight o'clock.",
    ),
    fill1(
      "ps04",
      "Übung 4: Geflogen",
      "Ergänzen Sie das Hilfsverb.",
      "Mein Bruder ___ gestern in die Schweiz geflogen.",
      "ist",
      "fliegen from one place to another takes sein: Mein Bruder ist geflogen.",
      "sein, mein Bruder",
      "My brother flew to Switzerland yesterday.",
    ),
    wo(
      "ps05",
      "Übung 5: Aufgestanden",
      "Bauen Sie den Satz.",
      ["Gestern", "ist", "Lena", "früh", "aufgestanden."],
      "Perfekt with sein: ist aufgestanden. After the fronted time word gestern, the verb ist comes before the subject Lena.",
      "Yesterday Lena got up early.",
    ),
    wo(
      "ps06",
      "Übung 6: Nach Hause",
      "Bauen Sie den Satz.",
      ["Wir", "sind", "gestern", "Abend", "nach", "Hause", "gegangen."],
      "gehen takes sein: Wir sind gegangen. nach Hause is a fixed phrase, and the participle gegangen stands at the end.",
      "We went home yesterday evening.",
    ),
    {
      ...match(
        "ps07",
        "Übung 7: Verben mit sein",
        "Verbinden Sie den Infinitiv mit der Perfektform.",
        [
          ["aufstehen", "ist aufgestanden"],
          ["einschlafen", "ist eingeschlafen"],
          ["bleiben", "ist geblieben"],
          ["passieren", "ist passiert"],
        ],
      ),
      explain:
        "All four verbs take sein in the Perfekt. aufstehen and einschlafen are separable, so ge- goes between the prefix and the stem.",
    },
    listen(
      "ps08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Was ist gestern passiert?",
      ["What happened yesterday?", "What did you do yesterday?", "Where did you go yesterday?"],
      0,
      "passieren takes sein in the Perfekt: Was ist passiert? The sentence asks what happened.",
    ),
  ],
};
