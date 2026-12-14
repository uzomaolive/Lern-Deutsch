/**
 * Rule-based German sentence analyser for common A1 and A2 sentences.
 * Pure functions only: it never calls the network or touches the DOM.
 * The analyser uses lexicons, ending heuristics, and capitalisation clues,
 * so uncertain results are marked and worded as hints rather than facts.
 */

export type SentenceType = "statement" | "question" | "imperative" | "unknown";
export type VerbPosition = 1 | 2 | "final" | null;
export type Confidence = "high" | "medium" | "low";

export interface SentenceToken {
  raw: string;
  normalized: string;
  isWord: boolean;
  /** 1-based position among words, null for punctuation. */
  wordPosition: number | null;
  /** 0-based clause index; punctuation inherits the previous word's clause. */
  clause: number;
}

export interface SubjectCandidate {
  text: string;
  /** 0-based word index of the first word in the candidate. */
  wordIndex: number;
  wordIndexes: number[];
  clauseIndex: number;
  reason: "pronoun" | "noun-phrase" | "capitalized";
  confidence: Confidence;
}

export interface NegationToken {
  word: string;
  normalized: string;
  wordIndex: number;
  kind: "nicht" | "kein" | "other";
}

export interface SentenceBracket {
  kind: "modal" | "perfect" | "future" | "passive" | "separable";
  opener: string;
  /** 1-based word position in the whole sentence. */
  openerPosition: number;
  closer: string;
  closerPosition: number;
  complete: boolean;
  labelEn: string;
  labelDe: string;
}

export interface SentenceClause {
  index: number;
  text: string;
  words: string[];
  isSubordinate: boolean;
  connector: string | null;
  finiteVerb: string | null;
  verbPosition: VerbPosition;
  confidence: Confidence | null;
}

export interface ConnectorMatch {
  word: string;
  normalized: string;
  kind: "subordinating" | "coordinating";
  clauseIndex: number;
  wordIndex: number;
}

export interface BilingualFinding {
  id: string;
  title: string;
  explanationEn: string;
  explanationDe: string;
  confidence: Confidence;
}

export interface SentenceAnalysis {
  input: string;
  tokens: SentenceToken[];
  words: string[];
  sentenceType: SentenceType;
  finiteVerb: string | null;
  verbPosition: VerbPosition;
  subjectCandidates: SubjectCandidate[];
  negationTokens: NegationToken[];
  bracket: SentenceBracket | null;
  clauses: SentenceClause[];
  connectors: ConnectorMatch[];
  findings: BilingualFinding[];
}

type VerbKind = "auxiliary" | "modal" | "verb";

interface VerbEntry {
  lemma: string;
  kind: VerbKind;
}

interface TokenDraft {
  raw: string;
  normalized: string;
  isWord: boolean;
  wordPosition: number | null;
}

interface WordToken {
  raw: string;
  normalized: string;
  wordIndex: number;
  clauseIndex: number;
}

interface ClauseInfo {
  index: number;
  words: WordToken[];
  isSubordinate: boolean;
  connector: ConnectorMatch | null;
  text: string;
}

interface ClauseVerb {
  word: WordToken;
  entry: VerbEntry;
  localIndex: number;
  position: VerbPosition;
  confidence: Confidence;
  source: "lexicon" | "ending" | "imperative";
}

interface ClauseState extends ClauseInfo {
  detected: ClauseVerb | null;
}

type Terminal = "." | "!" | "?" | null;

