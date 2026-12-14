import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const reflexivverbenVertiefung: Lesson = {
  id: "reflexivverben-vertiefung",
  title: "Reflexivverben: Akkusativ und Dativ",
  summary:
    "Complete practice with reflexive verbs: the full pronoun paradigm, accusative versus dative reflexive pronouns, body parts, everyday verbs, and word order in main and subordinate clauses.",
  status: "ready",
  sections: [
    {
      heading: "Was sind reflexive Verben?",
      blocks: [
        {
          type: "paragraph",
          text: "A reflexive verb shows that the subject and the object are the same person or thing. The reflexive pronoun changes with the subject: ich freue mich, du freust dich, er freut sich, wir freuen uns, ihr freut euch, sie freuen sich. Most reflexive verbs use the accusative form of the pronoun because the reflexive pronoun is the direct object. Learn each verb together with sich, for example sich freuen, sich beeilen, sich erholen.",
        },
        {
          type: "table",
          caption: "sich freuen im Präsens",
          head: ["Person", "Form", "Beispiel"],
          rows: [
            ["ich", "freue mich", "Ich freue mich auf den Urlaub."],
            ["du", "freust dich", "Freust du dich auf den Urlaub?"],
            ["er/sie/es", "freut sich", "Sie freut sich über das Geschenk."],
            ["wir", "freuen uns", "Wir freuen uns auf das Wochenende."],
            ["ihr", "freut euch", "Freut ihr euch auf die Ferien?"],
            ["sie/Sie", "freuen sich", "Die Kinder freuen sich sehr."],
          ],
        },
        {
          type: "example",
          de: "Ich treffe mich heute mit meiner Schwester.",
          en: "I am meeting my sister today.",
        },
        {
          type: "example",
          de: "Wir beeilen uns, weil der Bus bald kommt.",
          en: "We are hurrying because the bus is coming soon.",
        },
        {
          type: "tip",
          text: "The reflexive pronoun must match the subject, not the person spoken to. Sag mir nicht Ich freue dich, sondern Ich freue mich. In a dictionary, the word sich signals that a verb is reflexive, but the actual pronoun in a sentence still depends on the subject.",
        },
      ],
    },
    {
      heading: "Akkusativ und Dativ",
      blocks: [
        {
          type: "paragraph",
          text: "Most reflexive verbs use the accusative reflexive pronoun: mich, dich, sich, uns, euch, sich. A smaller group uses the dative reflexive pronoun: mir, dir, sich, uns, euch, sich. The dative appears when there is another accusative object in the sentence. In Ich wasche mich, the person is the direct object. In Ich wasche mir die Hände, die Hände is the direct object, and mir is the dative person who benefits or belongs to the action.",
        },
        {
          type: "table",
          caption: "Reflexivpronomen im Überblick",
          head: ["Person", "Akkusativ", "Dativ"],
          rows: [
            ["ich", "mich", "mir"],
            ["du", "dich", "dir"],
            ["er/sie/es", "sich", "sich"],
            ["wir", "uns", "uns"],
            ["ihr", "euch", "euch"],
            ["sie/Sie", "sich", "sich"],
          ],
        },
        {
          type: "table",
          caption: "Wann Dativ?",
          head: ["Kasus", "Beispiel", "Warum"],
          rows: [
            ["Akkusativ", "Ich wasche mich.", "No other accusative object is present."],
            ["Dativ", "Ich wasche mir die Hände.", "die Hände is the accusative object."],
            ["Dativ", "Ich putze mir die Zähne.", "die Zähne is the accusative object."],
            ["Dativ", "Ich kaufe mir ein Buch.", "ein Buch is the accusative object."],
          ],
        },
        {
          type: "example",
          de: "Er hat sich das Bein gebrochen.",
          en: "He broke his leg.",
        },
        {
          type: "example",
          de: "Ich wünsche mir mehr Zeit für meine Hobbys.",
          en: "I wish for more time for my hobbies.",
        },
        {
          type: "tip",
          text: "Ask what the accusative object is. If the sentence already has a direct object such as die Hände, die Zähne, das Bein, or ein Buch, the reflexive pronoun becomes dative: mir, dir, sich, uns, euch, sich. Notice that uns and euch look the same in both cases.",
        },
      ],
    },
    {
      heading: "Körperteile und Alltag",
      blocks: [
        {
          type: "paragraph",
          text: "Reflexive verbs are everywhere in daily routines. Some describe washing and dressing: sich waschen, sich duschen, sich anziehen, sich ausziehen, sich die Zähne putzen, sich die Hände waschen. Others describe feelings and social life: sich freuen, sich ärgern, sich interessieren, sich treffen, sich unterhalten, sich erholen, sich beeilen. With body parts, German normally uses the definite article and a dative reflexive pronoun: Ich putze mir die Zähne, not Ich putze meine Zähne. The dative mir already tells us whose teeth they are.",
        },
        {
          type: "table",
          caption: "Alltagsverben und ihr Reflexivpronomen",
          head: ["Verb", "Beispiel", "Kasus"],
          rows: [
            ["sich duschen", "Ich dusche mich morgens.", "Akkusativ"],
            ["sich anziehen", "Ich ziehe mich schnell an.", "Akkusativ"],
            ["sich beeilen", "Wir beeilen uns.", "Akkusativ"],
            ["sich treffen", "Ich treffe mich mit Lea.", "Akkusativ"],
            ["sich erholen", "Er erholt sich im Urlaub.", "Akkusativ"],
            ["sich interessieren", "Ich interessiere mich für Sport.", "Akkusativ"],
            ["sich die Zähne putzen", "Ich putze mir die Zähne.", "Dativ"],
            ["sich die Hände waschen", "Ich wasche mir die Hände.", "Dativ"],
          ],
        },
        {
          type: "example",
          de: "Morgens ziehe ich mich an und putze mir die Zähne.",
          en: "In the morning I get dressed and brush my teeth.",
        },
        {
          type: "example",
          de: "Nach der Arbeit erhole ich mich auf dem Sofa.",
          en: "After work I recover on the sofa.",
        },
        {
          type: "tip",
          text: "Do not translate reflexive verbs word for word. sich freuen means to be glad, sich beeilen means to hurry, and sich erholen means to recover. Some of these verbs need a fixed preposition too: sich freuen auf or über, sich interessieren für, sich treffen mit.",
        },
      ],
    },
    {
      heading: "Wortstellung mit Reflexivpronomen",
      blocks: [
        {
          type: "paragraph",
          text: "In a main clause with the subject first, the reflexive pronoun comes right after the conjugated verb: Ich freue mich. If a time expression or another element starts the sentence, the verb stays in position two, then the subject pronoun, then the reflexive pronoun: Heute freue ich mich. With a modal verb, the reflexive pronoun stands before the infinitive at the end: Ich muss mich beeilen. In the Perfekt, the reflexive pronoun comes before the Partizip II: Ich habe mich gefreut. In a subordinate clause, the conjugated verb moves to the end, and the reflexive pronoun stays with the subject earlier in the clause.",
        },
        {
          type: "table",
          caption: "Wortstellung im Satz",
          head: ["Satztyp", "Beispiel", "Regel"],
          rows: [
            ["Hauptsatz mit Subjekt zuerst", "Ich beeile mich.", "Subjekt + Verb + Reflexivpronomen"],
            ["Hauptsatz mit Zeitangabe zuerst", "Heute beeile ich mich.", "Zeitangabe + Verb + Subjekt + Reflexivpronomen"],
            ["Satz mit Modalverb", "Ich muss mich beeilen.", "Verb + Reflexivpronomen + Infinitiv am Ende"],
            ["Perfekt", "Ich habe mich gefreut.", "Hilfsverb + Reflexivpronomen + Partizip II"],
            ["Nebensatz", "..., weil ich mich beeile.", "Konjunktion + Subjekt + Reflexivpronomen + Verb am Ende"],
            ["Nebensatz mit Modalverb", "..., weil ich mich beeilen muss.", "Reflexivpronomen + Infinitiv + Modalverb am Ende"],
          ],
        },
        {
          type: "example",
          de: "Gestern hat sich mein Bruder das Bein gebrochen.",
          en: "Yesterday my brother broke his leg.",
        },
        {
          type: "example",
          de: "Ich weiß, dass er sich für den Kurs interessiert.",
          en: "I know that he is interested in the course.",
        },
        {
          type: "tip",
          text: "Keep the reflexive pronoun close to the conjugated verb. Do not put it after the participle: Ich habe mich gefreut, not Ich habe gefreut mich. With separable verbs, the prefix goes to the end: Ich ziehe mich an, and in the Perfekt: Ich habe mich angezogen.",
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
              "Ich wasche mich die Hände.",
              "Ich wasche mir die Hände.",
              "die Hände is the accusative object, so the reflexive pronoun must be dative: mir.",
            ],
            [
              "Ich putze meine Zähne mir.",
              "Ich putze mir die Zähne.",
              "The dative reflexive pronoun comes before the accusative object, and German normally uses the definite article for body parts here.",
            ],
            [
              "Gestern habe ich gefreut.",
              "Gestern habe ich mich gefreut.",
              "sich freuen always needs the reflexive pronoun, and the Perfekt uses haben: habe mich gefreut.",
            ],
            [
              "Sie muss beeilen sich.",
              "Sie muss sich beeilen.",
              "With a modal verb, the reflexive pronoun comes before the infinitive at the end: muss sich beeilen.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "sich-freuen", de: "sich freuen", en: "to be glad, to look forward", part: "verb", audio: true },
    { id: "sich-beeilen", de: "sich beeilen", en: "to hurry", part: "verb", audio: true },
    { id: "sich-waschen", de: "sich waschen", en: "to wash oneself", part: "verb", audio: true },
    { id: "sich-anziehen", de: "sich anziehen", en: "to get dressed", part: "verb", audio: true },
    { id: "sich-treffen", de: "sich treffen", en: "to meet", part: "verb", audio: true },
    { id: "sich-erholen", de: "sich erholen", en: "to recover, to rest", part: "verb", audio: true },
    { id: "sich-interessieren", de: "sich interessieren", en: "to be interested", part: "verb", audio: true },
    { id: "sich-die-zaehne-putzen", de: "sich die Zähne putzen", en: "to brush one's teeth", part: "phrase", audio: true },
    { id: "der-zahn", de: "der Zahn", en: "the tooth", part: "noun m.", plural: "die Zähne", audio: true },
    { id: "die-hand", de: "die Hand", en: "the hand", part: "noun f.", plural: "die Hände", audio: true },
    { id: "das-auge", de: "das Auge", en: "the eye", part: "noun n.", plural: "die Augen", audio: true },
    { id: "der-kopf", de: "der Kopf", en: "the head", part: "noun m.", plural: "die Köpfe", audio: true },
  ],
  exercises: [
    mc(
      "rfv01",
      "Übung 1: Ich freue mich",
      "Wählen Sie das richtige Reflexivpronomen.",
      "Ich freue ___ auf das Wochenende.",
      ["mich", "mir", "sich"],
      0,
      "EN: sich freuen usually uses the accusative reflexive pronoun, and the subject ich needs mich: Ich freue mich auf das Wochenende. mir would be dative and is only used when there is another accusative object, and sich belongs to the third person. DE: sich freuen benutzt normalerweise das Akkusativreflexivpronomen, und das Subjekt ich braucht mich: Ich freue mich auf das Wochenende. mir wäre Dativ und wird nur bei einem weiteren Akkusativobjekt benutzt, und sich gehört zur dritten Person.",
    ),
    mc(
      "rfv02",
      "Übung 2: Die Hände waschen",
      "Wählen Sie das richtige Reflexivpronomen.",
      "Ich wasche ___ die Hände.",
      ["mir", "mich", "mein"],
      0,
      "EN: die Hände is the accusative object, so the reflexive pronoun must be dative: Ich wasche mir die Hände. mich would create a second accusative object, and mein is a possessive word that needs an ending before a noun. DE: die Hände ist das Akkusativobjekt, deshalb muss das Reflexivpronomen im Dativ stehen: Ich wasche mir die Hände. mich würde ein zweites Akkusativobjekt erzeugen, und mein ist ein Possessivwort, das vor einem Nomen eine Endung braucht.",
    ),
    mc(
      "rfv03",
      "Übung 3: Wir treffen uns",
      "Wählen Sie das richtige Reflexivpronomen.",
      "Wir treffen ___ um sechs Uhr am Bahnhof.",
      ["uns", "mich", "sich"],
      0,
      "EN: The subject is wir, so the accusative reflexive pronoun is uns: Wir treffen uns. mich belongs to ich, and sich belongs to er, sie, es, or sie plural. DE: Das Subjekt ist wir, deshalb lautet das Akkusativreflexivpronomen uns: Wir treffen uns. mich gehört zu ich, und sich gehört zu er, sie, es oder sie Plural.",
    ),
    mc(
      "rfv04",
      "Übung 4: Das Bein gebrochen",
      "Wählen Sie das richtige Reflexivpronomen.",
      "Er hat ___ das Bein gebrochen.",
      ["sich", "ihm", "ihn"],
      0,
      "EN: The sentence says that he broke his own leg. The reflexive pronoun for the third person is sich, and it is dative because das Bein is the accusative object: Er hat sich das Bein gebrochen. ihm would refer to another person, and ihn is accusative. DE: Der Satz sagt, dass er sich selbst das Bein gebrochen hat. Das Reflexivpronomen für die dritte Person ist sich, und es steht im Dativ, weil das Bein das Akkusativobjekt ist: Er hat sich das Bein gebrochen. ihm würde auf eine andere Person verweisen, und ihn ist Akkusativ.",
    ),
    mc(
      "rfv05",
      "Übung 5: Ziehst du dich an?",
      "Wählen Sie die richtige Verbform.",
      "___ du dich schnell an?",
      ["Ziehst", "Zieht", "Ziehe"],
      0,
      "EN: anziehen is separable and needs the du form ziehst, with the prefix an at the end: Ziehst du dich schnell an? Zieht belongs to er or sie, and ziehe belongs to ich. DE: anziehen ist trennbar und braucht die du-Form ziehst, mit dem Präfix an am Ende: Ziehst du dich schnell an? Zieht gehört zu er oder sie, und ziehe gehört zu ich.",
    ),
    fill1(
      "rfv06",
      "Übung 6: Die Zähne putzen",
      "Ergänzen Sie das Reflexivpronomen.",
      "Ich putze ___ die Zähne.",
      "mir",
      "EN: die Zähne is the accusative object, so the reflexive pronoun for ich is dative: mir. The standard German phrase is Ich putze mir die Zähne. DE: die Zähne ist das Akkusativobjekt, deshalb steht das Reflexivpronomen für ich im Dativ: mir. Die übliche deutsche Wendung ist Ich putze mir die Zähne.",
      "Dativ, ich",
      "I brush my teeth.",
    ),
    fill1(
      "rfv07",
      "Übung 7: Wir beeilen uns",
      "Ergänzen Sie das Reflexivpronomen.",
      "Wir beeilen ___ sehr.",
      "uns",
      "EN: sich beeilen takes an accusative reflexive pronoun, and for wir the form is uns: Wir beeilen uns sehr. DE: sich beeilen verlangt ein Akkusativreflexivpronomen, und für wir lautet die Form uns: Wir beeilen uns sehr.",
      "Akkusativ, wir",
      "We are hurrying a lot.",
    ),
    fill1(
      "rfv08",
      "Übung 8: Interesse an Musik",
      "Ergänzen Sie das Reflexivpronomen.",
      "Er interessiert ___ für Musik.",
      "sich",
      "EN: sich interessieren is reflexive and takes the accusative. For er, the reflexive pronoun is sich: Er interessiert sich für Musik. DE: sich interessieren ist reflexiv und steht im Akkusativ. Für er lautet das Reflexivpronomen sich: Er interessiert sich für Musik.",
      "Akkusativ, er",
      "He is interested in music.",
    ),
    fill1(
      "rfv09",
      "Übung 9: Gestern gefreut",
      "Ergänzen Sie das Reflexivpronomen.",
      "Ich habe ___ sehr über das Geschenk gefreut.",
      "mich",
      "EN: In the Perfekt with haben, the reflexive pronoun stands before the Partizip II: Ich habe mich gefreut. For ich, the accusative reflexive pronoun is mich. DE: Im Perfekt mit haben steht das Reflexivpronomen vor dem Partizip II: Ich habe mich gefreut. Für ich lautet das Akkusativreflexivpronomen mich.",
      "Akkusativ, ich, Perfekt",
      "I was very happy about the gift.",
    ),
    wo(
      "rfv10",
      "Übung 10: Heute treffe ich mich",
      "Bauen Sie den Satz.",
      ["Heute", "treffe", "ich", "mich", "mit", "meiner", "Freundin."],
      "EN: The time expression Heute is in position one, so the verb treffe is in position two, followed by the subject pronoun ich and the reflexive pronoun mich. The phrase mit meiner Freundin comes at the end. DE: Die Zeitangabe Heute steht an erster Stelle, deshalb folgt das Verb treffe an zweiter Stelle, danach das Subjektpronomen ich und das Reflexivpronomen mich. Die Ergänzung mit meiner Freundin steht am Ende.",
      "Today I am meeting my friend.",
    ),
    wo(
      "rfv11",
      "Übung 11: Ich muss mich beeilen",
      "Bauen Sie den Satz.",
      ["Ich", "muss", "mich", "heute", "beeilen."],
      "EN: The modal verb muss stands in position two, and the infinitive beeilen goes to the end. The reflexive pronoun mich comes before the infinitive: Ich muss mich heute beeilen. DE: Das Modalverb muss steht an zweiter Stelle, und der Infinitiv beeilen steht am Ende. Das Reflexivpronomen mich steht vor dem Infinitiv: Ich muss mich heute beeilen.",
      "I have to hurry today.",
    ),
    {
      ...match(
        "rfv12",
        "Übung 12: Sätze verbinden",
        "Verbinden Sie den deutschen Satz mit der englischen Bedeutung.",
        [
          ["Ich freue mich auf den Urlaub.", "I am looking forward to the holiday."],
          ["Ich wasche mir die Hände.", "I wash my hands."],
          ["Wir treffen uns am Bahnhof.", "We are meeting at the station."],
          ["Er erholt sich im Urlaub.", "He is recovering on holiday."],
          ["Sie zieht sich schnell an.", "She gets dressed quickly."],
        ],
      ),
      explain:
        "EN: The first, third, fourth, and fifth sentences use accusative reflexive pronouns (mich, uns, sich) because the reflexive pronoun is the direct object. The second sentence uses dative mir because die Hände is the accusative object. DE: Der erste, dritte, vierte und fünfte Satz benutzen Akkusativreflexivpronomen (mich, uns, sich), weil das Reflexivpronomen das direkte Objekt ist. Der zweite Satz benutzt das Dativpronomen mir, weil die Hände das Akkusativobjekt ist.",
    },
    {
      ...cards(
        "rfv13",
        "Übung 13: Karteikarten",
        "Sagen Sie die Form laut, dann drehen Sie die Karte um.",
        [
          { front: "ich freue mich, du freust dich", back: "I am glad, you are glad (accusative reflexive)" },
          { front: "ich wasche mir die Hände", back: "I wash my hands (dative reflexive plus accusative object)" },
          { front: "ich habe mich beeilt", back: "I hurried (Perfekt with haben)" },
          { front: "ich muss mich beeilen", back: "I have to hurry (modal + reflexive pronoun + infinitive)" },
        ],
      ),
      explain:
        "EN: The cards contrast the accusative reflexive pronoun in mich and dich with the dative mir before the accusative object die Hände. They also show the position of the reflexive pronoun in the Perfekt and with a modal verb. DE: Die Karten stellen das Akkusativreflexivpronomen in mich und dich dem Dativ mir vor dem Akkusativobjekt die Hände gegenüber. Sie zeigen außerdem die Stellung des Reflexivpronomens im Perfekt und beim Modalverb.",
    },
    listen(
      "rfv14",
      "Übung 14: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Ich putze mir jeden Morgen die Zähne.",
      [
        "I brush my teeth every morning.",
        "I brush my teeth every evening.",
        "I wash my hands every morning.",
      ],
      0,
      "EN: jeden Morgen means every morning, and die Zähne means the teeth. The dative mir shows that the teeth belong to the subject, and putzen is the verb to brush or clean. DE: jeden Morgen bedeutet every morning, und die Zähne sind die Zähne. Das Dativpronomen mir zeigt, dass die Zähne zum Subjekt gehören, und putzen ist das Verb für das Putzen.",
    ),
    {
      ...write(
        "rfv15",
        "Übung 15: Mein Alltag",
        "Beschreiben Sie Ihren Alltag in fünf Sätzen. Benutzen Sie mindestens vier reflexive Verben, darunter mindestens ein Verb mit Dativreflexivpronomen.",
        "Beschreiben Sie Ihren Alltag in fünf vollständigen Sätzen.",
        [
          "Fünf vollständige Sätze auf Deutsch.",
          "Mindestens vier reflexive Verben.",
          "Mindestens ein Dativreflexivpronomen (mir, dir, sich, uns, euch).",
          "Richtige Wortstellung im Hauptsatz.",
        ],
        "Morgens dusche ich mich und putze mir die Zähne. Danach ziehe ich mich schnell an. Um acht treffe ich mich mit meinem Kollegen. Nach der Arbeit erhole ich mich zu Hause. Vor dem Schlafen wasche ich mir noch die Hände.",
        "circa 45 Wörter",
      ),
      explain:
        "EN: The model text uses accusative reflexive verbs (dusche mich, ziehe mich an, treffe ich mich, erhole ich mich) and dative reflexive forms before body parts (putze mir die Zähne, wasche mir die Hände). Notice the inversion after time expressions: Morgens dusche ich mich. DE: Der Mustertext benutzt reflexive Verben im Akkusativ (dusche mich, ziehe mich an, treffe ich mich, erhole ich mich) und Dativformen vor Körperteilen (putze mir die Zähne, wasche mir die Hände). Beachte die Inversion nach Zeitangaben: Morgens dusche ich mich.",
    },
    {
      ...write(
        "rfv16",
        "Übung 16: Ein schöner Tag",
        "Schreiben Sie fünf Sätze über einen schönen Tag mit Freunden. Benutzen Sie reflexive Verben im Akkusativ und im Dativ und mindestens einen Satz im Perfekt.",
        "Beschreiben Sie einen schönen Tag mit Freunden in fünf Sätzen.",
        [
          "Fünf vollständige Sätze auf Deutsch.",
          "Mindestens vier reflexive Verben.",
          "Akkusativ- und Dativreflexivpronomen benutzen.",
          "Mindestens ein Satz im Perfekt.",
        ],
        "Am Samstag habe ich mich sehr gefreut. Ich habe mich schnell angezogen und mir die Haare gekämmt. Dann habe ich mich mit Lea im Café getroffen. Wir haben uns gut unterhalten. Abends habe ich mich zu Hause gut erholt.",
        "circa 45 Wörter",
      ),
      explain:
        "EN: The model text uses Perfekt forms with the reflexive pronoun before the participle (habe mich gefreut, habe mich angezogen), and one dative form before a body part (mir die Haare gekämmt). The reflexive pronoun always matches the subject. DE: Der Mustertext benutzt Perfektformen mit dem Reflexivpronomen vor dem Partizip (habe mich gefreut, habe mich angezogen) und eine Dativform vor einem Körperteil (mir die Haare gekämmt). Das Reflexivpronomen passt immer zum Subjekt.",
    },
  ],
};
