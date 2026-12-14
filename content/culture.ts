/**
 * Landeskunde: facts about Germany, its neighbours, and the German language.
 * This is shared reference content, not a course level, so it can sit next
 * to the A1 and A2 courses without changing their progress model.
 */

export interface CountryFact {
  label: string;
  value: string;
}

export interface StateFact {
  state: string;
  capital: string;
}

export interface NeighbourFact {
  country: string;
  capital: string;
  language: string;
  direction: string;
}

export interface CultureQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explain: string;
}

export const countryFacts: CountryFact[] = [
  { label: "Capital", value: "Berlin" },
  { label: "Population", value: "about 84 million" },
  { label: "Area", value: "about 357,000 km²" },
  { label: "Official language", value: "German" },
  { label: "Currency", value: "Euro (€)" },
  { label: "Government", value: "federal parliamentary republic" },
  { label: "Federal states", value: "16 Bundesländer" },
  { label: "Largest city", value: "Berlin" },
  { label: "Highest mountain", value: "Zugspitze, 2,962 m" },
  { label: "Major rivers", value: "Rhine, Elbe, Danube, Main" },
  { label: "Coast", value: "North Sea and Baltic Sea" },
  { label: "EU and NATO", value: "founding EU member, NATO member" },
];

export const federalStates: StateFact[] = [
  { state: "Baden-Württemberg", capital: "Stuttgart" },
  { state: "Bayern (Bavaria)", capital: "München" },
  { state: "Berlin", capital: "Berlin" },
  { state: "Brandenburg", capital: "Potsdam" },
  { state: "Bremen", capital: "Bremen" },
  { state: "Hamburg", capital: "Hamburg" },
  { state: "Hessen (Hesse)", capital: "Wiesbaden" },
  { state: "Niedersachsen (Lower Saxony)", capital: "Hannover" },
  { state: "Mecklenburg-Vorpommern", capital: "Schwerin" },
  { state: "Nordrhein-Westfalen (North Rhine-Westphalia)", capital: "Düsseldorf" },
  { state: "Rheinland-Pfalz (Rhineland-Palatinate)", capital: "Mainz" },
  { state: "Saarland", capital: "Saarbrücken" },
  { state: "Sachsen (Saxony)", capital: "Dresden" },
  { state: "Sachsen-Anhalt (Saxony-Anhalt)", capital: "Magdeburg" },
  { state: "Schleswig-Holstein", capital: "Kiel" },
  { state: "Thüringen (Thuringia)", capital: "Erfurt" },
];

export const neighbours: NeighbourFact[] = [
  { country: "Denmark", capital: "Copenhagen", language: "Danish", direction: "north" },
  { country: "Poland", capital: "Warsaw", language: "Polish", direction: "east" },
  { country: "Czechia", capital: "Prague", language: "Czech", direction: "east / south-east" },
  { country: "Austria", capital: "Vienna", language: "German", direction: "south" },
  { country: "Switzerland", capital: "Bern", language: "German, French, Italian, Romansh", direction: "south" },
  { country: "France", capital: "Paris", language: "French", direction: "west / south-west" },
  { country: "Luxembourg", capital: "Luxembourg City", language: "Luxembourgish, German, French", direction: "west" },
  { country: "Belgium", capital: "Brussels", language: "Dutch, French, German", direction: "west" },
  { country: "Netherlands", capital: "Amsterdam", language: "Dutch", direction: "west / north-west" },
];

export const germanSpeaking: string[] = [
  "Germany",
  "Austria",
  "Switzerland",
  "Liechtenstein",
  "Luxembourg (official language)",
  "Belgium (official language)",
  "South Tyrol in Italy (official language)",
];

export const languageFacts: CountryFact[] = [
  { label: "Native speakers", value: "about 100 million" },
  { label: "Including second-language speakers", value: "about 130 million" },
  { label: "Position in Europe", value: "most widely spoken native language in the EU" },
  { label: "Official language in", value: "Germany, Austria, Switzerland, Liechtenstein, Luxembourg, Belgium" },
  { label: "Grammatical genders", value: "three: masculine, feminine, neuter" },
  { label: "Grammatical cases", value: "four: nominative, accusative, dative, genitive" },
  { label: "Special letters", value: "ä, ö, ü and ß (Eszett)" },
  { label: "Nouns", value: "always capitalised" },
  { label: "Word building", value: "compound nouns: Haustür = Haus + Tür" },
  { label: "Dictionaries", value: "Duden is the best-known German dictionary" },
  { label: "Dialects", value: "Bavarian, Swabian, Saxon, Low German, and many more" },
  { label: "Language exams", value: "Goethe-Institut, telc, ÖSD, TestDaF" },
];

export const cultureFacts: CountryFact[] = [
  { label: "Bread", value: "more than 3,000 registered bread varieties" },
  { label: "Football", value: "the national sport; Bundesliga is the top league" },
  { label: "Oktoberfest", value: "the world's largest Volksfest, in Munich" },
  { label: "Christmas markets", value: "Weihnachtsmärkte in almost every city" },
  { label: "Autobahn", value: "some sections have no general speed limit, many do" },
  { label: "Recycling", value: "strict separation of paper, glass, packaging, and organic waste" },
  { label: "Pfand", value: "a deposit on many bottles and cans" },
  { label: "Sunday", value: "most shops are closed; restaurants and stations stay open" },
  { label: "Cash", value: "still common, although cards are widely accepted" },
  { label: "Punctuality", value: "being on time is considered polite" },
  { label: "Feierabend", value: "the end of the working day, a protected part of the culture" },
  { label: "Verein", value: "clubs for sport, music, and hobbies are central to social life" },
];

