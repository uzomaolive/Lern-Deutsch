import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const wettervorhersage: Lesson = {
  id: "wettervorhersage",
  title: "Wettervorhersage",
  summary:
    "Understand and give a simple weather forecast with temperatures, rain, sun, wind, and future forms with werden.",
  status: "ready",
  sections: [
    {
      heading: "Das Wetter heute und morgen",
      blocks: [
        {
          type: "paragraph",
          text: "A forecast often starts with the day and the region: Morgen in Berlin: Es wird sonnig. Use es wird ... for predictions: Es wird regnen. Es wird kalt. The verb werden carries the future idea and goes in position 2, while the infinitive goes to the end.",
        },
        {
          type: "table",
          caption: "Wetterwörter",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["sonnig", "sunny", "Es wird sonnig."],
            ["bewölkt", "cloudy", "Morgen ist es bewölkt."],
            ["windig", "windy", "Es wird windig."],
            ["Es regnet.", "It is raining.", "Heute regnet es."],
            ["Es schneit.", "It is snowing.", "Im Winter schneit es oft."],
            ["die Temperatur", "the temperature", "Die Temperatur liegt bei 12 Grad."],
          ],
        },
      ],
    },
    {
      heading: "Grad und Wetterlage",
      blocks: [
        {
          type: "table",
          caption: "Temperaturen",
          head: ["Ausdruck", "Beispiel"],
          rows: [
            ["Plusgrade", "Es sind 15 Grad."],
            ["Minusgrade", "Es sind minus 5 Grad."],
            ["zwischen ... und ...", "Die Temperatur liegt zwischen 10 und 18 Grad."],
            ["warm / kalt", "Es ist warm / kalt."],
            ["Sonne und Wolken", "Am Nachmittag gibt es Sonne und Wolken."],
          ],
        },
        {
          type: "tip",
          text: "Use es gibt for what the weather brings: Es gibt Regen. Es gibt Sonne. Use es ist for a state: Es ist kalt.",
        },
      ],
    },
    {
      heading: "Ein Beispielbericht",
      blocks: [
        {
          type: "paragraph",
          text: "Heute Abend wird es kühl. In der Nacht regnet es. Morgen früh ist es bewölkt, aber am Nachmittag wird es sonnig. Die Temperatur liegt bei 14 Grad. Am Wochenende wird es windig und kälter.",
        },
        {
          type: "example",
          de: "Morgen wird es sonnig und warm.",
          en: "Tomorrow it will be sunny and warm.",
        },
        {
          type: "example",
          de: "Am Abend regnet es, deshalb nehmen wir einen Regenschirm mit.",
          en: "In the evening it will rain, so we are taking an umbrella.",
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
            ["Morgen es wird regnen.", "Morgen wird es regnen.", "The verb is in position 2."],
            ["Es wird regnet.", "Es wird regnen.", "werden takes the infinitive at the end."],
            ["Die Temperatur ist 20 Grad.", "Die Temperatur liegt bei 20 Grad.", "Use liegen bei for temperatures."],
            ["Es gibt kalt.", "Es ist kalt.", "Use es ist for a state, es gibt for things."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-vorhersage", de: "die Vorhersage", en: "the forecast", part: "noun f.", plural: "die Vorhersagen", audio: true },
    { id: "die-temperatur", de: "die Temperatur", en: "the temperature", part: "noun f.", plural: "die Temperaturen", audio: true },
    { id: "das-grad", de: "das Grad", en: "the degree", part: "noun n.", plural: "die Grade", audio: true },
    { id: "sonnig", de: "sonnig", en: "sunny", part: "adjective", audio: true },
    { id: "bewoelkt", de: "bewölkt", en: "cloudy", part: "adjective", audio: true },
    { id: "windig", de: "windig", en: "windy", part: "adjective", audio: true },
    { id: "regnen", de: "regnen", en: "to rain", part: "verb", audio: true },
    { id: "schneien", de: "schneien", en: "to snow", part: "verb", audio: true },
    { id: "der-regenschirm", de: "der Regenschirm", en: "the umbrella", part: "noun m.", plural: "die Regenschirme", audio: true },
    { id: "kuehl", de: "kühl", en: "cool", part: "adjective", audio: true },
  ],
  exercises: [
    mc("wf01", "Übung 1: werden + Infinitiv", "Wählen Sie die richtige Form.", "Morgen ___ es regnen.", ["wird", "ist", "hat"], 0, "Future with werden + infinitive: wird regnen."),
    mc("wf02", "Übung 2: Wetter", "Welches Wort passt?", "Die Sonne scheint. Es ist ___.", ["bewölkt", "sonnig", "windig"], 1, "Sonne = sonnig."),
    fill1("wf03", "Übung 3: Temperatur", "Ergänzen Sie das Wort.", "Die Temperatur liegt ___ 15 Grad.", "bei", "liegen bei + dative is a fixed phrase for temperature.", "liegen ___", "The temperature is 15 degrees."),
    fill1("wf04", "Übung 4: es gibt", "Ergänzen Sie das Verb.", "Am Nachmittag ___ es Sonne und Wolken.", "gibt", "es gibt = there is / there are; verb is gibt.", "es ___", "In the afternoon there will be sun and clouds."),
    wo("wf05", "Übung 5: Der Satz", "Bauen Sie den Satz.", ["Morgen", "wird", "es", "sonnig", "und", "warm."], "wird in position 2; es after the verb.", "Tomorrow it will be sunny and warm."),
    wo("wf06", "Übung 6: Der Satz", "Bauen Sie den Satz.", ["In", "der", "Nacht", "regnet", "es."], "regnet in position 2, es after.", "At night it rains."),
    match("wf07", "Übung 7: Wetterwörter", "Verbinden Sie das Wort mit der Bedeutung.", [["sonnig", "sunny"], ["bewölkt", "cloudy"], ["windig", "windy"], ["kühl", "cool"]]),
    listen("wf08", "Übung 8: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Am Wochenende wird es windig und kälter.", ["At the weekend it will be windy and colder.", "At the weekend it will be sunny and warmer.", "It is windy and cold today."], 0, "wird ... windig und kälter = will be windy and colder."),
    cards("wf09", "Übung 9: Wetter", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Es wird regnen.", back: "It will rain." }, { front: "Die Temperatur liegt bei 14 Grad.", back: "The temperature is 14 degrees." }, { front: "Am Nachmittag wird es sonnig.", back: "In the afternoon it will be sunny." }]),
  ],
};
