import type { Lesson } from "../../../schema";
import { cards, fill1, listen, mc, wo } from "../lesson-helpers";

export const modalverbenImPraeteritum: Lesson = {
  id: "modalverben-im-praeteritum",
  title: "Modalverben im Präteritum",
  summary:
    "Use konnte, musste, wollte, sollte, durfte, and mochte to talk about ability, obligation, and wishes in the past.",
  status: "ready",
  sections: [
    {
      heading: "Die Formen",
      blocks: [
        {
          type: "paragraph",
          text: "Modal verbs use the Präteritum in spoken and written German when talking about the past. The endings are -te, -test, -te, -ten, -tet, -ten. The umlaut is often lost in the past: können → konnte, müssen → musste, dürfen → durfte, mögen → mochte. wollen → wollte and sollen → sollte keep their form.",
        },
        {
          type: "table",
          caption: "Modalverben im Präteritum",
          head: ["Infinitiv", "ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"],
          rows: [
            ["können", "konnte", "konntest", "konnte", "konnten", "konntet", "konnten"],
            ["müssen", "musste", "musstest", "musste", "mussten", "musstet", "mussten"],
            ["wollen", "wollte", "wolltest", "wollte", "wollten", "wolltet", "wollten"],
            ["sollen", "sollte", "solltest", "sollte", "sollten", "solltet", "sollten"],
            ["dürfen", "durfte", "durftest", "durfte", "durften", "durftet", "durften"],
            ["mögen", "mochte", "mochtest", "mochte", "mochten", "mochtet", "mochten"],
          ],
        },
      ],
    },
    {
      heading: "Der Satz mit zwei Verben",
      blocks: [
        {
          type: "paragraph",
          text: "The modal is in position 2 and the main verb stays in the infinitive at the end. Ich konnte gestern nicht kommen. In a subordinate clause, the modal goes to the end: Ich weiß, dass ich nicht kommen konnte.",
        },
        {
          type: "example",
          de: "Als Kind konnte ich nicht schwimmen.",
          en: "As a child I could not swim.",
        },
        {
          type: "example",
          de: "Wir mussten am Wochenende arbeiten.",
          en: "We had to work at the weekend.",
        },
      ],
    },
    {
      heading: "Bedeutung im Kontext",
      blocks: [
        {
          type: "table",
          caption: "Was bedeutet das?",
          head: ["Satz", "Bedeutung"],
          rows: [
            ["Ich wollte dich anrufen.", "I wanted to call you."],
            ["Ich sollte mehr schlafen.", "I should sleep more."],
            ["Durftest du allein reisen?", "Were you allowed to travel alone?"],
            ["Sie mochte kein Gemüse.", "She did not like vegetables."],
          ],
        },
        {
          type: "tip",
          text: "In everyday speech, people often use Perfekt with modals too: Ich habe nicht kommen können. The Präteritum form is shorter and very common with haben, sein, and modals.",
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
            ["Ich konnte nicht zu kommen.", "Ich konnte nicht kommen.", "No zu after a modal."],
            ["Ich konnte nicht komme.", "Ich konnte nicht kommen.", "The main verb stays in the infinitive."],
            ["Wir müssten gestern arbeiten.", "Wir mussten gestern arbeiten.", "mussten has no umlaut in the past."],
            ["Ich habe nicht kommen gekonnt.", "Ich habe nicht kommen können.", "With modals in the Perfekt, use the double infinitive at the end."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "koennen", de: "können", en: "can, to be able to", part: "modal verb", audio: true },
    { id: "muessen", de: "müssen", en: "must, to have to", part: "modal verb", audio: true },
    { id: "wollen", de: "wollen", en: "to want to", part: "modal verb", audio: true },
    { id: "sollen", de: "sollen", en: "should, to be supposed to", part: "modal verb", audio: true },
    { id: "duerfen", de: "dürfen", en: "may, to be allowed to", part: "modal verb", audio: true },
    { id: "moegen", de: "mögen", en: "to like", part: "modal verb", audio: true },
    { id: "gestern", de: "gestern", en: "yesterday", part: "adverb", audio: true },
    { id: "als-kind", de: "als Kind", en: "as a child", part: "phrase", audio: true },
    { id: "allein", de: "allein", en: "alone", part: "adverb", audio: true },
    { id: "das-wochenende", de: "das Wochenende", en: "the weekend", part: "noun n.", plural: "die Wochenenden", audio: true },
  ],
  exercises: [
    mc("mp01", "Übung 1: können", "Wählen Sie die richtige Präteritumform.", "Ich ___ gestern nicht kommen.", ["kann", "konnte", "gekonnt"], 1, "können → konnte."),
    mc("mp02", "Übung 2: müssen", "Wählen Sie die richtige Präteritumform.", "Wir ___ am Wochenende arbeiten.", ["mussten", "müssten", "gemusst"], 0, "müssen → mussten, no umlaut."),
    fill1("mp03", "Übung 3: wollen", "Ergänzen Sie die Präteritumform.", "Ich ___ dich anrufen, aber ich hatte keine Zeit.", "wollte", "wollen → wollte.", "wollen, ich", "I wanted to call you, but I had no time."),
    fill1("mp04", "Übung 4: dürfen", "Ergänzen Sie die Präteritumform.", "___ du als Kind allein reisen?", "Durftest", "dürfen → durfte, du durftest.", "dürfen, du", "Were you allowed to travel alone as a child?"),
    wo("mp05", "Übung 5: Der Satz", "Bauen Sie den Satz.", ["Als", "Kind", "konnte", "ich", "nicht", "schwimmen."], "The modal is in position 2 and the infinitive is at the end.", "As a child I could not swim."),
    wo("mp06", "Übung 6: Der Satz", "Bauen Sie den Satz.", ["Wir", "mussten", "gestern", "lange", "arbeiten."], "mussten + infinitive at the end.", "We had to work late yesterday."),
    listen("mp07", "Übung 7: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Ich wollte dich anrufen.", ["I wanted to call you.", "I called you.", "I could not call you."], 0, "wollte = wanted to."),
    cards("mp08", "Übung 8: Präteritum", "Sagen Sie die Form laut, dann drehen Sie die Karte um.", [{ front: "können", back: "ich konnte" }, { front: "müssen", back: "ich musste" }, { front: "dürfen", back: "ich durfte" }]),
  ],
};
