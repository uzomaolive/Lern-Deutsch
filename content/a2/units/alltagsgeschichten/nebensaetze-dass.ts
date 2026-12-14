import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const nebensaetzeDass: Lesson = {
  id: "nebensaetze-dass",
  title: "Sätze mit dass",
  summary:
    "Build that-clauses with dass, keep the conjugated verb at the end, and avoid confusing dass with das.",
  status: "ready",
  sections: [
    {
      heading: "Die Regel: das Verb am Ende",
      blocks: [
        {
          type: "paragraph",
          text: "A dass clause is a subordinate clause. It reports a thought, an opinion, or a fact, and the conjugated verb moves to the end. Ich weiß, dass er in Berlin wohnt. The main clause keeps normal word order; only the dass clause changes.",
        },
        {
          type: "table",
          caption: "Hauptsatz + dass-Satz",
          head: ["Hauptsatz", "dass", "Verb am Ende"],
          rows: [
            ["Ich weiß,", "dass", "er in Berlin wohnt."],
            ["Sie sagt,", "dass", "sie morgen kommt."],
            ["Wir finden,", "dass", "der Kurs gut ist."],
            ["Ich hoffe,", "dass", "du Zeit hast."],
          ],
        },
      ],
    },
    {
      heading: "Typische Ausdrücke",
      blocks: [
        {
          type: "table",
          caption: "Meinung und Hoffnung",
          head: ["Ausdruck", "Beispiel"],
          rows: [
            ["Ich finde, dass ...", "Ich finde, dass wir mehr üben müssen."],
            ["Ich glaube, dass ...", "Ich glaube, dass er Recht hat."],
            ["Ich weiß, dass ...", "Ich weiß, dass der Termin am Montag ist."],
            ["Es ist wichtig, dass ...", "Es ist wichtig, dass du pünktlich bist."],
            ["Ich hoffe, dass ...", "Ich hoffe, dass es morgen nicht regnet."],
          ],
        },
      ],
    },
    {
      heading: "dass am Anfang",
      blocks: [
        {
          type: "paragraph",
          text: "A dass clause can come first. Then the main clause starts with its conjugated verb: Dass er in Berlin wohnt, weiß ich. This is common in formal writing and in exam answers.",
        },
        {
          type: "example",
          de: "Dass der Kurs schwer ist, finde ich nicht.",
          en: "I do not find the course difficult.",
        },
        {
          type: "example",
          de: "Dass sie kommt, freut mich sehr.",
          en: "That she is coming makes me very happy.",
        },
      ],
    },
    {
      heading: "dass oder das?",
      blocks: [
        {
          type: "table",
          caption: "Der Unterschied",
          head: ["Wort", "Funktion", "Beispiel"],
          rows: [
            ["dass", "conjunction, introduces a clause", "Ich weiß, dass er kommt."],
            ["das", "article or pronoun", "Das Buch, das ich lese, ist gut."],
          ],
        },
        {
          type: "tip",
          text: "If you can replace the word with the English that and a full clause follows, use dass. If it points to a noun, use das.",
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
            ["Ich weiß, dass er wohnt in Berlin.", "Ich weiß, dass er in Berlin wohnt.", "The verb goes to the end."],
            ["Ich weiß, das er kommt.", "Ich weiß, dass er kommt.", "A clause needs dass."],
            ["Dass er kommt, ich freue mich.", "Dass er kommt, freue ich mich.", "The main clause starts with the verb."],
            ["Ich finde dass es gut ist.", "Ich finde, dass es gut ist.", "Use a comma before dass."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "dass", de: "dass", en: "that (conjunction)", part: "conjunction", audio: true },
    { id: "das", de: "das", en: "the (neuter), that (pronoun)", part: "article / pronoun", audio: true },
    { id: "finden", de: "finden", en: "to find, to think", part: "verb", audio: true },
    { id: "glauben", de: "glauben", en: "to believe", part: "verb", audio: true },
    { id: "wissen", de: "wissen", en: "to know", part: "verb", audio: true },
    { id: "hoffen", de: "hoffen", en: "to hope", part: "verb", audio: true },
    { id: "wichtig", de: "wichtig", en: "important", part: "adjective", audio: true },
    { id: "die-meinung", de: "die Meinung", en: "the opinion", part: "noun f.", plural: "die Meinungen", audio: true },
    { id: "der-grund", de: "der Grund", en: "the reason", part: "noun m.", plural: "die Gründe", audio: true },
    { id: "puenktlich", de: "pünktlich", en: "on time", part: "adjective", audio: true },
  ],
  exercises: [
    mc("ds01", "Übung 1: Die Wortstellung", "Welcher Satz ist richtig?", "Ich weiß, ...", ["dass er wohnt in Berlin.", "dass er in Berlin wohnt.", "dass wohnt er in Berlin."], 1, "In a dass clause the conjugated verb goes to the end."),
    mc("ds02", "Übung 2: dass oder das?", "Welches Wort passt?", "Ich weiß, ___ er kommt.", ["das", "dass", "denn"], 1, "The clause needs the conjunction dass."),
    fill1("ds03", "Übung 3: Das Verb am Ende", "Ergänzen Sie das Verb.", "Sie sagt, dass sie morgen ___.", "kommt", "kommen goes to the end in the dass clause.", "kommen, sie", "She says that she is coming tomorrow."),
    fill1("ds04", "Übung 4: Das Verb am Ende", "Ergänzen Sie das Verb.", "Wir finden, dass der Kurs gut ___.", "ist", "sein goes to the end in the dass clause.", "sein, er", "We think the course is good."),
    wo("ds05", "Übung 5: Der Satz", "Bauen Sie den Satz.", ["Ich", "hoffe,", "dass", "du", "Zeit", "hast."], "dass sends hast to the end.", "I hope that you have time."),
    wo("ds06", "Übung 6: dass am Anfang", "Bauen Sie den Satz.", ["Dass", "er", "kommt,", "freut", "mich."], "After a fronted dass clause, the main verb comes first.", "That he is coming makes me happy."),
    match("ds07", "Übung 7: Ausdrücke", "Verbinden Sie den Ausdruck mit der Bedeutung.", [["Ich finde, dass ...", "I think that ..."], ["Ich glaube, dass ...", "I believe that ..."], ["Ich hoffe, dass ...", "I hope that ..."], ["Es ist wichtig, dass ...", "It is important that ..."]]),
    listen("ds08", "Übung 8: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Ich glaube, dass er Recht hat.", ["I believe he is right.", "I know he is wrong.", "I hope he comes."], 0, "glauben = to believe; Recht haben = to be right."),
    cards("ds09", "Übung 9: Sätze lernen", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Ich weiß, dass er kommt.", back: "I know that he is coming." }, { front: "Ich finde, dass es gut ist.", back: "I think it is good." }, { front: "Ich hoffe, dass du Zeit hast.", back: "I hope you have time." }]),
  ],
};
