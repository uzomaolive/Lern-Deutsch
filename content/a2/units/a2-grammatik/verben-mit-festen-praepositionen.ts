import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const verbenMitFestenPraepositionen: Lesson = {
  id: "verben-mit-festen-praepositionen",
  title: "Verben mit festen Präpositionen",
  summary:
    "Fixed verb and preposition combinations with accusative and dative, plus worauf and darauf for asking and referring back.",
  status: "ready",
  sections: [
    {
      heading: "Feste Präpositionen: Lernen in Blöcken",
      blocks: [
        {
          type: "paragraph",
          text: "Some German verbs always combine with a fixed preposition. The preposition is not free, so you cannot translate it word for word from English. Learn each verb together with its preposition and its case, like one long word: warten auf, sich freuen auf, sich interessieren für. Always memorize the whole chunk with a short example sentence.",
        },
        {
          type: "table",
          caption: "Die acht wichtigsten Kombinationen",
          head: ["Verb", "Präposition", "Fall", "Beispiel"],
          rows: [
            ["warten", "auf", "Akkusativ", "Ich warte auf den Bus."],
            ["sich freuen", "auf", "Akkusativ", "Sie freut sich auf die Ferien."],
            ["sich interessieren", "für", "Akkusativ", "Wir interessieren uns für Kunst."],
            ["denken", "an", "Akkusativ", "Denkst du an den Termin?"],
            ["sprechen", "über", "Akkusativ", "Wir sprechen über das Problem."],
            ["fragen", "nach", "Dativ", "Er fragt nach dem Weg."],
            ["helfen", "bei", "Dativ", "Ich helfe dir bei der Aufgabe."],
            ["sich kümmern", "um", "Akkusativ", "Sie kümmert sich um ihre Katze."],
          ],
        },
        {
          type: "example",
          de: "Ich warte auf den Bus.",
          en: "I am waiting for the bus.",
        },
        {
          type: "example",
          de: "Wir sprechen über unseren Urlaub.",
          en: "We are talking about our vacation.",
        },
        {
          type: "tip",
          text: "A useful method: write the verb, the preposition, and the case on one line, for example warten auf + Akkusativ. Then say a short example sentence out loud.",
        },
      ],
    },
    {
      heading: "Akkusativ: warten auf, sich freuen auf und Co.",
      blocks: [
        {
          type: "paragraph",
          text: "Six of the eight combinations take the accusative: warten auf, sich freuen auf, sich interessieren für, denken an, sprechen über, and sich kümmern um. After auf, für, an, über, and um, the article looks like the accusative article you already know: den for masculine, die for feminine and plural, and das for neuter. The pronouns also take the accusative: mich, dich, uns, euch, ihn, sie, es.",
        },
        {
          type: "table",
          caption: "Akkusativ nach festen Präpositionen",
          head: ["Verb", "Beispiel", "Frage"],
          rows: [
            ["warten auf + Akk", "Ich warte auf meinen Freund.", "Auf wen wartest du?"],
            ["sich freuen auf + Akk", "Wir freuen uns auf den Sommer.", "Worauf freut ihr euch?"],
            ["sich interessieren für + Akk", "Sie interessiert sich für Sprachen.", "Wofür interessiert sie sich?"],
            ["denken an + Akk", "Ich denke an meine Familie.", "An wen denkst du?"],
            ["sprechen über + Akk", "Wir sprechen über den Film.", "Worüber sprecht ihr?"],
            ["sich kümmern um + Akk", "Er kümmert sich um seinen Bruder.", "Um wen kümmert er sich?"],
          ],
        },
        {
          type: "example",
          de: "Ich freue mich auf das Wochenende.",
          en: "I am looking forward to the weekend.",
        },
        {
          type: "example",
          de: "Interessierst du dich für Sport?",
          en: "Are you interested in sports?",
        },
        {
          type: "example",
          de: "Denk bitte an die Schlüssel.",
          en: "Please think of the keys.",
        },
        {
          type: "tip",
          text: "Sich freuen auf points to the future: Ich freue mich auf die Ferien means I am looking forward to the holidays. Sich freuen über is for something that is already here or has happened: Ich freue mich über das Geschenk.",
        },
      ],
    },
    {
      heading: "Dativ: fragen nach und helfen bei",
      blocks: [
        {
          type: "paragraph",
          text: "Two combinations take the dative: fragen nach and helfen bei. The dative articles are dem for masculine and neuter, der for feminine, and den for plural, where the noun also adds -n if needed. The dative pronouns are mir, dir, ihm, ihr, uns, euch, and ihnen.",
        },
        {
          type: "table",
          caption: "Dativ nach festen Präpositionen",
          head: ["Verb", "Beispiel", "Frage"],
          rows: [
            ["fragen nach + Dat", "Ich frage nach dem Weg.", "Nach wem fragst du?"],
            ["helfen bei + Dat", "Er hilft mir bei der Arbeit.", "Wobei hilft er dir?"],
            ["fragen nach + Dat", "Sie fragt nach ihren Eltern.", "Nach wem fragt sie?"],
            ["helfen bei + Dat", "Wir helfen beim Umzug.", "Wobei helfen wir?"],
          ],
        },
        {
          type: "example",
          de: "Die Touristin fragt nach dem Bahnhof.",
          en: "The tourist asks for the train station.",
        },
        {
          type: "example",
          de: "Kannst du mir bei den Hausaufgaben helfen?",
          en: "Can you help me with the homework?",
        },
        {
          type: "example",
          de: "Er fragt nach seiner Schwester.",
          en: "He asks about his sister.",
        },
        {
          type: "tip",
          text: "Watch the case after nach and bei. Say nach dem Weg and bei der Arbeit, not nach den Weg or bei die Arbeit. In spoken German, bei dem often becomes beim, and bei der stays unchanged.",
        },
      ],
    },
    {
      heading: "Worauf oder darauf? Fragen und Antworten",
      blocks: [
        {
          type: "paragraph",
          text: "When you ask about a thing or a fact, use wo plus the preposition: worauf, wofür, woran, worüber, worum, wonach, wobei. When you answer or refer back to a thing, use da plus the preposition: darauf, dafür, daran, darüber, darum, danach, dabei. The letter r appears when the preposition begins with a vowel: worauf and darauf, woran and daran, worüber and darüber.",
        },
        {
          type: "table",
          caption: "Fragen mit wo(r) und Antworten mit da(r)",
          head: ["Frage", "Antwort", "Bedeutung"],
          rows: [
            ["Worauf wartest du?", "Ich warte darauf.", "What are you waiting for? I am waiting for it."],
            ["Wofür interessierst du dich?", "Ich interessiere mich dafür.", "What are you interested in? I am interested in it."],
            ["Woran denkst du?", "Ich denke daran.", "What are you thinking about? I am thinking about it."],
            ["Worüber sprecht ihr?", "Wir sprechen darüber.", "What are you talking about? We are talking about it."],
            ["Worum kümmert sie sich?", "Sie kümmert sich darum.", "What is she taking care of? She is taking care of it."],
            ["Wonach fragst du?", "Ich frage danach.", "What are you asking about? I am asking about it."],
            ["Wobei hilfst du mir?", "Ich helfe dir dabei.", "What are you helping me with? I am helping you with it."],
          ],
        },
        {
          type: "example",
          de: "Worauf freust du dich? Auf den Urlaub.",
          en: "What are you looking forward to? The vacation.",
        },
        {
          type: "example",
          de: "Ich freue mich darauf.",
          en: "I am looking forward to it.",
        },
        {
          type: "tip",
          text: "Use wo(r)- and da(r)- only for things and facts, not for people. For people use the preposition plus a pronoun: Auf wen wartest du? Ich warte auf ihn. Für wen kaufst du das Geschenk? Ich kaufe es für meine Mutter.",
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
            ["Ich warte für den Bus.", "Ich warte auf den Bus.", "warten is paired with auf + accusative, not für."],
            ["Er interessiert sich in Musik.", "Er interessiert sich für Musik.", "sich interessieren is paired with für + accusative."],
            ["Sie fragt nach den Weg.", "Sie fragt nach dem Weg.", "fragen nach takes the dative, so der Weg becomes dem Weg."],
            ["Ich helfe dir mit der Arbeit.", "Ich helfe dir bei der Arbeit.", "helfen is paired with bei + dative."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "warten-auf", de: "warten auf", en: "to wait for", part: "phrase", audio: true },
    { id: "sich-freuen-auf", de: "sich freuen auf", en: "to look forward to", part: "phrase", audio: true },
    { id: "sich-interessieren-fuer", de: "sich interessieren für", en: "to be interested in", part: "phrase", audio: true },
    { id: "denken-an", de: "denken an", en: "to think of, to think about", part: "phrase", audio: true },
    { id: "sprechen-ueber", de: "sprechen über", en: "to talk about", part: "phrase", audio: true },
    { id: "fragen-nach", de: "fragen nach", en: "to ask about, to ask for", part: "phrase", audio: true },
    { id: "helfen-bei", de: "helfen bei", en: "to help with", part: "phrase", audio: true },
    { id: "sich-kuemmern-um", de: "sich kümmern um", en: "to take care of", part: "phrase", audio: true },
    { id: "die-praeposition", de: "die Präposition", en: "the preposition", part: "noun f.", plural: "die Präpositionen", audio: true },
    { id: "das-thema", de: "das Thema", en: "the topic, the theme", part: "noun n.", plural: "die Themen", audio: true },
    { id: "der-weg", de: "der Weg", en: "the way, the path", part: "noun m.", plural: "die Wege", audio: true },
    { id: "die-arbeit", de: "die Arbeit", en: "the work, the job", part: "noun f.", plural: "die Arbeiten", audio: true },
  ],
  exercises: [
    mc(
      "vp01",
      "Übung 1: Warten",
      "Wählen Sie die richtige Präposition.",
      "Ich warte ___ den Bus.",
      ["auf", "für", "an"],
      0,
      "warten is paired with auf + accusative: Ich warte auf den Bus.",
    ),
    mc(
      "vp02",
      "Übung 2: Worauf?",
      "Wählen Sie die richtige Frageform.",
      "___ freust du dich?",
      ["Worauf", "Wofür", "Woran"],
      0,
      "For a question about a thing with sich freuen auf, use wo + auf: Worauf freust du dich? The answer is Ich freue mich darauf.",
    ),
    fill1(
      "vp03",
      "Übung 3: Kümmern",
      "Ergänzen Sie die Präposition.",
      "Sie kümmert sich ___ ihren Hund.",
      "um",
      "sich kümmern is paired with um + accusative: Sie kümmert sich um ihren Hund.",
      "sich kümmern + Präposition",
      "She takes care of her dog.",
    ),
    fill1(
      "vp04",
      "Übung 4: Nach dem Weg",
      "Ergänzen Sie die Präposition.",
      "Ich frage ___ dem Weg.",
      "nach",
      "fragen is paired with nach + dative: Ich frage nach dem Weg.",
      "fragen + Präposition",
      "I ask for the way.",
    ),
    fill1(
      "vp05",
      "Übung 5: Denken an",
      "Ergänzen Sie die Präposition.",
      "Ich denke oft ___ meine Familie.",
      "an",
      "denken is paired with an + accusative: Ich denke oft an meine Familie. Meine Familie is accusative feminine, so the form does not change.",
      "denken + Präposition",
      "I often think of my family.",
    ),
    wo(
      "vp06",
      "Übung 6: Der neue Plan",
      "Bauen Sie den Satz.",
      ["Wir", "sprechen", "über", "den", "neuen", "Plan."],
      "sprechen is paired with über + accusative. The masculine accusative article den gives the adjective the ending -en: über den neuen Plan.",
      "We are talking about the new plan.",
    ),
    {
      ...match(
        "vp07",
        "Übung 7: Verb und Präposition",
        "Verbinden Sie die deutsche Kombination mit der englischen Bedeutung.",
        [
          ["sich interessieren für", "to be interested in"],
          ["helfen bei", "to help with"],
          ["sich freuen auf", "to look forward to"],
          ["sich kümmern um", "to take care of"],
        ],
      ),
      explain:
        "Each verb is paired with a fixed preposition: sich interessieren für + Akkusativ, helfen bei + Dativ, sich freuen auf + Akkusativ, and sich kümmern um + Akkusativ.",
    },
    listen(
      "vp08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Form.",
      "Ich freue mich auf die Ferien.",
      [
        "Ich freue mich auf die Ferien.",
        "Ich freue mich für die Ferien.",
        "Ich warte auf die Ferien.",
      ],
      0,
      "sich freuen is paired with auf + accusative: Ich freue mich auf die Ferien.",
    ),
  ],
};
