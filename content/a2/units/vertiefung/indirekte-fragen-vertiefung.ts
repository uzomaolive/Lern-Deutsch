import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const indirekteFragenVertiefung: Lesson = {
  id: "indirekte-fragen-vertiefung",
  title: "Indirekte Fragen: Wortstellung",
  summary:
    "Practice indirect W-questions and ob clauses, polite question frames, verb-final word order, and reported questions.",
  status: "ready",
  sections: [
    {
      heading: "Direkte und indirekte Fragen",
      blocks: [
        {
          type: "paragraph",
          text: "A direct question stands alone: Wo wohnst du? Kommst du morgen? An indirect question is placed inside another sentence, often to sound polite or to report what someone asked. The question becomes a subordinate clause, so the finite verb moves to the end. A W-question keeps its question word: Wo wohnst du? becomes Kannst du mir sagen, wo du wohnst? A yes or no question uses ob: Kommst du morgen? becomes Ich möchte wissen, ob du morgen kommst.",
        },
        {
          type: "table",
          caption: "Direkt und indirekt",
          head: ["Direkte Frage", "Indirekte Frage"],
          rows: [
            ["Wo wohnst du?", "Kannst du mir sagen, wo du wohnst?"],
            ["Wie heißt du?", "Darf ich fragen, wie du heißt?"],
            ["Kommst du morgen?", "Ich möchte wissen, ob du morgen kommst."],
            ["Hast du Zeit?", "Kannst du mir sagen, ob du Zeit hast?"],
          ],
        },
        {
          type: "example",
          de: "Ich möchte wissen, ob der Kurs heute stattfindet.",
          en: "I would like to know whether the course takes place today.",
        },
        {
          type: "example",
          de: "Könnten Sie mir sagen, wo die Toilette ist?",
          en: "Could you tell me where the toilet is?",
        },
        {
          type: "tip",
          text: "Put a comma between the main clause and the indirect question. The finite verb of the indirect question goes at the very end: wo du wohnst, ob du Zeit hast, wann der Kurs beginnt. Do not keep the verb in second position inside the indirect question.",
        },
      ],
    },
    {
      heading: "W-Fragen indirekt",
      blocks: [
        {
          type: "paragraph",
          text: "In an indirect W-question, the question word stays at the beginning of the subordinate clause. After it comes the subject, then the rest of the clause, and the finite verb stands at the end. If there is a modal verb, the finite modal is last and the infinitive comes just before it: ..., wann du ankommen kannst. The W-word does not change when the question becomes indirect.",
        },
        {
          type: "table",
          caption: "W-Wörter in indirekten Fragen",
          head: ["Fragewort", "Direkte Frage", "Indirekte Frage"],
          rows: [
            ["wer", "Wer ist das?", "Ich weiß nicht, wer das ist."],
            ["was", "Was machst du?", "Kannst du mir sagen, was du machst?"],
            ["wo", "Wo ist der Bahnhof?", "Wissen Sie, wo der Bahnhof ist?"],
            ["wann", "Wann beginnt der Kurs?", "Kannst du mir sagen, wann der Kurs beginnt?"],
            ["wie", "Wie funktioniert das?", "Ich verstehe nicht, wie das funktioniert."],
            ["warum", "Warum lernst du Deutsch?", "Ich frage mich, warum du Deutsch lernst."],
            ["woher", "Woher kommst du?", "Darf ich fragen, woher du kommst?"],
            ["wohin", "Wohin fährst du?", "Ich möchte wissen, wohin du fährst."],
          ],
        },
        {
          type: "example",
          de: "Kannst du mir sagen, wann der Zug abfährt?",
          en: "Can you tell me when the train departs?",
        },
        {
          type: "example",
          de: "Ich weiß nicht, wem dieses Buch gehört.",
          en: "I do not know whose book this is.",
        },
        {
          type: "tip",
          text: "Do not change the order inside the indirect question to look like a direct question. Kannst du mir sagen, wo ist der Bahnhof is wrong. The indirect clause needs the verb at the end: Kannst du mir sagen, wo der Bahnhof ist?",
        },
      ],
    },
    {
      heading: "Ja-Nein-Fragen mit ob",
      blocks: [
        {
          type: "paragraph",
          text: "A direct yes or no question has no question word: Kommst du? Hat das Geschäft offen? In an indirect question, German adds ob (whether, if) and moves the finite verb to the end. The subject comes right after ob. Do not confuse ob with wenn. Wenn introduces a condition or a repeated time (if, whenever), while ob introduces an indirect yes or no question: Ich weiß nicht, ob er kommt (I do not know whether he is coming).",
        },
        {
          type: "table",
          caption: "Ja-Nein-Fragen indirekt",
          head: ["Direkte Frage", "Indirekte Frage mit ob"],
          rows: [
            ["Kommst du aus Spanien?", "Kannst du mir sagen, ob du aus Spanien kommst?"],
            ["Hat das Museum geöffnet?", "Weißt du, ob das Museum geöffnet hat?"],
            ["Gibt es hier eine Apotheke?", "Wissen Sie, ob es hier eine Apotheke gibt?"],
            ["Bist du müde?", "Ich frage mich, ob du müde bist."],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, wissen Sie, ob dieser Bus zum Bahnhof fährt?",
          en: "Excuse me, do you know whether this bus goes to the train station?",
        },
        {
          type: "example",
          de: "Ich bin nicht sicher, ob wir genug Zeit haben.",
          en: "I am not sure whether we have enough time.",
        },
        {
          type: "tip",
          text: "Remember the pair ob and verb at the end. The subject follows ob immediately: ob du kommst, ob er Zeit hat, ob es eine Apotheke gibt. If there is a modal verb, the modal is at the very end: ob ich das Formular unterschreiben muss.",
        },
      ],
    },
    {
      heading: "Höfliche Rahmen und Wortstellung",
      blocks: [
        {
          type: "paragraph",
          text: "Polite frames make an indirect question sound natural. In a polite question, the main clause often starts with a helping verb: Könnten Sie mir sagen, ...? Darf ich fragen, ...? Würden Sie mir sagen, ...? In informal speech use Weißt du, ...? or Kannst du mir sagen, ...? In a statement use Ich möchte wissen, ... or Ich bin nicht sicher, .... If the indirect question comes first, the main clause verb comes immediately after the comma: Ob er kommt, weiß ich nicht. In reported questions, change the pronouns to fit the situation: Sie fragte mich, ob ich Zeit habe.",
        },
        {
          type: "table",
          caption: "Nützliche Rahmen für indirekte Fragen",
          head: ["Rahmen", "Beispiel"],
          rows: [
            ["Könnten Sie mir sagen, ...?", "Könnten Sie mir sagen, wo die Haltestelle ist?"],
            ["Darf ich fragen, ...?", "Darf ich fragen, wann der Kurs beginnt?"],
            ["Weißt du, ...?", "Weißt du, ob der Supermarkt heute geöffnet ist?"],
            ["Ich möchte wissen, ...", "Ich möchte wissen, womit du fährst."],
            ["Er hat gefragt, ...", "Er hat gefragt, ob wir mitkommen."],
            ["Nebensatz zuerst", "Wann der Kurs beginnt, weiß ich nicht."],
          ],
        },
        {
          type: "example",
          de: "Könnten Sie mir sagen, wie ich zum Hauptbahnhof komme?",
          en: "Could you tell me how I get to the main station?",
        },
        {
          type: "example",
          de: "Ob das stimmt, weiß ich leider nicht.",
          en: "Unfortunately, I do not know whether that is true.",
        },
        {
          type: "tip",
          text: "Check two things before you finish: the register in the main clause and the verb position in the subordinate clause. Formal Sie goes with Könnten Sie mir sagen, and informal du goes with Kannst du mir sagen. In both cases the subordinate clause ends with its finite verb.",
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
              "Kannst du mir sagen, wo ist der Bahnhof?",
              "Kannst du mir sagen, wo der Bahnhof ist?",
              "An indirect question is a subordinate clause, so the finite verb ist goes to the end.",
            ],
            [
              "Ich möchte wissen, ob du kommst morgen.",
              "Ich möchte wissen, ob du morgen kommst.",
              "The finite verb kommt stands at the end of the ob clause, after morgen.",
            ],
            [
              "Ich frage, wann hast du Zeit.",
              "Ich frage, wann du Zeit hast.",
              "The W-word introduces a subordinate clause with the verb at the end: wann du Zeit hast.",
            ],
            [
              "Entschuldigung, wissen Sie, ob ist der Laden geöffnet?",
              "Entschuldigung, wissen Sie, ob der Laden geöffnet ist?",
              "After ob, the subject der Laden comes next and the finite verb ist stands at the end.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-frage", de: "die Frage", en: "the question", part: "noun f.", plural: "die Fragen", audio: true },
    { id: "die-antwort", de: "die Antwort", en: "the answer", part: "noun f.", plural: "die Antworten", audio: true },
    { id: "die-information", de: "die Information", en: "the information", part: "noun f.", plural: "die Informationen", audio: true },
    { id: "die-auskunft", de: "die Auskunft", en: "the information, the inquiry desk", part: "noun f.", plural: "die Auskünfte", audio: true },
    { id: "der-bahnhof", de: "der Bahnhof", en: "the train station", part: "noun m.", plural: "die Bahnhöfe", audio: true },
    { id: "die-adresse", de: "die Adresse", en: "the address", part: "noun f.", plural: "die Adressen", audio: true },
    { id: "ob", de: "ob", en: "whether, if", part: "conjunction", audio: true },
    { id: "woher", de: "woher", en: "where from", part: "adverb", audio: true },
    { id: "wohin", de: "wohin", en: "where to", part: "adverb", audio: true },
    { id: "warum", de: "warum", en: "why", part: "adverb", audio: true },
    { id: "wissen", de: "wissen", en: "to know", part: "verb", audio: true },
    { id: "fragen", de: "fragen", en: "to ask", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "ifv01",
      "Übung 1: Wo ist der Bahnhof?",
      "Wählen Sie das richtige Fragewort.",
      "Könnten Sie mir sagen, ___ der Bahnhof ist?",
      ["wo", "was", "wer"],
      0,
      "EN: The indirect question asks about a place, so the W-word is wo. It stays at the start of the subordinate clause, and the finite verb ist moves to the end: wo der Bahnhof ist. was would ask about a thing, and wer about a person. DE: Die indirekte Frage fragt nach einem Ort, deshalb lautet das Fragewort wo. Es bleibt am Anfang des Nebensatzes, und das finite Verb ist steht am Ende: wo der Bahnhof ist. was würde nach einer Sache fragen, und wer nach einer Person.",
    ),
    mc(
      "ifv02",
      "Übung 2: Ob du Zeit hast",
      "Wählen Sie die richtige Konjunktion.",
      "Ich möchte wissen, ___ du am Samstag Zeit hast.",
      ["ob", "wenn", "dass"],
      0,
      "EN: The sentence reports an indirect yes or no question, so it needs ob (whether): Ich möchte wissen, ob du am Samstag Zeit hast. wenn introduces a condition or a repeated time, and dass introduces a statement, not a question. DE: Der Satz gibt eine indirekte Ja-Nein-Frage wieder, deshalb braucht er ob: Ich möchte wissen, ob du am Samstag Zeit hast. wenn leitet eine Bedingung oder einen wiederholten Zeitpunkt ein, und dass leitet eine Aussage ein, keine Frage.",
    ),
    mc(
      "ifv03",
      "Übung 3: Wann beginnt der Kurs?",
      "Wählen Sie die richtige Wortstellung.",
      "Weißt du, wann ___?",
      ["der Kurs beginnt", "beginnt der Kurs", "der Kurs beginnt ist"],
      0,
      "EN: After the W-word wann, the subject der Kurs comes next and the finite verb beginnt stands at the end of the subordinate clause: wann der Kurs beginnt. The order beginnt der Kurs is the direct question order and does not belong in an indirect question. DE: Nach dem Fragewort wann folgt das Subjekt der Kurs, und das finite Verb beginnt steht am Ende des Nebensatzes: wann der Kurs beginnt. Die Reihenfolge beginnt der Kurs ist die direkte Frageordnung und gehört nicht in eine indirekte Frage.",
    ),
    mc(
      "ifv04",
      "Übung 4: Eine reported question",
      "Wählen Sie die richtige Konjunktion.",
      "Ich habe gefragt, ___ ich das Formular unterschreiben muss.",
      ["ob", "was", "wo"],
      0,
      "EN: The reported question is a yes or no question, so it uses ob. The modal verb muss stands at the end of the subordinate clause after the infinitive unterschreiben: ob ich das Formular unterschreiben muss. DE: Die wiedergegebene Frage ist eine Ja-Nein-Frage, deshalb benutzt sie ob. Das Modalverb muss steht am Ende des Nebensatzes nach dem Infinitiv unterschreiben: ob ich das Formular unterschreiben muss.",
    ),
    mc(
      "ifv05",
      "Übung 5: Woher kommst du?",
      "Wählen Sie die richtige Wortstellung.",
      "Kannst du mir sagen, ___?",
      ["woher du kommst", "woher kommst du", "woher du kommst bist"],
      0,
      "EN: In an indirect W-question, the W-word woher stays first, then the subject du, and the finite verb kommst goes to the end: woher du kommst. The direct question order woher kommst du is wrong here, and an extra bist is unnecessary. DE: In einer indirekten W-Frage bleibt das Fragewort woher am Anfang, danach folgt das Subjekt du, und das finite Verb kommst steht am Ende: woher du kommst. Die direkte Frageordnung woher kommst du ist hier falsch, und ein zusätzliches bist ist überflüssig.",
    ),
    fill1(
      "ifv06",
      "Übung 6: Ich weiß nicht",
      "Ergänzen Sie die Konjunktion.",
      "Ich weiß nicht, ___ er heute kommt.",
      "ob",
      "EN: The sentence is an indirect yes or no question, so it needs ob: Ich weiß nicht, ob er heute kommt. The finite verb kommt stands at the end of the subordinate clause. DE: Der Satz ist eine indirekte Ja-Nein-Frage, deshalb braucht er ob: Ich weiß nicht, ob er heute kommt. Das finite Verb kommt steht am Ende des Nebensatzes.",
      "Konjunktion für Ja-Nein-Fragen",
      "I do not know whether he is coming today.",
    ),
    fill1(
      "ifv07",
      "Übung 7: Wann beginnt der Film?",
      "Ergänzen Sie das Verb in der richtigen Form.",
      "Kannst du mir sagen, wann der Film ___?",
      "beginnt",
      "EN: After the W-word wann, the clause is subordinate, so the finite verb beginnt moves to the end. The subject is der Film (third person singular), so the verb form is beginnt. DE: Nach dem Fragewort wann ist der Satz ein Nebensatz, deshalb steht das finite Verb beginnt am Ende. Das Subjekt ist der Film (dritte Person Singular), also lautet die Verbform beginnt.",
      "beginnen, dritte Person Singular",
      "Can you tell me when the film starts?",
    ),
    fill1(
      "ifv08",
      "Übung 8: Wo wohnen Sie?",
      "Ergänzen Sie das Fragewort.",
      "Darf ich fragen, ___ Sie wohnen?",
      "wo",
      "EN: The question asks about a place, so the W-word is wo: Darf ich fragen, wo Sie wohnen? The finite verb wohnen stands at the end of the indirect question. DE: Die Frage fragt nach einem Ort, deshalb lautet das Fragewort wo: Darf ich fragen, wo Sie wohnen? Das finite Verb wohnen steht am Ende der indirekten Frage.",
      "Fragewort für den Ort",
      "May I ask where you live?",
    ),
    fill1(
      "ifv09",
      "Übung 9: Sie hat gefragt",
      "Ergänzen Sie die Konjunktion.",
      "Sie hat gefragt, ___ ich ihr helfen kann.",
      "ob",
      "EN: The reported question is a yes or no question, so it takes ob. The subordinate clause ends with the infinitive helfen and the finite modal kann: ob ich ihr helfen kann. DE: Die wiedergegebene Frage ist eine Ja-Nein-Frage, deshalb braucht sie ob. Der Nebensatz endet mit dem Infinitiv helfen und dem finiten Modalverb kann: ob ich ihr helfen kann.",
      "Konjunktion für eine indirekte Ja-Nein-Frage",
      "She asked whether I can help her.",
    ),
    wo(
      "ifv10",
      "Übung 10: Wo ist die Haltestelle?",
      "Bauen Sie die Frage.",
      ["Kannst", "du", "mir", "sagen,", "wo", "die", "Haltestelle", "ist?"],
      "EN: The main clause is a direct yes or no question with Kannst at the start. The indirect question is a subordinate clause: after wo comes the subject die Haltestelle, and the finite verb ist stands at the end. DE: Der Hauptsatz ist eine direkte Ja-Nein-Frage mit Kannst am Anfang. Die indirekte Frage ist ein Nebensatz: Nach wo folgt das Subjekt die Haltestelle, und das finite Verb ist steht am Ende.",
      "Can you tell me where the stop is?",
    ),
    wo(
      "ifv11",
      "Übung 11: Ob der Laden geöffnet ist",
      "Bauen Sie den Satz.",
      ["Ich", "möchte", "wissen,", "ob", "der", "Laden", "heute", "geöffnet", "ist."],
      "EN: The main clause is Ich möchte wissen, followed by the ob clause. In the subordinate clause, ob comes first, then the subject der Laden, the time expression heute, the participle geöffnet, and finally the finite verb ist. DE: Der Hauptsatz ist Ich möchte wissen, danach folgt der ob-Satz. Im Nebensatz steht zuerst ob, dann das Subjekt der Laden, die Zeitangabe heute, das Partizip geöffnet und am Ende das finite Verb ist.",
      "I would like to know whether the shop is open today.",
    ),
    {
      ...match(
        "ifv12",
        "Übung 12: Direkt und indirekt verbinden",
        "Verbinden Sie die direkte Frage mit der passenden indirekten Frage.",
        [
          ["Wo wohnst du?", "Kannst du mir sagen, wo du wohnst?"],
          ["Hast du Zeit?", "Ich möchte wissen, ob du Zeit hast."],
          ["Wie heißt du?", "Darf ich fragen, wie du heißt?"],
          ["Wann beginnt der Kurs?", "Weißt du, wann der Kurs beginnt?"],
          ["Woher kommst du?", "Ich habe gefragt, woher du kommst."],
          ["Warum lernst du Deutsch?", "Er möchte wissen, warum du Deutsch lernst."],
        ],
      ),
      explain:
        "EN: W-questions keep their question word and move the finite verb to the end. The yes or no question Hast du Zeit becomes an ob clause with the verb hast at the end. DE: W-Fragen behalten ihr Fragewort und stellen das finite Verb ans Ende. Die Ja-Nein-Frage Hast du Zeit wird zum ob-Satz mit dem Verb hast am Ende.",
    },
    {
      ...cards(
        "ifv13",
        "Übung 13: Karteikarten",
        "Sagen Sie die Sätze laut, dann drehen Sie die Karte um.",
        [
          { front: "Wo wohnst du?", back: "Direct question: the verb wohnst is in position two." },
          { front: "Kannst du mir sagen, wo du wohnst?", back: "Indirect question: W-word first, verb wohnst at the end." },
          { front: "Hast du Zeit?", back: "Direct yes or no question: the verb hast is first." },
          { front: "Ich möchte wissen, ob du Zeit hast.", back: "Indirect yes or no question: ob plus verb hast at the end." },
        ],
      ),
      explain:
        "EN: The cards contrast direct question order with indirect question order. In indirect questions the finite verb moves to the end, and yes or no questions need ob. DE: Die Karten stellen die direkte Frageordnung der indirekten Frageordnung gegenüber. In indirekten Fragen steht das finite Verb am Ende, und Ja-Nein-Fragen brauchen ob.",
    },
    listen(
      "ifv14",
      "Übung 14: Hören",
      "Hören Sie die Frage und wählen Sie die richtige Bedeutung.",
      "Entschuldigung, könnten Sie mir sagen, wo der nächste Bahnhof ist?",
      [
        "Excuse me, could you tell me where the nearest train station is?",
        "Excuse me, could you tell me whether the train station is open?",
        "Excuse me, do you know when the next train leaves?",
      ],
      0,
      "EN: The polite frame könnten Sie mir sagen introduces an indirect W-question with wo (where). Der nächste Bahnhof means the nearest train station, and the finite verb ist stands at the end. DE: Der höfliche Rahmen könnten Sie mir sagen leitet eine indirekte W-Frage mit wo (wo) ein. Der nächste Bahnhof bedeutet the nearest train station, und das finite Verb ist steht am Ende.",
    ),
    {
      ...write(
        "ifv15",
        "Übung 15: Höfliche Fragen",
        "Schreiben Sie fünf indirekte Fragen für ein Geschäft oder eine Stadt. Schreiben Sie drei formelle Fragen mit Könnten Sie mir sagen, ...? und zwei informelle Fragen mit Kannst du mir sagen, ...?.",
        "Formulieren Sie fünf höfliche indirekte Fragen.",
        [
          "Fünf indirekte Fragen auf Deutsch.",
          "Drei formelle Fragen mit Könnten Sie mir sagen, ...?",
          "Zwei informelle Fragen mit Kannst du mir sagen, ...?",
          "Das finite Verb steht am Ende jedes Nebensatzes.",
        ],
        "Könnten Sie mir sagen, wo die nächste Apotheke ist? Könnten Sie mir sagen, wann das Geschäft schließt? Könnten Sie mir sagen, ob es hier einen Supermarkt gibt? Kannst du mir sagen, wie der Laden heißt? Kannst du mir sagen, ob das Café heute geöffnet ist?",
        "circa 45 Wörter",
      ),
      explain:
        "EN: The model keeps the formal questions with Könnten Sie mir sagen consistent and uses Kannst du mir sagen for the informal questions. Each subordinate clause ends with its finite verb: ist, schließt, gibt, heißt, ist. Questions about things use W-words, and yes or no questions use ob. DE: Der Mustertext bleibt bei den formellen Fragen mit Könnten Sie mir sagen konsistent und benutzt Kannst du mir sagen für die informellen Fragen. Jeder Nebensatz endet mit seinem finiten Verb: ist, schließt, gibt, heißt, ist. Fragen nach Sachen benutzen W-Wörter, und Ja-Nein-Fragen benutzen ob.",
    },
    {
      ...write(
        "ifv16",
        "Übung 16: Eine Nachricht mit Fragen",
        "Schreiben Sie eine kurze Nachricht an eine Freundin in fünf Sätzen. Fragen Sie höflich nach einem Treffen, nach dem Weg und nach der Uhrzeit. Benutzen Sie mindestens drei indirekte Fragen mit ob, wann und wo.",
        "Schreiben Sie eine Nachricht an eine Freundin in fünf Sätzen.",
        [
          "Fünf Sätze auf Deutsch.",
          "Informelle Anrede mit du.",
          "Mindestens drei indirekte Fragen mit ob, wann und wo.",
          "Das finite Verb steht am Ende jedes Nebensatzes.",
        ],
        "Hallo Nina, ich möchte wissen, ob du am Samstag Zeit hast. Kannst du mir sagen, wann du ankommst? Weißt du, wo wir uns am besten treffen? Ich frage mich, ob das Café am Marktplatz geöffnet ist. Schreib mir bitte bald, ob der Samstag für dich passt!",
        "circa 50 Wörter",
      ),
      explain:
        "EN: The message stays informal with Hallo Nina, du, mir, and dich. It contains indirect questions with ob (ob du Zeit hast, ob das Café geöffnet ist, ob der Samstag für dich passt), wann (wann du ankommst), and wo (wo wir uns treffen). Every finite verb stands at the end of its subordinate clause. DE: Die Nachricht bleibt informell mit Hallo Nina, du, mir und dich. Sie enthält indirekte Fragen mit ob (ob du Zeit hast, ob das Café geöffnet ist, ob der Samstag für dich passt), wann (wann du ankommst) und wo (wo wir uns treffen). Jedes finite Verb steht am Ende seines Nebensatzes.",
    },
  ],
};
