import type { LevelId } from "./schema";

export type PlacementSkill = "grammar" | "vocabulary" | "reading";

export interface PlacementQuestion {
  /** Unique kebab-case ASCII identifier. */
  id: string;
  level: LevelId;
  skill: PlacementSkill;
  /** German task or sentence shown to the learner. */
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationEn: string;
  explanationDe: string;
}

export const placementQuestions: PlacementQuestion[] = [
  {
    id: "a1-greeting-origin",
    level: "a1",
    skill: "grammar",
    prompt: "Ich ___ aus Nigeria.",
    options: ["komme", "kommst", "kommt", "kommen"],
    correctIndex: 0,
    explanationEn:
      "The subject is ich (I), so the verb kommen takes the first-person singular ending -e: ich komme. The forms kommst (du), kommt (er/sie/es/ihr) and kommen (wir/sie/Sie) belong to other subjects.",
    explanationDe:
      "Das Subjekt ist ich, deshalb braucht das Verb kommen die Endung -e für die erste Person Singular: ich komme. Die Formen kommst (du), kommt (er/sie/es/ihr) und kommen (wir/sie/Sie) gehören zu anderen Subjekten.",
  },
  {
    id: "a1-yes-no-question-haben",
    level: "a1",
    skill: "grammar",
    prompt: "___ du Geschwister?",
    options: ["Hast", "Habt", "Hat", "Haben"],
    correctIndex: 0,
    explanationEn:
      "This is a yes/no question, so the conjugated verb comes first. With du, haben becomes hast: Hast du Geschwister? Habt goes with ihr, hat with er/sie/es, and haben with wir/sie/Sie.",
    explanationDe:
      "In einer Ja-Nein-Frage steht das konjugierte Verb an erster Stelle. Bei du wird haben zu hast: Hast du Geschwister? Habt gehört zu ihr, hat zu er/sie/es und haben zu wir/sie/Sie.",
  },
  {
    id: "a1-accusative-einen",
    level: "a1",
    skill: "grammar",
    prompt: "Ich habe ___ Hund.",
    options: ["einen", "ein", "eine", "einem"],
    correctIndex: 0,
    explanationEn:
      "Der Hund is masculine. After the verb haben, the noun is in the accusative case, and the masculine indefinite article changes from ein to einen: Ich habe einen Hund. Ein is nominative neuter or masculine, eine is feminine, and einem is dative masculine.",
    explanationDe:
      "Der Hund ist maskulin. Nach dem Verb haben steht das Nomen im Akkusativ, und der unbestimmte Artikel im Maskulinum wechselt von ein zu einen: Ich habe einen Hund. Ein steht im Nominativ für Neutrum oder Maskulinum, eine ist feminin und einem ist Dativ Maskulinum.",
  },
  {
    id: "a1-negation-kein",
    level: "a1",
    skill: "grammar",
    prompt: "Das ist ___ Problem.",
    options: ["kein", "keine", "keinen", "nicht"],
    correctIndex: 0,
    explanationEn:
      "Das Problem is neuter (das Problem), and it is in the nominative case after sein. To negate a noun with an indefinite article, German uses kein in the matching gender and case: Das ist kein Problem. Keine is feminine or plural, keinen is masculine accusative, and nicht negates verbs or adjectives rather than this noun phrase.",
    explanationDe:
      "Das Problem ist neutrum (das Problem) und steht nach sein im Nominativ. Um ein Nomen mit unbestimmtem Artikel zu verneinen, verwendet man kein in der passenden Form: Das ist kein Problem. Keine steht für Femininum oder Plural, keinen für Akkusativ Maskulinum, und nicht verneint hier ein Verb oder Adjektiv und nicht diese Nominalgruppe.",
  },
  {
    id: "a1-dative-mit-dem-bus",
    level: "a1",
    skill: "grammar",
    prompt: "Ich fahre ___ Bus zur Arbeit.",
    options: ["mit dem", "mit der", "mit den", "mit das"],
    correctIndex: 0,
    explanationEn:
      "The preposition mit always takes the dative case. Der Bus is masculine, and the dative masculine form of the definite article is dem: mit dem Bus. Mit der is feminine dative, mit den is plural dative, and mit das is not a valid German form.",
    explanationDe:
      "Die Präposition mit verlangt immer den Dativ. Der Bus ist maskulin, und die Dativform des bestimmten Artikels im Maskulinum ist dem: mit dem Bus. Mit der ist Dativ Femininum, mit den ist Dativ Plural, und mit das ist keine korrekte deutsche Form.",
  },
  {
    id: "a1-time-preposition-um",
    level: "a1",
    skill: "grammar",
    prompt: "Der Kurs beginnt ___ 9 Uhr.",
    options: ["um", "am", "im", "in"],
    correctIndex: 0,
    explanationEn:
      "For clock times, German uses the preposition um: Der Kurs beginnt um 9 Uhr. Am is used with days and dates (am Montag), im with months and seasons (im Mai, im Sommer), and in with a period of time or a future point (in einer Stunde).",
    explanationDe:
      "Für Uhrzeiten verwendet man im Deutschen die Präposition um: Der Kurs beginnt um 9 Uhr. Am steht bei Tagen und Daten (am Montag), im bei Monaten und Jahreszeiten (im Mai, im Sommer) und in bei einer Zeitspanne oder einem zukünftigen Zeitpunkt (in einer Stunde).",
  },
  {
    id: "a1-vocab-supermarket",
    level: "a1",
    skill: "vocabulary",
    prompt: "Ich kaufe Brot und Milch im ___.",
    options: ["Supermarkt", "Bahnhof", "Krankenhaus", "Postamt"],
    correctIndex: 0,
    explanationEn:
      "Brot and Milch are groceries, so you buy them at the supermarket (der Supermarkt). Der Bahnhof is the train station, das Krankenhaus is the hospital, and das Postamt is the post office. The dative contraction im = in dem fits the location.",
    explanationDe:
      "Brot und Milch sind Lebensmittel, deshalb kauft man sie im Supermarkt. Der Bahnhof ist ein Ort für Züge, das Krankenhaus ist für medizinische Behandlung und das Postamt für Briefe und Pakete. Die Verschmelzung im = in dem passt zum Ort.",
  },
  {
    id: "a1-vocab-opposite-gross",
    level: "a1",
    skill: "vocabulary",
    prompt: "Was ist das Gegenteil von groß?",
    options: ["klein", "alt", "schnell", "teuer"],
    correctIndex: 0,
    explanationEn:
      "The adjective groß means big or tall. Its direct opposite is klein, meaning small or short. Alt means old, schnell means fast, and teuer means expensive; none of them is the opposite of groß.",
    explanationDe:
      "Das Adjektiv groß beschreibt eine große Größe. Das direkte Gegenteil ist klein. Alt bedeutet nicht jung, schnell bedeutet nicht langsam und teuer bedeutet nicht billig; keines dieser Wörter ist das Gegenteil von groß.",
  },
  {
    id: "a1-vocab-family-onkel",
    level: "a1",
    skill: "vocabulary",
    prompt: "Der Bruder von meiner Mutter ist mein ___.",
    options: ["Onkel", "Cousin", "Neffe", "Schwager"],
    correctIndex: 0,
    explanationEn:
      "Your mother's brother is your uncle (der Onkel). Der Cousin is the son of an aunt or uncle, der Neffe is your sibling's son, and der Schwager is your sister's husband or your spouse's brother.",
    explanationDe:
      "Der Bruder deiner Mutter ist dein Onkel. Der Cousin ist der Sohn einer Tante oder eines Onkels, der Neffe ist der Sohn deines Geschwisters oder deines Partners und der Schwager ist der Ehemann deiner Schwester oder der Bruder deines Ehepartners.",
  },
  {
    id: "a1-vocab-jacke",
    level: "a1",
    skill: "vocabulary",
    prompt: "Es ist sehr kalt. Ich brauche eine ___.",
    options: ["Jacke", "Gabel", "Treppe", "Brille"],
    correctIndex: 0,
    explanationEn:
      "When it is very cold, you need a jacket (die Jacke) to stay warm. Die Gabel is a fork, die Treppe is stairs, and die Brille is a pair of glasses. All four words are feminine, so the article eine does not decide the answer; the meaning does.",
    explanationDe:
      "Wenn es sehr kalt ist, brauchst du eine Jacke, um warm zu bleiben. Mit der Gabel isst man beim Essen, die Treppe verbindet Stockwerke und die Brille hilft beim Sehen. Alle vier Wörter sind feminin, deshalb entscheidet nicht der Artikel eine, sondern die Bedeutung.",
  },
  {
    id: "a1-vocab-halb-acht",
    level: "a1",
    skill: "vocabulary",
    prompt: "Welche Uhrzeit ist halb acht?",
    options: ["7:30", "8:30", "7:00", "8:00"],
    correctIndex: 0,
    explanationEn:
      "In German, halb acht means half of the way to eight, which is 7:30. German counts toward the next hour, so halb acht is not 8:30. The same pattern gives halb drei for 2:30 and halb zwölf for 11:30.",
    explanationDe:
      "Auf Deutsch bedeutet halb acht die Hälfte des Weges zur nächsten vollen Stunde, also 7:30 Uhr. Man zählt zur kommenden Stunde hin, deshalb ist halb acht nicht 8:30 Uhr. Nach demselben Muster ist halb drei 2:30 Uhr und halb zwölf 11:30 Uhr.",
  },
  {
    id: "a1-reading-lea-cafe",
    level: "a1",
    skill: "reading",
    prompt:
      "Guten Tag! Ich bin Lea. Ich wohne in Berlin und arbeite in einem Café. Wo arbeitet Lea?",
    options: [
      "In einem Café",
      "In einer Schule",
      "Im Krankenhaus",
      "Im Supermarkt",
    ],
    correctIndex: 0,
    explanationEn:
      "The short text says directly: Ich arbeite in einem Café (I work in a café). Lea also says she lives in Berlin, but the question asks where she works, so the café is the only correct answer.",
    explanationDe:
      "Der kurze Text sagt direkt: Ich arbeite in einem Café. Lea sagt auch, dass sie in Berlin wohnt, aber die Frage lautet, wo sie arbeitet. Deshalb ist das Café die einzige richtige Antwort.",
  },
  {
    id: "a1-reading-wie-geht-es",
    level: "a1",
    skill: "reading",
    prompt:
      "A: Wie geht es dir? B: Danke, mir geht es gut. Was fragt A?",
    options: [
      "Nach dem Befinden",
      "Nach dem Preis",
      "Nach dem Weg",
      "Nach der Uhrzeit",
    ],
    correctIndex: 0,
    explanationEn:
      "Wie geht es dir? means How are you? and asks about someone's well-being (das Befinden). B answers with Danke, mir geht es gut (Thanks, I am fine). A question about the price would be Was kostet das?, about the way Wo ist der Bahnhof?, and about the time Wie spät ist es?",
    explanationDe:
      "Wie geht es dir? fragt nach dem Befinden einer Person. B antwortet mit Danke, mir geht es gut. Nach dem Preis fragt man mit Was kostet das?, nach dem Weg mit Wo ist der Bahnhof? und nach der Uhrzeit mit Wie spät ist es?",
  },
  {
    id: "a1-reading-opening-hours",
    level: "a1",
    skill: "reading",
    prompt:
      "Geöffnet: Montag bis Freitag, 9 bis 18 Uhr. Samstag und Sonntag geschlossen. Wann ist das Geschäft geschlossen?",
    options: [
      "Am Samstag und Sonntag",
      "Am Montag",
      "Jeden Tag",
      "Nur am Freitag",
    ],
    correctIndex: 0,
    explanationEn:
      "The sign says the shop is open Monday to Friday from 9 to 18, and that Samstag und Sonntag geschlossen means closed on Saturday and Sunday. Therefore it is closed on the weekend, not on Monday and not every day.",
    explanationDe:
      "Das Schild sagt, dass das Geschäft von Montag bis Freitag von 9 bis 18 Uhr geöffnet ist. Samstag und Sonntag geschlossen bedeutet, dass es am Wochenende zu ist. Deshalb ist es am Samstag und Sonntag geschlossen, nicht am Montag und nicht jeden Tag.",
  },
  {
    id: "a2-perfekt-haben-gesehen",
    level: "a2",
    skill: "grammar",
    prompt: "Ich ___ gestern einen Film gesehen.",
    options: ["habe", "bin", "hatte", "werde"],
    correctIndex: 0,
    explanationEn:
      "This is the Perfekt tense (present perfect) with the past participle gesehen at the end. Most verbs, including sehen, build the Perfekt with haben, so the correct form is Ich habe gestern einen Film gesehen. Bin is an auxiliary for verbs of movement or change of state, hatte is Präteritum for haben, and werde forms the future tense.",
    explanationDe:
      "Hier steht das Perfekt mit dem Partizip II gesehen am Satzende. Die meisten Verben, auch sehen, bilden das Perfekt mit haben. Deshalb lautet die richtige Form: Ich habe gestern einen Film gesehen. Bin wird bei Verben der Bewegung oder Zustandsänderung verwendet, hatte ist Präteritum von haben und werde bildet das Futur.",
  },
  {
    id: "a2-perfekt-sein-gefahren",
    level: "a2",
    skill: "grammar",
    prompt: "Wir ___ nach München gefahren.",
    options: ["sind", "haben", "waren", "werden"],
    correctIndex: 0,
    explanationEn:
      "Fahren describes movement from one place to another, so its Perfekt uses the auxiliary sein: Wir sind nach München gefahren. Waren is Präteritum of sein and does not combine with gefahren, while werden is used for the future or passive voice.",
    explanationDe:
      "Fahren beschreibt eine Bewegung von einem Ort zu einem anderen, deshalb bildet es das Perfekt mit dem Hilfsverb sein: Wir sind nach München gefahren. Waren ist das Präteritum von sein und passt nicht zu gefahren, und werden verwendet man für Futur oder Passiv.",
  },
  {
    id: "a2-dass-clause-verb-final",
    level: "a2",
    skill: "grammar",
    prompt: "Er sagt, dass er morgen ___.",
    options: ["kommt", "kommen", "kommst", "komme"],
    correctIndex: 0,
    explanationEn:
      "After the conjunction dass, the conjugated verb moves to the end of the subordinate clause. The subject is er (he), so kommen takes the third-person singular form kommt: Er sagt, dass er morgen kommt. Kommen is used for wir/sie/Sie, kommst for du, and komme for ich.",
    explanationDe:
      "Nach der Konjunktion dass steht das konjugierte Verb am Ende des Nebensatzes. Das Subjekt ist er, deshalb verwendet man die dritte Person Singular kommt: Er sagt, dass er morgen kommt. Kommen gehört zu wir/sie/Sie, kommst zu du und komme zu ich.",
  },
  {
    id: "a2-reflexive-interessieren-fuer",
    level: "a2",
    skill: "grammar",
    prompt: "Ich interessiere mich ___ Kunst.",
    options: ["für", "auf", "an", "mit"],
    correctIndex: 0,
    explanationEn:
      "The reflexive verb sich interessieren is always used with the preposition für and the accusative case: sich für etwas interessieren. Here the phrase is Ich interessiere mich für Kunst. Auf, an, and mit combine with other verbs and adjectives (sich freuen auf, denken an, sich treffen mit) and are not correct with sich interessieren.",
    explanationDe:
      "Das reflexive Verb sich interessieren wird immer mit der Präposition für und dem Akkusativ verwendet: sich für etwas interessieren. Hier heißt es deshalb: Ich interessiere mich für Kunst. Auf, an und mit gehören zu anderen Verben und Adjektiven (sich freuen auf, denken an, sich treffen mit) und passen nicht zu sich interessieren.",
  },
  {
    id: "a2-vocab-schmerzen",
    level: "a2",
    skill: "vocabulary",
    prompt: "Nach dem Unfall hatte er starke ___.",
    options: ["Schmerzen", "Freude", "Eile", "Angst"],
    correctIndex: 0,
    explanationEn:
      "An accident (der Unfall) typically causes pain. Die Schmerzen is the plural of der Schmerz, and starke Schmerzen means strong pain. Freude is joy, Eile is hurry, and Angst is fear; only Schmerzen fits the context of an accident and the adjective starke.",
    explanationDe:
      "Ein Unfall verursacht normalerweise Schmerzen. Schmerzen ist der Plural von der Schmerz, und starke Schmerzen bedeutet großen körperlichen Schmerz. Freude, Eile und Angst passen nicht zu einem Unfall und ergeben mit starke keinen sinnvollen Satz.",
  },
  {
    id: "a2-vocab-rechnung",
    level: "a2",
    skill: "vocabulary",
    prompt: "Im Restaurant möchten Sie bezahlen. Was verlangen Sie?",
    options: ["die Rechnung", "die Bewerbung", "die Verspätung", "die Erkältung"],
    correctIndex: 0,
    explanationEn:
      "When you want to pay in a restaurant, you ask for the bill: die Rechnung, as in Die Rechnung, bitte. Die Bewerbung is a job application, die Verspätung is a delay, and die Erkältung is a cold. All are feminine nouns, so the article die does not narrow it down; the situation does.",
    explanationDe:
      "Wenn du im Restaurant bezahlen möchtest, verlangst du die Rechnung, zum Beispiel mit Die Rechnung, bitte. Die Bewerbung ist ein Schreiben für eine Arbeitsstelle, die Verspätung ist ein Zuspätkommen und die Erkältung ist eine Krankheit. Alle sind feminin, deshalb entscheidet die Situation und nicht der Artikel.",
  },
  {
    id: "a2-vocab-guenstig",
    level: "a2",
    skill: "vocabulary",
    prompt: "Die Wohnung ist sehr ___; sie kostet nur 400 Euro.",
    options: ["günstig", "teuer", "laut", "dunkel"],
    correctIndex: 0,
    explanationEn:
      "The second clause says the flat costs only 400 Euro, so it is cheap. Günstig means cheap or affordable and fits the price. Teuer would contradict the low price, while laut (loud) and dunkel (dark) describe noise and light, not cost.",
    explanationDe:
      "Der zweite Satzteil sagt, dass die Wohnung nur 400 Euro kostet, deshalb ist sie billig. Günstig bedeutet preiswert und passt zum niedrigen Preis. Teuer würde dem Preis widersprechen, und laut sowie dunkel beschreiben Lärm und Licht, nicht die Kosten.",
  },
  {
    id: "a2-reading-anna-bahnhof",
    level: "a2",
    skill: "reading",
    prompt:
      "Als Anna am Bahnhof ankam, war der Zug nach Hamburg schon abgefahren. Deshalb musste sie eine Stunde warten. Warum musste Anna warten?",
    options: [
      "Weil ihr Zug schon weg war",
      "Weil sie Hunger hatte",
      "Weil der Bahnhof geschlossen war",
      "Weil sie eine Freundin traf",
    ],
    correctIndex: 0,
    explanationEn:
      "The text says the train to Hamburg had already departed (war schon abgefahren) when Anna arrived, so she had to wait an hour (deshalb musste sie eine Stunde warten). Abfahren means to depart, and the reason is clearly the missed train, not hunger, a closed station, or meeting a friend.",
    explanationDe:
      "Der Text sagt, dass der Zug nach Hamburg schon abgefahren war, als Anna am Bahnhof ankam. Deshalb musste sie eine Stunde warten. Abfahren bedeutet losfahren, und der Grund ist eindeutig der verpasste Zug, nicht Hunger, ein geschlossener Bahnhof oder ein Treffen mit einer Freundin.",
  },
  {
    id: "a2-reading-hausordnung",
    level: "a2",
    skill: "reading",
    prompt:
      "Hausordnung: Bitte feiern Sie keine lauten Partys nach 22 Uhr. Die Waschmaschine darf nur zwischen 7 und 20 Uhr laufen. Was ist nach 22 Uhr nicht erlaubt?",
    options: [
      "Laute Partys",
      "Die Waschmaschine",
      "Besuch von Freunden",
      "Kochen in der Küche",
    ],
    correctIndex: 0,
    explanationEn:
      "The house rules ask residents not to hold loud parties after 10 p.m. (keine lauten Partys nach 22 Uhr). The washing machine rule is also a restriction, but it applies only between 7 and 20, or 7 a.m. and 8 p.m. Visiting friends and cooking are not mentioned.",
    explanationDe:
      "Die Hausordnung bittet darum, nach 22 Uhr keine lauten Partys zu feiern. Die Regel zur Waschmaschine ist ebenfalls eine Einschränkung, gilt aber nur zwischen 7 und 20 Uhr. Besuch von Freunden und Kochen werden nicht genannt.",
  },
  {
    id: "a2-reading-mia-email",
    level: "a2",
    skill: "reading",
    prompt:
      "Hallo Tom, leider kann ich am Samstag nicht zu deinem Geburtstag kommen, weil ich arbeiten muss. Ich rufe dich am Abend an. Viele Grüße, Mia. Warum kann Mia nicht kommen?",
    options: [
      "Sie muss arbeiten",
      "Sie ist krank",
      "Sie fährt in den Urlaub",
      "Sie hat keinen Geburtstag",
    ],
    correctIndex: 0,
    explanationEn:
      "Mia writes that she cannot come to Tom's birthday on Saturday because she has to work (weil ich arbeiten muss). The other options are not in the message. The weil clause puts the conjugated verb muss at the end, which is a typical A2 structure.",
    explanationDe:
      "Mia schreibt, dass sie am Samstag nicht zu Toms Geburtstag kommen kann, weil sie arbeiten muss. Die anderen Möglichkeiten stehen nicht in der Nachricht. Im weil-Satz steht das konjugierte Verb muss am Ende, was eine typische A2-Struktur ist.",
  },
];
