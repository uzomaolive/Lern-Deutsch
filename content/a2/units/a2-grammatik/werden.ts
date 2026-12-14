import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const werden: Lesson = {
  id: "werden",
  title: "Das Verb werden",
  summary:
    "Use werden as a main verb for changes, as a future auxiliary, and as the passive auxiliary, and learn its principal parts.",
  status: "ready",
  sections: [
    {
      heading: "werden als Hauptverb: eine Veränderung",
      blocks: [
        {
          type: "paragraph",
          text: "As a main verb, werden means to become or to get. It describes a change: from one state to another, from one job to another, or from one age to another. Ich werde Lehrer. Es wird kalt. Mein Bruder wird zwanzig. Do not add sein after werden when you name a profession or a new state.",
        },
        {
          type: "table",
          caption: "werden im Präsens",
          head: ["Person", "Form", "Beispiel"],
          rows: [
            ["ich", "werde", "Ich werde Lehrer."],
            ["du", "wirst", "Du wirst schneller."],
            ["er/sie/es", "wird", "Es wird kalt."],
            ["wir", "werden", "Wir werden Freunde."],
            ["ihr", "werdet", "Ihr werdet müde."],
            ["sie/Sie", "werden", "Sie werden Ärztin."],
          ],
        },
        {
          type: "example",
          de: "Im Herbst werden die Bäume rot.",
          en: "In autumn the trees turn red.",
        },
        {
          type: "example",
          de: "Ich werde bald dreißig.",
          en: "I will soon turn thirty.",
        },
      ],
    },
    {
      heading: "werden + Infinitiv: die Zukunft",
      blocks: [
        {
          type: "paragraph",
          text: "For plans, intentions, and predictions, use werden + infinitive. The conjugated form of werden is in position 2 and the infinitive goes to the end. Ich werde morgen nach Berlin fahren. In everyday German, people often use the present with a time word instead: Ich fahre morgen nach Berlin. The future form is useful when the plan is uncertain, emphasized, or formal.",
        },
        {
          type: "table",
          caption: "Futur mit werden",
          head: ["Satz", "Bedeutung"],
          rows: [
            ["Ich werde dich anrufen.", "I will call you."],
            ["Es wird regnen.", "It is going to rain."],
            ["Wir werden das morgen besprechen.", "We will discuss that tomorrow."],
            ["Sie wird wahrscheinlich kommen.", "She will probably come."],
          ],
        },
        {
          type: "tip",
          text: "Do not confuse the present form werde with the past form wurde. Ich werde kommen means I will come. Ich wurde krank means I became ill.",
        },
      ],
    },
    {
      heading: "werden + Partizip II: das Passiv",
      blocks: [
        {
          type: "paragraph",
          text: "werden is also the auxiliary for the passive voice. The action is more important than the person who does it. Das Haus wird gebaut. The form of werden is in position 2, and the Partizip II is at the end. Passive details come later, but you already need this pattern to understand signs and short news items.",
        },
        {
          type: "example",
          de: "Die Straße wird repariert.",
          en: "The street is being repaired.",
        },
        {
          type: "example",
          de: "In Deutschland wird viel Brot gegessen.",
          en: "A lot of bread is eaten in Germany.",
        },
        {
          type: "tip",
          text: "The three jobs of werden are easy to remember: become (Ich werde Lehrer), will (Ich werde lernen), and passive (Das Haus wird gebaut).",
        },
      ],
    },
    {
      heading: "Vergangenheit und Konjunktiv",
      blocks: [
        {
          type: "paragraph",
          text: "The Präteritum of werden is wurde. The Perfekt is ist geworden and takes sein as the helping verb because werden shows a change. The Konjunktiv II is würde, which you use for polite wishes and hypothetical plans: Ich würde gern mitkommen.",
        },
        {
          type: "table",
          caption: "Die wichtigsten Formen",
          head: ["Form", "ich", "du", "er/sie/es"],
          rows: [
            ["Präsens", "werde", "wirst", "wird"],
            ["Präteritum", "wurde", "wurdest", "wurde"],
            ["Perfekt", "bin geworden", "bist geworden", "ist geworden"],
            ["Konjunktiv II", "würde", "würdest", "würde"],
          ],
        },
        {
          type: "example",
          de: "Als Kind wollte ich Lehrer werden. Später bin ich Programmierer geworden.",
          en: "As a child I wanted to become a teacher. Later I became a programmer.",
        },
        {
          type: "example",
          de: "Würdest du mir bitte helfen?",
          en: "Would you please help me?",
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
            ["Ich werde Lehrer sein.", "Ich werde Lehrer.", "No sein after werden when naming a new profession or state."],
            ["Ich werde morgen zu kommen.", "Ich werde morgen kommen.", "The future uses the bare infinitive, without zu."],
            ["Ich habe Lehrer geworden.", "Ich bin Lehrer geworden.", "The Perfekt of werden uses sein, not haben."],
            ["Ich wurde dich anrufen. (for a polite request)", "Ich würde dich anrufen.", "The polite or hypothetical form is würde, with umlaut."],
            ["Das Haus wird reparieren.", "Das Haus wird repariert.", "The passive needs the Partizip II, not the infinitive."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "werden", de: "werden", en: "to become, to get", part: "verb", audio: true },
    { id: "wurde", de: "wurde", en: "became (Präteritum)", part: "verb", audio: true },
    { id: "ist-geworden", de: "ist geworden", en: "has become", part: "verb", audio: true },
    { id: "wuerde", de: "würde", en: "would", part: "verb", audio: true },
    { id: "die-zukunft", de: "die Zukunft", en: "the future", part: "noun f.", audio: true },
    { id: "die-veraenderung", de: "die Veränderung", en: "the change", part: "noun f.", plural: "die Veränderungen", audio: true },
    { id: "kalt", de: "kalt", en: "cold", part: "adjective", audio: true },
    { id: "rot", de: "rot", en: "red", part: "adjective", audio: true },
    { id: "der-herbst", de: "der Herbst", en: "the autumn", part: "noun m.", plural: "die Herbste", audio: true },
    { id: "bald", de: "bald", en: "soon", part: "adverb", audio: true },
    { id: "wahrscheinlich", de: "wahrscheinlich", en: "probably", part: "adverb", audio: true },
    { id: "reparieren", de: "reparieren", en: "to repair", part: "verb", audio: true },
  ],
  exercises: [
    mc("wd01", "Übung 1: Hauptverb", "Wählen Sie die richtige Form von werden.", "Im Herbst ___ die Bäume rot.", ["werdet", "werden", "wird"], 1, "Die Bäume is plural, so the form is werden."),
    mc("wd02", "Übung 2: Hauptverb", "Wählen Sie die richtige Form von werden.", "Es ___ heute sehr kalt.", ["werde", "wirst", "wird"], 2, "es takes wird."),
    fill1("wd03", "Übung 3: Ich werde", "Ergänzen Sie die Form von werden.", "Ich ___ bald dreißig.", "werde", "ich werde.", "werden, ich", "I will soon turn thirty."),
    fill1("wd04", "Übung 4: Futur", "Ergänzen Sie die Form von werden.", "Wir ___ morgen nach Berlin fahren.", "werden", "wir werden + infinitive at the end.", "werden, wir", "We will travel to Berlin tomorrow."),
    wo("wd05", "Übung 5: Futur", "Bauen Sie den Satz.", ["Ich", "werde", "dich", "morgen", "anrufen."], "werden in position 2, infinitive anrufen at the end.", "I will call you tomorrow."),
    wo("wd06", "Übung 6: Passiv", "Bauen Sie den Satz.", ["Die", "Straße", "wird", "gerade", "repariert."], "wird in position 2, Partizip II repariert at the end.", "The street is being repaired right now."),
    fill1("wd07", "Übung 7: Präteritum", "Ergänzen Sie die Präteritumform.", "Als Kind ___ ich sehr schüchtern.", "wurde", "werden → wurde.", "werden, ich (Präteritum)", "As a child I became very shy."),
    fill1("wd08", "Übung 8: Perfekt", "Ergänzen Sie die richtige Form.", "Sie ___ Lehrerin geworden.", "ist", "Perfekt of werden uses sein: sie ist geworden.", "sein, sie", "She has become a teacher."),
    mc("wd09", "Übung 9: Die drei Aufgaben", "Was bedeutet werden in diesem Satz?", "Das Haus wird gebaut.", ["become", "will", "passive auxiliary"], 2, "werden + Partizip II forms the passive voice."),
    match("wd10", "Übung 10: Formen", "Verbinden Sie die Form mit der Bedeutung.", [["ich werde", "I become / I will"], ["ich wurde", "I became"], ["ich bin geworden", "I have become"], ["ich würde", "I would"]]),
    listen("wd11", "Übung 11: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Ich werde dich morgen anrufen.", ["I will call you tomorrow.", "I called you yesterday.", "I am calling you now."], 0, "werden + infinitive expresses the future."),
    cards("wd12", "Übung 12: werden", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Ich werde Lehrer.", back: "I am becoming a teacher." }, { front: "Ich werde dich anrufen.", back: "I will call you." }, { front: "Das Haus wird gebaut.", back: "The house is being built." }]),
    write("wd13", "Übung 13: Über die Zukunft schreiben", "Schreiben Sie drei Sätze über Ihre Pläne. Benutzen Sie zweimal werden + Infinitiv und einmal werden als Hauptverb.", "Was machen Sie nächstes Jahr? Was möchten Sie werden?", ["Ein Satz mit werden + Infinitiv.", "Ein Satz mit werden als Hauptverb.", "Ein Satz mit einem Zeitwort der Zukunft."], "Nächstes Jahr werde ich mehr Deutsch sprechen. Ich werde vielleicht nach Deutschland reisen. Mein Deutsch wird bestimmt besser.", "circa 30 Wörter"),
  ],
};
