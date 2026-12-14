import type { Lesson } from "../../../schema";
import { cards, fill1, listen, mc, wo } from "../lesson-helpers";

export const ausspracheUndConnectedSpeech: Lesson = {
  id: "aussprache-und-connected-speech",
  title: "Aussprache und fließendes Sprechen",
  summary:
    "German pronunciation for A2: word stress, long and short vowels, umlauts, the ich and ach sounds, final devoicing, sentence melody, and speaking in fluent chunks.",
  status: "ready",
  sections: [
    {
      heading: "Wortbetonung und Vokallänge",
      blocks: [
        {
          type: "paragraph",
          text: "German words have a clear stress. In simple words the stress is usually on the first syllable: ARbeiten, WOHnung, LERNen. In verbs with unstressed prefixes such as be-, ge-, ent-, er-, ver-, and zer-, the stress moves to the stem: verSTEhen, beZAHLen, entSCHULdigen. In compound nouns the first part is stressed: BAHNhof, HAUSaufgabe, KÜHLschrank.",
        },
        {
          type: "table",
          caption: "Wortbetonung",
          head: ["Wort", "Betonung", "Tipp"],
          rows: [
            ["arbeiten", "AR-bei-ten", "Stress on the first syllable"],
            ["wohnen", "WOH-nen", "Stress on the first syllable"],
            ["verstehen", "ver-STE-hen", "The prefix ver- is unstressed"],
            ["bezahlen", "be-ZAH-len", "The prefix be- is unstressed"],
            ["der Bahnhof", "BAHN-hof", "Compound nouns stress the first part"],
            ["die Hausaufgabe", "HAUS-auf-ga-be", "Compound noun, stress on the first part"],
          ],
        },
        {
          type: "paragraph",
          text: "Vowels in German can be long or short, and the length changes the sound or even the meaning. A long vowel is often written with two letters (aa, ee, oo) or with ie: der Tee, das Boot, die Liebe. A short vowel often stands before two consonants: die Stadt, der Mann, die Suppe.",
        },
        {
          type: "table",
          caption: "Lange und kurze Vokale",
          head: ["Wort", "Vokallänge", "Schreibweise"],
          rows: [
            ["der Tee", "lang", "ee"],
            ["das Boot", "lang", "oo"],
            ["die Liebe", "lang", "ie"],
            ["der Tag", "lang", "single consonant after the vowel"],
            ["die Stadt", "kurz", "double consonant tt"],
            ["der Mann", "kurz", "double consonant nn"],
            ["die Suppe", "kurz", "double consonant pp"],
          ],
        },
        {
          type: "example",
          de: "Ich arbeite in einer kleinen Wohnung.",
          en: "I work in a small apartment.",
        },
        {
          type: "example",
          de: "Der Tee ist heiß und die Suppe ist kalt.",
          en: "The tea is hot and the soup is cold.",
        },
        {
          type: "tip",
          text: "When you learn a new word, say it out loud and mark the stressed syllable. Listen for long and short vowels: Stadt has a short a, and Staat has a long a.",
        },
      ],
    },
    {
      heading: "Umlaute und die Laute ich und ach",
      blocks: [
        {
          type: "paragraph",
          text: "German has three umlauts: ä, ö, and ü. They change the vowel sound, and often they also mark a plural or a comparative: der Apfel, die Äpfel; die Mutter, die Mütter; das Buch, die Bücher; alt, älter. Say ä like the e in bed, ö like the e in bed with rounded lips, and ü like the ee in see with rounded lips.",
        },
        {
          type: "table",
          caption: "Umlaute",
          head: ["Umlaut", "So klingt er", "Beispiele"],
          rows: [
            ["ä", "like the e in bed", "die Äpfel, kälter, die Städte"],
            ["ö", "like the e in bed, with rounded lips", "hören, schön, können, möchten"],
            ["ü", "like the ee in see, with rounded lips", "über, die Tür, fünf, müde"],
          ],
        },
        {
          type: "paragraph",
          text: "The letters ch have two main sounds. After e, i, ä, ö, and ü, and in the ending -chen, the ch is soft: the ich-Laut. After a, o, u, and au, the ch is harder and made further back in the mouth: the ach-Laut. Compare ich and ach, nicht and noch, sprechen and machen, Bücher and Buch.",
        },
        {
          type: "table",
          caption: "ich-Laut und ach-Laut",
          head: ["Laut", "Nach welchen Vokalen?", "Beispiele"],
          rows: [
            ["ich-Laut (weich)", "e, i, ä, ö, ü und -chen", "ich, nicht, sprechen, Bücher, das Mädchen"],
            ["ach-Laut (hart)", "a, o, u, au", "ach, machen, noch, das Buch, auch"],
          ],
        },
        {
          type: "example",
          de: "Ich möchte ein Brötchen mit Käse.",
          en: "I would like a roll with cheese.",
        },
        {
          type: "example",
          de: "Das Mädchen sucht sein Buch.",
          en: "The girl is looking for her book.",
        },
        {
          type: "tip",
          text: "Watch out for the letter sequence sch. It sounds like the English sh and is different from ch: Schule, schön, Tschüss.",
        },
      ],
    },
    {
      heading: "Wortenden: Auslautverhärtung",
      blocks: [
        {
          type: "paragraph",
          text: "At the end of a word or syllable, voiced consonants become voiceless. This is called Auslautverhärtung, or final devoicing. A d at the end sounds like t, a b sounds like p, and a g sounds like k. The spelling does not change. You hear the real consonant again when you add an ending or form the plural: der Hund, die Hunde; der Tag, die Tage.",
        },
        {
          type: "table",
          caption: "Am Ende klingt der Buchstabe anders",
          head: ["Wortende", "Es klingt wie", "Mehrzahl oder Form mit Endung"],
          rows: [
            ["der Hund", "Hunt (d wie t)", "die Hunde"],
            ["das Rad", "Rat (d wie t)", "die Räder"],
            ["der Tag", "Tak (g wie k)", "die Tage"],
            ["der Korb", "Korp (b wie p)", "die Körbe"],
            ["das Bild", "Bilt (d wie t)", "die Bilder"],
            ["lieb", "liep (b wie p)", "liebe"],
          ],
        },
        {
          type: "example",
          de: "Der Hund liegt unter dem Tisch.",
          en: "The dog is lying under the table.",
        },
        {
          type: "example",
          de: "Ich gehe jeden Tag mit dem Rad zur Arbeit.",
          en: "I go to work by bike every day.",
        },
        {
          type: "tip",
          text: "Do not write the sound you hear. Write the form that appears in the plural or before an ending: Hund because of Hunde, Tag because of Tage, Korb because of Körbe.",
        },
      ],
    },
    {
      heading: "Satzmelodie, Pausen und Sinnabschnitte",
      blocks: [
        {
          type: "paragraph",
          text: "Good German sounds not only correct but also calm and clear. The melody of a sentence carries meaning. In a statement, the voice falls at the end. In a yes/no question, the voice rises at the end. In a W-question, the voice falls. In a list, the voice rises on the first items and falls on the last one.",
        },
        {
          type: "table",
          caption: "Melodie und Satztyp",
          head: ["Satztyp", "Melodie", "Beispiel"],
          rows: [
            ["Aussagesatz", "am Ende fallend", "Ich wohne in Berlin."],
            ["Ja-Nein-Frage", "am Ende steigend", "Wohnst du in Berlin?"],
            ["W-Frage", "am Ende fallend", "Wo wohnst du?"],
            ["Aufzählung", "steigend, dann am Ende fallend", "Ich kaufe Brot, Käse und Äpfel."],
          ],
        },
        {
          type: "paragraph",
          text: "Fluent speech comes from chunks, not from speed. Group words that belong together and pause between the chunks. Pause at commas and around subordinate clauses, not after every word. Let the end of one word flow into the next word so that the whole chunk sounds like one line.",
        },
        {
          type: "example",
          de: "Ich lerne Deutsch, weil ich in Deutschland studieren möchte.",
          en: "I am learning German because I want to study in Germany.",
        },
        {
          type: "example",
          de: "Am Wochenende fahre ich mit meiner Familie zu meinen Großeltern.",
          en: "On the weekend I am travelling with my family to my grandparents.",
        },
        {
          type: "tip",
          text: "For the speaking exam, mark your text with slashes at sensible places: Ich lerne Deutsch, / weil ich in Berlin arbeiten möchte. / Read each chunk in one breath and pause at the slash. This sounds much more fluent than pausing after every word.",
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
            ["„ich“ mit ach-Laut sprechen", "ich weich mit ich-Laut sprechen", "After e and i, ch is soft: ich, nicht, sprechen. The hard ach-Laut comes after a, o, u, au."],
            ["„Tag“ mit hörbarem g am Ende", "Tag am Ende wie „Tak“ sprechen", "At the end of a word, g sounds like k. The plural Tage shows the g."],
            ["„Hund“ mit hörbarem d am Ende", "Hund am Ende wie „Hunt“ sprechen", "Final devoicing makes d sound like t. The plural Hunde shows the d."],
            ["jedes Wort gleich stark betonen", "wichtige Wörter betonen und in Sinnabschnitten sprechen", "German speech has clear word stress and flows in chunks with pauses at commas."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-aussprache", de: "die Aussprache", en: "the pronunciation", part: "noun f.", plural: "die Aussprachen", audio: true },
    { id: "die-betonung", de: "die Betonung", en: "the stress, the emphasis", part: "noun f.", plural: "die Betonungen", audio: true },
    { id: "der-vokal", de: "der Vokal", en: "the vowel", part: "noun m.", plural: "die Vokale", audio: true },
    { id: "der-umlaut", de: "der Umlaut", en: "the umlaut", part: "noun m.", plural: "die Umlaute", audio: true },
    { id: "die-silbe", de: "die Silbe", en: "the syllable", part: "noun f.", plural: "die Silben", audio: true },
    { id: "das-wort", de: "das Wort", en: "the word", part: "noun n.", plural: "die Wörter", audio: true },
    { id: "der-satz", de: "der Satz", en: "the sentence", part: "noun m.", plural: "die Sätze", audio: true },
    { id: "die-pause", de: "die Pause", en: "the pause, the break", part: "noun f.", plural: "die Pausen", audio: true },
    { id: "betonen", de: "betonen", en: "to stress, to emphasize", part: "verb", audio: true },
    { id: "langsam", de: "langsam", en: "slow", part: "adjective", audio: true },
    { id: "deutlich", de: "deutlich", en: "clear, distinct", part: "adjective", audio: true },
    { id: "fliessend", de: "fließend", en: "fluent, fluently", part: "adjective", audio: true },
  ],
  exercises: [
    listen(
      "au01",
      "Übung 1: Kuchen oder Kirche",
      "Hören Sie das Wort und wählen Sie, was Sie gehört haben.",
      "der Kuchen",
      ["der Kuchen", "die Kirche", "die Küche"],
      0,
      "Kuchen has the ach-Laut after u, while Kirche and Küche have the ich-Laut.",
    ),
    listen(
      "au02",
      "Übung 2: Buch oder Bücher",
      "Hören Sie den Satz und wählen Sie, was Sie gehört haben.",
      "Ich möchte das Buch lesen.",
      [
        "Ich möchte das Buch lesen.",
        "Ich möchte die Bücher lesen.",
        "Ich möchte den Bach lesen.",
      ],
      0,
      "Buch has a short u and the ach-Laut. Bücher has a long ü and the ich-Laut.",
    ),
    mc(
      "au03",
      "Übung 3: Wortbetonung",
      "Wählen Sie die richtige Betonung.",
      "Welche Silbe ist in „Wohnung“ betont?",
      [
        "die erste Silbe: WOH-nung",
        "die zweite Silbe: woh-NUNG",
        "keine Silbe, alles gleich",
      ],
      0,
      "In a simple German noun the stress is usually on the first syllable: WOH-nung.",
    ),
    mc(
      "au04",
      "Übung 4: Das Ende",
      "Wählen Sie die richtige Aussprache.",
      "Wie klingt der Buchstabe g am Ende von „Tag“?",
      ["wie k", "wie g", "gar nicht"],
      0,
      "At the end of a word, g sounds like k. The plural Tage shows that the letter is g.",
    ),
    mc(
      "au05",
      "Übung 5: Welcher Laut?",
      "Wählen Sie das Wort mit dem ich-Laut.",
      "Welches Wort hat einen ich-Laut?",
      ["sprechen", "Buch", "auch"],
      0,
      "After e and i, ch is the soft ich-Laut. After a, o, u, and au, it is the hard ach-Laut as in Buch and auch.",
    ),
    fill1(
      "au06",
      "Übung 6: Umlaute",
      "Ergänzen Sie die Mehrzahl.",
      "Im Regal stehen viele ___.",
      "Bücher",
      "The plural of das Buch is die Bücher: the vowel becomes ü and the noun adds -er.",
      "die Mehrzahl von „das Buch“",
      "There are many books on the shelf.",
    ),
    wo(
      "au07",
      "Übung 7: In Sinnabschnitten sprechen",
      "Bauen Sie den Satz.",
      ["Ich", "lerne", "Deutsch,", "weil", "meine", "Schwester", "in", "Berlin", "arbeitet."],
      "Pause after the comma, not after every word. The verb arbeitet stands at the end of the weil clause.",
      "I am learning German because my sister works in Berlin.",
    ),
    {
      ...cards(
        "au08",
        "Übung 8: Aussprache üben",
        "Sprechen Sie das Wort laut, dann drehen Sie die Karte um.",
        [
          { front: "der Kuchen", back: "ach-Laut: ch after u is hard, as in ach." },
          { front: "die Bücher", back: "ich-Laut and long ü: Bü-cher." },
          { front: "der Tag", back: "The final g sounds like k. Plural: die Tage." },
          { front: "verstehen", back: "Stress on the second syllable: ver-STE-hen." },
        ],
      ),
      explain:
        "Read each word out loud and pay attention to the stressed syllable, the vowel length, and the ch sound.",
    },
  ],
};
