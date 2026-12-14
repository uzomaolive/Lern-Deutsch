import type { Lesson } from "../../../schema";
import { fill1, listen, mc, wo } from "../lesson-helpers";

export const futurMitWerden: Lesson = {
  id: "futur-mit-werden",
  title: "Das Futur: werden + Infinitiv",
  summary:
    "Talk about plans and predictions with werden + infinitive, master the word order, and compare the future with the present plus a time word.",
  status: "ready",
  sections: [
    {
      heading: "Futur mit werden + Infinitiv",
      blocks: [
        {
          type: "paragraph",
          text: "To talk about the future, German often uses the present with a time word: Morgen fahre ich nach Berlin. Another option is the Futur I: werden in position 2 plus the infinitive at the end. Use the Futur for plans, promises, assumptions, and predictions, especially in writing and formal speech.",
        },
        {
          type: "table",
          caption: "werden im Präsens",
          head: ["Person", "werden", "Beispiel"],
          rows: [
            ["ich", "werde", "Ich werde morgen fliegen."],
            ["du", "wirst", "Du wirst die Prüfung schaffen."],
            ["er/sie/es", "wird", "Es wird morgen regnen."],
            ["wir", "werden", "Wir werden am Wochenende wandern."],
            ["ihr", "werdet", "Ihr werdet bald ankommen."],
            ["sie/Sie", "werden", "Sie werden sich freuen."],
          ],
        },
        {
          type: "example",
          de: "Ich werde morgen früh aufstehen.",
          en: "I will get up early tomorrow.",
        },
        {
          type: "example",
          de: "Wir werden im Juli nach Italien fahren.",
          en: "We will go to Italy in July.",
        },
        {
          type: "tip",
          text: "werden is the finite verb in position 2, and the infinitive goes to the very end: Ich werde morgen nach Berlin fahren. Do not conjugate the infinitive: not Ich werde morgen nach Berlin fahre.",
        },
      ],
    },
    {
      heading: "Wortstellung: werden in Position 2, Infinitiv am Ende",
      blocks: [
        {
          type: "paragraph",
          text: "In a main clause, the conjugated form of werden is in position 2 and the infinitive is at the end. If a time expression or place comes first, werden stays in position 2 and the subject moves after it: Morgen werde ich arbeiten. In a yes/no question, werden comes first: Wirst du mitkommen? In a W-question, the question word comes first and werden is in position 2: Wann wirst du ankommen?",
        },
        {
          type: "table",
          caption: "Wortstellung im Futur",
          head: ["Satztyp", "Beispiel", "Regel"],
          rows: [
            ["Aussage", "Ich werde morgen arbeiten.", "werde in Position 2, Infinitiv am Ende"],
            ["Zeit zuerst", "Morgen werde ich arbeiten.", "Zeit in Position 1, werde in Position 2, Subjekt danach"],
            ["Ja-Nein-Frage", "Wirst du morgen arbeiten?", "werden am Anfang, Infinitiv am Ende"],
            ["W-Frage", "Wann wirst du ankommen?", "W-Wort, werden in Position 2, Infinitiv am Ende"],
          ],
        },
        {
          type: "example",
          de: "Am Freitag werde ich meine Freundin besuchen.",
          en: "On Friday I will visit my friend.",
        },
        {
          type: "example",
          de: "Wirst du am Samstag zum Fest kommen?",
          en: "Will you come to the party on Saturday?",
        },
        {
          type: "tip",
          text: "Watch the position of the subject after a fronted time word: Morgen werde ich ..., not Morgen ich werde ...",
        },
      ],
    },
    {
      heading: "Futur, Präsens oder Versprechen?",
      blocks: [
        {
          type: "paragraph",
          text: "In everyday German, the present with a time word is more common: Morgen fahre ich nach München. Both sentences are correct, but the present sounds more natural in conversation. Use the Futur for emphasis, for promises, for assumptions, and for predictions: Ich werde dir helfen, versprochen! Er wird jetzt zu Hause sein means he is probably at home now.",
        },
        {
          type: "table",
          caption: "Präsens mit Zeitwort oder Futur",
          head: ["Präsens mit Zeitwort", "Futur mit werden", "Wirkung"],
          rows: [
            ["Morgen fahre ich nach Berlin.", "Morgen werde ich nach Berlin fahren.", "both correct; the present is more common in speech"],
            ["Heute Abend koche ich.", "Heute Abend werde ich kochen.", "plan"],
            ["Ich helfe dir.", "Ich werde dir helfen.", "promise; werden sounds stronger"],
            ["Er ist jetzt zu Hause.", "Er wird jetzt zu Hause sein.", "assumption: probably"],
          ],
        },
        {
          type: "example",
          de: "Ich fahre nächste Woche in den Urlaub. Ich werde am Meer schwimmen und viel Eis essen.",
          en: "I am going on holiday next week. I will swim in the sea and eat a lot of ice cream.",
        },
        {
          type: "example",
          de: "Es ist schon dunkel. Er wird bald nach Hause kommen.",
          en: "It is already dark. He will probably come home soon.",
        },
        {
          type: "tip",
          text: "If the sentence already has a clear time word such as morgen, nächste Woche, or im Juli, the present is usually enough. Use werden when you want to stress a promise, a prediction, or an assumption.",
        },
      ],
    },
    {
      heading: "Wetter und Reisepläne im Futur",
      blocks: [
        {
          type: "paragraph",
          text: "Weather forecasts and travel plans often use the Futur. For weather, use es wird with an adjective or an infinitive: Morgen wird es sonnig und warm. Am Abend wird es regnen. For travel, say what will happen and when: Wir werden am Freitagabend losfahren. Der Zug wird um acht Uhr ankommen.",
        },
        {
          type: "table",
          caption: "Reise und Wetter",
          head: ["Thema", "Futur", "Bedeutung"],
          rows: [
            ["Wetter", "Morgen wird es regnen.", "It will rain tomorrow."],
            ["Wetter", "Am Wochenende wird es sonnig.", "It will be sunny at the weekend."],
            ["Abfahrt", "Wir werden um sieben Uhr abfahren.", "We will leave at seven."],
            ["Ankunft", "Der Zug wird um 12 Uhr ankommen.", "The train will arrive at 12."],
            ["Übernachtung", "Wir werden in einem Hotel übernachten.", "We will stay overnight in a hotel."],
            ["Plan", "Ich werde alles für die Reise vorbereiten.", "I will prepare everything for the trip."],
          ],
        },
        {
          type: "example",
          de: "Am Freitag werden wir nach Hamburg fahren. Es wird wahrscheinlich regnen, deshalb nehme ich eine Jacke mit.",
          en: "On Friday we will go to Hamburg. It will probably rain, so I am taking a jacket.",
        },
        {
          type: "example",
          de: "Der Zug wird um 9:30 Uhr ankommen und wir werden direkt zum Hotel gehen.",
          en: "The train will arrive at 9:30 and we will go straight to the hotel.",
        },
        {
          type: "tip",
          text: "wahrscheinlich means probably. Combine it with the Futur for predictions: Es wird wahrscheinlich regnen. For a fixed timetable, the present is also fine: Der Zug kommt um 9:30 Uhr an.",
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
            ["Ich werde morgen nach Berlin fahre.", "Ich werde morgen nach Berlin fahren.", "After werden, the main verb stays in the infinitive at the end."],
            ["Morgen ich werde nach Berlin fahren.", "Morgen werde ich nach Berlin fahren.", "When a time expression starts the sentence, the verb stays in position 2 and the subject follows it."],
            ["Er werden morgen kommen.", "Er wird morgen kommen.", "The third person singular of werden is wird."],
            ["Es wird regnet.", "Es wird regnen.", "After wird, the main verb is in the infinitive: Es wird regnen."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-wettervorhersage", de: "die Wettervorhersage", en: "the weather forecast", part: "noun f.", plural: "die Wettervorhersagen", audio: true },
    { id: "die-reise", de: "die Reise", en: "the trip, the journey", part: "noun f.", plural: "die Reisen", audio: true },
    { id: "der-urlaub", de: "der Urlaub", en: "the holiday, the vacation", part: "noun m.", plural: "die Urlaube", audio: true },
    { id: "die-abfahrt", de: "die Abfahrt", en: "the departure", part: "noun f.", plural: "die Abfahrten", audio: true },
    { id: "die-ankunft", de: "die Ankunft", en: "the arrival", part: "noun f.", plural: "die Ankünfte", audio: true },
    { id: "der-zug", de: "der Zug", en: "the train", part: "noun m.", plural: "die Züge", audio: true },
    { id: "das-flugzeug", de: "das Flugzeug", en: "the plane", part: "noun n.", plural: "die Flugzeuge", audio: true },
    { id: "das-hotel", de: "das Hotel", en: "the hotel", part: "noun n.", plural: "die Hotels", audio: true },
    { id: "regnen", de: "regnen", en: "to rain", part: "verb", audio: true },
    { id: "schneien", de: "schneien", en: "to snow", part: "verb", audio: true },
    { id: "ankommen", de: "ankommen", en: "to arrive", part: "verb", audio: true },
    { id: "vorbereiten", de: "vorbereiten", en: "to prepare", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "fw01",
      "Übung 1: Futur",
      "Wählen Sie die richtige Form.",
      "Ich ___ morgen nach Berlin fahren.",
      ["werde", "wirst", "wird"],
      0,
      "The first person singular of werden is werde: Ich werde ... fahren.",
    ),
    mc(
      "fw02",
      "Übung 2: Wetter",
      "Wählen Sie die richtige Form.",
      "Morgen ___ es regnen.",
      ["wird", "werde", "werden"],
      0,
      "With es, the third person singular is wird: Morgen wird es regnen.",
    ),
    fill1(
      "fw03",
      "Übung 3: Wortstellung",
      "Ergänzen Sie das Verb.",
      "Morgen ___ ich meine Freundin besuchen.",
      "werde",
      "The time expression Morgen is in position 1, so the finite verb werde is in position 2 and the subject ich follows it.",
      "werden, ich",
      "Tomorrow I will visit my friend.",
    ),
    fill1(
      "fw04",
      "Übung 4: Infinitiv",
      "Ergänzen Sie den Infinitiv.",
      "Wir werden im Hotel ___.",
      "übernachten",
      "After werden, the main verb stays in the infinitive at the end: Wir werden im Hotel übernachten.",
      "to stay overnight",
      "We will stay overnight in the hotel.",
    ),
    fill1(
      "fw05",
      "Übung 5: Frage",
      "Ergänzen Sie das Verb.",
      "___ du am Samstag zum Fest kommen?",
      "Wirst",
      "In a yes/no question, the finite verb comes first. The second person singular of werden is wirst: Wirst du ... kommen?",
      "werden, du",
      "Will you come to the party on Saturday?",
    ),
    wo(
      "fw06",
      "Übung 6: Der Plan",
      "Bauen Sie den Satz.",
      ["Wir", "werden", "im", "Juli", "nach", "Italien", "fahren."],
      "werden is in position 2 and the infinitive fahren is at the end.",
      "We will go to Italy in July.",
    ),
    wo(
      "fw07",
      "Übung 7: Das Wetter",
      "Bauen Sie den Satz.",
      ["Am", "Abend", "wird", "es", "wahrscheinlich", "regnen."],
      "The time expression Am Abend is in position 1, wird is in position 2, and the infinitive regnen is at the end.",
      "In the evening it will probably rain.",
    ),
    listen(
      "fw08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Am Freitag werden wir nach Hamburg fahren und im Hotel übernachten.",
      [
        "On Friday we will go to Hamburg and stay overnight in a hotel.",
        "On Friday we arrived in Hamburg and looked for a hotel.",
        "On Friday we wanted to stay in Hamburg but missed the train.",
      ],
      0,
      "werden ... fahren means will go, and werden ... übernachten means will stay overnight.",
    ),
  ],
};
