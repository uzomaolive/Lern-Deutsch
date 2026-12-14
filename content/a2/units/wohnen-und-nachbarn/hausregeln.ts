import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const hausregeln: Lesson = {
  id: "hausregeln",
  title: "Hausregeln",
  summary:
    "Understand house rules and talk to neighbors: quiet hours, rubbish, stairs, polite requests, and obligations with müssen, dürfen, and nicht sollen.",
  status: "ready",
  sections: [
    {
      heading: "Hausordnung und Nachbarn",
      blocks: [
        {
          type: "paragraph",
          text: "Many apartment buildings in Germany have a Hausordnung, a set of house rules. It explains quiet hours, rubbish separation, cleaning duties, and how to use shared spaces. Read it when you move in so you avoid problems with your neighbors.",
        },
        {
          type: "table",
          caption: "Wichtige Begriffe im Haus",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["die Hausordnung", "house rules", "Die Hausordnung hängt im Eingang."],
            ["die Ruhezeit", "quiet hours", "Die Ruhezeit gilt von 22 bis 6 Uhr."],
            ["das Treppenhaus", "stairwell", "Im Treppenhaus darf man nicht rauchen."],
            ["der Putzplan", "cleaning schedule", "Der Putzplan hängt im Flur."],
            ["die Mülltrennung", "waste separation", "Die Mülltrennung ist wichtig."],
            ["der Fahrradkeller", "bicycle cellar", "Die Fahrräder gehören in den Fahrradkeller."],
          ],
        },
        {
          type: "example",
          de: "Die Hausordnung hängt im Eingang.",
          en: "The house rules are posted in the entrance.",
        },
        {
          type: "example",
          de: "Die Ruhezeit beginnt um 22 Uhr.",
          en: "Quiet hours start at 10 p.m.",
        },
        {
          type: "tip",
          text: "A Hausordnung is part of your rental contract. Follow it and talk politely to your neighbors if there is a problem.",
        },
      ],
    },
    {
      heading: "Pflichten und Erlaubnis: müssen, dürfen, nicht sollen",
      blocks: [
        {
          type: "paragraph",
          text: "Modal verbs express rules and expectations. müssen means must or have to: Man muss den Müll trennen. dürfen means may or to be allowed to, and nicht dürfen expresses a prohibition: Im Treppenhaus darf man nicht rauchen. sollen means should or is supposed to, and nicht sollen often expresses what is not wanted: Man soll nach 22 Uhr nicht laut sein.",
        },
        {
          type: "table",
          caption: "müssen, dürfen und sollen",
          head: ["Person", "müssen", "dürfen", "sollen"],
          rows: [
            ["ich", "muss", "darf", "soll"],
            ["du", "musst", "darfst", "sollst"],
            ["er/sie/es", "muss", "darf", "soll"],
            ["wir", "müssen", "dürfen", "sollen"],
            ["ihr", "müsst", "dürft", "sollt"],
            ["sie/Sie", "müssen", "dürfen", "sollen"],
          ],
        },
        {
          type: "table",
          caption: "Bedeutung und Beispiel",
          head: ["Form", "Funktion", "Beispiel"],
          rows: [
            ["müssen", "obligation", "Man muss den Müll trennen."],
            ["dürfen", "permission", "Man darf den Garten benutzen."],
            ["nicht dürfen", "prohibition", "Man darf im Treppenhaus nicht rauchen."],
            ["sollen", "rule or expectation", "Die Nachbarn sollen leise sein."],
            ["nicht sollen", "something is not wanted", "Man soll nach 22 Uhr nicht laut sein."],
          ],
        },
        {
          type: "example",
          de: "Man muss den Müll trennen.",
          en: "You have to separate the rubbish.",
        },
        {
          type: "example",
          de: "Im Treppenhaus darf man nicht rauchen.",
          en: "You are not allowed to smoke in the stairwell.",
        },
        {
          type: "tip",
          text: "In a main clause, the modal verb is in position 2 and the infinitive goes to the end: Man muss den Müll trennen. Do not use zu after a modal verb.",
        },
      ],
    },
    {
      heading: "Ruhe, Müll und Treppenhaus",
      blocks: [
        {
          type: "paragraph",
          text: "Most house rules cover the same everyday topics: noise, rubbish, and shared spaces. Quiet hours usually run from 10 p.m. to 6 a.m. and often also on Sunday. Rubbish belongs in the correct bin, and the stairwell must stay clear for safety.",
        },
        {
          type: "table",
          caption: "Typische Regeln",
          head: ["Bereich", "Regel", "Beispiel"],
          rows: [
            ["Ruhe", "after 22 Uhr leise sein", "Nach 22 Uhr soll man nicht mehr laut Musik hören."],
            ["Müll", "Müll trennen und Tonne rausstellen", "Die Mülltonne kommt am Dienstag an die Straße."],
            ["Treppenhaus", "Treppenhaus frei halten und putzen", "Im Treppenhaus stehen keine Schuhe und keine Fahrräder."],
            ["Feiern", "Nachbarn vorher informieren", "Wer feiert, informiert die Nachbarn vorher."],
          ],
        },
        {
          type: "example",
          de: "Die Mülltonne kommt am Dienstag an die Straße.",
          en: "The rubbish bin goes out to the street on Tuesday.",
        },
        {
          type: "example",
          de: "Im Treppenhaus stehen keine Fahrräder.",
          en: "There are no bicycles in the stairwell.",
        },
        {
          type: "tip",
          text: "Use leise and laut to describe noise: Die Musik ist zu laut. Bitte seid leiser.",
        },
      ],
    },
    {
      heading: "Höflich bitten und reagieren",
      blocks: [
        {
          type: "paragraph",
          text: "Rules work best with friendly words. Use Könnten Sie bitte ...? to make a polite request, and explain the reason with a short sentence. A calm tone keeps the peace with neighbors.",
        },
        {
          type: "table",
          caption: "Höfliche Sätze für die Nachbarn",
          head: ["Deutsch", "Englisch"],
          rows: [
            ["Entschuldigung, könnten Sie bitte etwas leiser sein?", "Excuse me, could you please be a little quieter?"],
            ["Die Ruhezeit beginnt um 22 Uhr.", "Quiet hours start at 10 p.m."],
            ["Ich habe eine Bitte: Könnten Sie den Müll nicht schon um 6 Uhr rausbringen?", "I have a request: could you please not put the rubbish out at 6 a.m.?"],
            ["Das tut mir leid. Ich mache die Musik leiser.", "I am sorry. I will turn the music down."],
            ["Vielen Dank für Ihr Verständnis.", "Thank you for your understanding."],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, könnten Sie bitte etwas leiser sein? Die Ruhezeit hat begonnen.",
          en: "Excuse me, could you please be a little quieter? Quiet hours have started.",
        },
        {
          type: "example",
          de: "Oh, entschuldigen Sie! Ich mache die Musik sofort leiser.",
          en: "Oh, I am sorry! I will turn the music down right away.",
        },
        {
          type: "tip",
          text: "Könnten Sie bitte ...? sounds much softer than Sie müssen. Use a question and a friendly tone, not an order.",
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
              "Man darf rauchen nicht im Treppenhaus.",
              "Man darf im Treppenhaus nicht rauchen.",
              "dürfen takes the infinitive rauchen at the end of the sentence. nicht negates the infinitive.",
            ],
            [
              "Ich muss den Müll zu trennen.",
              "Ich muss den Müll trennen.",
              "Modal verbs take the infinitive without zu at the end.",
            ],
            [
              "Man muss im Treppenhaus nicht rauchen.",
              "Man darf im Treppenhaus nicht rauchen.",
              "nicht dürfen expresses a prohibition. nicht müssen means it is not necessary.",
            ],
            [
              "Die Nachbarn soll nicht laut sein.",
              "Die Nachbarn sollen nicht laut sein.",
              "With the plural subject die Nachbarn, the modal verb takes the plural form sollen.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-hausordnung", de: "die Hausordnung", en: "the house rules", part: "noun f.", plural: "die Hausordnungen", audio: true },
    { id: "die-regel", de: "die Regel", en: "the rule", part: "noun f.", plural: "die Regeln", audio: true },
    { id: "die-ruhezeit", de: "die Ruhezeit", en: "the quiet hours", part: "noun f.", plural: "die Ruhezeiten", audio: true },
    { id: "das-treppenhaus", de: "das Treppenhaus", en: "the stairwell", part: "noun n.", plural: "die Treppenhäuser", audio: true },
    { id: "die-treppe", de: "die Treppe", en: "the stairs", part: "noun f.", plural: "die Treppen", audio: true },
    { id: "die-muelltonne", de: "die Mülltonne", en: "the rubbish bin", part: "noun f.", plural: "die Mülltonnen", audio: true },
    { id: "der-putzplan", de: "der Putzplan", en: "the cleaning schedule", part: "noun m.", plural: "die Putzpläne", audio: true },
    { id: "der-nachbar", de: "der Nachbar", en: "the neighbor", part: "noun m.", plural: "die Nachbarn", audio: true },
    { id: "der-hausmeister", de: "der Hausmeister", en: "the caretaker", part: "noun m.", plural: "die Hausmeister", audio: true },
    { id: "muessen", de: "müssen", en: "must, to have to", part: "verb", audio: true },
    { id: "duerfen", de: "dürfen", en: "may, to be allowed to", part: "verb", audio: true },
    { id: "leise", de: "leise", en: "quiet", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "hr01",
      "Übung 1: Verboten",
      "Wählen Sie das richtige Modalverb.",
      "Im Treppenhaus ___ man nicht rauchen. Das ist verboten.",
      ["darf", "muss", "will"],
      0,
      "verboten means prohibited, so use nicht dürfen: Im Treppenhaus darf man nicht rauchen.",
    ),
    mc(
      "hr02",
      "Übung 2: Die Ruhezeit",
      "Wählen Sie die richtige Form.",
      "Die Ruhezeit beginnt. Wir ___ jetzt leise sein.",
      ["müssen", "dürfen", "sollst"],
      0,
      "müssen expresses an obligation. For wir, the form is müssen: Wir müssen jetzt leise sein.",
    ),
    fill1(
      "hr03",
      "Übung 3: Nicht erlaubt",
      "Ergänzen Sie das Modalverb.",
      "Man ___ im Treppenhaus nicht rauchen.",
      "darf",
      "nicht dürfen expresses a prohibition. With man, the verb is in the third person singular: man darf nicht rauchen.",
      "Erlaubnis, man",
      "You are not allowed to smoke in the stairwell.",
    ),
    fill1(
      "hr04",
      "Übung 4: Höfliche Bitte",
      "Ergänzen Sie das Adjektiv.",
      "Könnten Sie bitte ___ sein? Die Ruhezeit beginnt.",
      "leiser",
      "Könnten Sie bitte ...? is a polite request. The comparative leiser means quieter: leiser sein.",
      "leise im Komparativ",
      "Could you please be quieter? Quiet hours are starting.",
    ),
    wo(
      "hr05",
      "Übung 5: Die Nachbarn",
      "Bauen Sie den Satz.",
      ["Die", "Nachbarn", "sollen", "nach", "22", "Uhr", "leise", "sein."],
      "sollen is in position 2 and the infinitive sein goes to the end. nach 22 Uhr means after 10 p.m.",
      "The neighbors should be quiet after 10 p.m.",
    ),
    {
      ...match(
        "hr06",
        "Übung 6: Im Haus",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        [
          ["die Ruhezeit", "quiet hours"],
          ["das Treppenhaus", "the stairwell"],
          ["der Putzplan", "the cleaning schedule"],
          ["die Mülltrennung", "waste separation"],
        ],
      ),
      explain:
        "These words appear in many Hausordnungen. die Ruhezeit is the time when residents must be quiet.",
    },
    listen(
      "hr07",
      "Übung 7: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Entschuldigung, könnten Sie bitte nach 22 Uhr keine Musik mehr spielen?",
      [
        "Excuse me, could you please not play music after 10 p.m.?",
        "Excuse me, could you please play music at 10 p.m.?",
        "Excuse me, do you like music in the evening?",
      ],
      0,
      "könnten Sie bitte ...? is a polite request, and keine Musik mehr means no more music.",
    ),
    cards(
      "hr08",
      "Übung 8: Hausregeln",
      "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      [
        { front: "Man muss den Müll trennen.", back: "You have to separate the rubbish." },
        { front: "Im Treppenhaus darf man nicht rauchen.", back: "You are not allowed to smoke in the stairwell." },
        { front: "Die Nachbarn sollen leise sein.", back: "The neighbors should be quiet." },
        { front: "Könnten Sie bitte etwas leiser sein?", back: "Could you please be a little quieter?" },
      ],
    ),
  ],
};
