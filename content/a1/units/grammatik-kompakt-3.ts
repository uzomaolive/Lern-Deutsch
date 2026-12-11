import type { Lesson, Unit } from "../../schema";
import {
  jaNeinFragenVertieft,
  pronomenUndKonjugation,
  satzbauVerbposition,
} from "./satzbau-werkstatt";

/**
 * The A1 grammar items that the main units introduce only in passing:
 * reflexive verbs, was für ein, verbs with fixed prepositions, the
 * demonstrative dieser, nouns made from verbs, and a detailed sentence
 * workshop for pronouns, conjugation, sentence patterns, and yes/no
 * questions.
 */

const reflexiveVerben: Lesson = {
  id: "reflexive-verben-a1",
  title: "Reflexive Verben: sich freuen, sich treffen",
  summary:
    "The reflexive pronouns and the most important reflexive verbs for A1: sich freuen, sich treffen, sich waschen, sich anziehen, sich beeilen.",
  status: "ready",
  sections: [
    {
      heading: "Was ist ein reflexives Verb?",
      blocks: [
        {
          type: "paragraph",
          text: "A reflexive verb carries a pronoun that points back to the subject. The action does not go to another person or thing; it returns to the person who does it. In English you say I am happy. German says Ich freue mich, literally I please myself. The little word mich is the reflexive pronoun.",
        },
        {
          type: "paragraph",
          text: "You already know the pattern from phrases like Wir treffen uns (we meet each other) and Ich freue mich (I am glad). Reflexive verbs are common in everyday German and in the A1 exam, especially in introductions and small talk.",
        },
      ],
    },
    {
      heading: "Die Reflexivpronomen",
      blocks: [
        {
          type: "paragraph",
          text: "The reflexive pronoun changes with the subject, just like a normal pronoun. For A1 you need the accusative forms. They look almost like the normal accusative pronouns, except for er, sie, es and the plural sie: those use sich.",
        },
        {
          type: "table",
          caption: "Reflexivpronomen im Akkusativ",
          head: ["Person", "Pronomen", "Beispiel"],
          rows: [
            ["ich", "mich", "Ich freue mich."],
            ["du", "dich", "Du freust dich."],
            ["er / sie / es", "sich", "Er freut sich."],
            ["wir", "uns", "Wir freuen uns."],
            ["ihr", "euch", "Ihr freut euch."],
            ["sie / Sie", "sich", "Sie freuen sich."],
          ],
        },
        {
          type: "tip",
          text: "The pronoun sits directly after the conjugated verb: Ich freue mich. In a question the verb comes first: Freust du dich? In a sentence with a fronted word: Heute freue ich mich.",
        },
      ],
    },
    {
      heading: "sich freuen: das komplette Muster",
      blocks: [
        {
          type: "paragraph",
          text: "sich freuen means to be glad or to look forward to something. The verb is regular: freue, freust, freut, freuen, freut, freuen. Only the pronoun changes.",
        },
        {
          type: "table",
          caption: "sich freuen im Präsens",
          head: ["Person", "Form", "Beispiel"],
          rows: [
            ["ich", "freue mich", "Ich freue mich über das Geschenk."],
            ["du", "freust dich", "Du freust dich auf den Urlaub."],
            ["er / sie / es", "freut sich", "Sie freut sich über die Blumen."],
            ["wir", "freuen uns", "Wir freuen uns auf die Party."],
            ["ihr", "freut euch", "Ihr freut euch über die Nachricht."],
            ["sie / Sie", "freuen sich", "Sie freuen sich auf das Wochenende."],
          ],
        },
        {
          type: "paragraph",
          text: "Two prepositions are common. sich freuen über + accusative means to be happy about something that is happening now or has happened. sich freuen auf + accusative means to look forward to something in the future. At A1 you can use both as fixed phrases.",
        },
      ],
    },
    {
      heading: "Die wichtigsten reflexiven Verben",
      blocks: [
        {
          type: "table",
          caption: "Reflexive Verben für den Alltag",
          head: ["Verb", "Bedeutung", "Beispiel"],
          rows: [
            ["sich freuen", "to be glad", "Ich freue mich."],
            ["sich treffen", "to meet (each other)", "Wir treffen uns um acht."],
            ["sich waschen", "to wash oneself", "Er wäscht sich."],
            ["sich anziehen", "to get dressed", "Ich ziehe mich an."],
            ["sich beeilen", "to hurry", "Beeil dich!"],
            ["sich setzen", "to sit down", "Setzen Sie sich, bitte."],
            ["sich ausruhen", "to rest", "Am Sonntag ruhe ich mich aus."],
            ["sich interessieren für", "to be interested in", "Ich interessiere mich für Musik."],
          ],
        },
        {
          type: "paragraph",
          text: "Some verbs take a dative reflexive pronoun when a body part or a possession follows: Ich wasche mir die Hände. Du putzt dir die Zähne. The reflexive pronoun is mir or dir, and the body part takes the accusative. At A1 you only need to recognise this pattern.",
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
            ["Ich freue.", "Ich freue mich.", "The reflexive pronoun is part of the verb."],
            ["Ich mich freue.", "Ich freue mich.", "The verb stays in position two."],
            ["Wir treffen uns. (wrong pronoun)", "Wir treffen uns.", "uns is correct for wir."],
            ["Er freut mich.", "Er freut sich.", "The subject and the reflexive pronoun must match."],
            ["Ich beeile mich schnell.", "Ich beeile mich.", "beeilen already means to hurry."],
          ],
        },
        {
          type: "tip",
          text: "Learn each reflexive verb as a pair: sich freuen, sich treffen, sich beeilen. Say the pair aloud, then use it in a sentence about your own day.",
        },
      ],
    },
  ],
  vocab: [
    { id: "sich-freuen", de: "sich freuen", en: "to be glad, to be happy", part: "verb", audio: true },
    { id: "sich-treffen", de: "sich treffen", en: "to meet (each other)", part: "verb", audio: true },
    { id: "sich-waschen", de: "sich waschen", en: "to wash oneself", part: "verb", audio: true },
    { id: "sich-anziehen", de: "sich anziehen", en: "to get dressed", part: "verb", audio: true },
    { id: "sich-beeilen", de: "sich beeilen", en: "to hurry", part: "verb", audio: true },
    { id: "sich-setzen", de: "sich setzen", en: "to sit down", part: "verb", audio: true },
    { id: "sich-ausruhen", de: "sich ausruhen", en: "to rest", part: "verb", audio: true },
    { id: "sich-interessieren", de: "sich interessieren für", en: "to be interested in", part: "verb", audio: true },
    { id: "die-freude", de: "die Freude", en: "the joy", part: "noun f.", plural: "die Freuden", audio: true },
    { id: "das-geschenk", de: "das Geschenk", en: "the gift", part: "noun n.", plural: "die Geschenke", audio: true },
    { id: "der-urlaub", de: "der Urlaub", en: "the holiday", part: "noun m.", plural: "die Urlaube", audio: true },
    { id: "die-nachricht", de: "die Nachricht", en: "the message", part: "noun f.", plural: "die Nachrichten", audio: true },
    { id: "die-zeit", de: "die Zeit", en: "the time", part: "noun f.", plural: "die Zeiten", audio: true },
    { id: "puenktlich", de: "pünktlich", en: "on time", part: "adjective", audio: true },
    { id: "zusammen", de: "zusammen", en: "together", part: "adverb", audio: true },
  ],
  exercises: [
    {
      id: "r01",
      type: "fill-blank",
      title: "Übung 1: Das Reflexivpronomen",
      instruction: "Setzen Sie das richtige Reflexivpronomen ein.",
      sentence: "Ich freue ___ auf den Urlaub.",
      translation: "I am looking forward to the holiday.",
      blanks: [{ answers: ["mich"], hint: "ich" }],
      explain: "Bei ich heißt das Reflexivpronomen mich.",
    },
    {
      id: "r02",
      type: "fill-blank",
      title: "Übung 2: Wir treffen uns",
      instruction: "Setzen Sie das richtige Reflexivpronomen ein.",
      sentence: "Wir treffen ___ um acht Uhr vor dem Kino.",
      translation: "We are meeting at eight in front of the cinema.",
      blanks: [{ answers: ["uns"], hint: "wir" }],
      explain: "Bei wir heißt das Reflexivpronomen uns.",
    },
    {
      id: "r03",
      type: "fill-blank",
      title: "Übung 3: Dativ reflexiv",
      instruction: "Setzen Sie das Reflexivpronomen ein. Achtung: Dativ.",
      sentence: "Er wäscht ___ die Hände.",
      translation: "He is washing his hands.",
      blanks: [{ answers: ["sich"], hint: "er" }],
      explain: "Bei er heißt das Reflexivpronomen sich, auch im Dativ.",
    },
    {
      id: "r04",
      type: "multiple-choice",
      title: "Übung 4: Du-Form",
      instruction: "Wählen Sie die richtige Form.",
      prompt: "Du ___ dich über das Geschenk.",
      options: ["freue", "freust", "freut"],
      correctIndex: 1,
      explain: "Die du-Form von sich freuen ist freust dich.",
    },
    {
      id: "r05",
      type: "multiple-choice",
      title: "Übung 5: Der ganze Satz",
      instruction: "Welcher Satz ist richtig?",
      prompt: "Wählen Sie den richtigen Satz.",
      options: ["Ich freue mich.", "Ich freue mir.", "Ich mich freue."],
      correctIndex: 0,
      explain: "Das Verb steht an Position zwei, das Reflexivpronomen folgt direkt: Ich freue mich.",
    },
    {
      id: "r06",
      type: "matching",
      title: "Übung 6: Reflexive Verben",
      instruction: "Verbinden Sie das reflexive Verb mit der Bedeutung.",
      pairs: [
        ["sich freuen", "to be glad"],
        ["sich treffen", "to meet each other"],
        ["sich beeilen", "to hurry"],
        ["sich interessieren für", "to be interested in"],
        ["sich ausruhen", "to rest"],
      ],
    },
    {
      id: "r07",
      type: "word-order",
      title: "Übung 7: Heute freue ich mich",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Heute", "freue", "ich", "mich", "sehr."],
      translation: "Today I am very happy.",
      explain: "Heute steht vorne, dann das Verb, dann das Subjekt, dann das Reflexivpronomen.",
    },
    {
      id: "r08",
      type: "word-order",
      title: "Übung 8: Wir treffen uns",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Wir", "treffen", "uns", "vor", "dem", "Kino."],
      translation: "We are meeting in front of the cinema.",
      explain: "treffen + uns, dann die Ortsangabe: vor dem Kino.",
    },
    {
      id: "r09",
      type: "listening",
      title: "Übung 9: Hören",
      instruction: "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      prompt: "Ich muss mich beeilen.",
      options: ["I have to hurry.", "I have to rest.", "I have to get dressed."],
      correctIndex: 0,
      explain: "sich beeilen means to hurry.",
    },
    {
      id: "r10",
      type: "flashcard",
      title: "Übung 10: Reflexive Verben lernen",
      instruction: "Sagen Sie das Verb laut, dann drehen Sie die Karte um.",
      items: [
        { front: "sich freuen", back: "to be glad", frontAudio: true },
        { front: "sich treffen", back: "to meet each other", frontAudio: true },
        { front: "sich beeilen", back: "to hurry", frontAudio: true },
        { front: "sich anziehen", back: "to get dressed", frontAudio: true },
        { front: "sich ausruhen", back: "to rest", frontAudio: true },
      ],
    },
  ],
};