export const cultureQuiz: CultureQuizQuestion[] = [
  {
    id: "c01",
    question: "What is the capital of Germany?",
    options: ["Hamburg", "Berlin", "Munich", "Cologne"],
    correctIndex: 1,
    explain: "Berlin is the capital and the largest city.",
  },
  {
    id: "c02",
    question: "How many federal states does Germany have?",
    options: ["12", "14", "16", "18"],
    correctIndex: 2,
    explain: "Germany has 16 Bundesländer.",
  },
  {
    id: "c03",
    question: "What is the currency in Germany?",
    options: ["Mark", "Euro", "Franc", "Krone"],
    correctIndex: 1,
    explain: "Germany uses the euro.",
  },
  {
    id: "c04",
    question: "Which country is north of Germany?",
    options: ["Denmark", "Austria", "France", "Poland"],
    correctIndex: 0,
    explain: "Denmark is Germany's northern neighbour.",
  },
  {
    id: "c05",
    question: "Which country is east of Germany?",
    options: ["Belgium", "Poland", "Switzerland", "Netherlands"],
    correctIndex: 1,
    explain: "Poland is east of Germany.",
  },
  {
    id: "c06",
    question: "Which country is south of Germany?",
    options: ["Denmark", "Czechia", "Austria", "Luxembourg"],
    correctIndex: 2,
    explain: "Austria and Switzerland are south of Germany.",
  },
  {
    id: "c07",
    question: "Which country is west of Germany?",
    options: ["France", "Poland", "Austria", "Czechia"],
    correctIndex: 0,
    explain: "France is west of Germany.",
  },
  {
    id: "c08",
    question: "Which language is spoken in Austria?",
    options: ["German", "Dutch", "Danish", "Czech"],
    correctIndex: 0,
    explain: "German is the official language of Austria.",
  },
  {
    id: "c09",
    question: "Which of these is a German-speaking country?",
    options: ["Sweden", "Switzerland", "Hungary", "Portugal"],
    correctIndex: 1,
    explain: "German is an official language in Switzerland.",
  },
  {
    id: "c10",
    question: "What is Germany's highest mountain?",
    options: ["Zugspitze", "Brocken", "Feldberg", "Watzmann"],
    correctIndex: 0,
    explain: "The Zugspitze is 2,962 m high.",
  },
  {
    id: "c11",
    question: "Which river is a major German river?",
    options: ["Rhine", "Thames", "Seine", "Tiber"],
    correctIndex: 0,
    explain: "The Rhine, Elbe, Danube, and Main are major German rivers.",
  },
  {
    id: "c12",
    question: "What is a Bundesland?",
    options: ["a federal state", "a federal law", "a type of bread", "a train ticket"],
    correctIndex: 0,
    explain: "Bundesland means federal state.",
  },
  {
    id: "c13",
    question: "Where is the Oktoberfest held?",
    options: ["Berlin", "Hamburg", "Munich", "Frankfurt"],
    correctIndex: 2,
    explain: "The Oktoberfest takes place in Munich.",
  },
  {
    id: "c14",
    question: "When is German Unity Day?",
    options: ["3 October", "1 May", "24 December", "1 January"],
    correctIndex: 0,
    explain: "Tag der Deutschen Einheit is 3 October.",
  },
  {
    id: "c15",
    question: "How many grammatical genders does German have?",
    options: ["one", "two", "three", "four"],
    correctIndex: 2,
    explain: "German has masculine, feminine, and neuter.",
  },
  {
    id: "c16",
    question: "What is the German word for the letter ß?",
    options: ["Eszett", "Umlaut", "Diphthong", "Artikel"],
    correctIndex: 0,
    explain: "The letter ß is called Eszett.",
  },
  {
    id: "c17",
    question: "Which dictionary is the best-known German dictionary?",
    options: ["Duden", "Oxford", "Larousse", "Webster"],
    correctIndex: 0,
    explain: "Duden is the standard German dictionary.",
  },
  {
    id: "c18",
    question: "What is Pfand?",
    options: ["a deposit on bottles", "a train station", "a type of bread", "a public holiday"],
    correctIndex: 0,
    explain: "Pfand is a deposit, common on bottles and cans.",
  },
  {
    id: "c19",
    question: "What is Feierabend?",
    options: ["the end of the working day", "a morning break", "a birthday party", "a public holiday"],
    correctIndex: 0,
    explain: "Feierabend is the end of the working day.",
  },
  {
    id: "c20",
    question: "How many countries border Germany?",
    options: ["5", "7", "9", "11"],
    correctIndex: 2,
    explain: "Germany has nine neighbours: Denmark, Poland, Czechia, Austria, Switzerland, France, Luxembourg, Belgium, and the Netherlands.",
  },
];