const TOKEN_PATTERN =
  /[A-Za-zÄÖÜäöüßẞ0-9]+(?:['’][A-Za-zÄÖÜäöüßẞ0-9]+)*(?:-[A-Za-zÄÖÜäöüßẞ0-9]+)*|[.!?,;:()"„“”…]/g;

const SUBORDINATORS = new Set([
  "weil",
  "dass",
  "wenn",
  "obwohl",
  "bevor",
  "nachdem",
  "als",
  "ob",
]);

const COORDINATORS = new Set([
  "und",
  "oder",
  "aber",
  "denn",
  "sondern",
  "doch",
  "deshalb",
  "darum",
  "deswegen",
  "trotzdem",
]);

const QUESTION_WORDS = new Set([
  "wer",
  "was",
  "wo",
  "wohin",
  "woher",
  "wann",
  "wie",
  "warum",
  "wieso",
  "weshalb",
  "welcher",
  "welche",
  "welches",
  "welchen",
  "welchem",
]);

const NOMINATIVE_PRONOUNS = new Set([
  "ich",
  "du",
  "er",
  "sie",
  "es",
  "wir",
  "ihr",
  "man",
]);

const DETERMINERS = new Set([
  "der",
  "die",
  "das",
  "den",
  "dem",
  "des",
  "ein",
  "eine",
  "einen",
  "einem",
  "einer",
  "eines",
  "kein",
  "keine",
  "keinen",
  "keinem",
  "keiner",
  "keines",
  "mein",
  "meine",
  "meinen",
  "meinem",
  "meiner",
  "meines",
  "dein",
  "deine",
  "deinen",
  "deinem",
  "deiner",
  "deines",
  "sein",
  "seine",
  "seinen",
  "seinem",
  "seiner",
  "seines",
  "ihre",
  "ihren",
  "ihrem",
  "ihrer",
  "ihres",
  "unser",
  "unsere",
  "unseren",
  "unserem",
  "unserer",
  "unseres",
  "euer",
  "eure",
  "euren",
  "eurem",
  "eurer",
  "eures",
  "dieser",
  "diese",
  "dieses",
  "diesen",
  "diesem",
  "jeder",
  "jede",
  "jedes",
  "jeden",
  "jedem",
  "welcher",
  "welche",
  "welches",
  "welchen",
  "welchem",
  "mancher",
  "manche",
  "manches",
  "manchen",
  "manchem",
  "solcher",
  "solche",
  "solches",
  "solchen",
  "solchem",
  "alle",
  "allen",
  "allem",
  "beide",
  "beiden",
]);

const DETERMINATIVE_PRONOUNS = new Set([
  "das",
  "der",
  "die",
  "dies",
  "dieser",
  "diese",
  "dieses",
]);

const PREPOSITIONS = new Set([
  "in",
  "im",
  "am",
  "an",
  "auf",
  "aus",
  "bei",
  "beim",
  "mit",
  "nach",
  "von",
  "vom",
  "vor",
  "für",
  "über",
  "unter",
  "hinter",
  "neben",
  "zwischen",
  "seit",
  "ohne",
  "um",
  "durch",
  "gegen",
  "bis",
  "zu",
  "zum",
  "zur",
  "entlang",
  "wegen",
  "trotz",
  "statt",
  "pro",
  "je",
  "ab",
]);

const NON_VERB_WORDS = new Set([
  ...SUBORDINATORS,
  ...COORDINATORS,
  ...QUESTION_WORDS,
  ...DETERMINERS,
  ...PREPOSITIONS,
  "ich", "du", "er", "sie", "es", "wir", "ihr", "man", "mich", "dich",
  "sich", "uns", "euch", "mir", "dir", "ihm", "ihnen", "ihn", "ihnen",
  "nicht", "kein", "keine", "keinen", "keinem", "keiner", "keines",
  "keins", "nichts", "nie", "niemals", "niemand", "niemanden", "weder",
  "heute", "morgen", "gestern", "übermorgen", "vorgestern", "jetzt",
  "immer", "oft", "manchmal", "bald", "wieder", "schon", "noch", "hier",
  "dort", "da", "dann", "danach", "zuerst", "zuletzt", "später", "früher",
  "früh", "spät", "morgens", "abends", "mittags", "nachts", "montags",
  "dienstags", "mittwochs", "donnerstags", "freitags", "samstags",
  "sonntags", "gern", "lieber", "sehr", "auch", "nur", "bitte", "danke",
  "ja", "nein", "doch", "mal", "so", "zusammen", "allein", "oben", "unten",
  "hinten", "vorne", "innen", "außen", "überall", "nirgends", "vielleicht",
  "natürlich", "leider", "hoffentlich", "endlich", "sofort", "gleich",
  "fast", "etwa", "ungefähr", "mindestens", "höchstens", "insgesamt",
  "genug", "viel", "wenig", "mehr", "weniger", "hallo", "tschüss",
  "guten", "tag", "gut", "schlecht", "groß", "klein", "schön", "neu",
  "alt", "jung", "krank", "müde", "glücklich", "traurig", "schnell",
  "langsam", "lecker", "teuer", "billig", "einfach", "schwer", "leicht",
  "lustig", "ruhig", "laut", "warm", "kalt", "heiß", "kühl", "nett",
  "freundlich", "wichtig", "richtig", "falsch", "offen", "geschlossen",
  "frei", "besetzt", "rot", "blau", "grün", "gelb", "schwarz", "weiß",
  "braun", "grau", "bunt", "satt", "hungrig", "durstig", "verheiratet",
  "ledig", "fertig", "bereit", "sicher", "klar", "verschieden", "letzte",
  "letzten", "letzter", "letztes", "nächste", "nächsten", "nächster",
  "nächstes", "erste", "ersten", "erster", "erstes", "zweite", "zweiten",
  "zweiter", "zweites", "dritte", "dritten", "dritter", "drittes",
  "interessant", "langweilig", "bekannt", "beliebt", "gefährlich",
  "vorsichtig", "ordentlich", "pünktlich", "höflich", "ehrlich", "klug",
  "dumm", "stark", "schwach", "dick", "dünn", "hoch", "tief", "breit",
  "eng", "kurz", "lang", "voll", "leer", "sauber", "schmutzig", "hell",
  "dunkel", "weich", "hart", "süß", "sauer", "salzig", "scharf", "mild",
  "frisch", "reif", "roh", "erst", "selbst", "sonst", "fast", "fest",
  "weit", "bunt", "kalt", "satt", "fit", "genug", "offen", "eben",
  "meinen", "deinen", "seinen", "ihren", "unseren", "euren",
]);

const FINITE_LEXICON = new Map<string, VerbEntry>();

function registerVerb(lemma: string, kind: VerbKind, forms: string[]): void {
  for (const form of forms) {
    FINITE_LEXICON.set(form.toLowerCase(), { lemma, kind });
  }
}

registerVerb("sein", "auxiliary", [
  "bin", "bist", "ist", "sind", "seid", "war", "warst", "waren", "wart",
  "sei", "seist", "seien", "seiet",
]);
registerVerb("haben", "auxiliary", [
  "habe", "hast", "hat", "haben", "habt", "hatte", "hattest", "hatten",
  "hattet",
]);
registerVerb("werden", "auxiliary", [
  "werde", "wirst", "wird", "werden", "werdet", "wurde", "wurdest",
  "wurden", "wurdet",
]);
registerVerb("können", "modal", [
  "kann", "kannst", "können", "könnt", "konnte", "konntest", "konnten",
  "konntet",
]);
registerVerb("müssen", "modal", [
  "muss", "musst", "müssen", "müsst", "musste", "musstest", "mussten",
  "musstet",
]);
registerVerb("dürfen", "modal", [
  "darf", "darfst", "dürfen", "dürft", "durfte", "durftest", "durften",
  "durftet",
]);
registerVerb("sollen", "modal", [
  "soll", "sollst", "sollen", "sollt", "sollte", "solltest", "sollten",
  "solltet",
]);
registerVerb("wollen", "modal", [
  "will", "willst", "wollen", "wollt", "wollte", "wolltest", "wollten",
  "wolltet",
]);
registerVerb("mögen", "modal", [
  "mag", "magst", "mögen", "mögt", "mochte", "mochtest", "mochten",
  "mochtet", "möchte", "möchtest", "möchten", "möchtet",
]);
registerVerb("lernen", "verb", [
  "lerne", "lernst", "lernt", "lernen", "lernte", "lerntest", "lernten",
  "lerntet",
]);
registerVerb("wohnen", "verb", [
  "wohne", "wohnst", "wohnt", "wohnen", "wohnte", "wohntest", "wohnten",
  "wohntet",
]);
registerVerb("kommen", "verb", [
  "komme", "kommst", "kommt", "kommen", "kam", "kamst", "kamen", "kamt",
]);
registerVerb("gehen", "verb", [
  "gehe", "gehst", "geht", "gehen", "ging", "gingst", "gingen", "gingt",
]);
registerVerb("sprechen", "verb", [
  "spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprach",
  "sprachst", "sprachen", "spracht",
]);
registerVerb("arbeiten", "verb", [
  "arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitete",
  "arbeitetest", "arbeiteten", "arbeitetet",
]);
registerVerb("spielen", "verb", [
  "spiele", "spielst", "spielt", "spielen", "spielte", "spieltest",
  "spielten", "spieltet",
]);
registerVerb("machen", "verb", [
  "mache", "machst", "macht", "machen", "machte", "machtest", "machten",
  "machtet",
]);
registerVerb("kaufen", "verb", [
  "kaufe", "kaufst", "kauft", "kaufen", "kaufte", "kauftest", "kauften",
  "kauftet",
]);
registerVerb("trinken", "verb", [
  "trinke", "trinkst", "trinkt", "trinken", "trank", "trankst", "tranken",
  "trankt",
]);
registerVerb("essen", "verb", [
  "esse", "isst", "esst", "essen", "aß", "aßt", "aßen",
]);
registerVerb("lesen", "verb", [
  "lese", "liest", "lest", "lesen", "las", "lasest", "lasen", "last",
]);
registerVerb("schreiben", "verb", [
  "schreibe", "schreibst", "schreibt", "schreiben", "schrieb",
  "schriebst", "schrieben", "schriebt",
]);
registerVerb("fahren", "verb", [
  "fahre", "fährst", "fahrt", "fährt", "fahren", "fuhr", "fuhrst",
  "fuhren", "fuhrt",
]);
registerVerb("fliegen", "verb", [
  "fliege", "fliegst", "fliegt", "fliegen", "flog", "flogst", "flogen",
  "flogt",
]);
registerVerb("sehen", "verb", [
  "sehe", "siehst", "sieht", "sehen", "seht", "sah", "sahst", "sahen",
  "saht",
]);
registerVerb("hören", "verb", [
  "höre", "hörst", "hört", "hören", "hörte", "hörtest", "hörten", "hörtet",
]);
registerVerb("helfen", "verb", [
  "helfe", "hilfst", "hilft", "helfen", "helft", "half", "halfst", "halfen",
  "halft",
]);
registerVerb("bleiben", "verb", [
  "bleibe", "bleibst", "bleibt", "bleiben", "blieb", "bliebst", "blieben",
  "bliebt",
]);
registerVerb("heißen", "verb", [
  "heiße", "heißt", "heißen", "hieß", "hießt", "hießen",
]);
registerVerb("suchen", "verb", [
  "suche", "suchst", "sucht", "suchen", "suchte", "suchtest", "suchten",
  "suchtet",
]);
registerVerb("finden", "verb", [
  "finde", "findest", "findet", "finden", "fand", "fandst", "fanden",
  "fandet",
]);
registerVerb("geben", "verb", [
  "gebe", "gibst", "gibt", "geben", "gebt", "gab", "gabst", "gaben", "gabt",
]);
registerVerb("nehmen", "verb", [
  "nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nahm", "nahmst", "nahmen",
  "nahmt",
]);
registerVerb("bringen", "verb", [
  "bringe", "bringst", "bringt", "bringen", "brachte", "brachtest",
  "brachten", "brachtet",
]);
registerVerb("warten", "verb", [
  "warte", "wartest", "wartet", "warten", "wartete", "wartetest",
  "warteten", "wartetet",
]);
registerVerb("stehen", "verb", [
  "stehe", "stehst", "steht", "stehen", "stand", "standst", "standen",
  "standet",
]);
registerVerb("sitzen", "verb", [
  "sitze", "sitzt", "sitzen", "saß", "saßest", "saßen", "saßt",
]);
registerVerb("liegen", "verb", [
  "liege", "liegst", "liegt", "liegen", "lag", "lagst", "lagen", "lagt",
]);
registerVerb("schlafen", "verb", [
  "schlafe", "schläfst", "schläft", "schlafen", "schlaft", "schlief",
  "schliefst", "schliefen", "schlieft",
]);
registerVerb("laufen", "verb", [
  "laufe", "läufst", "läuft", "laufen", "lauft", "lief", "liefst", "liefen",
  "lieft",
]);
registerVerb("tanzen", "verb", [
  "tanze", "tanzt", "tanzen", "tanzte", "tanztest", "tanzten", "tanztet",
]);
registerVerb("singen", "verb", [
  "singe", "singst", "singt", "singen", "sang", "sangst", "sangen", "sangt",
]);
registerVerb("kochen", "verb", [
  "koche", "kochst", "kocht", "kochen", "kochte", "kochtest", "kochten",
  "kochtet",
]);
registerVerb("bezahlen", "verb", [
  "bezahle", "bezahlst", "bezahlt", "bezahlen", "bezahlte", "bezahltest",
  "bezahlten", "bezahltet",
]);
registerVerb("verstehen", "verb", [
  "verstehe", "verstehst", "versteht", "verstehen", "verstand",
  "verstandst", "verstanden", "verstandet",
]);
registerVerb("fragen", "verb", [
  "frage", "fragst", "fragt", "fragen", "fragte", "fragtest", "fragten",
  "fragtet",
]);
registerVerb("antworten", "verb", [
  "antworte", "antwortest", "antwortet", "antworten", "antwortete",
  "antwortetest", "antworteten", "antwortetet",
]);
registerVerb("brauchen", "verb", [
  "brauche", "brauchst", "braucht", "brauchen", "brauchte", "brauchtest",
  "brauchten", "brauchtet",
]);
registerVerb("kennen", "verb", [
  "kenne", "kennst", "kennt", "kennen", "kannte", "kanntest", "kannten",
  "kanntet",
]);
registerVerb("wissen", "verb", [
  "weiß", "weißt", "wissen", "wisst", "wusste", "wusstest", "wussten",
  "wusstet",
]);
registerVerb("glauben", "verb", [
  "glaube", "glaubst", "glaubt", "glauben", "glaubte", "glaubtest",
  "glaubten", "glaubtet",
]);
registerVerb("sagen", "verb", [
  "sage", "sagst", "sagt", "sagen", "sagte", "sagtest", "sagten", "sagtet",
]);
registerVerb("zeigen", "verb", [
  "zeige", "zeigst", "zeigt", "zeigen", "zeigte", "zeigtest", "zeigten",
  "zeigtet",
]);
registerVerb("öffnen", "verb", [
  "öffne", "öffnest", "öffnet", "öffnen", "öffnete", "öffnetest",
  "öffneten", "öffnetet",
]);
registerVerb("schließen", "verb", [
  "schließe", "schließt", "schließen", "schloss", "schlossest", "schlossen",
  "schlosst",
]);
registerVerb("beginnen", "verb", [
  "beginne", "beginnst", "beginnt", "beginnen", "begann", "begannst",
  "begannen", "begannt",
]);
registerVerb("besuchen", "verb", [
  "besuche", "besuchst", "besucht", "besuchen", "besuchte", "besuchtest",
  "besuchten", "besuchtet",
]);
registerVerb("erzählen", "verb", [
  "erzähle", "erzählst", "erzählt", "erzählen", "erzählte", "erzähltest",
  "erzählten", "erzähltet",
]);
registerVerb("reisen", "verb", [
  "reise", "reist", "reisen", "reiste", "reistest", "reisten", "reistet",
]);
registerVerb("schauen", "verb", [
  "schaue", "schaust", "schaut", "schauen", "schaute", "schautest",
  "schauten", "schautet",
]);
registerVerb("putzen", "verb", [
  "putze", "putzt", "putzen", "putzte", "putztest", "putzten", "putztet",
]);
registerVerb("baden", "verb", [
  "bade", "badest", "badet", "baden", "badete", "badetest", "badeten",
  "badetet",
]);
registerVerb("duschen", "verb", [
  "dusche", "duschst", "duscht", "duschen", "duschte", "duschtest",
  "duschten", "duschtet",
]);
registerVerb("frühstücken", "verb", [
  "frühstücke", "frühstückst", "frühstückt", "frühstücken", "frühstückte",
  "frühstücktest", "frühstückten", "frühstücktet",
]);
registerVerb("gehören", "verb", [
  "gehöre", "gehörst", "gehört", "gehören", "gehörte", "gehörtest",
  "gehörten", "gehörtet",
]);
registerVerb("fangen", "verb", [
  "fange", "fängst", "fängt", "fangen", "fing", "fingst", "fingen", "fingt",
]);
registerVerb("rufen", "verb", [
  "rufe", "rufst", "ruft", "rufen", "rief", "riefst", "riefen", "rieft",
]);
registerVerb("holen", "verb", [
  "hole", "holst", "holt", "holen", "holte", "holtest", "holten", "holtet",
]);
registerVerb("räumen", "verb", [
  "räume", "räumst", "räumt", "räumen", "räumte", "räumtest", "räumten",
  "räumtet",
]);
registerVerb("laden", "verb", [
  "lade", "lädst", "lädt", "laden", "lud", "ludst", "luden", "ludet",
]);
registerVerb("tragen", "verb", [
  "trage", "trägst", "trägt", "tragen", "trug", "trugst", "trugen",
  "truget",
]);
registerVerb("treffen", "verb", [
  "treffe", "triffst", "trifft", "treffen", "traf", "trafst", "trafen",
  "traft",
]);
registerVerb("lassen", "verb", [
  "lasse", "lässt", "lassen", "lasst", "ließ", "ließt", "ließen",
]);
registerVerb("tun", "verb", [
  "tue", "tust", "tut", "tun", "tat", "tatst", "taten", "tatet",
]);
registerVerb("denken", "verb", [
  "denke", "denkst", "denkt", "denken", "dachte", "dachtest", "dachten",
  "dachtet",
]);
registerVerb("vergessen", "verb", [
  "vergesse", "vergisst", "vergessen", "vergaß", "vergaßt", "vergaßen",
]);
registerVerb("verlieren", "verb", [
  "verliere", "verlierst", "verliert", "verlieren", "verlor", "verlorst",
  "verloren", "verlort",
]);
registerVerb("schmecken", "verb", [
  "schmecke", "schmeckst", "schmeckt", "schmecken", "schmeckte",
  "schmecktest", "schmeckten", "schmecktet",
]);
registerVerb("passen", "verb", [
  "passe", "passt", "passen", "passte", "passtest", "passten", "passtet",
]);
registerVerb("fehlen", "verb", [
  "fehle", "fehlst", "fehlt", "fehlen", "fehlte", "fehltest", "fehlten",
  "fehltet",
]);

const IMPERATIVE_LEXICON = new Map<string, VerbEntry>();

function registerImperative(lemma: string, forms: string[]): void {
  for (const form of forms) {
    IMPERATIVE_LEXICON.set(form.toLowerCase(), { lemma, kind: "verb" });
  }
}

registerImperative("lernen", ["lern", "lerne", "lernt"]);
registerImperative("wohnen", ["wohn", "wohne", "wohnt"]);
registerImperative("kommen", ["komm", "komme", "kommt"]);
registerImperative("gehen", ["geh", "gehe", "geht"]);
registerImperative("sprechen", ["sprich", "sprecht"]);
registerImperative("arbeiten", ["arbeite", "arbeitet"]);
registerImperative("spielen", ["spiel", "spiele", "spielt"]);
registerImperative("machen", ["mach", "mache", "macht"]);
registerImperative("kaufen", ["kauf", "kaufe", "kauft"]);
registerImperative("trinken", ["trink", "trinke", "trinkt"]);
registerImperative("essen", ["iss", "esst"]);
registerImperative("lesen", ["lies", "lest"]);
registerImperative("schreiben", ["schreib", "schreibe", "schreibt"]);
registerImperative("fahren", ["fahr", "fahre", "fahrt"]);
registerImperative("fliegen", ["flieg", "fliege", "fliegt"]);
registerImperative("sehen", ["sieh", "seht"]);
registerImperative("hören", ["hör", "höre", "hört"]);
registerImperative("helfen", ["hilf", "helft"]);
registerImperative("bleiben", ["bleib", "bleibe", "bleibt"]);
registerImperative("sein", ["sei", "seid"]);
registerImperative("haben", ["hab", "habe", "habt"]);
registerImperative("werden", ["werde", "werdet"]);
registerImperative("suchen", ["such", "suche", "sucht"]);
registerImperative("finden", ["finde", "findet"]);
registerImperative("geben", ["gib", "gebt"]);
registerImperative("nehmen", ["nimm", "nehmt"]);
registerImperative("bringen", ["bring", "bringe", "bringt"]);
registerImperative("warten", ["warte", "wartet"]);
registerImperative("stehen", ["steh", "stehe", "steht"]);
registerImperative("sitzen", ["sitz", "sitze", "sitzt"]);
registerImperative("liegen", ["lieg", "liege", "liegt"]);
registerImperative("schlafen", ["schlaf", "schlafe", "schlaft"]);
registerImperative("laufen", ["lauf", "laufe", "lauft"]);
registerImperative("tanzen", ["tanz", "tanze", "tanzt"]);
registerImperative("singen", ["sing", "singe", "singt"]);
registerImperative("kochen", ["koch", "koche", "kocht"]);
registerImperative("bezahlen", ["bezahl", "bezahle", "bezahlt"]);
registerImperative("verstehen", ["versteh", "versteht"]);
registerImperative("fragen", ["frag", "frage", "fragt"]);
registerImperative("antworten", ["antworte", "antwortet"]);
registerImperative("brauchen", ["brauch", "brauche", "braucht"]);
registerImperative("öffnen", ["öffne", "öffnet"]);
registerImperative("schließen", ["schließe", "schließt"]);
registerImperative("besuchen", ["besuch", "besuche", "besucht"]);
registerImperative("erzählen", ["erzähl", "erzähle", "erzählt"]);
registerImperative("schauen", ["schau", "schaue", "schaut"]);

const INFINITIVE_SET = new Set<string>([
  ...Array.from(FINITE_LEXICON.values()).map((entry) => entry.lemma),
  "sein", "haben", "werden", "können", "müssen", "dürfen", "sollen",
  "wollen", "mögen", "möchten", "aufstehen", "einkaufen", "anfangen",
  "aufmachen", "zumachen", "anrufen", "mitkommen", "fernsehen", "aussehen",
  "einladen", "abholen", "aufräumen", "zuhören", "mitbringen", "aufwachen",
  "einsteigen", "aussteigen", "umsteigen", "ankommen", "abfahren", "einpacken",
  "auspacken", "anziehen", "ausziehen", "umziehen", "vorbereiten",
  "stattfinden", "teilnehmen", "kennenlernen", "mitnehmen", "weitergehen",
  "zurückkommen", "weggehen", "aufsuchen", "aufpassen", "ausgehen",
  "einschlafen", "aufschreiben", "vorlesen", "nachsprechen", "wiederholen",
  "telefonieren", "probieren", "studieren", "funktionieren", "passieren",
  "interessieren", "schmecken", "gefallen", "passen", "fehlen", "klappen",
  "landen", "regnen", "schneien", "scheinen", "gelingen", "hängen", "legen",
  "stellen", "setzen", "werfen", "versuchen", "diskutieren", "organisieren",
  "besprechen", "beschreiben", "vergleichen", "verbinden", "verdienen",
  "gewinnen", "verlassen", "reisen", "träumen", "lachen", "weinen",
  "lächeln", "winken", "kosten", "bestellen", "reservieren", "waschen",
  "backen", "zubereiten", "servieren", "lieben", "hassen", "unterstützen",
  "üben", "reden", "zeichnen", "malen", "aufhören", "weitermachen",
  "mitmachen",
]);

const PARTICIPLE_SET = new Set<string>([
  "gelernt", "gemacht", "gespielt", "gekauft", "getrunken", "gegessen",
  "gelesen", "geschrieben", "gesehen", "gehört", "gesprochen", "gearbeitet",
  "gewohnt", "gefahren", "geflogen", "gekommen", "gegangen", "geblieben",
  "geholfen", "getroffen", "genommen", "gegeben", "gebracht", "verstanden",
  "bezahlt", "besucht", "erzählt", "gesucht", "gefunden", "gewartet",
  "gestanden", "gesessen", "gelegen", "geschlafen", "gelaufen", "getanzt",
  "gesungen", "gekocht", "gefragt", "geantwortet", "gebraucht", "gekannt",
  "gewusst", "gedacht", "geöffnet", "geschlossen", "begonnen", "getragen",
  "verloren", "vergessen", "gelassen", "gefrühstückt", "geputzt", "gebadet",
  "geduscht", "gehört", "gehabt", "gewesen", "geworden", "geblieben",
  "angerufen", "eingekauft", "aufgestanden", "ferngesehen", "angekommen",
  "abgeholt", "eingeladen", "aufgeräumt", "zugehört", "mitgebracht",
  "aufgemacht", "zugemacht", "ausgesehen", "angezogen", "ausgezogen",
  "umgezogen", "aufgewacht", "eingeschlafen", "eingestiegen", "ausgestiegen",
  "umgestiegen", "abgefahren", "mitgenommen", "vorbereitet",
  "stattgefunden", "teilgenommen", "kennengelernt", "weitergemacht",
  "verkauft", "verbracht", "vermisst", "getroffen", "gefallen", "geholfen",
  "geschmeckt", "gepasst", "gefehlt", "gelacht", "geweint", "gewaschen",
  "gebacken", "bestellt", "reserviert", "studiert", "probiert",
  "telefoniert", "funktioniert", "interessiert",
]);

const SEPARABLE_ALLOWED: Record<string, string[]> = {
  stehen: ["auf", "bei", "aus", "still"],
  kaufen: ["ein"],
  rufen: ["an", "auf", "zu"],
  machen: ["auf", "zu", "an", "aus", "mit"],
  kommen: ["mit", "an", "nach", "zurück", "weg"],
  gehen: ["aus", "mit", "weg", "weiter", "zurück", "ein", "an", "los"],
  fahren: ["ab", "los", "mit", "zurück", "weg"],
  fangen: ["an"],
  hören: ["zu", "auf"],
  sehen: ["aus", "zu", "fern"],
  räumen: ["auf"],
  laden: ["ein", "aus"],
  holen: ["ab", "ein", "zurück"],
  schreiben: ["auf", "mit", "zu", "weiter"],
  lesen: ["vor", "mit", "nach"],
  spielen: ["mit", "vor"],
  bringen: ["mit", "zu"],
  nehmen: ["mit", "teil", "weg", "zu"],
  schlafen: ["ein"],
  arbeiten: ["mit", "zusammen"],
  passen: ["auf"],
  suchen: ["auf"],
  finden: ["statt"],
};

function isCapitalizedWord(raw: string): boolean {
  return /^[A-ZÄÖÜẞ]/.test(raw);
}

function tokenize(input: string): TokenDraft[] {
  const matches = input.match(TOKEN_PATTERN) ?? [];
  let wordCount = 0;
  return matches.map((raw) => {
    const isWord = /^[A-Za-zÄÖÜäöüßẞ0-9]/.test(raw);
    return {
      raw,
      normalized: raw.toLowerCase(),
      isWord,
      wordPosition: isWord ? ++wordCount : null,
    };
  });
}

function detectTerminal(tokens: TokenDraft[]): Terminal {
  for (let i = tokens.length - 1; i >= 0; i--) {
    const token = tokens[i];
    if (token.raw === "." || token.raw === "!" || token.raw === "?") {
      return token.raw;
    }
    if (token.isWord) return null;
  }
  return null;
}

function detectAllCaps(words: WordToken[]): boolean {
  const letterWords = words.filter((word) => /[A-Za-zÄÖÜäöüßẞ]/.test(word.raw));
  if (letterWords.length === 0) return false;
  return letterWords.every(
    (word) => word.raw === word.raw.toUpperCase() && word.raw !== word.raw.toLowerCase(),
  );
}

interface RawEndingInference {
  entry: VerbEntry;
  confidence: Confidence;
}

function inferEndingVerb(
  raw: string,
  normalized: string,
  options: { allowCapitalized: boolean; allowWeak: boolean },
): RawEndingInference | null {
  if (normalized.length < 4) return null;
  if (!/^[a-zäöüß]+$/.test(normalized)) return null;
  if (NON_VERB_WORDS.has(normalized)) return null;
  if (FINITE_LEXICON.has(normalized) || IMPERATIVE_LEXICON.has(normalized)) return null;
  if (isCapitalizedWord(raw) && !options.allowCapitalized) return null;
  if (isCapitalizedWord(raw) && normalized.length < 5) return null;
  if (
    PARTICIPLE_SET.has(normalized) ||
    /^ge[a-zäöüß]{2,}(t|en)$/.test(normalized) ||
    /^[a-zäöüß]{3,}iert$/.test(normalized)
  ) {
    return null;
  }
  if (/(st|est)$/.test(normalized)) {
    return { entry: { lemma: normalized, kind: "verb" }, confidence: "medium" };
  }
  if (/t$/.test(normalized)) {
    return { entry: { lemma: normalized, kind: "verb" }, confidence: "medium" };
  }
  if (options.allowWeak) {
    if (/(en|ern|eln)$/.test(normalized)) {
      return { entry: { lemma: normalized, kind: "verb" }, confidence: "low" };
    }
    if (/e$/.test(normalized)) {
      return { entry: { lemma: normalized, kind: "verb" }, confidence: "low" };
    }
  }
  return null;
}

function containsVerbLike(words: WordToken[], startIndex: number): boolean {
  for (let i = startIndex; i < words.length; i++) {
    const word = words[i];
    if (FINITE_LEXICON.has(word.normalized)) return true;
    if (
      inferEndingVerb(word.raw, word.normalized, {
        allowCapitalized: false,
        allowWeak: true,
      })
    ) {
      return true;
    }
  }
  return false;
}

function clauseEndsFiniteLike(words: WordToken[], indexes: number[]): boolean {
  if (indexes.length === 0) return false;
  const last = words[indexes[indexes.length - 1]];
  if (FINITE_LEXICON.has(last.normalized)) return true;
  return (
    inferEndingVerb(last.raw, last.normalized, {
      allowCapitalized: false,
      allowWeak: true,
    }) !== null
  );
}

function looksLikeMainClauseVerb(word: WordToken): boolean {
  if (FINITE_LEXICON.has(word.normalized)) return true;
  return (
    inferEndingVerb(word.raw, word.normalized, {
      allowCapitalized: false,
      allowWeak: true,
    }) !== null
  );
}

function clauseStartsSubordinateSeed(
  words: WordToken[],
  clauseIndexes: number[],
): boolean {
  if (clauseIndexes.length === 0) return false;
  const first = words[clauseIndexes[0]].normalized;
  if (!SUBORDINATORS.has(first)) return false;
  if (first === "als") return clauseEndsFiniteLike(words, clauseIndexes);
  return true;
}

function splitClauses(words: WordToken[], tokens: TokenDraft[]): number[][] {
  const precededByBoundary: boolean[] = [];
  let boundary = false;
  let wordCursor = 0;
  for (const token of tokens) {
    if (!token.isWord) {
      if (token.raw === "," || token.raw === ";") boundary = true;
      continue;
    }
    precededByBoundary[wordCursor] = boundary;
    boundary = false;
    wordCursor++;
  }

  const clauses: number[][] = [];
  let current: number[] = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    let startNew = false;
    if (current.length > 0) {
      if (precededByBoundary[i]) {
        if (SUBORDINATORS.has(word.normalized)) {
          startNew = true;
        } else if (COORDINATORS.has(word.normalized)) {
          startNew = containsVerbLike(words, i + 1);
        } else if (
          clauseStartsSubordinateSeed(words, current) &&
          looksLikeMainClauseVerb(word)
        ) {
          startNew = true;
        }
      } else if (i > current[0]) {
        if (
          SUBORDINATORS.has(word.normalized) &&
          containsVerbLike(words, i + 1)
        ) {
          startNew = true;
        } else if (
          COORDINATORS.has(word.normalized) &&
          containsVerbLike(words, i + 1)
        ) {
          startNew = true;
        }
      }
    }
    if (startNew) {
      clauses.push(current);
      current = [];
    }
    current.push(i);
  }
  if (current.length > 0) clauses.push(current);
  return clauses;
}

function lookupFinite(
  word: WordToken,
  allowCapitalized: boolean,
  allCaps: boolean,
): VerbEntry | null {
  const entry = FINITE_LEXICON.get(word.normalized);
  if (!entry) return null;
  if (!allCaps && isCapitalizedWord(word.raw) && !allowCapitalized) return null;
  return entry;
}

function findImperativeStart(
  clauseWords: WordToken[],
  terminal: Terminal,
  allCaps: boolean,
): { word: WordToken; entry: VerbEntry; confidence: Confidence } | null {
  if (terminal === "?" || clauseWords.length === 0) return null;
  const first = clauseWords[0];
  const second = clauseWords[1];
  const secondIsNominative = second
    ? NOMINATIVE_PRONOUNS.has(second.normalized)
    : false;
  const explicit = IMPERATIVE_LEXICON.get(first.normalized);
  if (explicit && !secondIsNominative) {
    return { word: first, entry: explicit, confidence: "high" };
  }
  if (
    INFINITIVE_SET.has(first.normalized) &&
    second &&
    (second.raw === "Sie" || (allCaps && second.normalized === "sie"))
  ) {
    return {
      word: first,
      entry: { lemma: first.normalized, kind: "verb" },
      confidence: "medium",
    };
  }
  return null;
}

function mainClausePosition(
  localIndex: number,
  clauseIndex: number,
  previousClauseWasSubordinate: boolean,
): VerbPosition {
  if (clauseIndex > 0 && previousClauseWasSubordinate && localIndex === 0) {
    return 2;
  }
  return localIndex === 0 ? 1 : 2;
}

function analyzeClauseVerb(
  clauseWords: WordToken[],
  clauseIndex: number,
  isSubordinate: boolean,
  terminal: Terminal,
  previousClauseWasSubordinate: boolean,
  allCaps: boolean,
): ClauseVerb | null {
  const len = clauseWords.length;
  if (len === 0) return null;

  if (isSubordinate) {
    const last = clauseWords[len - 1];
    const lastLexicon = lookupFinite(last, allCaps, allCaps);
    if (lastLexicon) {
      return {
        word: last,
        entry: lastLexicon,
        localIndex: len - 1,
        position: "final",
        confidence: "high",
        source: "lexicon",
      };
    }
    const lastInference = inferEndingVerb(last.raw, last.normalized, {
      allowCapitalized: allCaps,
      allowWeak: true,
    });
    if (lastInference) {
      return {
        word: last,
        entry: lastInference.entry,
        localIndex: len - 1,
        position: "final",
        confidence: lastInference.confidence,
        source: "ending",
      };
    }
    for (let i = len - 2; i >= 0; i--) {
      const word = clauseWords[i];
      const entry = lookupFinite(word, allCaps, allCaps);
      if (entry) {
        return {
          word,
          entry,
          localIndex: i,
          position: i === 0 ? 1 : 2,
          confidence: "high",
          source: "lexicon",
        };
      }
      const inferred = inferEndingVerb(word.raw, word.normalized, {
        allowCapitalized: allCaps,
        allowWeak: i > 0,
      });
      if (inferred) {
        return {
          word,
          entry: inferred.entry,
          localIndex: i,
          position: i === 0 ? 1 : 2,
          confidence: inferred.confidence,
          source: "ending",
        };
      }
    }
    return null;
  }

  const imperative = findImperativeStart(clauseWords, terminal, allCaps);
  if (imperative) {
    return {
      word: imperative.word,
      entry: imperative.entry,
      localIndex: 0,
      position:
        clauseIndex > 0 && previousClauseWasSubordinate
          ? 2
          : 1,
      confidence: imperative.confidence,
      source: "imperative",
    };
  }

  const candidates: Array<{
    word: WordToken;
    entry: VerbEntry;
    localIndex: number;
    confidence: Confidence;
    source: "lexicon" | "ending";
  }> = [];

  for (let i = 0; i < len; i++) {
    const word = clauseWords[i];
    const allowCapitalized = allCaps || (i === 0 && terminal !== ".");
    const entry = lookupFinite(word, allowCapitalized, allCaps);
    if (entry) {
      candidates.push({
        word,
        entry,
        localIndex: i,
        confidence: "high",
        source: "lexicon",
      });
    }
  }

  let primary = candidates;
  if (clauseIndex === 0 && terminal === "." && candidates.length > 1) {
    const later = candidates.filter((candidate) => candidate.localIndex > 0);
    if (later.length > 0) primary = later;
  }

  let chosen = primary[0] ?? null;
  if (!chosen) {
    for (let i = 0; i < len; i++) {
      const word = clauseWords[i];
      const allowCapitalized = allCaps || (i === 0 && terminal !== ".");
      const allowWeak =
        i > 0 && !(isCapitalizedWord(word.raw) && !allCaps);
      const inferred = inferEndingVerb(word.raw, word.normalized, {
        allowCapitalized,
        allowWeak,
      });
      if (inferred) {
        chosen = {
          word,
          entry: inferred.entry,
          localIndex: i,
          confidence: inferred.confidence,
          source: "ending",
        };
        break;
      }
    }
  }

  if (!chosen) return null;

  return {
    ...chosen,
    position: mainClausePosition(
      chosen.localIndex,
      clauseIndex,
      previousClauseWasSubordinate,
    ),
  };
}

function determineSentenceType(
  words: WordToken[],
  terminal: Terminal,
  states: ClauseState[],
  mainIndex: number,
  allCaps: boolean,
): SentenceType {
  if (words.length === 0) return "unknown";
  if (terminal === "?") return "question";
  const main = states[mainIndex];
  const firstClause = states[0];
  const imperativeDetected = states.some(
    (state) => state.detected?.source === "imperative",
  );
  const imperativeCue =
    findImperativeStart(firstClause.words, terminal, allCaps) !== null;

  if (terminal === "!") {
    if (imperativeDetected || imperativeCue) return "imperative";
    return main.detected ? "statement" : "unknown";
  }
  if (terminal === ".") {
    if (imperativeDetected) return "imperative";
    return "statement";
  }
  if (imperativeDetected || imperativeCue) return "imperative";
  if (
    main.detected &&
    QUESTION_WORDS.has(firstClause.words[0].normalized)
  ) {
    return "question";
  }
  if (main.detected && main.detected.localIndex === 0) {
    const nextWord = main.words[1];
    if (nextWord && NOMINATIVE_PRONOUNS.has(nextWord.normalized)) {
      return "question";
    }
  }
  return main.detected ? "statement" : "unknown";
}

function isNonNounWord(normalized: string): boolean {
  return (
    NON_VERB_WORDS.has(normalized) ||
    FINITE_LEXICON.has(normalized) ||
    IMPERATIVE_LEXICON.has(normalized) ||
    NOMINATIVE_PRONOUNS.has(normalized)
  );
}

function isModifierWord(word: WordToken): boolean {
  if (isCapitalizedWord(word.raw)) return false;
  if (!/^[a-zäöüß]{2,}$/.test(word.normalized)) return false;
  if (DETERMINERS.has(word.normalized)) return false;
  if (PREPOSITIONS.has(word.normalized)) return false;
  if (FINITE_LEXICON.has(word.normalized)) return false;
  if (NON_VERB_WORDS.has(word.normalized)) return false;
  return true;
}

function findNounAfterDeterminer(words: WordToken[], start: number): number {
  for (let q = start + 1; q < words.length && q <= start + 3; q++) {
    const word = words[q];
    if (
      isCapitalizedWord(word.raw) &&
      !isNonNounWord(word.normalized) &&
      !DETERMINERS.has(word.normalized)
    ) {
      return q;
    }
    if (!isModifierWord(word) || q === start + 3) return -1;
  }
  return -1;
}

function findSubjectCandidates(
  states: ClauseState[],
  sentenceType: SentenceType,
  mainIndex: number,
  allCaps: boolean,
): SubjectCandidate[] {
  const candidates: SubjectCandidate[] = [];
  for (const clause of states) {
    const words = clause.words;
    const consumed = new Set<number>();
    const allowNouns =
      !allCaps &&
      !(sentenceType === "imperative" && clause.index === mainIndex);

    for (let p = 0; p < words.length; p++) {
      if (consumed.has(p)) continue;
      const word = words[p];
      const norm = word.normalized;

      if (NOMINATIVE_PRONOUNS.has(norm)) {
        candidates.push({
          text: word.raw,
          wordIndex: word.wordIndex,
          wordIndexes: [word.wordIndex],
          clauseIndex: clause.index,
          reason: "pronoun",
          confidence: "high",
        });
        consumed.add(p);
        continue;
      }
      if (!allowNouns) continue;

      if (DETERMINERS.has(norm)) {
        const nounIndex = findNounAfterDeterminer(words, p);
        if (nounIndex !== -1) {
          const wordIndexes: number[] = [];
          for (let q = p; q <= nounIndex; q++) {
            wordIndexes.push(words[q].wordIndex);
            consumed.add(q);
          }
          const precededByPreposition =
            p > 0 && PREPOSITIONS.has(words[p - 1].normalized);
          if (!precededByPreposition) {
            candidates.push({
              text: words
                .slice(p, nounIndex + 1)
                .map((item) => item.raw)
                .join(" "),
              wordIndex: word.wordIndex,
              wordIndexes,
              clauseIndex: clause.index,
              reason: "noun-phrase",
              confidence: "medium",
            });
          }
          p = nounIndex;
          continue;
        }
        if (DETERMINATIVE_PRONOUNS.has(norm) && isCapitalizedWord(word.raw)) {
          candidates.push({
            text: word.raw,
            wordIndex: word.wordIndex,
            wordIndexes: [word.wordIndex],
            clauseIndex: clause.index,
            reason: "pronoun",
            confidence: "medium",
          });
          consumed.add(p);
        }
        continue;
      }

      if (!isCapitalizedWord(word.raw)) continue;
      if (isNonNounWord(norm)) continue;
      const precededByPreposition =
        p > 0 && PREPOSITIONS.has(words[p - 1].normalized);
      if (precededByPreposition) continue;

      candidates.push({
        text: word.raw,
        wordIndex: word.wordIndex,
        wordIndexes: [word.wordIndex],
        clauseIndex: clause.index,
        reason: "capitalized",
        confidence: p === 0 ? "medium" : "low",
      });
      consumed.add(p);
    }
  }

  const confidenceRank: Record<Confidence, number> = {
    high: 0,
    medium: 1,
    low: 2,
  };
  const clauseRank = (index: number): number =>
    index === mainIndex ? 0 : index < mainIndex ? 100 + index : 200 + index;

  return candidates.sort((a, b) => {
    const byClause = clauseRank(a.clauseIndex) - clauseRank(b.clauseIndex);
    if (byClause !== 0) return byClause;
    const byConfidence =
      confidenceRank[a.confidence] - confidenceRank[b.confidence];
    if (byConfidence !== 0) return byConfidence;
    return a.wordIndex - b.wordIndex;
  });
}

function findNegations(words: WordToken[]): NegationToken[] {
  const result: NegationToken[] = [];
  for (const word of words) {
    const norm = word.normalized;
    if (norm === "nicht") {
      result.push({
        word: word.raw,
        normalized: norm,
        wordIndex: word.wordIndex,
        kind: "nicht",
      });
    } else if (
      ["kein", "keine", "keinen", "keinem", "keiner", "keines", "keins"].includes(norm)
    ) {
      result.push({
        word: word.raw,
        normalized: norm,
        wordIndex: word.wordIndex,
        kind: "kein",
      });
    } else if (
      ["nie", "niemals", "nichts", "niemand", "niemanden", "weder"].includes(norm)
    ) {
      result.push({
        word: word.raw,
        normalized: norm,
        wordIndex: word.wordIndex,
        kind: "other",
      });
    }
  }
  return result;
}

function isParticipleLike(word: WordToken, allCaps: boolean): boolean {
  const norm = word.normalized;
  if (PARTICIPLE_SET.has(norm)) return true;
  if (!allCaps && isCapitalizedWord(word.raw)) return false;
  if (NON_VERB_WORDS.has(norm)) return false;
  return (
    /^ge[a-zäöüß]{2,}(t|en)$/.test(norm) ||
    /^[a-zäöüß]{3,}iert$/.test(norm)
  );
}

function isInfinitiveLike(word: WordToken, allCaps: boolean): boolean {
  const norm = word.normalized;
  if (NON_VERB_WORDS.has(norm)) return false;
  if (!allCaps && isCapitalizedWord(word.raw)) return false;
  if (INFINITIVE_SET.has(norm)) return true;
  if (
    PARTICIPLE_SET.has(norm) ||
    /^ge[a-zäöüß]{2,}(t|en)$/.test(norm) ||
    /^[a-zäöüß]{3,}iert$/.test(norm)
  ) {
    return false;
  }
  return /(en|ern|eln)$/.test(norm) && norm.length >= 4;
}

function buildBracket(
  clause: ClauseState,
  allCaps: boolean,
): SentenceBracket | null {
  const detected = clause.detected;
  if (!detected) return null;
  const words = clause.words;
  const openerLocal = detected.localIndex;
  const lastIndex = words.length - 1;
  if (openerLocal >= lastIndex) return null;

  const entry = detected.entry;
  const findBack = (predicate: (word: WordToken) => boolean): number => {
    for (let i = lastIndex; i > openerLocal; i--) {
      if (predicate(words[i])) return i;
    }
    return -1;
  };

  let kind: SentenceBracket["kind"] | null = null;
  let closerIndex = -1;
  let labelEn = "";
  let labelDe = "";

  if (entry.kind === "modal") {
    closerIndex = findBack((word) => isInfinitiveLike(word, allCaps));
    if (closerIndex === -1) return null;
    kind = "modal";
    labelEn = "Modal verb bracket";
    labelDe = "Satzklammer mit Modalverb";
  } else if (entry.kind === "auxiliary") {
    if (entry.lemma === "werden") {
      const infIndex = findBack((word) => isInfinitiveLike(word, allCaps));
      const partIndex = findBack((word) => isParticipleLike(word, allCaps));
      if (infIndex !== -1 && (partIndex === -1 || infIndex > partIndex)) {
        kind = "future";
        closerIndex = infIndex;
        labelEn = "Future bracket";
        labelDe = "Satzklammer mit werden und Infinitiv";
      } else if (partIndex !== -1) {
        kind = "passive";
        closerIndex = partIndex;
        labelEn = "Passive bracket";
        labelDe = "Satzklammer mit werden und Partizip";
      } else {
        return null;
      }
    } else {
      closerIndex = findBack((word) => isParticipleLike(word, allCaps));
      if (closerIndex === -1) return null;
      kind = "perfect";
      labelEn = "Perfekt bracket";
      labelDe = "Perfektklammer";
    }
  } else {
    const finalWord = words[lastIndex];
    const allowed = SEPARABLE_ALLOWED[entry.lemma];
    if (
      allowed &&
      lastIndex > openerLocal &&
      allowed.includes(finalWord.normalized)
    ) {
      kind = "separable";
      closerIndex = lastIndex;
      labelEn = "Separable verb bracket";
      labelDe = "Satzklammer mit trennbarem Verb";
    } else {
      return null;
    }
  }

  if (closerIndex === -1 || !kind) return null;
  const closer = words[closerIndex];
  return {
    kind,
    opener: detected.word.raw,
    openerPosition: detected.word.wordIndex + 1,
    closer: closer.raw,
    closerPosition: closer.wordIndex + 1,
    complete: closerIndex === lastIndex,
    labelEn,
    labelDe,
  };
}

function createFinding(
  id: string,
  title: string,
  explanationEn: string,
  explanationDe: string,
  confidence: Confidence = "high",
): BilingualFinding {
  return { id, title, explanationEn, explanationDe, confidence };
}

const VERB_HEDGE_EN =
  "The analyser inferred this verb from its ending, so check the form yourself.";
const VERB_HEDGE_DE =
  "Die Analyse hat dieses Verb aus seiner Endung erschlossen; prüfe die Form selbst.";

function withVerbHedge(
  textEn: string,
  textDe: string,
  shouldHedge: boolean,
): [string, string] {
  if (!shouldHedge) return [textEn, textDe];
  return [`${textEn} ${VERB_HEDGE_EN}`, `${textDe} ${VERB_HEDGE_DE}`];
}

const SENTENCE_TYPE_FINDINGS: Record<
  SentenceType,
  { title: string; en: string; de: string; confidence: Confidence }
> = {
  statement: {
    title: "Statement (Aussagesatz)",
    en: "The sentence is a statement. German statements normally put the finite verb in position 2.",
    de: "Der Satz ist ein Aussagesatz. In deutschen Aussagesätzen steht das konjugierte Verb normalerweise auf Position 2.",
    confidence: "high",
  },
  question: {
    title: "Question (Frage)",
    en: "The sentence is a question. Yes/no questions start with the finite verb; W-questions start with a question word and keep the verb in position 2.",
    de: "Der Satz ist eine Frage. Ja/Nein-Fragen beginnen mit dem konjugierten Verb; W-Fragen beginnen mit einem Fragewort, und das Verb bleibt auf Position 2.",
    confidence: "high",
  },
  imperative: {
    title: "Imperative (Imperativ)",
    en: "The sentence is an imperative or command. The verb comes first, and the subject is usually left out.",
    de: "Der Satz ist ein Imperativ oder Befehl. Das Verb steht zuerst, und das Subjekt wird meist weggelassen.",
    confidence: "high",
  },
  unknown: {
    title: "Sentence type unclear (Satzart unklar)",
    en: "The sentence type is unclear. The analyser could not find a clear verb position or terminal punctuation, so treat the structure as uncertain.",
    de: "Die Satzart ist unklar. Die Analyse konnte keine klare Verbposition und kein Satzschlusszeichen finden; behandle die Struktur deshalb als unsicher.",
    confidence: "low",
  },
};

function buildFindings(args: {
  sentenceType: SentenceType;
  states: ClauseState[];
  mainIndex: number;
  bracket: SentenceBracket | null;
  subjectCandidates: SubjectCandidate[];
  negationTokens: NegationToken[];
}): BilingualFinding[] {
  const { sentenceType, states, mainIndex, bracket, subjectCandidates, negationTokens } = args;
  const findings: BilingualFinding[] = [];
  const mainClause = states[mainIndex];
  const mainVerb = mainClause.detected;
  const topSubject = subjectCandidates[0];

  const typeInfo = SENTENCE_TYPE_FINDINGS[sentenceType];
  findings.push(
    createFinding(
      "sentence-type",
      typeInfo.title,
      typeInfo.en,
      typeInfo.de,
      typeInfo.confidence,
    ),
  );

  if (!mainVerb) {
    findings.push(
      createFinding(
        "verb-order",
        "No finite verb detected",
        "The analyser could not identify a conjugated verb with confidence. This may be a phrase, a title, or an unusual sentence. Check the spelling or add a conjugated verb.",
        "Die Analyse konnte kein konjugiertes Verb sicher erkennen. Vielleicht ist es eine Wortgruppe, ein Titel oder ein ungewöhnlicher Satz. Prüfe die Schreibweise oder ergänze ein konjugiertes Verb.",
        "low",
      ),
    );
  } else if (sentenceType === "imperative" || mainVerb.source === "imperative") {
    const [en, de] = withVerbHedge(
      `The imperative starts with the verb '${mainVerb.word.raw}'. The subject 'du' (or 'ihr' / 'Sie') is usually left out, except for the polite form 'Sie'. The verb-first order is typical for a command.`,
      `Der Imperativ beginnt mit dem Verb '${mainVerb.word.raw}'. Das Subjekt 'du' (oder 'ihr' / 'Sie') wird meist weggelassen, außer bei der höflichen Form 'Sie'. Die Stellung mit dem Verb zuerst ist typisch für einen Befehl.`,
      mainVerb.source === "ending",
    );
    findings.push(
      createFinding(
        "verb-order",
        "Imperative",
        en,
        de,
        mainVerb.confidence === "low" ? "low" : mainVerb.confidence,
      ),
    );
  } else if (sentenceType === "question") {
    const firstWord = mainClause.words[0];
    if (firstWord && QUESTION_WORDS.has(firstWord.normalized)) {
      const verified = mainVerb.position === 2;
      const rawEn = verified
        ? `The question word '${firstWord.raw}' fills position 1. The finite verb '${mainVerb.word.raw}' stays in position 2, which is the normal order for a W-question.`
        : `The question word '${firstWord.raw}' fills position 1. In a W-question the finite verb normally stays in position 2, but the analyser placed '${mainVerb.word.raw}' elsewhere; check the sentence by hand.`;
      const rawDe = verified
        ? `Das Fragewort '${firstWord.raw}' besetzt Position 1. Das konjugierte Verb '${mainVerb.word.raw}' bleibt auf Position 2; das ist die normale Reihenfolge für eine W-Frage.`
        : `Das Fragewort '${firstWord.raw}' besetzt Position 1. In einer W-Frage steht das konjugierte Verb normalerweise auf Position 2, aber die Analyse hat '${mainVerb.word.raw}' an anderer Stelle eingeordnet; prüfe den Satz von Hand.`;
      const [hedgedEn, hedgedDe] = withVerbHedge(
        rawEn,
        rawDe,
        mainVerb.source === "ending",
      );
      findings.push(
        createFinding(
          "verb-order",
          "W-question",
          hedgedEn,
          hedgedDe,
          verified && mainVerb.source !== "ending" ? "high" : "medium",
        ),
      );
    } else {
      const subject =
        topSubject && topSubject.clauseIndex === mainClause.index
          ? topSubject
          : null;
      const verified = mainVerb.position === 1;
      const subjectPartEn = subject ? ` before the subject '${subject.text}'` : "";
      const subjectPartDe = subject ? ` vor dem Subjekt '${subject.text}'` : "";
      const rawEn = verified
        ? `The finite verb '${mainVerb.word.raw}' comes first${subjectPartEn}. This is the normal order for a yes/no question.`
        : `This is a yes/no question, so the finite verb normally comes first, but the analyser placed '${mainVerb.word.raw}' in another position. Check the sentence by hand.`;
      const rawDe = verified
        ? `Das konjugierte Verb '${mainVerb.word.raw}' steht an erster Stelle${subjectPartDe}. Das ist die normale Reihenfolge für eine Ja/Nein-Frage.`
        : `Das ist eine Ja/Nein-Frage, deshalb steht das konjugierte Verb normalerweise an erster Stelle, aber die Analyse hat '${mainVerb.word.raw}' an anderer Stelle eingeordnet. Prüfe den Satz von Hand.`;
      const [hedgedEn, hedgedDe] = withVerbHedge(
        rawEn,
        rawDe,
        mainVerb.source === "ending",
      );
      findings.push(
        createFinding(
          "verb-order",
          "Yes/no question",
          hedgedEn,
          hedgedDe,
          verified && mainVerb.source !== "ending" ? "high" : "medium",
        ),
      );
    }
  } else {
    const previousClause = mainIndex > 0 ? states[mainIndex - 1] : null;
    const previousIsSubordinate = previousClause?.isSubordinate ?? false;
    const hedge = mainVerb.source === "ending";

    if (mainIndex > 0 && previousIsSubordinate && mainVerb.localIndex === 0) {
      const previousText = previousClause?.text ?? "";
      const [en, de] = withVerbHedge(
        `The subordinate clause '${previousText}' fills position 1. The finite verb '${mainVerb.word.raw}' comes next at the start of the main clause, and the subject follows it.`,
        `Der Nebensatz '${previousText}' besetzt Position 1. Danach folgt das konjugierte Verb '${mainVerb.word.raw}' am Anfang des Hauptsatzes, und das Subjekt folgt nach ihm.`,
        hedge,
      );
      findings.push(
        createFinding(
          "verb-order",
          "Subordinate clause in position 1",
          en,
          de,
          hedge ? "low" : "high",
        ),
      );
    } else if (mainVerb.position === 2) {
      const wordsBefore = mainClause.words
        .slice(0, mainVerb.localIndex)
        .map((word) => word.raw)
        .join(" ");
      const subjectInMain =
        topSubject && topSubject.clauseIndex === mainClause.index
          ? topSubject
          : null;
      const isInversion = Boolean(
        subjectInMain && subjectInMain.wordIndex > mainVerb.word.wordIndex,
      );
      if (isInversion && subjectInMain) {
        const [en, de] = withVerbHedge(
          `'${wordsBefore}' fills position 1. Because the finite verb must stay in position 2, '${mainVerb.word.raw}' comes next and the subject '${subjectInMain.text}' follows the verb.`,
          `'${wordsBefore}' besetzt Position 1. Weil das konjugierte Verb auf Position 2 bleiben muss, folgt '${mainVerb.word.raw}', und das Subjekt '${subjectInMain.text}' steht nach dem Verb.`,
          hedge,
        );
        findings.push(
          createFinding(
            "verb-order",
            "Vorfeld inversion",
            en,
            de,
            hedge ? "low" : "high",
          ),
        );
      } else {
        const multiword =
          mainVerb.localIndex > 1 && wordsBefore.length > 0
            ? ` The Vorfeld '${wordsBefore}' fills position 1 as one multi-word block.`
            : "";
        const multiwordDe =
          mainVerb.localIndex > 1 && wordsBefore.length > 0
            ? ` Das Vorfeld '${wordsBefore}' besetzt Position 1 als ein mehrteiliger Block.`
            : "";
        const [en, de] = withVerbHedge(
          `The finite verb '${mainVerb.word.raw}' is the conjugated verb. In this statement it sits in position 2.${multiword}`,
          `Das konjugierte Verb ist '${mainVerb.word.raw}'. In diesem Aussagesatz steht es auf Position 2.${multiwordDe}`,
          hedge,
        );
        findings.push(
          createFinding(
            "verb-order",
            "Finite verb in position 2",
            en,
            de,
            hedge ? "low" : "high",
          ),
        );
      }
    } else if (mainVerb.position === 1) {
      const [en, de] = withVerbHedge(
        `The finite verb '${mainVerb.word.raw}' appears first in a statement. In a normal statement it belongs in position 2; check whether the sentence is a command or a question without punctuation.`,
        `Das konjugierte Verb '${mainVerb.word.raw}' steht in einem Aussagesatz an erster Stelle. In einem normalen Aussagesatz gehört es auf Position 2; prüfe, ob der Satz ein Befehl oder eine Frage ohne Satzzeichen ist.`,
        hedge,
      );
      findings.push(
        createFinding("verb-order", "Verb in position 1", en, de, "medium"),
      );
    } else if (mainVerb.position === "final") {
      const [en, de] = withVerbHedge(
        `The finite verb '${mainVerb.word.raw}' stands at the end of the clause. That is normal in a subordinate clause with a connector such as weil or dass; in a main clause it would be unusual.`,
        `Das konjugierte Verb '${mainVerb.word.raw}' steht am Ende des Teilsatzes. Das ist normal in einem Nebensatz mit einer Konjunktion wie weil oder dass; im Hauptsatz wäre es ungewöhnlich.`,
        hedge,
      );
      findings.push(
        createFinding("verb-order", "Verb at the end", en, de, "medium"),
      );
    } else {
      findings.push(
        createFinding(
          "verb-order",
          "Verb position unclear",
          `The analyser found the finite verb '${mainVerb.word.raw}' but could not place it in position 1, 2, or at the end with confidence.`,
          `Die Analyse hat das konjugierte Verb '${mainVerb.word.raw}' gefunden, konnte es aber nicht sicher auf Position 1, Position 2 oder ans Ende einordnen.`,
          "low",
        ),
      );
    }
  }

  for (const state of states) {
    if (!state.isSubordinate) continue;
    const connector = state.connector?.word ?? state.words[0].raw;
    const detected = state.detected;
    if (detected && detected.position === "final") {
      const hedge = detected.source === "ending";
      const [en, de] = withVerbHedge(
        `The connector '${connector}' introduces a subordinate clause. The finite verb '${detected.word.raw}' moves to the end of that clause. The main clause keeps its verb in position 2.`,
        `Die Konjunktion '${connector}' leitet einen Nebensatz ein. Das konjugierte Verb '${detected.word.raw}' steht am Ende dieses Nebensatzes. Im Hauptsatz bleibt das Verb auf Position 2.`,
        hedge,
      );
      findings.push(
        createFinding(
          `subordinate-${state.index}`,
          `Subordinate clause with '${connector}'`,
          en,
          de,
          hedge ? "low" : "high",
        ),
      );
    } else if (detected) {
      findings.push(
        createFinding(
          `subordinate-${state.index}`,
          `Subordinate clause with '${connector}'`,
          `The connector '${connector}' usually sends the finite verb to the end, but the analyser found '${detected.word.raw}' in another position. Treat this clause with care.`,
          `Die Konjunktion '${connector}' schickt das konjugierte Verb normalerweise ans Ende, aber die Analyse hat '${detected.word.raw}' an einer anderen Stelle gefunden. Behandle diesen Teilsatz vorsichtig.`,
          "low",
        ),
      );
    } else {
      findings.push(
        createFinding(
          `subordinate-${state.index}`,
          `Subordinate clause with '${connector}'`,
          `The connector '${connector}' introduces a subordinate clause, but the analyser could not identify its finite verb with confidence. In a subordinate clause the finite verb normally stands at the end.`,
          `Die Konjunktion '${connector}' leitet einen Nebensatz ein, aber die Analyse konnte sein konjugiertes Verb nicht sicher erkennen. In einem Nebensatz steht das konjugierte Verb normalerweise am Ende.`,
          "low",
        ),
      );
    }
  }

  for (const state of states) {
    if (state.connector?.kind !== "coordinating") continue;
    const connector = state.connector.word;
    findings.push(
      createFinding(
        `coordinating-${state.index}`,
        `Coordinating connector '${connector}'`,
        `The connector '${connector}' links two clauses. It does not send the verb to the end; each main clause keeps its own finite verb in position 2.`,
        `Die Konjunktion '${connector}' verbindet zwei Teilsätze. Sie schickt das Verb nicht ans Ende; jeder Hauptsatz behält sein eigenes konjugiertes Verb auf Position 2.`,
        "high",
      ),
    );
  }

  if (bracket) {
    if (bracket.kind === "separable") {
      findings.push(
        createFinding(
          "bracket",
          "Sentence bracket (Satzklammer)",
          `The verb '${bracket.opener}' and the separable prefix '${bracket.closer}' form a bracket. The prefix moves to the end. This is a heuristic, so check whether the final word is really a separable prefix.`,
          `Das Verb '${bracket.opener}' und die trennbare Vorsilbe '${bracket.closer}' bilden eine Satzklammer. Die Vorsilbe steht am Ende. Das ist eine Heuristik; prüfe, ob das letzte Wort wirklich eine trennbare Vorsilbe ist.`,
          "medium",
        ),
      );
    } else if (!bracket.complete) {
      findings.push(
        createFinding(
          "bracket",
          "Sentence bracket (Satzklammer)",
          `The ${bracket.labelEn.toLowerCase()} has '${bracket.opener}' at position ${bracket.openerPosition} and '${bracket.closer}' later in the clause, but the closing word is not the very last word. Check the end of the sentence.`,
          `Die ${bracket.labelDe} hat '${bracket.opener}' auf Position ${bracket.openerPosition} und '${bracket.closer}' später im Teilsatz, aber das schließende Wort steht nicht ganz am Ende. Prüfe das Satzende.`,
          "medium",
        ),
      );
    } else if (bracket.kind === "modal") {
      findings.push(
        createFinding(
          "bracket",
          "Sentence bracket (Satzklammer)",
          `The modal verb '${bracket.opener}' opens the bracket at position ${bracket.openerPosition} and the infinitive '${bracket.closer}' closes it at the end.`,
          `Das Modalverb '${bracket.opener}' eröffnet die Satzklammer auf Position ${bracket.openerPosition}, und der Infinitiv '${bracket.closer}' schließt sie am Satzende.`,
          "high",
        ),
      );
    } else if (bracket.kind === "perfect") {
      findings.push(
        createFinding(
          "bracket",
          "Sentence bracket (Satzklammer)",
          `The auxiliary '${bracket.opener}' opens the Perfekt bracket at position ${bracket.openerPosition} and the participle '${bracket.closer}' closes it at the end.`,
          `Das Hilfsverb '${bracket.opener}' eröffnet die Perfektklammer auf Position ${bracket.openerPosition}, und das Partizip '${bracket.closer}' schließt sie am Satzende.`,
          "high",
        ),
      );
    } else if (bracket.kind === "future") {
      findings.push(
        createFinding(
          "bracket",
          "Sentence bracket (Satzklammer)",
          `The auxiliary '${bracket.opener}' opens the future bracket at position ${bracket.openerPosition} and the infinitive '${bracket.closer}' closes it at the end.`,
          `Das Hilfsverb '${bracket.opener}' eröffnet die Futurklammer auf Position ${bracket.openerPosition}, und der Infinitiv '${bracket.closer}' schließt sie am Satzende.`,
          "high",
        ),
      );
    } else {
      findings.push(
        createFinding(
          "bracket",
          "Sentence bracket (Satzklammer)",
          `The auxiliary '${bracket.opener}' opens the passive bracket at position ${bracket.openerPosition} and the participle '${bracket.closer}' closes it at the end.`,
          `Das Hilfsverb '${bracket.opener}' eröffnet die Passivklammer auf Position ${bracket.openerPosition}, und das Partizip '${bracket.closer}' schließt sie am Satzende.`,
          "high",
        ),
      );
    }
  }

  if (topSubject) {
    if (topSubject.reason === "pronoun") {
      if (topSubject.confidence === "high") {
        findings.push(
          createFinding(
            "subject",
            "Likely subject",
            `Likely subject: '${topSubject.text}'. It is a personal pronoun, which is a strong clue for the subject. Check the verb ending to confirm the match.`,
            `Wahrscheinliches Subjekt: '${topSubject.text}'. Es ist ein Personalpronomen und damit ein starkes Signal für das Subjekt. Prüfe die Verbendung zur Bestätigung.`,
            "high",
          ),
        );
      } else {
        findings.push(
          createFinding(
            "subject",
            "Possible subject",
            `Possible subject: '${topSubject.text}'. The analyser treats this word as a pronoun-like subject candidate, but it is a heuristic. Check the verb ending and the meaning to confirm.`,
            `Mögliches Subjekt: '${topSubject.text}'. Die Analyse behandelt dieses Wort als pronomenartigen Subjektkandidaten, aber das ist eine Heuristik. Prüfe die Verbendung und die Bedeutung zur Bestätigung.`,
            "medium",
          ),
        );
      }
    } else if (topSubject.reason === "noun-phrase") {
      findings.push(
        createFinding(
          "subject",
          "Possible subject",
          `Possible subject: '${topSubject.text}'. The analyser grouped the capitalised words as a noun phrase. This is a heuristic, so check with the question 'Wer oder was?' before trusting it.`,
          `Mögliches Subjekt: '${topSubject.text}'. Die Analyse hat die großgeschriebenen Wörter als Nominalgruppe zusammengefasst. Das ist eine Heuristik; prüfe mit der Frage 'Wer oder was?' nach, bevor du sie annimmst.`,
          "medium",
        ),
      );
    } else {
      findings.push(
        createFinding(
          "subject",
          "Possible subject candidate",
          `Possible subject candidate: '${topSubject.text}'. It is a capitalised word that may be a noun, but the analyser cannot reliably separate subjects from objects. Treat this as a guess.`,
          `Möglicher Subjektkandidat: '${topSubject.text}'. Es ist ein großgeschriebenes Wort, das ein Nomen sein könnte; die Analyse kann Subjekt und Objekt aber nicht sicher trennen. Behandle das als Vermutung.`,
          "low",
        ),
      );
    }
  } else if (mainVerb && sentenceType !== "imperative") {
    findings.push(
      createFinding(
        "subject",
        "No clear subject",
        "The analyser did not find a clear subject candidate. Pronouns and capitalised noun phrases are only heuristics; check the sentence by hand.",
        "Die Analyse hat keinen klaren Subjektkandidaten gefunden. Pronomen und großgeschriebene Nominalgruppen sind nur Heuristiken; prüfe den Satz von Hand.",
        "low",
      ),
    );
  }

  const nichtWords = Array.from(
    new Set(
      negationTokens
        .filter((token) => token.kind === "nicht")
        .map((token) => token.word),
    ),
  );
  const keinWords = Array.from(
    new Set(
      negationTokens
        .filter((token) => token.kind === "kein")
        .map((token) => token.word),
    ),
  );
  const otherWords = Array.from(
    new Set(
      negationTokens
        .filter((token) => token.kind === "other")
        .map((token) => token.word),
    ),
  );
  const quoteWords = (list: string[]): string =>
    list.map((word) => `'${word}'`).join(", ");

  if (nichtWords.length > 0) {
    findings.push(
      createFinding(
        "negation-nicht",
        "Negation with 'nicht'",
        `Negation clue: ${quoteWords(nichtWords)}. 'nicht' usually negates a verb, an adjective, or a whole statement. The analyser marks the word but does not judge every placement nuance.`,
        `Verneinungshinweis: ${quoteWords(nichtWords)}. 'nicht' verneint meist ein Verb, ein Adjektiv oder einen ganzen Satz. Die Analyse markiert das Wort, beurteilt aber nicht jede Feinheit der Stellung.`,
        "high",
      ),
    );
  }
  if (keinWords.length > 0) {
    findings.push(
      createFinding(
        "negation-kein",
        "Negation with 'kein'",
        `Negation clue: ${quoteWords(keinWords)}. This form belongs to the kein-paradigm. It negates a noun and takes the place of an indefinite article ('ein') or no article: kein, keine, keinen, keinem, keiner. Check the gender and case of the noun.`,
        `Verneinungshinweis: ${quoteWords(keinWords)}. Diese Form gehört zum kein-Paradigma. Sie verneint ein Nomen und steht anstelle eines unbestimmten Artikels ('ein') oder eines fehlenden Artikels: kein, keine, keinen, keinem, keiner. Prüfe Genus und Kasus des Nomens.`,
        "high",
      ),
    );
  }
  if (otherWords.length > 0) {
    findings.push(
      createFinding(
        "negation-other",
        "Other negation words",
        `Negation clue: ${quoteWords(otherWords)}. These words can negate a sentence or a noun phrase. The analyser lists them as clues but does not interpret their scope.`,
        `Verneinungshinweis: ${quoteWords(otherWords)}. Diese Wörter können einen Satz oder eine Nominalgruppe verneinen. Die Analyse listet sie als Hinweise auf, deutet ihren Geltungsbereich aber nicht.`,
        "medium",
      ),
    );
  }

  return findings;
}

function toPublicTokens(
  drafts: TokenDraft[],
  words: WordToken[],
): SentenceToken[] {
  let wordCursor = 0;
  let lastClause = 0;
  return drafts.map((draft) => {
    if (!draft.isWord) {
      return {
        raw: draft.raw,
        normalized: draft.normalized,
        isWord: false,
        wordPosition: null,
        clause: lastClause,
      };
    }
    const word = words[wordCursor];
    wordCursor++;
    lastClause = word.clauseIndex;
    return {
      raw: draft.raw,
      normalized: draft.normalized,
      isWord: true,
      wordPosition: draft.wordPosition,
      clause: word.clauseIndex,
    };
  });
}

function emptyAnalysis(input: string, kind: "empty" | "no-words"): SentenceAnalysis {
  const finding =
    kind === "empty"
      ? createFinding(
          "empty",
          "No sentence yet",
          "Type a German sentence to see a rule-based analysis. This tool uses heuristics, so treat every result as a guide, not a guarantee.",
          "Gib einen deutschen Satz ein, um eine regelbasierte Analyse zu sehen. Dieses Werkzeug arbeitet mit Heuristiken; betrachte jedes Ergebnis als Orientierung und nicht als Garantie.",
          "low",
        )
      : createFinding(
          "no-words",
          "No words found",
          "The input has no words to analyse. Add at least one word, for example a subject and a verb. The analyser works with heuristics and can be wrong.",
          "Die Eingabe enthält keine Wörter zum Analysieren. Ergänze mindestens ein Wort, zum Beispiel ein Subjekt und ein Verb. Die Analyse arbeitet mit Heuristiken und kann sich irren.",
          "low",
        );
  return {
    input,
    tokens: [],
    words: [],
    sentenceType: "unknown",
    finiteVerb: null,
    verbPosition: null,
    subjectCandidates: [],
    negationTokens: [],
    bracket: null,
    clauses: [],
    connectors: [],
    findings: [finding],
  };
}

export function analyzeSentence(input: string): SentenceAnalysis {
  const originalInput = typeof input === "string" ? input : "";
  const trimmed = originalInput.trim();
  if (trimmed.length === 0) return emptyAnalysis(originalInput, "empty");

  const drafts = tokenize(trimmed);
  const words: WordToken[] = [];
  for (const draft of drafts) {
    if (!draft.isWord) continue;
    words.push({
      raw: draft.raw,
      normalized: draft.normalized,
      wordIndex: words.length,
      clauseIndex: 0,
    });
  }

  if (words.length === 0) {
    return {
      ...emptyAnalysis(originalInput, "no-words"),
      tokens: toPublicTokens(drafts, []),
    };
  }

  const terminal = detectTerminal(drafts);
  const allCaps = detectAllCaps(words);
  const clauseGroups = splitClauses(words, drafts);
  clauseGroups.forEach((group, clauseIndex) => {
    group.forEach((wordIndex) => {
      words[wordIndex].clauseIndex = clauseIndex;
    });
  });

  const connectors: ConnectorMatch[] = [];
  const clauseInfos: ClauseInfo[] = clauseGroups.map((group, clauseIndex) => {
    const clauseWords = group.map((wordIndex) => words[wordIndex]);
    const first = clauseWords[0];
    let isSubordinate = false;
    let connector: ConnectorMatch | null = null;

    if (SUBORDINATORS.has(first.normalized)) {
      const alsIsSubordinate =
        first.normalized !== "als" ||
        clauseEndsFiniteLike(
          words,
          group,
        );
      if (alsIsSubordinate) {
        isSubordinate = true;
        connector = {
          word: first.raw,
          normalized: first.normalized,
          kind: "subordinating",
          clauseIndex,
          wordIndex: first.wordIndex,
        };
        connectors.push(connector);
      }
    } else if (COORDINATORS.has(first.normalized)) {
      connector = {
        word: first.raw,
        normalized: first.normalized,
        kind: "coordinating",
        clauseIndex,
        wordIndex: first.wordIndex,
      };
      connectors.push(connector);
    }

    return {
      index: clauseIndex,
      words: clauseWords,
      isSubordinate,
      connector,
      text: clauseWords.map((word) => word.raw).join(" "),
    };
  });

  let mainIndex = clauseInfos.findIndex((clause) => !clause.isSubordinate);
  if (mainIndex === -1) mainIndex = 0;

  const states: ClauseState[] = clauseInfos.map((clause) => {
    const previousClauseWasSubordinate =
      clause.index > 0 && clauseInfos[clause.index - 1].isSubordinate;
    const detected = analyzeClauseVerb(
      clause.words,
      clause.index,
      clause.isSubordinate,
      terminal,
      previousClauseWasSubordinate,
      allCaps,
    );
    return { ...clause, detected };
  });

  const sentenceType = determineSentenceType(
    words,
    terminal,
    states,
    mainIndex,
    allCaps,
  );
  const subjectCandidates = findSubjectCandidates(
    states,
    sentenceType,
    mainIndex,
    allCaps,
  );
  const negationTokens = findNegations(words);
  const mainState = states[mainIndex];
  const bracket = buildBracket(mainState, allCaps);
  const findings = buildFindings({
    sentenceType,
    states,
    mainIndex,
    bracket,
    subjectCandidates,
    negationTokens,
  });

  const clauses: SentenceClause[] = states.map((state) => ({
    index: state.index,
    text: state.text,
    words: state.words.map((word) => word.raw),
    isSubordinate: state.isSubordinate,
    connector: state.connector?.word ?? null,
    finiteVerb: state.detected?.word.raw ?? null,
    verbPosition: state.detected?.position ?? null,
    confidence: state.detected?.confidence ?? null,
  }));

  return {
    input: originalInput,
    tokens: toPublicTokens(drafts, words),
    words: words.map((word) => word.raw),
    sentenceType,
    finiteVerb: mainState.detected?.word.raw ?? null,
    verbPosition: mainState.detected?.position ?? null,
    subjectCandidates,
    negationTokens,
    bracket,
    clauses,
    connectors,
    findings,
  };
}