const wasFuerEin: Lesson = {
  id: "was-fuer-ein",
  title: "Was für ein? Fragen nach der Art",
  summary:
    "Ask what kind of thing something is: was für ein, was für eine, was für einen, and the difference between was für ein and welcher.",
  status: "ready",
  sections: [
    {
      heading: "Die Frage nach der Art",
      blocks: [
        {
          type: "paragraph",
          text: "Was für ein ...? asks what kind of thing something is. The answer describes a property: small, red, expensive, practical. It does not choose between known options. Was für ein Auto fährst du? Ein kleines Auto. The question is about the type, not about a specific car.",
        },
        {
          type: "paragraph",
          text: "The phrase has two parts: was für (what kind of) and ein (the article). The article changes with gender and case, exactly like ein, eine, ein.",
        },
      ],
    },
    {
      heading: "Die Formen",
      blocks: [
        {
          type: "table",
          caption: "was für ein in Nominativ und Akkusativ",
          head: ["Fall", "maskulin", "feminin", "neutrum", "Plural"],
          rows: [
            ["Nominativ", "was für ein Wein?", "was für eine Tasche?", "was für ein Auto?", "was für Bücher?"],
            ["Akkusativ", "was für einen Wein?", "was für eine Tasche?", "was für ein Auto?", "was für Bücher?"],
          ],
        },
        {
          type: "tip",
          text: "Only the masculine accusative changes: ein becomes einen. Feminine, neuter and plural stay the same. The plural has no ein at all: was für Bücher?",
        },
      ],
    },
    {
      heading: "was für ein oder welcher?",
      blocks: [
        {
          type: "paragraph",
          text: "Both questions can appear in the same conversation, but they do different jobs. welcher chooses between known options: Welchen Wein möchtest du? Den roten oder den weißen? was für ein asks about the kind or property: Was für ein Wein ist das? Ein trockener Weißwein.",
        },
        {
          type: "table",
          caption: "Der Unterschied",
          head: ["Frage", "Antwort", "Situation"],
          rows: [
            ["Welches Auto nimmst du?", "Das rote.", "You choose between cars you can see."],
            ["Was für ein Auto fährst du?", "Ein kleines Elektroauto.", "You describe the type of car."],
          ],
        },
      ],
    },
    {
      heading: "Antworten",
      blocks: [
        {
          type: "example",
          de: "Was für ein Handy hast du? Ein neues Handy mit großem Bildschirm.",
          en: "What kind of phone do you have? A new phone with a big screen.",
        },
        {
          type: "example",
          de: "Was für eine Tasche suchen Sie? Eine kleine Tasche für den Alltag.",
          en: "What kind of bag are you looking for? A small bag for every day.",
        },
        {
          type: "example",
          de: "Was für einen Kaffee möchten Sie? Einen schwarzen Kaffee, bitte.",
          en: "What kind of coffee would you like? A black coffee, please.",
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
            ["Was für Wein ist das?", "Was für ein Wein ist das?", "The article ein belongs to the phrase."],
            ["Was für eine Auto?", "Was für ein Auto?", "Auto is neuter: ein."],
            ["Was für ein Tasche?", "Was für eine Tasche?", "Tasche is feminine: eine."],
            ["Was für einen Wein ist das? (nominative)", "Was für ein Wein ist das?", "Only the accusative masculine takes einen."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-art", de: "die Art", en: "the kind, the type", part: "noun f.", plural: "die Arten", audio: true },
    { id: "der-wein", de: "der Wein", en: "the wine", part: "noun m.", plural: "die Weine", audio: true },
    { id: "die-tasche", de: "die Tasche", en: "the bag", part: "noun f.", plural: "die Taschen", audio: true },
    { id: "das-auto", de: "das Auto", en: "the car", part: "noun n.", plural: "die Autos", audio: true },
    { id: "das-buch", de: "das Buch", en: "the book", part: "noun n.", plural: "die Bücher", audio: true },
    { id: "das-handy", de: "das Handy", en: "the mobile phone", part: "noun n.", plural: "die Handys", audio: true },
    { id: "der-kaffee", de: "der Kaffee", en: "the coffee", part: "noun m.", plural: "die Kaffees", audio: true },
    { id: "klein", de: "klein", en: "small", part: "adjective", audio: true },
    { id: "gross", de: "groß", en: "big", part: "adjective", audio: true },
    { id: "rot", de: "rot", en: "red", part: "adjective", audio: true },
    { id: "praktisch", de: "praktisch", en: "practical", part: "adjective", audio: true },
    { id: "teuer", de: "teuer", en: "expensive", part: "adjective", audio: true },
  ],
  exercises: [
    {
      id: "w01",
      type: "multiple-choice",
      title: "Übung 1: Die Tasche",
      instruction: "Wählen Sie die richtige Form.",
      prompt: "Was für ___ Tasche ist das?",
      options: ["ein", "eine", "einen"],
      correctIndex: 1,
      explain: "Tasche is feminine, nominative: was für eine Tasche.",
    },
    {
      id: "w02",
      type: "multiple-choice",
      title: "Übung 2: Das Auto",
      instruction: "Wählen Sie die richtige Form.",
      prompt: "Was für ___ Auto fährt sie?",
      options: ["ein", "eine", "einen"],
      correctIndex: 0,
      explain: "Auto is neuter, nominative: was für ein Auto.",
    },
    {
      id: "w03",
      type: "multiple-choice",
      title: "Übung 3: Der Wein",
      instruction: "Wählen Sie die richtige Form. Achtung: Akkusativ.",
      prompt: "Was für ___ Wein möchtest du?",
      options: ["ein", "eine", "einen"],
      correctIndex: 2,
      explain: "Wein is masculine and the object of möchtest: accusative, einen.",
    },
    {
      id: "w04",
      type: "fill-blank",
      title: "Übung 4: Das Buch",
      instruction: "Schreiben Sie das fehlende Wort.",
      sentence: "Was für ___ Buch liest du?",
      translation: "What kind of book are you reading?",
      blanks: [{ answers: ["ein"], hint: "Buch is neuter" }],
      explain: "Buch is neuter, accusative: ein Buch.",
    },
    {
      id: "w05",
      type: "matching",
      title: "Übung 5: Fragen und Antworten",
      instruction: "Verbinden Sie die Frage mit der passenden Antwort.",
      pairs: [
        ["Was für ein Auto fährst du?", "Ein kleines Elektroauto."],
        ["Was für eine Tasche suchst du?", "Eine praktische Tasche für die Arbeit."],
        ["Was für einen Kaffee möchten Sie?", "Einen schwarzen Kaffee, bitte."],
        ["Was für Bücher liest du?", "Romane und Krimis."],
      ],
    },
    {
      id: "w06",
      type: "multiple-choice",
      title: "Übung 6: welcher oder was für ein?",
      instruction: "Welche Frage passt zur Antwort?",
      prompt: "Antwort: Den roten Wein, bitte.",
      options: ["Was für einen Wein möchten Sie?", "Welchen Wein möchten Sie?", "Was für ein Wein ist das?"],
      correctIndex: 1,
      explain: "Die Antwort wählt zwischen bekannten Weinen. Die Frage ist welchen Wein.",
    },
    {
      id: "w07",
      type: "word-order",
      title: "Übung 7: Das Handy",
      instruction: "Bauen Sie die Frage.",
      chunks: ["Was", "für", "ein", "Handy", "hast", "du?"],
      translation: "What kind of phone do you have?",
      explain: "Was für ein + Nomen, dann das Verb, dann das Subjekt.",
    },
    {
      id: "w08",
      type: "listening",
      title: "Übung 8: Hören",
      instruction: "Hören Sie die Frage und wählen Sie die richtige Antwort.",
      prompt: "Was für ein Brot möchten Sie?",
      options: ["Ein dunkles Brot, bitte.", "Um acht Uhr.", "In der Bäckerei."],
      correctIndex: 0,
      explain: "Die Frage nach der Art braucht eine Beschreibung: ein dunkles Brot.",
    },
    {
      id: "w09",
      type: "flashcard",
      title: "Übung 9: Fragen lernen",
      instruction: "Sagen Sie die Frage laut, dann drehen Sie die Karte um.",
      items: [
        { front: "Was für ein Auto?", back: "What kind of car?", frontAudio: true },
        { front: "Was für eine Tasche?", back: "What kind of bag?", frontAudio: true },
        { front: "Was für einen Wein?", back: "What kind of wine? (accusative)", frontAudio: true },
        { front: "Was für Bücher?", back: "What kind of books?", frontAudio: true },
      ],
    },
  ],
};

const festePraepositionen: Lesson = {
  id: "verben-mit-praepositionen",
  title: "Warten auf, sich interessieren für: feste Präpositionen",
  summary:
    "The A1 verb and preposition pairs, their cases, and the questions worauf, wofür and worüber.",
  status: "ready",
  sections: [
    {
      heading: "Verb und Präposition gehören zusammen",
      blocks: [
        {
          type: "paragraph",
          text: "Some verbs always bring a fixed preposition. You cannot translate the preposition from English; you learn the pair as one word: warten auf, sich interessieren für, sich freuen auf. The preposition also decides the case of the next noun.",
        },
        {
          type: "paragraph",
          text: "Learn the pair with its case and one example sentence. Warten auf + accusative. Ich warte auf den Bus. That single pattern covers many exam sentences.",
        },
      ],
    },
    {
      heading: "Die wichtigsten Paare",
      blocks: [
        {
          type: "table",
          caption: "Verb + Präposition + Fall",
          head: ["Verbindung", "Bedeutung", "Beispiel"],
          rows: [
            ["warten auf + Akk.", "to wait for", "Ich warte auf den Bus."],
            ["sich interessieren für + Akk.", "to be interested in", "Ich interessiere mich für Musik."],
            ["sich freuen auf + Akk.", "to look forward to", "Wir freuen uns auf den Urlaub."],
            ["sich freuen über + Akk.", "to be happy about", "Sie freut sich über das Geschenk."],
            ["sprechen über + Akk.", "to talk about", "Wir sprechen über den Film."],
            ["denken an + Akk.", "to think of", "Ich denke an meine Familie."],
            ["fragen nach + Dat.", "to ask about", "Er fragt nach dem Weg."],
          ],
        },
      ],
    },
    {
      heading: "Der Fall nach der Präposition",
      blocks: [
        {
          type: "paragraph",
          text: "Most of the A1 pairs take the accusative: auf, für, über, an. One common pair takes the dative: fragen nach. The article changes with the case, not with the verb.",
        },
        {
          type: "table",
          caption: "Akkusativ oder Dativ",
          head: ["Satz", "Fall", "Warum"],
          rows: [
            ["Ich warte auf den Bus.", "Akkusativ", "auf + accusative in this fixed pair"],
            ["Sie interessiert sich für den Kurs.", "Akkusativ", "für is always accusative"],
            ["Wir freuen uns auf die Ferien.", "Akkusativ", "auf + accusative"],
            ["Er fragt nach dem Weg.", "Dativ", "nach is always dative"],
          ],
        },
      ],
    },
    {
      heading: "Die Fragen: worauf, wofür, worüber",
      blocks: [
        {
          type: "paragraph",
          text: "When you ask about a thing, the preposition joins wo(r): worauf, wofür, worüber, woran. When you ask about a person, the preposition stays separate: Auf wen wartest du?",
        },
        {
          type: "table",
          caption: "Fragen und Antworten",
          head: ["Frage", "Antwort"],
          rows: [
            ["Worauf wartest du?", "Auf den Bus."],
            ["Wofür interessierst du dich?", "Für Musik."],
            ["Worüber freust du dich?", "Über das Geschenk."],
            ["Auf wen wartest du?", "Auf meine Freundin."],
          ],
        },
        {
          type: "tip",
          text: "The answer repeats the preposition: Worauf? Auf ... Wofür? Für ... That is the easiest way to keep the pair together.",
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
            ["Ich warte für den Bus.", "Ich warte auf den Bus.", "warten takes auf, not für."],
            ["Ich interessiere mich über Musik.", "Ich interessiere mich für Musik.", "sich interessieren takes für."],
            ["Ich warte auf dem Bus.", "Ich warte auf den Bus.", "warten auf takes the accusative."],
            ["Wofür wartest du? (for waiting)", "Worauf wartest du?", "warten pairs with auf, so the question is worauf."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "warten-auf", de: "warten auf", en: "to wait for", part: "verb + preposition", audio: true },
    { id: "sich-interessieren-fuer", de: "sich interessieren für", en: "to be interested in", part: "verb + preposition", audio: true },
    { id: "sich-freuen-auf", de: "sich freuen auf", en: "to look forward to", part: "verb + preposition", audio: true },
    { id: "sprechen-ueber", de: "sprechen über", en: "to talk about", part: "verb + preposition", audio: true },
    { id: "denken-an", de: "denken an", en: "to think of", part: "verb + preposition", audio: true },
    { id: "fragen-nach", de: "fragen nach", en: "to ask about", part: "verb + preposition", audio: true },
    { id: "der-bus", de: "der Bus", en: "the bus", part: "noun m.", plural: "die Busse", audio: true },
    { id: "der-film", de: "der Film", en: "the film", part: "noun m.", plural: "die Filme", audio: true },
    { id: "die-musik", de: "die Musik", en: "the music", part: "noun f.", audio: true },
    { id: "der-sport", de: "der Sport", en: "the sport", part: "noun m.", audio: true },
    { id: "die-ferien", de: "die Ferien", en: "the holidays", part: "noun pl.", audio: true },
    { id: "der-weg", de: "der Weg", en: "the way", part: "noun m.", plural: "die Wege", audio: true },
    { id: "die-freundin", de: "die Freundin", en: "the friend (f.)", part: "noun f.", plural: "die Freundinnen", audio: true },
    { id: "die-antwort", de: "die Antwort", en: "the answer", part: "noun f.", plural: "die Antworten", audio: true },
  ],
  exercises: [
    {
      id: "v01",
      type: "fill-blank",
      title: "Übung 1: warten auf",
      instruction: "Setzen Sie die richtige Präposition ein.",
      sentence: "Ich warte ___ den Bus.",
      translation: "I am waiting for the bus.",
      blanks: [{ answers: ["auf"], hint: "warten ..." }],
      explain: "warten auf + Akkusativ: Ich warte auf den Bus.",
    },
    {
      id: "v02",
      type: "fill-blank",
      title: "Übung 2: sich interessieren",
      instruction: "Setzen Sie die richtige Präposition ein.",
      sentence: "Sie interessiert sich ___ Musik.",
      translation: "She is interested in music.",
      blanks: [{ answers: ["für"], hint: "sich interessieren ..." }],
      explain: "sich interessieren für + Akkusativ: für Musik.",
    },
    {
      id: "v03",
      type: "fill-blank",
      title: "Übung 3: sich freuen auf",
      instruction: "Setzen Sie die richtige Präposition ein.",
      sentence: "Wir freuen uns ___ die Ferien.",
      translation: "We are looking forward to the holidays.",
      blanks: [{ answers: ["auf"], hint: "future" }],
      explain: "sich freuen auf + Akkusativ means to look forward to something.",
    },
    {
      id: "v04",
      type: "multiple-choice",
      title: "Übung 4: Der Fall",
      instruction: "Wählen Sie die richtige Form.",
      prompt: "Ich warte auf ___ Bus.",
      options: ["der", "den", "dem"],
      correctIndex: 1,
      explain: "auf takes the accusative in this pair: auf den Bus.",
    },
    {
      id: "v05",
      type: "multiple-choice",
      title: "Übung 5: Ohne Artikel",
      instruction: "Wählen Sie die richtige Ergänzung.",
      prompt: "Er interessiert sich für ___.",
      options: ["Fußball", "dem Fußball", "den Fußball"],
      correctIndex: 0,
      explain: "Sports and abstract topics take no article: für Fußball.",
    },
    {
      id: "v06",
      type: "matching",
      title: "Übung 6: Die Paare",
      instruction: "Verbinden Sie das Verb mit der Bedeutung.",
      pairs: [
        ["warten auf", "to wait for"],
        ["sich interessieren für", "to be interested in"],
        ["sich freuen auf", "to look forward to"],
        ["sprechen über", "to talk about"],
        ["fragen nach", "to ask about"],
      ],
    },
    {
      id: "v07",
      type: "word-order",
      title: "Übung 7: Auf meine Freundin",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Ich", "warte", "auf", "meine", "Freundin."],
      translation: "I am waiting for my friend.",
      explain: "warten auf + Akkusativ: auf meine Freundin.",
    },
    {
      id: "v08",
      type: "word-order",
      title: "Übung 8: Für Sport",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Sie", "interessiert", "sich", "für", "Sport."],
      translation: "She is interested in sport.",
      explain: "sich interessieren für + Akkusativ, das Reflexivpronomen folgt dem Verb.",
    },
    {
      id: "v09",
      type: "listening",
      title: "Übung 9: Hören",
      instruction: "Hören Sie die Frage und wählen Sie die richtige Antwort.",
      prompt: "Worauf wartest du?",
      options: ["Auf den Bus.", "Für den Bus.", "Mit dem Bus."],
      correctIndex: 0,
      explain: "Die Antwort wiederholt die Präposition: Auf den Bus.",
    },
    {
      id: "v10",
      type: "flashcard",
      title: "Übung 10: Paare lernen",
      instruction: "Sagen Sie das Paar laut, dann drehen Sie die Karte um.",
      items: [
        { front: "warten auf", back: "to wait for", frontAudio: true },
        { front: "sich interessieren für", back: "to be interested in", frontAudio: true },
        { front: "sich freuen auf", back: "to look forward to", frontAudio: true },
        { front: "sprechen über", back: "to talk about", frontAudio: true },
      ],
    },
  ],
};

const dieser: Lesson = {
  id: "dieser-diese-dieses",
  title: "Dieser, diese, dieses: hinweisen und vergleichen",
  summary:
    "Point to a specific thing with dieser, diese, dieses in nominative and accusative, and contrast it with der, die, das.",
  status: "ready",
  sections: [
    {
      heading: "Was ist ein Demonstrativartikel?",
      blocks: [
        {
          type: "paragraph",
          text: "dieser, diese, dieses points to a specific thing: this one here, the one we both mean. It works like der, die, das, but it points more strongly. Dieser Mann dort is this man over there. Ich nehme dieses Buch is I will take this book, the one here.",
        },
        {
          type: "paragraph",
          text: "The forms follow the der-words: the ending shows gender, number and case. Learn the nominative and accusative first. Those are the forms the A1 exam uses most.",
        },
      ],
    },
    {
      heading: "Die Formen",
      blocks: [
        {
          type: "table",
          caption: "dieser in Nominativ, Akkusativ und Dativ",
          head: ["Fall", "maskulin", "feminin", "neutrum", "Plural"],
          rows: [
            ["Nominativ", "dieser Mann", "diese Frau", "dieses Kind", "diese Kinder"],
            ["Akkusativ", "diesen Mann", "diese Frau", "dieses Kind", "diese Kinder"],
            ["Dativ", "diesem Mann", "dieser Frau", "diesem Kind", "diesen Kindern"],
          ],
        },
        {
          type: "tip",
          text: "Only the masculine changes in the accusative: dieser becomes diesen. That is the same change as der to den. The dative endings are -em, -er, -em, -en.",
        },
      ],
    },
    {
      heading: "dieser oder der?",
      blocks: [
        {
          type: "paragraph",
          text: "der, die, das also points to something known. The difference is strength and closeness. Der Mann is neutral or already mentioned. Dieser Mann points with the finger, so to speak: this man here, not the other one.",
        },
        {
          type: "table",
          caption: "Der Unterschied",
          head: ["Satz", "Bedeutung"],
          rows: [
            ["Der Kuchen ist lecker.", "The cake is tasty. (neutral)"],
            ["Dieser Kuchen ist lecker.", "This cake here is tasty. (pointing)"],
            ["Ich nehme den Kuchen.", "I will take the cake. (known)"],
            ["Ich nehme diesen Kuchen.", "I will take this cake here."],
          ],
        },
      ],
    },
    {
      heading: "Im Gespräch",
      blocks: [
        {
          type: "example",
          de: "Dieses Zimmer ist frei. Das Zimmer dort ist besetzt.",
          en: "This room is free. The room over there is taken.",
        },
        {
          type: "example",
          de: "Ich nehme diesen Apfel, nicht den anderen.",
          en: "I will take this apple, not the other one.",
        },
        {
          type: "example",
          de: "Diese Schuhe sind zu teuer.",
          en: "These shoes are too expensive.",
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
            ["Dieser Tasche ist schön.", "Diese Tasche ist schön.", "Tasche is feminine: diese."],
            ["Ich nehme dieser Apfel.", "Ich nehme diesen Apfel.", "Apfel is masculine accusative: diesen."],
            ["Diese Buch ist neu.", "Dieses Buch ist neu.", "Buch is neuter: dieses."],
            ["Ich kaufe diesen Tasche.", "Ich kaufe diese Tasche.", "Tasche stays diese in the accusative."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "dieser", de: "dieser", en: "this (masculine)", part: "demonstrative", audio: true },
    { id: "diese", de: "diese", en: "this (feminine), these", part: "demonstrative", audio: true },
    { id: "dieses", de: "dieses", en: "this (neuter)", part: "demonstrative", audio: true },
    { id: "der-mann", de: "der Mann", en: "the man", part: "noun m.", plural: "die Männer", audio: true },
    { id: "die-frau", de: "die Frau", en: "the woman", part: "noun f.", plural: "die Frauen", audio: true },
    { id: "das-kind", de: "das Kind", en: "the child", part: "noun n.", plural: "die Kinder", audio: true },
    { id: "der-kuchen", de: "der Kuchen", en: "the cake", part: "noun m.", plural: "die Kuchen", audio: true },
    { id: "das-zimmer", de: "das Zimmer", en: "the room", part: "noun n.", plural: "die Zimmer", audio: true },
    { id: "der-schuh", de: "der Schuh", en: "the shoe", part: "noun m.", plural: "die Schuhe", audio: true },
    { id: "hier", de: "hier", en: "here", part: "adverb", audio: true },
    { id: "dort", de: "dort", en: "there", part: "adverb", audio: true },
    { id: "besetzt", de: "besetzt", en: "taken, occupied", part: "adjective", audio: true },
  ],
  exercises: [
    {
      id: "d01",
      type: "fill-blank",
      title: "Übung 1: Der Mann",
      instruction: "Setzen Sie die richtige Form von dieser ein.",
      sentence: "___ Mann dort ist mein Lehrer.",
      translation: "This man over there is my teacher.",
      blanks: [{ answers: ["dieser"], hint: "maskulin, Nominativ" }],
      explain: "Mann is masculine nominative: dieser Mann.",
    },
    {
      id: "d02",
      type: "fill-blank",
      title: "Übung 2: Der Kuchen",
      instruction: "Setzen Sie die richtige Form von dieser ein.",
      sentence: "Ich nehme ___ Kuchen.",
      translation: "I will take this cake.",
      blanks: [{ answers: ["diesen"], hint: "maskulin, Akkusativ" }],
      explain: "Kuchen is masculine accusative: diesen Kuchen.",
    },
    {
      id: "d03",
      type: "fill-blank",
      title: "Übung 3: Die Tasche",
      instruction: "Setzen Sie die richtige Form von dieser ein.",
      sentence: "___ Tasche ist sehr schön.",
      translation: "This bag is very beautiful.",
      blanks: [{ answers: ["diese"], hint: "feminin" }],
      explain: "Tasche is feminine: diese Tasche.",
    },
    {
      id: "d04",
      type: "multiple-choice",
      title: "Übung 4: Das Buch",
      instruction: "Wählen Sie die richtige Form.",
      prompt: "___ Buch ist neu.",
      options: ["Dieser", "Diese", "Dieses"],
      correctIndex: 2,
      explain: "Buch is neuter: dieses Buch.",
    },
    {
      id: "d05",
      type: "multiple-choice",
      title: "Übung 5: Der Apfel",
      instruction: "Wählen Sie die richtige Form.",
      prompt: "Ich kaufe ___ Apfel.",
      options: ["dieser", "diesen", "diesem"],
      correctIndex: 1,
      explain: "Apfel is masculine accusative: diesen Apfel.",
    },
    {
      id: "d06",
      type: "word-order",
      title: "Übung 6: Das Auto",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Dieses", "Auto", "ist", "sehr", "teuer."],
      translation: "This car is very expensive.",
      explain: "Auto is neuter: dieses Auto. Das Verb steht an Position zwei.",
    },
    {
      id: "d07",
      type: "listening",
      title: "Übung 7: Hören",
      instruction: "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      prompt: "Dieses Zimmer ist frei.",
      options: ["This room is free.", "This room is taken.", "This house is free."],
      correctIndex: 0,
      explain: "Zimmer is neuter: dieses Zimmer. frei means free or available.",
    },
    {
      id: "d08",
      type: "flashcard",
      title: "Übung 8: Formen lernen",
      instruction: "Sagen Sie die Form laut, dann drehen Sie die Karte um.",
      items: [
        { front: "dieser Mann", back: "this man (nominative)", frontAudio: true },
        { front: "diesen Mann", back: "this man (accusative)", frontAudio: true },
        { front: "diese Frau", back: "this woman", frontAudio: true },
        { front: "dieses Kind", back: "this child", frontAudio: true },
      ],
    },
  ],
};

const nomenAusVerben: Lesson = {
  id: "nomen-aus-verben",
  title: "Das Essen, das Lesen: Nomen aus Verben",
  summary:
    "Turn verbs into neuter nouns: das Essen, das Lesen, das Leben. Learn the rule, the article, and the most useful A1 examples.",
  status: "ready",
  sections: [
    {
      heading: "Aus Verben werden Nomen",
      blocks: [
        {
          type: "paragraph",
          text: "German can turn any verb into a noun without changing the word. Take the infinitive, capitalize it, and put das in front: essen becomes das Essen, lesen becomes das Lesen, leben becomes das Leben. The meaning is the activity or the thing connected with it.",
        },
        {
          type: "paragraph",
          text: "This is not a small grammar game. Das Essen, das Trinken, das Lesen and das Lernen appear in everyday sentences and in the A1 exam. The noun is always neuter, so the article is always das.",
        },
      ],
    },
    {
      heading: "Die Regel",
      blocks: [
        {
          type: "table",
          caption: "Verb zu Nomen",
          head: ["Verb", "Nomen", "Bedeutung"],
          rows: [
            ["essen", "das Essen", "the food, the meal"],
            ["trinken", "das Trinken", "the drinking"],
            ["lesen", "das Lesen", "the reading"],
            ["schreiben", "das Schreiben", "the writing"],
            ["lernen", "das Lernen", "the learning"],
            ["leben", "das Leben", "the life"],
          ],
        },
        {
          type: "tip",
          text: "The noun keeps the capital letter wherever it stands: Das Essen ist fertig. Ich mag das Essen. Beim Essen sprechen wir nicht. Capital letter plus das: that is the whole rule.",
        },
      ],
    },
    {
      heading: "Im Satz",
      blocks: [
        {
          type: "example",
          de: "Das Essen ist fertig.",
          en: "The food is ready.",
        },
        {
          type: "example",
          de: "Das Lesen macht mir Spaß.",
          en: "I enjoy reading.",
        },
        {
          type: "example",
          de: "Beim Essen sprechen wir nicht.",
          en: "We do not talk while eating.",
        },
        {
          type: "example",
          de: "Das Lernen dauert jeden Tag eine Stunde.",
          en: "The learning takes one hour every day.",
        },
      ],
    },
    {
      heading: "Welches Geschlecht?",
      blocks: [
        {
          type: "paragraph",
          text: "All nouns made from verbs are neuter: das Essen, das Lesen, das Leben, das Schreiben, das Lernen. There are no exceptions at A1. If you see a capitalized infinitive, use das.",
        },
        {
          type: "paragraph",
          text: "A small group of nouns from adjectives also takes das: das Beste, das Neue, das Gute. You will meet these as fixed phrases. The pattern is the same: capitalize the word and use das.",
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
            ["Der Essen ist fertig.", "Das Essen ist fertig.", "Nouns from verbs are neuter."],
            ["Ich mag essen.", "Ich mag das Essen.", "The noun needs its article."],
            ["das essen", "das Essen", "Nouns always start with a capital letter."],
            ["Beim Essen wir sprechen nicht.", "Beim Essen sprechen wir nicht.", "beim + noun, then verb, then subject"],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-essen", de: "das Essen", en: "the food, the meal", part: "noun n.", audio: true },
    { id: "das-trinken", de: "das Trinken", en: "the drinking", part: "noun n.", audio: true },
    { id: "das-lesen", de: "das Lesen", en: "the reading", part: "noun n.", audio: true },
    { id: "das-schreiben", de: "das Schreiben", en: "the writing", part: "noun n.", audio: true },
    { id: "das-lernen", de: "das Lernen", en: "the learning", part: "noun n.", audio: true },
    { id: "das-leben", de: "das Leben", en: "the life", part: "noun n.", audio: true },
    { id: "das-beste", de: "das Beste", en: "the best", part: "noun n.", audio: true },
    { id: "das-neue", de: "das Neue", en: "the new", part: "noun n.", audio: true },
    { id: "fertig", de: "fertig", en: "ready, finished", part: "adjective", audio: true },
    { id: "der-spass", de: "der Spaß", en: "the fun", part: "noun m.", plural: "die Späße", audio: true },
    { id: "die-stunde", de: "die Stunde", en: "the hour", part: "noun f.", plural: "die Stunden", audio: true },
    { id: "beim", de: "beim", en: "at the, while", part: "contraction", audio: true },
  ],
  exercises: [
    {
      id: "n01",
      type: "multiple-choice",
      title: "Übung 1: Das Essen",
      instruction: "Wählen Sie den richtigen Artikel.",
      prompt: "___ Essen ist fertig.",
      options: ["Der", "Die", "Das"],
      correctIndex: 2,
      explain: "Essen comes from essen and is neuter: das Essen.",
    },
    {
      id: "n02",
      type: "fill-blank",
      title: "Übung 2: Das Lernen",
      instruction: "Schreiben Sie den richtigen Artikel.",
      sentence: "Ich lerne Deutsch. ___ Lernen macht Spaß.",
      translation: "I am learning German. The learning is fun.",
      blanks: [{ answers: ["Das"], hint: "Nomen aus einem Verb" }],
      explain: "Nouns from verbs take das: das Lernen.",
    },
    {
      id: "n03",
      type: "matching",
      title: "Übung 3: Verb und Nomen",
      instruction: "Verbinden Sie das Verb mit dem Nomen.",
      pairs: [
        ["essen", "das Essen"],
        ["lesen", "das Lesen"],
        ["schreiben", "das Schreiben"],
        ["lernen", "das Lernen"],
        ["leben", "das Leben"],
      ],
    },
    {
      id: "n04",
      type: "fill-blank",
      title: "Übung 4: Das Lesen",
      instruction: "Schreiben Sie den richtigen Artikel.",
      sentence: "___ Lesen ist meine Freude.",
      translation: "Reading is my joy.",
      blanks: [{ answers: ["Das"], hint: "Nomen aus lesen" }],
      explain: "das Lesen, always neuter.",
    },
    {
      id: "n05",
      type: "multiple-choice",
      title: "Übung 5: Im Satz",
      instruction: "Wählen Sie die richtige Form.",
      prompt: "Ich mag ___ Essen.",
      options: ["der", "die", "das"],
      correctIndex: 2,
      explain: "The accusative of das Essen is also das Essen.",
    },
    {
      id: "n06",
      type: "word-order",
      title: "Übung 6: Das Essen schmeckt",
      instruction: "Bauen Sie den Satz.",
      chunks: ["Das", "Essen", "schmeckt", "sehr", "gut."],
      translation: "The food tastes very good.",
      explain: "Das Essen ist das Subjekt, schmeckt steht an Position zwei.",
    },
    {
      id: "n07",
      type: "listening",
      title: "Übung 7: Hören",
      instruction: "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      prompt: "Das Frühstück ist fertig.",
      options: ["Breakfast is ready.", "The food is cold.", "The kitchen is closed."],
      correctIndex: 0,
      explain: "fertig means ready. Das Frühstück is a compound noun, also neuter.",
    },
    {
      id: "n08",
      type: "flashcard",
      title: "Übung 8: Nomen lernen",
      instruction: "Sagen Sie das Nomen mit Artikel laut, dann drehen Sie die Karte um.",
      items: [
        { front: "das Essen", back: "the food", frontAudio: true },
        { front: "das Trinken", back: "the drinking", frontAudio: true },
        { front: "das Lesen", back: "the reading", frontAudio: true },
        { front: "das Lernen", back: "the learning", frontAudio: true },
        { front: "das Leben", back: "the life", frontAudio: true },
      ],
    },
  ],
};

export const grammatikKompakt3: Unit = {
  id: "grammatik-kompakt-3",
  title: "Grammatik Kompakt 3",
  theme:
    "Die letzten A1-Bausteine: Pronomen, konjugierte Verben, Satzbau, Ja/Nein-Fragen und feste Präpositionen",
  lessons: [
    pronomenUndKonjugation,
    satzbauVerbposition,
    jaNeinFragenVertieft,
    reflexiveVerben,
    wasFuerEin,
    festePraepositionen,
    dieser,
    nomenAusVerben,
  ],
};
