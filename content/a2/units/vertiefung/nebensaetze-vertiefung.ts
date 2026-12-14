import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const nebensaetzeVertiefung: Lesson = {
  id: "nebensaetze-vertiefung",
  title: "Nebensätze: weil, dass, wenn, obwohl, bevor, nachdem",
  summary:
    "Practice all six subordinating conjunctions with verb-final word order, main clause inversion, and the time logic of bevor and nachdem.",
  status: "ready",
  sections: [
    {
      heading: "Nebensätze mit weil und dass",
      blocks: [
        {
          type: "paragraph",
          text: "A subordinate clause begins with a subordinating conjunction such as weil or dass, and the finite verb moves to the end of the clause. The main clause and the subordinate clause are separated by a comma. If the subordinate clause comes first, the whole subordinate clause counts as position one, so the main clause verb comes immediately after the comma, before the subject. Weil answers the question warum? and gives a reason. Dass introduces a statement after verbs such as wissen, sagen, glauben, denken, finden, and hoffen.",
        },
        {
          type: "table",
          caption: "weil und dass",
          head: ["Konjunktion", "Funktion", "Beispiel"],
          rows: [
            ["weil", "reason, answers warum?", "Ich lerne Deutsch, weil ich in Berlin arbeiten möchte."],
            ["dass", "statement after verbs like wissen or sagen", "Ich weiß, dass er morgen kommt."],
            ["weil am Anfang", "main clause inversion", "Weil ich müde bin, gehe ich früh ins Bett."],
            ["dass am Anfang", "main clause inversion", "Dass er kommt, freut mich sehr."],
          ],
        },
        {
          type: "example",
          de: "Ich bleibe zu Hause, weil ich für die Prüfung lernen muss.",
          en: "I am staying at home because I have to study for the exam.",
        },
        {
          type: "example",
          de: "Sie sagt, dass sie um acht Uhr kommt.",
          en: "She says that she is coming at eight o'clock.",
        },
        {
          type: "tip",
          text: "Put every finite verb at the end of the subordinate clause. With a modal verb, the finite modal is last and the infinitive comes just before it: weil ich lernen muss, dass er kommen kann. In the Perfekt, the auxiliary is last: weil ich das Buch gelesen habe.",
        },
      ],
    },
    {
      heading: "wenn und obwohl",
      blocks: [
        {
          type: "paragraph",
          text: "Wenn has two common meanings: if for a condition, and when or whenever for a repeated event. Obwohl means although and introduces a contrast or concession. Both conjunctions send the finite verb to the end, and both cause inversion in the main clause when the subordinate clause comes first. Compare Wenn es regnet, bleibe ich zu Hause (condition) with Obwohl es regnet, gehe ich spazieren (contrast).",
        },
        {
          type: "table",
          caption: "wenn und obwohl",
          head: ["Satz", "Funktion", "Bedeutung"],
          rows: [
            ["Wenn ich Zeit habe, helfe ich dir.", "Bedingung", "If I have time, I will help you."],
            ["Immer wenn ich ihn sehe, lacht er.", "wiederholtes Ereignis", "Whenever I see him, he laughs."],
            ["Obwohl ich müde bin, lerne ich weiter.", "Konzession", "Although I am tired, I keep studying."],
            ["Ich mag ihn, obwohl er manchmal laut ist.", "Konzession im zweiten Teil", "I like him although he is sometimes loud."],
          ],
        },
        {
          type: "example",
          de: "Wenn du früh aufstehst, schaffst du mehr.",
          en: "If you get up early, you get more done.",
        },
        {
          type: "example",
          de: "Sie geht zur Arbeit, obwohl sie Kopfschmerzen hat.",
          en: "She goes to work although she has a headache.",
        },
        {
          type: "tip",
          text: "Keep weil and obwohl apart. Weil explains a reason: Ich bleibe zu Hause, weil ich krank bin. Obwohl introduces a contrast: Ich gehe zur Arbeit, obwohl ich krank bin. With wenn, check whether the sentence describes a condition or something that happens repeatedly.",
        },
      ],
    },
    {
      heading: "bevor und nachdem mit Zeitlogik",
      blocks: [
        {
          type: "paragraph",
          text: "Bevor and nachdem show the order of two actions. With bevor, the action in the main clause happens first, and the action in the subordinate clause happens later: Bevor ich zur Arbeit gehe, frühstücke ich (breakfast first, then work). With nachdem, the action in the subordinate clause happens first, and the main clause action happens later: Nachdem ich gefrühstückt habe, gehe ich zur Arbeit (breakfast first, then work). Pay attention to the tense. After nachdem, the earlier action is usually in the Perfekt when the main clause is in the present, and in the Plusquamperfekt when the main clause is in the Präteritum: Nachdem ich gefrühstückt hatte, ging ich zur Arbeit.",
        },
        {
          type: "table",
          caption: "Reihenfolge der Handlungen",
          head: ["Konjunktion", "Was zuerst passiert", "Beispiel"],
          rows: [
            ["bevor", "Hauptsatz", "Bevor ich arbeite, trinke ich Kaffee. (Kaffee zuerst, Arbeit danach)"],
            ["nachdem", "Nebensatz", "Nachdem ich Kaffee getrunken habe, arbeite ich. (Kaffee zuerst, Arbeit danach)"],
            ["bevor", "Hauptsatz", "Bevor ich schlafen gehe, lese ich ein Buch."],
            ["nachdem", "Nebensatz", "Nachdem ich ein Buch gelesen habe, schlafe ich."],
          ],
        },
        {
          type: "example",
          de: "Nachdem ich aufgestanden bin, frühstücke ich.",
          en: "After I have gotten up, I have breakfast.",
        },
        {
          type: "example",
          de: "Bevor ich das Haus verlasse, schließe ich die Tür ab.",
          en: "Before I leave the house, I lock the door.",
        },
        {
          type: "tip",
          text: "Check which action happened first. Nachdem marks the earlier action in the subordinate clause, so the verb at the end is often a Perfekt auxiliary: nachdem ich aufgestanden bin, nachdem ich gegessen habe. Bevor marks the later action in the subordinate clause: bevor ich zur Arbeit gehe, bevor ich schlafen gehe. Separable verbs stay together at the end: aufgestanden bin, stehe ... auf.",
        },
      ],
    },
    {
      heading: "Hauptsatz zuerst oder Nebensatz zuerst?",
      blocks: [
        {
          type: "paragraph",
          text: "You can place the subordinate clause before or after the main clause. If the subordinate clause comes first, the main clause begins with its finite verb, followed by the subject: Weil ich müde bin, gehe ich schlafen. If the main clause comes first, it keeps normal order and the subordinate clause follows after a comma: Ich gehe schlafen, weil ich müde bin. This inversion rule applies to all six conjunctions: weil, dass, wenn, obwohl, bevor, and nachdem.",
        },
        {
          type: "table",
          caption: "Zwei Reihenfolgen",
          head: ["Nebensatz zuerst", "Hauptsatz zuerst"],
          rows: [
            ["Weil ich müde bin, gehe ich schlafen.", "Ich gehe schlafen, weil ich müde bin."],
            ["Wenn es regnet, bleiben wir zu Hause.", "Wir bleiben zu Hause, wenn es regnet."],
            ["Obwohl er krank ist, kommt er zur Arbeit.", "Er kommt zur Arbeit, obwohl er krank ist."],
            ["Bevor ich esse, wasche ich mir die Hände.", "Ich wasche mir die Hände, bevor ich esse."],
            ["Nachdem ich gegessen habe, spüle ich das Geschirr.", "Ich spüle das Geschirr, nachdem ich gegessen habe."],
            ["Dass er kommt, freut mich.", "Ich freue mich, dass er kommt."],
          ],
        },
        {
          type: "example",
          de: "Wenn wir genug Geld haben, machen wir eine große Reise.",
          en: "If we have enough money, we will take a big trip.",
        },
        {
          type: "example",
          de: "Wir machen eine große Reise, wenn wir genug Geld haben.",
          en: "We will take a big trip if we have enough money.",
        },
        {
          type: "tip",
          text: "Never keep normal subject-verb order directly after a fronted subordinate clause. Say Weil ich müde bin, gehe ich schlafen, not Weil ich müde bin, ich gehe schlafen. The comma signals the end of the subordinate clause, and the next word is the finite verb of the main clause.",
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
              "Ich bleibe zu Hause, weil ich bin müde.",
              "Ich bleibe zu Hause, weil ich müde bin.",
              "In a weil clause, the finite verb bin goes to the end.",
            ],
            [
              "Wenn ich habe Zeit, helfe ich dir.",
              "Wenn ich Zeit habe, helfe ich dir.",
              "In a wenn clause, the finite verb habe goes to the end after Zeit.",
            ],
            [
              "Obwohl es regnet, ich gehe spazieren.",
              "Obwohl es regnet, gehe ich spazieren.",
              "When a subordinate clause comes first, the main clause verb gehe comes immediately after the comma, before the subject ich.",
            ],
            [
              "Bevor ich gehe zur Arbeit, frühstücke ich.",
              "Bevor ich zur Arbeit gehe, frühstücke ich.",
              "In a bevor clause, the finite verb gehe goes to the end after zur Arbeit.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "weil", de: "weil", en: "because", part: "conjunction", audio: true },
    { id: "dass", de: "dass", en: "that", part: "conjunction", audio: true },
    { id: "wenn", de: "wenn", en: "if, when, whenever", part: "conjunction", audio: true },
    { id: "obwohl", de: "obwohl", en: "although", part: "conjunction", audio: true },
    { id: "bevor", de: "bevor", en: "before", part: "conjunction", audio: true },
    { id: "nachdem", de: "nachdem", en: "after", part: "conjunction", audio: true },
    { id: "der-nebensatz", de: "der Nebensatz", en: "the subordinate clause", part: "noun m.", plural: "die Nebensätze", audio: true },
    { id: "der-hauptsatz", de: "der Hauptsatz", en: "the main clause", part: "noun m.", plural: "die Hauptsätze", audio: true },
    { id: "die-bedingung", de: "die Bedingung", en: "the condition", part: "noun f.", plural: "die Bedingungen", audio: true },
    { id: "die-reihenfolge", de: "die Reihenfolge", en: "the order, the sequence", part: "noun f.", plural: "die Reihenfolgen", audio: true },
    { id: "fruehstuecken", de: "frühstücken", en: "to have breakfast", part: "verb", audio: true },
    { id: "aufstehen", de: "aufstehen", en: "to get up", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "nsv01",
      "Übung 1: Ein Grund mit weil",
      "Wählen Sie die richtige Konjunktion.",
      "Ich lerne Deutsch, ___ ich in Deutschland arbeiten möchte.",
      ["weil", "obwohl", "bevor"],
      0,
      "EN: The second clause gives a reason for learning German, so it needs weil. The finite modal möchte stands at the end after the infinitive arbeiten. obwohl would introduce a contrast, and bevor would describe a time order. DE: Der zweite Satz nennt einen Grund für das Deutschlernen, deshalb braucht er weil. Das finite Modalverb möchte steht am Ende nach dem Infinitiv arbeiten. obwohl würde einen Gegensatz einleiten, und bevor würde eine Zeitfolge beschreiben.",
    ),
    mc(
      "nsv02",
      "Übung 2: Ein Gegensatz mit obwohl",
      "Wählen Sie die richtige Konjunktion.",
      "___ es regnet, gehen wir trotzdem spazieren.",
      ["Obwohl", "Weil", "Dass"],
      0,
      "EN: The sentence contrasts rain with going for a walk anyway. trotzdem signals a contrast, so the conjunction is obwohl (although). The verb regnet stands at the end of the subordinate clause, and the main clause begins with gehen after the comma. DE: Der Satz stellt Regen und den Spaziergang trotzdem gegenüber. trotzdem zeigt einen Gegensatz, deshalb lautet die Konjunktion obwohl. Das Verb regnet steht am Ende des Nebensatzes, und der Hauptsatz beginnt nach dem Komma mit gehen.",
    ),
    mc(
      "nsv03",
      "Übung 3: Dass er morgen kommt",
      "Wählen Sie die richtige Wortstellung.",
      "Ich weiß, dass er morgen ___.",
      ["kommt", "kommt er", "kommen"],
      0,
      "EN: In a dass clause, the finite verb stands at the end. The subject er is third person singular, so the verb form is kommt: dass er morgen kommt. kommt er would be question order, and kommen does not agree with er. DE: In einem dass-Satz steht das finite Verb am Ende. Das Subjekt er ist dritte Person Singular, deshalb lautet die Verbform kommt: dass er morgen kommt. kommt er wäre die Frageordnung, und kommen passt nicht zu er.",
    ),
    mc(
      "nsv04",
      "Übung 4: Zuerst Kaffee, dann frühstücken",
      "Wählen Sie die richtige Konjunktion.",
      "___ ich frühstücke, trinke ich Kaffee.",
      ["Bevor", "Nachdem", "Weil"],
      0,
      "EN: Bevor means that the main clause action happens first: drinking coffee comes before having breakfast. The verb frühstücke stays at the end of the subordinate clause. Nachdem would mean breakfast happens first, and weil would give a reason that does not fit the logic. DE: Bevor bedeutet, dass die Handlung im Hauptsatz zuerst passiert: Das Kaffeetrinken kommt vor dem Frühstück. Das Verb frühstücke steht am Ende des Nebensatzes. Nachdem würde bedeuten, dass das Frühstück zuerst passiert, und weil würde einen Grund nennen, der hier nicht zur Logik passt.",
    ),
    mc(
      "nsv05",
      "Übung 5: Nachdem ich aufgestanden bin",
      "Wählen Sie die richtige Form.",
      "Nachdem ich aufgestanden ___, frühstücke ich.",
      ["bin", "habe", "war"],
      0,
      "EN: With nachdem, the earlier action is in the Perfekt when the main clause is in the present. aufstehen takes sein in the Perfekt, so the auxiliary is bin: Nachdem ich aufgestanden bin. The auxiliary stands at the very end of the subordinate clause. DE: Bei nachdem steht die frühere Handlung im Perfekt, wenn der Hauptsatz im Präsens steht. aufstehen bildet das Perfekt mit sein, deshalb lautet das Hilfsverb bin: Nachdem ich aufgestanden bin. Das Hilfsverb steht ganz am Ende des Nebensatzes.",
    ),
    fill1(
      "nsv06",
      "Übung 6: Zu Hause bleiben",
      "Ergänzen Sie die Konjunktion.",
      "Ich bleibe heute zu Hause, ___ ich krank bin.",
      "weil",
      "EN: The sentence gives a reason for staying home, so it needs weil. The finite verb bin stands at the end of the subordinate clause. DE: Der Satz nennt einen Grund für das Zuhausebleiben, deshalb braucht er weil. Das finite Verb bin steht am Ende des Nebensatzes.",
      "Konjunktion für einen Grund",
      "I am staying at home today because I am sick.",
    ),
    fill1(
      "nsv07",
      "Übung 7: Wenn ich Zeit habe",
      "Ergänzen Sie die Konjunktion am Satzanfang.",
      "___ ich Zeit habe, rufe ich dich an.",
      "Wenn",
      "EN: The sentence describes a condition: if I have time. The conjunction is wenn, and the finite verb habe stands at the end of the subordinate clause. Because the subordinate clause comes first, the main clause starts with rufe before ich. DE: Der Satz beschreibt eine Bedingung: wenn ich Zeit habe. Die Konjunktion ist wenn, und das finite Verb habe steht am Ende des Nebensatzes. Weil der Nebensatz zuerst kommt, beginnt der Hauptsatz mit rufe vor ich.",
      "Bedingung, am Satzanfang",
      "If I have time, I will call you.",
    ),
    fill1(
      "nsv08",
      "Übung 8: Trotz Krankheit zur Arbeit",
      "Ergänzen Sie die Konjunktion.",
      "Er geht heute zur Arbeit, ___ er krank ist.",
      "obwohl",
      "EN: Going to work despite being sick expresses a contrast, so the conjunction is obwohl (although). The finite verb ist stands at the end of the subordinate clause. DE: Trotz Krankheit zur Arbeit zu gehen drückt einen Gegensatz aus, deshalb lautet die Konjunktion obwohl. Das finite Verb ist steht am Ende des Nebensatzes.",
      "Konjunktion für einen Gegensatz",
      "He is going to work today although he is sick.",
    ),
    fill1(
      "nsv09",
      "Übung 9: Nach dem Frühstück",
      "Ergänzen Sie das Hilfsverb.",
      "Nachdem ich gefrühstückt ___, gehe ich zur Arbeit.",
      "habe",
      "EN: With nachdem, the earlier action is in the Perfekt when the main clause is in the present. frühstücken takes haben, so the auxiliary is habe. It stands at the end of the subordinate clause. DE: Bei nachdem steht die frühere Handlung im Perfekt, wenn der Hauptsatz im Präsens steht. frühstücken bildet das Perfekt mit haben, deshalb lautet das Hilfsverb habe. Es steht am Ende des Nebensatzes.",
      "haben, Perfekt, ich",
      "After I have had breakfast, I go to work.",
    ),
    wo(
      "nsv10",
      "Übung 10: Mein Bruder bleibt zu Hause",
      "Bauen Sie den Satz.",
      ["Mein", "Bruder", "bleibt", "zu", "Hause,", "weil", "er", "müde", "ist."],
      "EN: The main clause comes first: Mein Bruder bleibt zu Hause. The weil clause follows after the comma, and its finite verb ist stands at the end after müde. DE: Der Hauptsatz kommt zuerst: Mein Bruder bleibt zu Hause. Der weil-Satz folgt nach dem Komma, und sein finites Verb ist steht am Ende nach müde.",
      "My brother is staying at home because he is tired.",
    ),
    wo(
      "nsv11",
      "Übung 11: Wenn es regnet",
      "Bauen Sie den Satz.",
      ["Wenn", "es", "regnet,", "bleiben", "wir", "zu", "Hause."],
      "EN: The subordinate clause Wenn es regnet comes first, so the main clause begins with its verb bleiben, followed by the subject wir. The finite verb regnet stands at the end of the wenn clause. DE: Der Nebensatz Wenn es regnet kommt zuerst, deshalb beginnt der Hauptsatz mit dem Verb bleiben, gefolgt vom Subjekt wir. Das finite Verb regnet steht am Ende des wenn-Satzes.",
      "If it rains, we will stay at home.",
    ),
    {
      ...match(
        "nsv12",
        "Übung 12: Konjunktionen verbinden",
        "Verbinden Sie die Konjunktion mit ihrer englischen Funktion.",
        [
          ["weil", "because, gives a reason"],
          ["dass", "that, introduces a statement"],
          ["wenn", "if or whenever, gives a condition or repeated event"],
          ["obwohl", "although, introduces a contrast"],
          ["bevor", "before, the main clause action happens first"],
          ["nachdem", "after, the subordinate clause action happens first"],
        ],
      ),
      explain:
        "EN: All six conjunctions introduce subordinate clauses with the finite verb at the end. Weil gives a reason, dass reports a statement, wenn gives a condition or repeated event, obwohl introduces a contrast, and bevor and nachdem show the order of two actions. DE: Alle sechs Konjunktionen leiten Nebensätze mit dem finiten Verb am Ende ein. Weil nennt einen Grund, dass gibt eine Aussage wieder, wenn nennt eine Bedingung oder ein wiederholtes Ereignis, obwohl leitet einen Gegensatz ein, und bevor und nachdem zeigen die Reihenfolge zweier Handlungen.",
    },
    {
      ...cards(
        "nsv13",
        "Übung 13: Karteikarten",
        "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
        [
          { front: "Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.", back: "I am learning German because I want to work in Berlin (verb at the end)." },
          { front: "Wenn es regnet, bleiben wir zu Hause.", back: "If it rains, we stay at home (subordinate clause first, then the main clause verb)." },
          { front: "Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.", back: "After I have had breakfast, I go to work (earlier action in the nachdem clause with Perfekt)." },
          { front: "Bevor ich schlafen gehe, lese ich ein Buch.", back: "Before I go to sleep, I read a book (the main clause action happens first)." },
        ],
      ),
      explain:
        "EN: The cards show verb-final order in subordinate clauses and inversion in the main clause when the subordinate clause comes first. The nachdem example marks the earlier action with Perfekt, while the bevor example puts the later action in the subordinate clause. DE: Die Karten zeigen die Endstellung des Verbs im Nebensatz und die Inversion im Hauptsatz, wenn der Nebensatz zuerst kommt. Das nachdem-Beispiel markiert die frühere Handlung mit Perfekt, während das bevor-Beispiel die spätere Handlung in den Nebensatz stellt.",
    },
    listen(
      "nsv14",
      "Übung 14: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Nachdem ich aufgestanden bin, trinke ich Kaffee.",
      [
        "After I have gotten up, I drink coffee.",
        "Before I get up, I drink coffee.",
        "I drink coffee because I got up early.",
      ],
      0,
      "EN: Nachdem means after and marks the earlier action in the subordinate clause: first getting up, then drinking coffee. aufgestanden bin is Perfekt with sein, and the main clause begins with trinke after the comma. DE: Nachdem bedeutet after und markiert die frühere Handlung im Nebensatz: zuerst aufstehen, dann Kaffee trinken. aufgestanden bin ist Perfekt mit sein, und der Hauptsatz beginnt nach dem Komma mit trinke.",
    ),
    {
      ...write(
        "nsv15",
        "Übung 15: Mein Morgen",
        "Beschreiben Sie Ihren Morgen in fünf Sätzen. Benutzen Sie die Konjunktionen weil, wenn, bevor und nachdem mindestens einmal.",
        "Beschreiben Sie Ihren Morgen in fünf vollständigen Sätzen.",
        [
          "Fünf Sätze auf Deutsch.",
          "weil, wenn, bevor und nachdem benutzen.",
          "Das finite Verb steht am Ende in jedem Nebensatz.",
          "Richtige Inversion, wenn der Nebensatz zuerst steht.",
        ],
        "Ich stehe um sieben Uhr auf, weil ich früh zur Arbeit muss. Bevor ich zur Arbeit gehe, frühstücke ich. Nachdem ich gefrühstückt habe, packe ich meine Tasche. Wenn ich pünktlich fertig bin, gehe ich zu Fuß zur Haltestelle. Ich rufe meine Mutter an, obwohl ich morgens wenig Zeit habe.",
        "circa 55 Wörter",
      ),
      explain:
        "EN: The model text uses all four target conjunctions in complete subordinate clauses. The finite verbs stand at the end (muss, gehe, habe, bin, habe), and when a subordinate clause comes first, the main clause starts with its verb: Bevor ich zur Arbeit gehe, frühstücke ich. DE: Der Mustertext benutzt alle vier Zielkonjunktionen in vollständigen Nebensätzen. Die finiten Verben stehen am Ende (muss, gehe, habe, bin, habe), und wenn ein Nebensatz zuerst kommt, beginnt der Hauptsatz mit seinem Verb: Bevor ich zur Arbeit gehe, frühstücke ich.",
    },
    {
      ...write(
        "nsv16",
        "Übung 16: Eine Einladung absagen",
        "Schreiben Sie eine kurze Nachricht an eine Freundin in fünf Sätzen. Sie können am Samstag nicht kommen. Benutzen Sie die Konjunktionen weil, dass, obwohl und nachdem.",
        "Schreiben Sie eine Nachricht an eine Freundin und sagen Sie höflich ab.",
        [
          "Fünf Sätze auf Deutsch.",
          "Informelle Anrede mit du.",
          "weil, dass, obwohl und nachdem benutzen.",
          "Das finite Verb steht am Ende in jedem Nebensatz.",
        ],
        "Hallo Lea, es tut mir leid, dass ich am Samstag nicht kommen kann. Ich habe an dem Tag einen Arzttermin, weil mein Rücken wieder weh tut. Obwohl ich dich gern sehen würde, muss ich absagen. Nachdem ich beim Arzt gewesen bin, schreibe ich dir wieder. Ich hoffe, dass wir bald einen neuen Termin finden.",
        "circa 60 Wörter",
      ),
      explain:
        "EN: The message stays informal with Hallo Lea, dich, dir, and wir. Each subordinate clause has its finite verb at the end: dass ich ... kommen kann, weil mein Rücken ... weh tut, obwohl ich dich ... sehen würde, nachdem ich beim Arzt gewesen bin, dass wir ... finden. The fronted obwohl and nachdem clauses cause inversion in the main clause: muss ich absagen, schreibe ich dir wieder. DE: Die Nachricht bleibt informell mit Hallo Lea, dich, dir und wir. Jeder Nebensatz hat sein finites Verb am Ende: dass ich ... kommen kann, weil mein Rücken ... weh tut, obwohl ich dich ... sehen würde, nachdem ich beim Arzt gewesen bin, dass wir ... finden. Die vorangestellten obwohl- und nachdem-Sätze bewirken die Inversion im Hauptsatz: muss ich absagen, schreibe ich dir wieder.",
    },
  ],
};
