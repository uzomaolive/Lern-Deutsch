import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const konjunktivIIVertiefung: Lesson = {
  id: "konjunktiv-ii-vertiefung",
  title: "Konjunktiv II: Wünsche und Hypothesen",
  summary:
    "Practice polite requests, wishes, and hypothetical situations with hätte, wäre, könnte, würde and other Konjunktiv II forms, plus recognition of hypothetical past sentences.",
  status: "ready",
  sections: [
    {
      heading: "Wünsche und Höflichkeit",
      blocks: [
        {
          type: "paragraph",
          text: "The Konjunktiv II describes things that are not real at the moment: wishes, polite requests, and imaginary situations. In everyday German you use it most often to sound friendly and polite. Instead of the direct Gib mir das Buch, say Könntest du mir bitte das Buch geben? The form hätte gern is the standard polite phrase for ordering or wishing: Ich hätte gern einen Kaffee.",
        },
        {
          type: "table",
          caption: "Höfliche Bitten",
          head: ["Direkt", "Höflich", "Situation"],
          rows: [
            ["Gib mir das Buch.", "Könntest du mir bitte das Buch geben?", "informal"],
            ["Öffnen Sie das Fenster.", "Würden Sie bitte das Fenster öffnen?", "formal"],
            ["Ich will einen Kaffee.", "Ich hätte gern einen Kaffee.", "ordering"],
            ["Hilf mir!", "Könntest du mir bitte helfen?", "informal request"],
          ],
        },
        {
          type: "example",
          de: "Würden Sie mir bitte helfen?",
          en: "Would you please help me?",
        },
        {
          type: "example",
          de: "Ich hätte gern ein Glas Wasser.",
          en: "I would like a glass of water.",
        },
        {
          type: "tip",
          text: "Add bitte to a polite request, but keep the form consistent: informal du goes with könntest and würdest, formal Sie goes with könnten and würden. Use Ich hätte gern for ordering and wishing; do not say Ich würde gern einen Kaffee without a verb.",
        },
      ],
    },
    {
      heading: "Formen: hätte, wäre, könnte, müsste",
      blocks: [
        {
          type: "paragraph",
          text: "Most verbs use würde plus the infinitive in the Konjunktiv II: ich würde kaufen, du würdest kommen. A small group of very common verbs has its own short forms: haben becomes hätte, sein becomes wäre, können becomes könnte, müssen becomes müsste, dürfen becomes dürfte, and sollen becomes sollte. Learn these forms as a block because they appear in almost every polite request and hypothetical sentence.",
        },
        {
          type: "table",
          caption: "Die wichtigsten Kurzformen",
          head: ["Person", "haben", "sein", "können", "müssen", "dürfen", "sollen"],
          rows: [
            ["ich", "hätte", "wäre", "könnte", "müsste", "dürfte", "sollte"],
            ["du", "hättest", "wärst", "könntest", "müsstest", "dürftest", "solltest"],
            ["er/sie/es", "hätte", "wäre", "könnte", "müsste", "dürfte", "sollte"],
            ["wir", "hätten", "wären", "könnten", "müssten", "dürften", "sollten"],
            ["ihr", "hättet", "wärt", "könntet", "müsstet", "dürftet", "solltet"],
            ["sie/Sie", "hätten", "wären", "könnten", "müssten", "dürften", "sollten"],
          ],
        },
        {
          type: "table",
          caption: "würde + Infinitiv",
          head: ["Person", "Form", "Beispiel"],
          rows: [
            ["ich", "würde", "Ich würde gern nach Italien reisen."],
            ["du", "würdest", "Würdest du mir bitte helfen?"],
            ["er/sie/es", "würde", "Er würde mehr lesen."],
            ["wir", "würden", "Wir würden früher anfangen."],
            ["ihr", "würdet", "Ihr würdet das besser machen."],
            ["sie/Sie", "würden", "Sie würden uns verstehen."],
          ],
        },
        {
          type: "example",
          de: "Könntest du mir bitte das Salz geben?",
          en: "Could you please pass me the salt?",
        },
        {
          type: "example",
          de: "Ich wäre jetzt gern am Strand.",
          en: "I would like to be at the beach right now.",
        },
        {
          type: "tip",
          text: "Use würde plus infinitive for ordinary verbs, but use the short forms for haben, sein, and modals. Do not combine würde with another Konjunktiv II form. Say Ich würde gern nach Berlin fahren, not Ich würde gern nach Berlin fahren würde.",
        },
      ],
    },
    {
      heading: "Hypothesen mit wenn",
      blocks: [
        {
          type: "paragraph",
          text: "Imaginary conditions use wenn plus Konjunktiv II. The verb in the wenn clause goes to the end. The main clause uses würde plus infinitive, or one of the short forms hätte, wäre, könnte, müsste. If the wenn clause comes first, the main clause begins with its verb: Wenn ich mehr Zeit hätte, würde ich mehr lesen. If the main clause comes first, the wenn clause follows after a comma: Ich würde mehr lesen, wenn ich mehr Zeit hätte.",
        },
        {
          type: "table",
          caption: "Bedingung und Folge",
          head: ["Bedingung (wenn)", "Folge (Hauptsatz)"],
          rows: [
            ["Wenn ich Zeit hätte,", "würde ich mehr lesen."],
            ["Wenn es nicht regnen würde,", "würden wir spazieren gehen."],
            ["Wenn ich reich wäre,", "hätte ich keine Sorgen."],
            ["Wenn du früher aufstehen würdest,", "könntest du pünktlich sein."],
          ],
        },
        {
          type: "example",
          de: "Wenn ich du wäre, würde ich mit ihr sprechen.",
          en: "If I were you, I would talk to her.",
        },
        {
          type: "example",
          de: "Wenn wir ein Auto hätten, würden wir ans Meer fahren.",
          en: "If we had a car, we would drive to the sea.",
        },
        {
          type: "tip",
          text: "Keep real and imaginary conditions separate. A real condition uses the indicative in both clauses: Wenn ich Zeit habe, lese ich. An imaginary condition uses Konjunktiv II: Wenn ich Zeit hätte, würde ich lesen. Do not mix Wenn ich Zeit habe with würde in the main clause.",
        },
      ],
    },
    {
      heading: "Vergangene Hypothesen erkennen",
      blocks: [
        {
          type: "paragraph",
          text: "At A2+ level you will meet the Konjunktiv II of the past in conversations, messages, and stories. It describes what would have happened or what someone would have liked to do. The structure is hätte or wäre plus the Partizip II: Ich wäre gern gekommen. Wenn ich mehr gelernt hätte, hätte ich die Prüfung bestanden. You mainly need to recognize these forms and understand their meaning.",
        },
        {
          type: "table",
          caption: "Vergangene Hypothesen",
          head: ["Form", "Bedeutung", "Beispiel"],
          rows: [
            ["wäre + Partizip II", "would have been or gone", "Ich wäre gern gekommen."],
            ["hätte + Partizip II", "would have had or done", "Ich hätte das Buch gelesen."],
            ["hätte + Partizip II + Modalverb", "should have or would have been able to", "Ich hätte mehr lernen sollen."],
            ["wenn ... hätte/wäre + Partizip II", "unreal past condition", "Wenn ich früher losgefahren wäre, hätte ich den Zug erreicht."],
          ],
        },
        {
          type: "example",
          de: "Das hätte ich nicht gedacht.",
          en: "I would not have thought that.",
        },
        {
          type: "example",
          de: "Du hättest früher anrufen sollen.",
          en: "You should have called earlier.",
        },
        {
          type: "tip",
          text: "Check the auxiliary and the participle. Verbs that use sein in the Perfekt also use wäre in the past Konjunktiv II: Ich bin gekommen becomes Ich wäre gekommen. Verbs that use haben use hätte: Ich habe gelernt becomes Ich hätte gelernt.",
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
              "Ich würde gern einen Kaffee.",
              "Ich hätte gern einen Kaffee.",
              "hätte gern is the fixed polite phrase for ordering. würde needs an infinitive and sounds incomplete here.",
            ],
            [
              "Ich wäre zu Hause bleiben.",
              "Ich würde zu Hause bleiben.",
              "For most verbs, use würde plus infinitive. wäre belongs to sein and to past forms with a participle.",
            ],
            [
              "Wenn ich Zeit habe, würde ich ins Kino gehen.",
              "Wenn ich Zeit hätte, würde ich ins Kino gehen.",
              "A hypothetical condition needs Konjunktiv II in the wenn clause too: hätte, not habe.",
            ],
            [
              "Ich würde sein müde.",
              "Ich wäre müde.",
              "sein has its own Konjunktiv II form wäre. Do not build it with würde sein.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "der-wunsch", de: "der Wunsch", en: "the wish", part: "noun m.", plural: "die Wünsche", audio: true },
    { id: "der-traum", de: "der Traum", en: "the dream", part: "noun m.", plural: "die Träume", audio: true },
    { id: "die-reise", de: "die Reise", en: "the trip, the journey", part: "noun f.", plural: "die Reisen", audio: true },
    { id: "die-pruefung", de: "die Prüfung", en: "the exam", part: "noun f.", plural: "die Prüfungen", audio: true },
    { id: "die-moeglichkeit", de: "die Möglichkeit", en: "the possibility", part: "noun f.", plural: "die Möglichkeiten", audio: true },
    { id: "die-antwort", de: "die Antwort", en: "the answer", part: "noun f.", plural: "die Antworten", audio: true },
    { id: "helfen", de: "helfen", en: "to help", part: "verb", audio: true },
    { id: "reich", de: "reich", en: "rich", part: "adjective", audio: true },
    { id: "geduldig", de: "geduldig", en: "patient", part: "adjective", audio: true },
    { id: "ich-haette-gern", de: "Ich hätte gern ...", en: "I would like ...", part: "phrase", audio: true },
    { id: "koennten-sie-mir-helfen", de: "Könnten Sie mir helfen?", en: "Could you help me?", part: "phrase", audio: true },
    { id: "an-deiner-stelle", de: "An deiner Stelle ...", en: "If I were you ...", part: "phrase", audio: true },
  ],
  exercises: [
    mc(
      "kjv01",
      "Übung 1: Einen Kaffee bestellen",
      "Wählen Sie die richtige Form.",
      "Ich ___ gern einen Kaffee.",
      ["hätte", "würde", "wäre"],
      0,
      "EN: Ich hätte gern is the fixed polite phrase for ordering something. würde would need an infinitive such as trinken, and wäre means would be, which does not fit a drink order. DE: Ich hätte gern ist die feste höfliche Wendung, um etwas zu bestellen. würde bräuchte einen Infinitiv wie trinken, und wäre bedeutet wäre und passt nicht zu einer Bestellung.",
    ),
    mc(
      "kjv02",
      "Übung 2: Eine höfliche Bitte",
      "Wählen Sie die höfliche Form.",
      "___ du mir bitte helfen?",
      ["Könntest", "Kannst", "Könnten"],
      0,
      "EN: The pronoun du needs the informal Konjunktiv II form könntest, and bitte makes the request polite: Könntest du mir bitte helfen? Kannst is present tense and more direct, while Könnten belongs to the formal Sie form. DE: Das Pronomen du braucht die informelle Konjunktiv-II-Form könntest, und bitte macht die Bitte höflich: Könntest du mir bitte helfen? Kannst ist Präsens und direkter, während Könnten zur formellen Sie-Form gehört.",
    ),
    mc(
      "kjv03",
      "Übung 3: Wenn ich Zeit hätte",
      "Wählen Sie die richtige Form.",
      "Wenn ich mehr Zeit ___, würde ich mehr lesen.",
      ["hätte", "habe", "würde"],
      0,
      "EN: The main clause has würde + infinitive, so the sentence describes an imaginary situation. The wenn clause needs Konjunktiv II as well: Wenn ich mehr Zeit hätte. With habe the sentence would mix a real condition with an imaginary result. DE: Der Hauptsatz hat würde + Infinitiv, deshalb beschreibt der Satz eine hypothetische Situation. Auch der wenn-Satz braucht den Konjunktiv II: Wenn ich mehr Zeit hätte. Mit habe würde man eine reale Bedingung mit einer hypothetischen Folge mischen.",
    ),
    mc(
      "kjv04",
      "Übung 4: Wenn ich reich wäre",
      "Wählen Sie die richtige Form.",
      "Wenn ich reich wäre, ___ ich ein großes Haus.",
      ["hätte", "wäre", "würde"],
      0,
      "EN: The sentence needs the Konjunktiv II of haben because the house is a direct object: hätte ich ein großes Haus. wäre belongs to sein, and würde needs an infinitive such as kaufen. DE: Der Satz braucht den Konjunktiv II von haben, weil das Haus ein Akkusativobjekt ist: hätte ich ein großes Haus. wäre gehört zu sein, und würde braucht einen Infinitiv wie kaufen.",
    ),
    mc(
      "kjv05",
      "Übung 5: Vergangene Hypothese",
      "Wählen Sie die richtige Form.",
      "Wenn ich mehr gelernt hätte, ___ ich die Prüfung bestanden.",
      ["hätte", "wäre", "würde"],
      0,
      "EN: This is a past hypothetical with hätte + Partizip II: hätte ich die Prüfung bestanden. bestanden is used with haben, not sein, so wäre is wrong. würde does not form this past hypothetical pattern. DE: Das ist eine vergangene Hypothese mit hätte + Partizip II: hätte ich die Prüfung bestanden. bestanden wird mit haben gebildet, nicht mit sein, deshalb ist wäre falsch. würde bildet dieses Muster in der Vergangenheit nicht.",
    ),
    fill1(
      "kjv06",
      "Übung 6: Das Fenster öffnen",
      "Ergänzen Sie die höfliche Form.",
      "___ Sie mir bitte das Fenster öffnen?",
      "Könnten",
      "EN: The formal pronoun Sie needs the Konjunktiv II form Könnten. Together with bitte and the infinitive at the end, this is a polite request: Könnten Sie mir bitte das Fenster öffnen? DE: Das formelle Pronomen Sie braucht die Konjunktiv-II-Form Könnten. Zusammen mit bitte und dem Infinitiv am Ende ist das eine höfliche Bitte: Könnten Sie mir bitte das Fenster öffnen?",
      "können, Konjunktiv II, formell, am Satzanfang",
      "Could you please open the window?",
    ),
    fill1(
      "kjv07",
      "Übung 7: An deiner Stelle",
      "Ergänzen Sie die Form von sein.",
      "Wenn ich du ___, würde ich mit ihr sprechen.",
      "wäre",
      "EN: The sentence is an unreal comparison with sein. The Konjunktiv II of sein in the ich form is wäre: Wenn ich du wäre. DE: Der Satz ist ein irreeller Vergleich mit sein. Der Konjunktiv II von sein in der ich-Form ist wäre: Wenn ich du wäre.",
      "sein, Konjunktiv II, ich",
      "If I were you, I would talk to her.",
    ),
    fill1(
      "kjv08",
      "Übung 8: Ein Glas Wasser",
      "Ergänzen Sie die höfliche Form.",
      "Ich ___ gern ein Glas Wasser.",
      "hätte",
      "EN: hätte gern is the polite fixed phrase for a wish or an order. Would you like to say what you would like to have? Use hätte, not würde, because the sentence has no infinitive. DE: hätte gern ist die höfliche feste Wendung für einen Wunsch oder eine Bestellung. Wenn du sagen willst, was du gern haben möchtest, benutzt du hätte, nicht würde, weil im Satz kein Infinitiv steht.",
      "haben, Konjunktiv II, ich",
      "I would like a glass of water.",
    ),
    fill1(
      "kjv09",
      "Übung 9: Du hättest anrufen sollen",
      "Ergänzen Sie die Form von haben.",
      "Du ___ früher anrufen sollen.",
      "hättest",
      "EN: This past hypothetical uses hätte + Partizip II + modal infinitive. For du, the form is hättest: Du hättest früher anrufen sollen. DE: Diese vergangene Hypothese benutzt hätte + Partizip II + Modalinfinitiv. Für du lautet die Form hättest: Du hättest früher anrufen sollen.",
      "haben, Konjunktiv II, du",
      "You should have called earlier.",
    ),
    wo(
      "kjv10",
      "Übung 10: Wenn mein Vater Zeit hätte",
      "Bauen Sie den Satz.",
      ["Wenn", "mein", "Vater", "Zeit", "hätte,", "würde", "er", "viele", "Bücher", "lesen."],
      "EN: In the wenn clause the finite verb hätte stands at the end. Because the subordinate clause comes first, the main clause starts with the verb würde, then the subject er, then the infinitive lesen at the end. DE: Im wenn-Satz steht das finite Verb hätte am Ende. Weil der Nebensatz zuerst kommt, beginnt der Hauptsatz mit dem Verb würde, danach folgt das Subjekt er und am Ende der Infinitiv lesen.",
      "If my father had time, he would read many books.",
    ),
    wo(
      "kjv11",
      "Übung 11: Könntest du mir helfen?",
      "Bauen Sie die höfliche Frage.",
      ["Könntest", "du", "mir", "bitte", "das", "Buch", "geben?"],
      "EN: In a yes or no question the finite verb Könntest comes first, followed by the subject du. The infinitive geben stands at the end of the sentence. DE: In einer Ja-Nein-Frage steht das finite Verb Könntest an erster Stelle, danach folgt das Subjekt du. Der Infinitiv geben steht am Ende des Satzes.",
      "Could you please give me the book?",
    ),
    {
      ...match(
        "kjv12",
        "Übung 12: Sätze verbinden",
        "Verbinden Sie den deutschen Satz mit der englischen Bedeutung.",
        [
          ["Ich hätte gern einen Tee.", "I would like a cup of tea."],
          ["Könntest du mir helfen?", "Could you help me? (informal)"],
          ["Würden Sie bitte Platz nehmen?", "Would you please take a seat? (formal)"],
          ["Wenn ich Zeit hätte, würde ich kommen.", "If I had time, I would come."],
          ["Ich wäre gern in Berlin.", "I would like to be in Berlin."],
        ],
      ),
      explain:
        "EN: The matching sentences show all three main uses of the Konjunktiv II: a polite wish with hätte gern, polite requests with könntest and würden, and an unreal condition with wenn plus hätte and würde. DE: Die Paare zeigen die drei Hauptaufgaben des Konjunktivs II: einen höflichen Wunsch mit hätte gern, höfliche Bitten mit könntest und würden sowie eine irreale Bedingung mit wenn, hätte und würde.",
    },
    {
      ...cards(
        "kjv13",
        "Übung 13: Formen üben",
        "Sagen Sie die Formen laut, dann drehen Sie die Karte um.",
        [
          { front: "ich hätte, du hättest", back: "I would have, you would have (haben)" },
          { front: "ich wäre, du wärst", back: "I would be, you would be (sein)" },
          { front: "ich könnte, du könntest", back: "I could, you could (können)" },
          { front: "ich würde, du würdest", back: "I would, you would (würde + infinitive)" },
        ],
      ),
      explain:
        "EN: These four pairs cover the most useful Konjunktiv II forms: hätte for possession and polite wishes, wäre for being, könnte for possibility and requests, and würde plus infinitive for most other verbs. DE: Diese vier Paare decken die nützlichsten Konjunktiv-II-Formen ab: hätte für Besitz und höfliche Wünsche, wäre für das Sein, könnte für Möglichkeit und Bitten und würde mit Infinitiv für die meisten anderen Verben.",
    },
    listen(
      "kjv14",
      "Übung 14: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Wenn ich du wäre, würde ich mit meiner Chefin sprechen.",
      [
        "If I were you, I would talk to my boss.",
        "If you were me, you would talk to my boss.",
        "If I am you, I talk to my boss.",
      ],
      0,
      "EN: Wenn ich du wäre is an unreal condition: If I were you. The main clause würde ich ... sprechen gives the advice: I would talk to my boss. DE: Wenn ich du wäre ist eine irreale Bedingung: Wenn ich du wäre. Der Hauptsatz würde ich ... sprechen gibt den Rat: Ich würde mit meiner Chefin sprechen.",
    ),
    {
      ...write(
        "kjv15",
        "Übung 15: Meine Wünsche",
        "Schreiben Sie fünf Sätze über Ihre Wünsche und Pläne. Benutzen Sie mindestens zweimal würde + Infinitiv, einmal hätte und einmal wäre.",
        "Schreiben Sie fünf Sätze über Wünsche und hypothetische Pläne.",
        [
          "Fünf vollständige Sätze auf Deutsch.",
          "Mindestens zweimal würde + Infinitiv.",
          "Einmal hätte und einmal wäre im Konjunktiv II.",
          "Richtige Wortstellung im wenn-Satz oder im Hauptsatz.",
        ],
        "Ich hätte gern mehr Freizeit. Wenn ich mehr Zeit hätte, würde ich öfter schwimmen gehen. Ich wäre gern für ein Jahr in Deutschland. Danach würde ich gern in einem Hotel arbeiten. Wenn ich reich wäre, würde ich eine Weltreise machen.",
        "circa 45 Wörter",
      ),
      explain:
        "EN: The model uses hätte for wishes and conditions, wäre for the wish to be somewhere, and würde plus infinitive for hypothetical actions. In Wenn ich mehr Zeit hätte, steht das Verb am Ende des wenn-Satzes, und der Hauptsatz beginnt mit würde. DE: Der Mustertext benutzt hätte für Wünsche und Bedingungen, wäre für den Wunsch, irgendwo zu sein, und würde + Infinitiv für hypothetische Handlungen. In Wenn ich mehr Zeit hätte, steht das Verb am Ende des wenn-Satzes, und der Hauptsatz beginnt mit würde.",
    },
    {
      ...write(
        "kjv16",
        "Übung 16: Eine höfliche Bitte",
        "Schreiben Sie eine kurze höfliche Bitte an einen Nachbarn in fünf Sätzen. Benutzen Sie die formelle Anrede mit Sie sowie die Formen Könnten Sie, Würden Sie und hätte.",
        "Schreiben Sie eine höfliche Bitte an einen Nachbarn (formell, mit Sie).",
        [
          "Fünf Sätze auf Deutsch.",
          "Formelle Anrede mit Sie.",
          "Könnten Sie und Würden Sie benutzen.",
          "Einmal hätte im Konjunktiv II.",
        ],
        "Guten Tag, ich hätte eine kurze Bitte. Könnten Sie mir am Samstag beim Umzug helfen? Würden Sie bitte gegen zehn Uhr vorbeikommen? Danach würde ich gern mit Ihnen eine Tasse Kaffee trinken. Vielen Dank für Ihre Hilfe!",
        "circa 40 Wörter",
      ),
      explain:
        "EN: The model keeps the formal register with Sie, Ihnen, and the polite forms Könnten Sie, Würden Sie, and hätte. Each request is softened with bitte or a Konjunktiv II form, which is typical for polite requests in German. DE: Der Mustertext bleibt in der formellen Anrede mit Sie, Ihnen und den höflichen Formen Könnten Sie, Würden Sie und hätte. Jede Bitte wird mit bitte oder einer Konjunktiv-II-Form abgemildert, was für höfliche Bitten im Deutschen typisch ist.",
    },
  ],
};
