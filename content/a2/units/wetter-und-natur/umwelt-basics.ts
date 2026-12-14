import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const umweltBasics: Lesson = {
  id: "umwelt-basics",
  title: "Umwelt im Alltag",
  summary:
    "Talk about the environment in everyday life: recycling, saving energy and water, public transport, and suggestions with sollten and man kann.",
  status: "ready",
  sections: [
    {
      heading: "Umwelt und Alltag",
      blocks: [
        {
          type: "paragraph",
          text: "Umweltschutz starts at home. You can save energy and water, separate rubbish, and choose public transport, the bike, or walking. Small habits in everyday life make a difference.",
        },
        {
          type: "table",
          caption: "Wichtige Wörter",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["die Umwelt", "the environment", "Wir schützen die Umwelt."],
            ["der Umweltschutz", "environmental protection", "Umweltschutz beginnt zu Hause."],
            ["der Strom", "electricity", "Wir sparen Strom."],
            ["das Wasser", "water", "Beim Zähneputzen sparen wir Wasser."],
            ["der Müll", "rubbish, waste", "Wir trennen den Müll."],
            ["die Natur", "nature", "Wir gehen in der Natur spazieren."],
          ],
        },
        {
          type: "example",
          de: "Ich spare zu Hause Strom und Wasser.",
          en: "I save electricity and water at home.",
        },
        {
          type: "example",
          de: "Wir trennen den Müll.",
          en: "We separate the rubbish.",
        },
        {
          type: "tip",
          text: "Learn nouns with their article: der Strom, das Wasser, der Müll, die Umwelt. Many phrases use the accusative: Strom sparen, den Müll trennen, die Umwelt schützen.",
        },
      ],
    },
    {
      heading: "Müll trennen und Energie sparen",
      blocks: [
        {
          type: "paragraph",
          text: "In Germany, rubbish is separated so that paper, glass, organic waste, and packaging can be recycled. Paper goes into the paper bin, glass goes to the glass container, and organic waste goes into the Biotonne. Batteries and dangerous waste do not belong in the normal rubbish bin. You can also save energy and water: switch off the light, turn down the heating, and take shorter showers.",
        },
        {
          type: "table",
          caption: "Mülltrennung",
          head: ["Abfall", "Wohin?", "Beispiel"],
          rows: [
            ["Papier", "Altpapiertonne", "Zeitungen kommen in die Altpapiertonne."],
            ["Glas", "Glascontainer", "Flaschen bringt man zum Glascontainer."],
            ["Bioabfall", "Biotonne", "Obst und Gemüse kommen in die Biotonne."],
            ["Verpackungen", "Gelbe Tonne", "Plastikverpackungen kommen in die Gelbe Tonne."],
            ["Restmüll", "Restmülltonne", "Der Rest kommt in die Restmülltonne."],
            ["Batterien", "Sammelstelle im Geschäft", "Batterien gehören nicht in den Restmüll."],
          ],
        },
        {
          type: "table",
          caption: "Energie und Wasser sparen",
          head: ["Tipp", "Satz"],
          rows: [
            ["Licht ausschalten", "Ich schalte das Licht aus, wenn ich das Zimmer verlasse."],
            ["Heizung runterdrehen", "Wir drehen die Heizung am Abend runter."],
            ["Kürzer duschen", "Ich dusche nur fünf Minuten."],
            ["Wasser ausmachen", "Beim Zähneputzen mache ich das Wasser aus."],
            ["Waschmaschine voll laden", "Wir waschen nur, wenn die Maschine voll ist."],
          ],
        },
        {
          type: "example",
          de: "Papier kommt in die Altpapiertonne.",
          en: "Paper goes into the paper bin.",
        },
        {
          type: "tip",
          text: "Pfandflaschen bringt man in den Supermarkt zurück und bekommt das Pfandgeld wieder.",
        },
      ],
    },
    {
      heading: "Unterwegs: Bus, Bahn und Fahrrad",
      blocks: [
        {
          type: "paragraph",
          text: "Transport is a big part of everyday energy use. Public transport, the bike, and walking are better for the environment than driving alone in a car. Use mit + dative with vehicles: mit dem Bus, mit der Bahn, mit dem Fahrrad. Use zu Fuß for walking, with no article.",
        },
        {
          type: "table",
          caption: "Umweltfreundlich unterwegs",
          head: ["Ausdruck", "Beispiel"],
          rows: [
            ["mit dem Bus fahren", "Ich fahre mit dem Bus zur Arbeit."],
            ["mit der Bahn fahren", "Wir fahren mit der Bahn nach Berlin."],
            ["mit dem Fahrrad fahren", "Im Sommer fahre ich mit dem Fahrrad."],
            ["zu Fuß gehen", "Kurze Wege gehe ich zu Fuß."],
            ["das Auto stehen lassen", "Wir lassen das Auto oft stehen."],
            ["die Fahrkarte", "Ich kaufe eine Fahrkarte am Automaten."],
          ],
        },
        {
          type: "example",
          de: "Ich fahre mit dem Bus zur Arbeit.",
          en: "I take the bus to work.",
        },
        {
          type: "example",
          de: "Kurze Wege gehe ich zu Fuß.",
          en: "I walk short distances.",
        },
        {
          type: "tip",
          text: "Use mit + dative for transport: mit dem Bus, mit der Bahn, mit dem Fahrrad. Do not use mit for zu Fuß: Ich gehe zu Fuß.",
        },
      ],
    },
    {
      heading: "Vorschläge machen: sollten und man kann",
      blocks: [
        {
          type: "paragraph",
          text: "Use sollten to give a recommendation and man kann to suggest a possibility. After both forms, the infinitive goes to the end of the sentence. sollten means should: Man sollte weniger Plastik benutzen. man kann means one can: Man kann beim Einkaufen eine Tasche mitnehmen. sollten is the Konjunktiv II of sollen, and it sounds softer than a direct order.",
        },
        {
          type: "table",
          caption: "sollten",
          head: ["Person", "Form", "Beispiel"],
          rows: [
            ["ich", "sollte", "Ich sollte weniger Auto fahren."],
            ["du", "solltest", "Du solltest das Licht ausschalten."],
            ["er/sie/es/man", "sollte", "Man sollte den Müll trennen."],
            ["wir", "sollten", "Wir sollten öfter den Bus nehmen."],
            ["ihr", "solltet", "Ihr solltet kürzer duschen."],
            ["sie/Sie", "sollten", "Sie sollten eine Stofftasche mitnehmen."],
          ],
        },
        {
          type: "table",
          caption: "Man kann ...",
          head: ["Situation", "Vorschlag"],
          rows: [
            ["Plastik vermeiden", "Man kann eine Stofftasche mitnehmen."],
            ["Energie sparen", "Man kann das Licht ausschalten."],
            ["Wasser sparen", "Man kann beim Zähneputzen das Wasser ausmachen."],
            ["Unterwegs", "Man kann mit dem Bus oder dem Fahrrad fahren."],
          ],
        },
        {
          type: "example",
          de: "Man sollte weniger Plastik benutzen.",
          en: "You should use less plastic.",
        },
        {
          type: "tip",
          text: "Do not use zu after sollen or können: Man sollte weniger Plastik benutzen, not weniger Plastik zu benutzen. Man kann das Licht ausschalten.",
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
              "Man sollte benutzen weniger Plastik.",
              "Man sollte weniger Plastik benutzen.",
              "With sollte, the infinitive goes to the end of the sentence.",
            ],
            [
              "Man kann das Licht auszuschalten.",
              "Man kann das Licht ausschalten.",
              "Modal verbs such as kann take the infinitive without zu.",
            ],
            [
              "Wir fahren mit der Bus.",
              "Wir fahren mit dem Bus.",
              "mit takes the dative: der Bus becomes dem Bus.",
            ],
            [
              "Beim Zähneputzen man sollte das Wasser ausmachen.",
              "Beim Zähneputzen sollte man das Wasser ausmachen.",
              "When a phrase starts the sentence, the verb sollte stays in position 2 and the subject man follows.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-umwelt", de: "die Umwelt", en: "the environment", part: "noun f.", plural: "die Umwelten", audio: true },
    { id: "die-pfandflasche", de: "die Pfandflasche", en: "the deposit bottle", part: "noun f.", plural: "die Pfandflaschen", audio: true },
    { id: "die-muelltonne", de: "die Mülltonne", en: "the rubbish bin", part: "noun f.", plural: "die Mülltonnen", audio: true },
    { id: "die-batterie", de: "die Batterie", en: "the battery", part: "noun f.", plural: "die Batterien", audio: true },
    { id: "die-heizung", de: "die Heizung", en: "the heating", part: "noun f.", plural: "die Heizungen", audio: true },
    { id: "die-waschmaschine", de: "die Waschmaschine", en: "the washing machine", part: "noun f.", plural: "die Waschmaschinen", audio: true },
    { id: "das-fahrrad", de: "das Fahrrad", en: "the bicycle", part: "noun n.", plural: "die Fahrräder", audio: true },
    { id: "die-bahn", de: "die Bahn", en: "the train, the railway", part: "noun f.", plural: "die Bahnen", audio: true },
    { id: "trennen", de: "trennen", en: "to separate", part: "verb", audio: true },
    { id: "sparen", de: "sparen", en: "to save", part: "verb", audio: true },
    { id: "ausschalten", de: "ausschalten", en: "to switch off", part: "verb", audio: true },
    { id: "umweltfreundlich", de: "umweltfreundlich", en: "environmentally friendly", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "ub01",
      "Übung 1: sollte",
      "Wählen Sie die richtige Form.",
      "Man ___ den Müll in verschiedene Tonnen trennen.",
      ["sollte", "sollten", "sollst"],
      0,
      "With man, the verb is in the third person singular: man sollte. The infinitive trennen goes to the end.",
    ),
    mc(
      "ub02",
      "Übung 2: Mit dem Bus",
      "Wählen Sie die richtige Präposition.",
      "Wir fahren ___ dem Bus zur Arbeit.",
      ["mit", "von", "seit"],
      0,
      "mit + dative expresses the means of transport: mit dem Bus.",
    ),
    fill1(
      "ub03",
      "Übung 3: Das Licht",
      "Ergänzen Sie das Verb.",
      "Man kann das Licht ___, wenn man das Zimmer verlässt.",
      "ausschalten",
      "With the modal verb kann, the infinitive ausschalten goes to the end and stays together as one word.",
      "switch off",
      "You can switch off the light when you leave the room.",
    ),
    fill1(
      "ub04",
      "Übung 4: Weniger Plastik",
      "Ergänzen Sie das Verb.",
      "Wir sollten weniger Plastik ___.",
      "benutzen",
      "After sollten, the infinitive benutzen goes to the end of the sentence.",
      "use",
      "We should use less plastic.",
    ),
    wo(
      "ub05",
      "Übung 5: Mit dem Fahrrad",
      "Bauen Sie den Satz.",
      ["Wir", "fahren", "mit", "dem", "Fahrrad", "zur", "Arbeit."],
      "mit takes the dative: mit dem Fahrrad. The conjugated verb fahren is in position 2.",
      "We ride our bikes to work.",
    ),
    {
      ...match(
        "ub06",
        "Übung 6: Umwelt im Alltag",
        "Verbinden Sie den deutschen Ausdruck mit der englischen Bedeutung.",
        [
          ["den Müll trennen", "to separate the rubbish"],
          ["Strom sparen", "to save electricity"],
          ["das Licht ausschalten", "to switch off the light"],
          ["mit dem Bus fahren", "to take the bus"],
        ],
      ),
      explain:
        "These phrases describe everyday habits that protect the environment. ausschalten is separable: Ich schalte das Licht aus.",
    },
    listen(
      "ub07",
      "Übung 7: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Man sollte beim Zähneputzen das Wasser ausmachen und kürzer duschen.",
      [
        "You should turn off the water when brushing your teeth and shower for less time.",
        "You should use more water when brushing your teeth and shower longer.",
        "You should turn on the heating when brushing your teeth and wash more often.",
      ],
      0,
      "das Wasser ausmachen means to turn off the water, kürzer duschen means to shower for less time, and sollte gives a recommendation.",
    ),
    cards(
      "ub08",
      "Übung 8: Umwelt-Sätze",
      "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      [
        { front: "Wir trennen den Müll.", back: "We separate the rubbish." },
        { front: "Man sollte das Licht ausschalten.", back: "You should switch off the light." },
        { front: "Ich fahre mit dem Bus zur Arbeit.", back: "I take the bus to work." },
        { front: "Man kann Wasser und Strom sparen.", back: "You can save water and electricity." },
      ],
    ),
  ],
};
