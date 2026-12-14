import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const perfektVertiefung: Lesson = {
  id: "perfekt-vertiefung",
  title: "Das Perfekt (Vertiefung)",
  summary:
    "Review the full Perfekt: regular, irregular, and mixed participles, separable and inseparable verbs, and word order in subordinate clauses.",
  status: "ready",
  sections: [
    {
      heading: "Das Perfekt: Aufbau und regelmäßige Partizipien",
      blocks: [
        {
          type: "paragraph",
          text: "The Perfekt describes completed actions in the past and is the main past tense in spoken German. It has two parts: a conjugated form of haben or sein in position two and the Partizip II at the end of the sentence. Regular verbs build the participle with ge-, the verb stem, and -t: machen becomes gemacht, kaufen becomes gekauft.",
        },
        {
          type: "table",
          caption: "Regelmäßige Partizipien",
          head: ["Infinitiv", "Partizip II", "Beispiel"],
          rows: [
            ["machen", "gemacht", "Ich habe die Hausaufgaben gemacht."],
            ["kaufen", "gekauft", "Wir haben ein Brot gekauft."],
            ["spielen", "gespielt", "Die Kinder haben im Garten gespielt."],
            ["lernen", "gelernt", "Sie hat für die Prüfung gelernt."],
          ],
        },
        {
          type: "example",
          de: "Ich habe gestern meine Hausaufgaben gemacht.",
          en: "I did my homework yesterday.",
        },
        {
          type: "tip",
          text: "The Perfekt needs two verb forms. Do not forget the participle at the end: Ich habe ein Brot gekauft, not Ich habe kaufen ein Brot.",
        },
      ],
    },
    {
      heading: "Unregelmäßige und gemischte Partizipien",
      blocks: [
        {
          type: "paragraph",
          text: "Many common verbs are irregular. Their participles end in -en and often change the vowel: sprechen becomes gesprochen, sehen becomes gesehen, trinken becomes getrunken, schreiben becomes geschrieben. Mixed verbs combine a vowel change with the regular ending -t: bringen becomes gebracht, denken becomes gedacht, kennen becomes gekannt.",
        },
        {
          type: "table",
          caption: "Unregelmäßige und gemischte Verben",
          head: ["Infinitiv", "Partizip II", "Art"],
          rows: [
            ["sprechen", "gesprochen", "irregular"],
            ["sehen", "gesehen", "irregular"],
            ["trinken", "getrunken", "irregular"],
            ["schreiben", "geschrieben", "irregular"],
            ["bringen", "gebracht", "mixed"],
            ["denken", "gedacht", "mixed"],
            ["kennen", "gekannt", "mixed"],
          ],
        },
        {
          type: "example",
          de: "Wir haben gestern mit den Nachbarn gesprochen.",
          en: "We spoke with the neighbors yesterday.",
        },
        {
          type: "example",
          de: "Er hat mir das Buch gebracht.",
          en: "He brought me the book.",
        },
        {
          type: "tip",
          text: "Learn each irregular participle together with its infinitive. The vowel change belongs to the participle: trinken, getrunken.",
        },
      ],
    },
    {
      heading: "Trennbare und untrennbare Verben",
      blocks: [
        {
          type: "paragraph",
          text: "Separable verbs put ge- between the prefix and the stem: aufstehen becomes aufgestanden, einkaufen becomes eingekauft, anrufen becomes angerufen, mitbringen becomes mitgebracht. Inseparable verbs begin with a prefix such as be-, ver-, er-, ent-, ge-, or zer-. They keep the participle without ge-: besuchen becomes besucht, verstehen becomes verstanden, erzählen becomes erzählt, bekommen becomes bekommen.",
        },
        {
          type: "table",
          caption: "Partizip mit und ohne ge-",
          head: ["Verb", "Trennbar?", "Partizip II", "Beispiel"],
          rows: [
            ["aufstehen", "trennbar", "aufgestanden", "Ich bin um sieben Uhr aufgestanden."],
            ["anrufen", "trennbar", "angerufen", "Sie hat ihre Mutter angerufen."],
            ["einkaufen", "trennbar", "eingekauft", "Wir haben im Supermarkt eingekauft."],
            ["besuchen", "untrennbar", "besucht", "Ich habe meine Oma besucht."],
            ["verstehen", "untrennbar", "verstanden", "Er hat die Frage verstanden."],
            ["erzählen", "untrennbar", "erzählt", "Sie hat eine Geschichte erzählt."],
          ],
        },
        {
          type: "example",
          de: "Ich habe meine Oma besucht.",
          en: "I visited my grandma.",
        },
        {
          type: "tip",
          text: "If the verb has an inseparable prefix, there is no ge- in front of the participle: besucht, verstanden, erzählt. The prefix stays attached to the participle.",
        },
      ],
    },
    {
      heading: "Das Perfekt im Nebensatz",
      blocks: [
        {
          type: "paragraph",
          text: "In a subordinate clause with weil, dass, wenn, or obwohl, the conjugated auxiliary moves to the end. The participle comes just before the auxiliary. The pair at the end is therefore gemacht hat or gefahren bin, not hat gemacht or bin gefahren.",
        },
        {
          type: "table",
          caption: "Hauptsatz und Nebensatz",
          head: ["Hauptsatz", "Nebensatz"],
          rows: [
            ["Ich habe die Arbeit gemacht.", "..., weil ich die Arbeit gemacht habe."],
            ["Er ist nach Berlin gefahren.", "..., weil er nach Berlin gefahren ist."],
            ["Wir haben das Buch gelesen.", "..., dass wir das Buch gelesen haben."],
            ["Sie hat nicht angerufen.", "..., weil sie nicht angerufen hat."],
          ],
        },
        {
          type: "example",
          de: "Ich weiß, dass er gestern angekommen ist.",
          en: "I know that he arrived yesterday.",
        },
        {
          type: "example",
          de: "Wir bleiben zu Hause, weil es den ganzen Tag geregnet hat.",
          en: "We are staying at home because it rained all day.",
        },
        {
          type: "tip",
          text: "Check the end of the subordinate clause. The participle and the auxiliary form a block: gemacht hat, gelesen haben, angekommen ist.",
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
              "Ich habe besucht meine Oma.",
              "Ich habe meine Oma besucht.",
              "The participle stands at the end of the main clause, and besuchen keeps no ge-.",
            ],
            [
              "Ich habe dich gerufen an.",
              "Ich habe dich angerufen.",
              "In a separable verb, the prefix joins the participle: angerufen.",
            ],
            [
              "Ich weiß, dass er hat die Arbeit gemacht.",
              "Ich weiß, dass er die Arbeit gemacht hat.",
              "In a subordinate clause, the auxiliary hat goes last, after the participle.",
            ],
            [
              "Ich habe nach Berlin gefahren.",
              "Ich bin nach Berlin gefahren.",
              "Verbs of movement from one place to another take sein: Ich bin gefahren.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-partizip", de: "das Partizip", en: "the participle", part: "noun n.", plural: "die Partizipien", audio: true },
    { id: "das-hilfsverb", de: "das Hilfsverb", en: "the auxiliary verb", part: "noun n.", plural: "die Hilfsverben", audio: true },
    { id: "die-vergangenheit", de: "die Vergangenheit", en: "the past", part: "noun f.", plural: "die Vergangenheiten", audio: true },
    { id: "sprechen", de: "sprechen", en: "to speak", part: "verb", audio: true },
    { id: "sehen", de: "sehen", en: "to see", part: "verb", audio: true },
    { id: "trinken", de: "trinken", en: "to drink", part: "verb", audio: true },
    { id: "schreiben", de: "schreiben", en: "to write", part: "verb", audio: true },
    { id: "bringen", de: "bringen", en: "to bring", part: "verb", audio: true },
    { id: "denken", de: "denken", en: "to think", part: "verb", audio: true },
    { id: "kennen", de: "kennen", en: "to know (be familiar with)", part: "verb", audio: true },
    { id: "aufstehen", de: "aufstehen", en: "to get up", part: "verb", audio: true },
    { id: "besuchen", de: "besuchen", en: "to visit", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "pv01",
      "Übung 1: Unregelmäßige Partizipien",
      "Wählen Sie das richtige Partizip.",
      "Ich habe den Film schon ___.",
      ["gesehen", "geseht", "gesieht"],
      0,
      "sehen is irregular: sehen, sah, gesehen. The participle is gesehen.",
    ),
    mc(
      "pv02",
      "Übung 2: Gemischte Verben",
      "Wählen Sie die richtige Form.",
      "Er hat mir das Buch ___.",
      ["gebracht", "gebringt", "bringt"],
      0,
      "bringen is a mixed verb: bringen, brachte, gebracht. The participle ends in -t and changes the vowel.",
    ),
    fill1(
      "pv03",
      "Übung 3: Das Hilfsverb",
      "Ergänzen Sie das Hilfsverb.",
      "Ich ___ gestern meine Oma besucht.",
      "habe",
      "The Perfekt uses haben with most verbs: Ich habe besucht. The participle besucht stands at the end.",
      "haben, ich",
      "I visited my grandma yesterday.",
    ),
    fill1(
      "pv04",
      "Übung 4: Das Partizip",
      "Ergänzen Sie das Partizip II.",
      "Wir haben gestern Abend einen Film ___.",
      "gesehen",
      "sehen is irregular, and its participle is gesehen.",
      "sehen",
      "We watched a film yesterday evening.",
    ),
    wo(
      "pv05",
      "Übung 5: Anrufen",
      "Bauen Sie den Satz.",
      ["Ich", "habe", "um", "sieben", "Uhr", "angerufen."],
      "anrufen is separable, so the participle is angerufen. In the main clause the participle stands at the end.",
      "I called at seven o'clock.",
    ),
    wo(
      "pv06",
      "Übung 6: Im Nebensatz",
      "Bauen Sie den Satz.",
      ["Ich", "weiß,", "dass", "er", "die", "Arbeit", "gemacht", "hat."],
      "In a dass clause, the participle gemacht and the auxiliary hat stand at the end, with hat last.",
      "I know that he did the work.",
    ),
    {
      ...match(
        "pv07",
        "Übung 7: Infinitiv und Partizip",
        "Verbinden Sie den Infinitiv mit dem Partizip II.",
        [
          ["sprechen", "gesprochen"],
          ["schreiben", "geschrieben"],
          ["bringen", "gebracht"],
          ["besuchen", "besucht"],
        ],
      ),
      explain:
        "Irregular verbs often change their vowel in the participle: gesprochen, geschrieben. bringen is mixed and ends in -t: gebracht. besuchen is inseparable and keeps no ge-: besucht.",
    },
    listen(
      "pv08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Ich bin um sechs Uhr aufgestanden.",
      ["I got up at six o'clock.", "I stayed in bed until six o'clock.", "I went to bed at six o'clock."],
      0,
      "aufstehen is separable: aufgestanden. Its Perfekt uses sein: Ich bin aufgestanden.",
    ),
  ],
};
