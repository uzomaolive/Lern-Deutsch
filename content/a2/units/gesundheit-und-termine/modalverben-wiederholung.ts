import type { Lesson } from "../../../schema";
import { fill1, match, mc, wo } from "../lesson-helpers";

export const modalverbenWiederholung: Lesson = {
  id: "modalverben-wiederholung",
  title: "Modalverben wiederholen",
  summary:
    "Review all six modal verbs in the present, Präteritum, and Perfekt, recognise the double infinitive, and use modal verbs politely.",
  status: "ready",
  sections: [
    {
      heading: "Die sechs Modalverben und ihre Bedeutung",
      blocks: [
        {
          type: "paragraph",
          text: "Modal verbs express how an action is possible, necessary, allowed, or wanted. The modal verb is conjugated in position 2, and the main verb stays in the infinitive at the end: Ich muss heute arbeiten. Learn the modal verbs as pairs with their meanings.",
        },
        {
          type: "table",
          caption: "Bedeutung der Modalverben",
          head: ["Modalverb", "Bedeutung", "Beispiel"],
          rows: [
            ["können", "ability, possibility", "Ich kann gut schwimmen."],
            ["müssen", "necessity, obligation", "Ich muss heute arbeiten."],
            ["dürfen", "permission; nicht dürfen = prohibition", "Hier darf man nicht rauchen."],
            ["sollen", "advice, instruction, expectation", "Der Arzt sagt, ich soll viel trinken."],
            ["wollen", "strong wish, intention", "Ich will am Wochenende nach Berlin fahren."],
            ["mögen / möchte", "liking; polite wish", "Ich mag Kaffee. Ich möchte einen Tee, bitte."],
          ],
        },
        {
          type: "example",
          de: "Ich muss heute länger arbeiten, deshalb komme ich später.",
          en: "I have to work longer today, so I am coming later.",
        },
        {
          type: "example",
          de: "Meine Schwester will nächstes Jahr in Spanien studieren.",
          en: "My sister wants to study in Spain next year.",
        },
        {
          type: "tip",
          text: "The modal verb takes the personal ending, and the main verb has no ending: Er muss arbeiten, not Er muss arbeitet.",
        },
      ],
    },
    {
      heading: "Präsens und Präteritum im Überblick",
      blocks: [
        {
          type: "paragraph",
          text: "In the present, the modal verbs are irregular only in the singular. Some change their vowel: können becomes kann, müssen becomes muss, dürfen becomes darf, and mögen becomes mag. sollen and wollen keep their vowel. In the first and third person singular, there is no ending.",
        },
        {
          type: "table",
          caption: "Modalverben im Präsens",
          head: ["Person", "können", "müssen", "dürfen", "sollen", "wollen", "mögen"],
          rows: [
            ["ich", "kann", "muss", "darf", "soll", "will", "mag"],
            ["du", "kannst", "musst", "darfst", "sollst", "willst", "magst"],
            ["er/sie/es", "kann", "muss", "darf", "soll", "will", "mag"],
            ["wir", "können", "müssen", "dürfen", "sollen", "wollen", "mögen"],
            ["ihr", "könnt", "müsst", "dürft", "sollt", "wollt", "mögt"],
            ["sie/Sie", "können", "müssen", "dürfen", "sollen", "wollen", "mögen"],
          ],
        },
        {
          type: "paragraph",
          text: "In the Präteritum, all modal verbs take regular past endings and have no umlaut: konnte, musste, durfte, sollte, wollte, mochte. The Präteritum is common when you tell a story in the past.",
        },
        {
          type: "table",
          caption: "Modalverben im Präteritum",
          head: ["Person", "können", "müssen", "dürfen", "sollen", "wollen", "mögen"],
          rows: [
            ["ich", "konnte", "musste", "durfte", "sollte", "wollte", "mochte"],
            ["du", "konntest", "musstest", "durftest", "solltest", "wolltest", "mochtest"],
            ["er/sie/es", "konnte", "musste", "durfte", "sollte", "wollte", "mochte"],
            ["wir", "konnten", "mussten", "durften", "sollten", "wollten", "mochten"],
            ["ihr", "konntet", "musstet", "durftet", "solltet", "wolltet", "mochtet"],
            ["sie/Sie", "konnten", "mussten", "durften", "sollten", "wollten", "mochten"],
          ],
        },
        {
          type: "example",
          de: "Gestern musste ich bis acht Uhr arbeiten.",
          en: "Yesterday I had to work until eight.",
        },
        {
          type: "example",
          de: "Als Kind durfte ich nicht allein auf die Straße.",
          en: "As a child I was not allowed to go on the street alone.",
        },
        {
          type: "tip",
          text: "sollte in the Präteritum reports advice or expectation in the past. In the present, sollte is also used for polite advice: Du solltest mehr schlafen.",
        },
      ],
    },
    {
      heading: "Perfekt: der doppelte Infinitiv",
      blocks: [
        {
          type: "paragraph",
          text: "In the Perfekt, modal verbs use haben plus the infinitive of the main verb plus the infinitive of the modal verb. This is called the double infinitive: Ich habe arbeiten müssen. The modal infinitive stands at the very end of the sentence.",
        },
        {
          type: "table",
          caption: "Perfekt mit Modalverben",
          head: ["Satz im Präsens", "Satz im Perfekt"],
          rows: [
            ["Ich muss heute arbeiten.", "Ich habe heute arbeiten müssen."],
            ["Er kann nicht kommen.", "Er hat nicht kommen können."],
            ["Wir wollen ins Kino gehen.", "Wir haben ins Kino gehen wollen."],
            ["Sie darf nicht rauchen.", "Sie hat nicht rauchen dürfen."],
            ["Du sollst mehr trinken.", "Du hast mehr trinken sollen."],
            ["Ich mag keinen Fisch.", "Ich habe keinen Fisch gemocht."],
          ],
        },
        {
          type: "example",
          de: "Ich habe gestern bis spät arbeiten müssen.",
          en: "Yesterday I had to work until late.",
        },
        {
          type: "example",
          de: "Warum hast du nicht anrufen können?",
          en: "Why were you not able to call?",
        },
        {
          type: "tip",
          text: "With a main verb, the Perfekt of a modal verb uses the double infinitive, not a participle: Ich habe arbeiten müssen, not Ich habe arbeiten gemusst. When mögen means to like, it is a full verb and uses gemocht: Ich habe keinen Fisch gemocht.",
        },
      ],
    },
    {
      heading: "Höflich fragen mit Modalverben",
      blocks: [
        {
          type: "paragraph",
          text: "Modal verbs help you sound polite. Use Könnten Sie ...? for a polite request, Darf ich ...? to ask for permission, and Möchten Sie ...? to offer something. Könnten and möchten are Konjunktiv II forms and sound softer than können and wollen. Use bitte in requests.",
        },
        {
          type: "table",
          caption: "Höfliche Bitten",
          head: ["Weniger höflich", "Höflicher", "Englisch"],
          rows: [
            ["Hilf mir!", "Könntest du mir bitte helfen?", "Could you help me, please?"],
            ["Gib mir das Buch!", "Könnten Sie mir das Buch geben?", "Could you give me the book?"],
            ["Ich will einen Tee.", "Ich möchte einen Tee, bitte.", "I would like a tea, please."],
            ["Sie müssen das wiederholen.", "Könnten Sie das bitte wiederholen?", "Could you repeat that, please?"],
          ],
        },
        {
          type: "example",
          de: "Könnten Sie bitte etwas langsamer sprechen?",
          en: "Could you please speak a little more slowly?",
        },
        {
          type: "example",
          de: "Darf ich Sie etwas fragen?",
          en: "May I ask you something?",
        },
        {
          type: "tip",
          text: "With strangers, use Könnten Sie ...? and not the direct imperative. Ich möchte ... is polite, while Ich will ... sounds strong and demanding.",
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
            ["Er muss arbeitet.", "Er muss arbeiten.", "After a modal verb, the main verb stays in the infinitive at the end."],
            ["Ich habe arbeiten gemusst.", "Ich habe arbeiten müssen.", "In the Perfekt with a modal verb, use the double infinitive: main verb plus modal infinitive."],
            ["Ich will einen Kaffee, bitte.", "Ich möchte einen Kaffee, bitte.", "wollen sounds direct and demanding. Use möchte for a polite wish."],
            ["Gestern ich musste früh aufstehen.", "Gestern musste ich früh aufstehen.", "When a time expression starts the sentence, the verb is in position 2 and the subject follows it."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "koennen", de: "können", en: "to be able to, can", part: "verb", audio: true },
    { id: "muessen", de: "müssen", en: "to have to, must", part: "verb", audio: true },
    { id: "duerfen", de: "dürfen", en: "to be allowed to, may", part: "verb", audio: true },
    { id: "sollen", de: "sollen", en: "to be supposed to, should", part: "verb", audio: true },
    { id: "wollen", de: "wollen", en: "to want to", part: "verb", audio: true },
    { id: "moegen", de: "mögen", en: "to like", part: "verb", audio: true },
    { id: "moechte", de: "möchte", en: "would like", part: "verb", audio: true, tip: "Polite form of mögen: Ich möchte einen Tee." },
    { id: "die-bitte", de: "die Bitte", en: "the request", part: "noun f.", plural: "die Bitten", audio: true },
    { id: "die-erlaubnis", de: "die Erlaubnis", en: "the permission", part: "noun f.", plural: "die Erlaubnisse", audio: true },
    { id: "die-pflicht", de: "die Pflicht", en: "the duty, the obligation", part: "noun f.", plural: "die Pflichten", audio: true },
    { id: "das-verb", de: "das Verb", en: "the verb", part: "noun n.", plural: "die Verben", audio: true },
    { id: "der-satz", de: "der Satz", en: "the sentence", part: "noun m.", plural: "die Sätze", audio: true },
  ],
  exercises: [
    mc(
      "mw01",
      "Übung 1: Präsens",
      "Wählen Sie die richtige Form.",
      "Er ___ heute länger arbeiten.",
      ["muss", "musst", "müssen"],
      0,
      "In the third person singular, müssen has no ending: er muss.",
    ),
    mc(
      "mw02",
      "Übung 2: Bedeutung",
      "Welches Modalverb passt?",
      "Hier ___ man nicht rauchen.",
      ["darf", "mag", "möchte"],
      0,
      "dürfen nicht expresses a prohibition: Hier darf man nicht rauchen.",
    ),
    fill1(
      "mw03",
      "Übung 3: Präteritum",
      "Ergänzen Sie können im Präteritum.",
      "Gestern ___ ich nicht kommen.",
      "konnte",
      "The Präteritum of können in the first person singular is konnte: Gestern konnte ich nicht kommen.",
      "können, ich, Präteritum",
      "Yesterday I could not come.",
    ),
    fill1(
      "mw04",
      "Übung 4: Präteritum",
      "Ergänzen Sie dürfen im Präteritum.",
      "Als Kind ___ wir nicht fernsehen.",
      "durften",
      "The Präteritum of dürfen in the first person plural is durften: Als Kind durften wir nicht fernsehen.",
      "dürfen, wir, Präteritum",
      "As children we were not allowed to watch television.",
    ),
    fill1(
      "mw05",
      "Übung 5: Perfekt",
      "Ergänzen Sie den doppelten Infinitiv.",
      "Ich habe gestern arbeiten ___.",
      "müssen",
      "In the Perfekt with a modal verb, the modal infinitive stands at the very end: Ich habe gestern arbeiten müssen.",
      "müssen, Infinitiv",
      "Yesterday I had to work.",
    ),
    wo(
      "mw06",
      "Übung 6: Doppelter Infinitiv",
      "Bauen Sie den Satz.",
      ["Er", "hat", "nicht", "kommen", "können."],
      "The Perfekt with a modal verb uses the double infinitive at the end: kommen können.",
      "He was not able to come.",
    ),
    wo(
      "mw07",
      "Übung 7: Höflich",
      "Bauen Sie den Satz.",
      ["Könnten", "Sie", "mir", "bitte", "helfen?"],
      "Könnten is a polite form of können. The yes/no question starts with the verb, followed by the subject Sie.",
      "Could you please help me?",
    ),
    {
      ...match(
        "mw08",
        "Übung 8: Modalverben",
        "Verbinden Sie das Modalverb mit der Bedeutung.",
        [
          ["können", "to be able to"],
          ["müssen", "to have to"],
          ["dürfen", "to be allowed to"],
          ["wollen", "to want to"],
          ["sollen", "to be supposed to"],
        ],
      ),
      explain:
        "Each modal verb expresses a different idea: ability (können), necessity (müssen), permission (dürfen), intention (wollen), or advice and expectation (sollen).",
    },
  ],
};
