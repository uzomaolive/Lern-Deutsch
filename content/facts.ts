export type FactCategory = "language" | "country" | "culture" | "learning";

export interface DidYouKnowFact {
  id: string;
  category: FactCategory;
  title: string;
  bodyEn: string;
  bodyDe: string;
  exampleDe?: string;
  exampleEn?: string;
}

export const factCategoryLabels: Record<FactCategory, string> = {
  language: "German language",
  country: "Germany",
  culture: "Everyday culture",
  learning: "Learning German",
};

export const didYouKnowFacts: DidYouKnowFact[] = [
  {
    id: "nouns-capitalised",
    category: "language",
    title: "Every German noun starts with a capital letter",
    bodyEn:
      "Unlike English, German capitalises all nouns, not only names and the start of a sentence. The capital letter gives you a useful clue when you read: das Haus, die Tür, die Haustür.",
    bodyDe:
      "Anders als im Englischen schreibt man im Deutschen alle Nomen groß, nicht nur Namen und den Satzanfang. Die Großschreibung hilft beim Lesen: das Haus, die Tür, die Haustür.",
    exampleDe: "Das Haus hat eine blaue Tür.",
    exampleEn: "The house has a blue door.",
  },
  {
    id: "compound-gender",
    category: "language",
    title: "The last word decides the gender",
    bodyEn:
      "In a compound noun, the final part gives the article. Das Haus plus die Tür makes die Haustür. Der Schrank combined with kühl makes der Kühlschrank.",
    bodyDe:
      "Bei einem Kompositum bestimmt das letzte Wort den Artikel. Das Haus plus die Tür ergibt die Haustür. Kühl plus der Schrank ergibt der Kühlschrank.",
    exampleDe: "die Haustür, der Kühlschrank, das Wohnzimmer",
    exampleEn: "the front door, the fridge, the living room",
  },
  {
    id: "doch-answer",
    category: "language",
    title: "doch answers a negative question positively",
    bodyEn:
      "If someone asks a negative question, doch means yes, of course. Kommst du nicht? Doch! means You are not coming? Yes, I am!",
    bodyDe:
      "Auf eine verneinte Frage antwortet man mit doch positiv. Kommst du nicht? Doch! bedeutet: Ich komme sehr wohl.",
    exampleDe: "Kommst du nicht? Doch, ich komme.",
    exampleEn: "Are you not coming? Yes, I am coming.",
  },
  {
    id: "halb-acht",
    category: "language",
    title: "halb acht means 7:30, not 8:30",
    bodyEn:
      "German counts towards the next full hour. halb acht is half of the way to eight, so it means 7:30. halb drei is 2:30.",
    bodyDe:
      "Im Deutschen zählt man zur nächsten vollen Stunde hin. halb acht ist die Hälfte bis acht, also 7:30 Uhr. halb drei ist 2:30 Uhr.",
    exampleDe: "Der Kurs beginnt um halb acht.",
    exampleEn: "The course begins at 7:30.",
  },
  {
    id: "formal-sie",
    category: "language",
    title: "Capital Sie keeps formal distance",
    bodyEn:
      "The polite pronoun Sie is always capitalised. Lowercase sie means she or they. The capital letter makes the difference visible in writing.",
    bodyDe:
      "Das höfliche Pronomen Sie schreibt man immer groß. Das kleine sie bedeutet она oder sie (Plural). In der Schrift sieht man den Unterschied sofort.",
    exampleDe: "Wie geht es Ihnen? Und wie geht es dir?",
    exampleEn: "How are you? (formal) And how are you? (informal)",
  },
  {
    id: "literal-compounds",
    category: "language",
    title: "Some German words are tiny pictures",
    bodyEn:
      "Handschuh literally means hand shoe, a glove. Kühlschrank means cool cupboard, a fridge. Flugzeug means flying tool, an airplane. Compound words often show how something works.",
    bodyDe:
      "Handschuh ist wörtlich ein Schuh für die Hand. Kühlschrank ist ein kühler Schrank. Flugzeug ist ein Gerät zum Fliegen. Komposita zeigen oft, wie etwas funktioniert.",
    exampleDe: "der Handschuh, der Kühlschrank, das Flugzeug",
    exampleEn: "the glove, the fridge, the airplane",
  },
  {
    id: "sharp-s",
    category: "language",
    title: "ß is a sharp s",
    bodyEn:
      "ß is called Eszett or sharp s. It appears after long vowels and diphthongs, as in Straße and heißen. Switzerland and Liechtenstein normally write ss instead.",
    bodyDe:
      "ß heißt Eszett oder scharfes s. Es steht nach langen Vokalen und Diphthongen, zum Beispiel in Straße und heißen. In der Schweiz und in Liechtenstein schreibt man normalerweise ss.",
    exampleDe: "die Straße, heißen, groß",
    exampleEn: "the street, to be called, big",
  },
  {
    id: "false-friends",
    category: "learning",
    title: "Some English words are false friends",
    bodyEn:
      "gift looks like English gift, but das Gift means poison. bekommen looks like become, but it means to receive. will looks like will, but er will means he wants. Learn these words with a warning.",
    bodyDe:
      "gift sieht wie das englische gift aus, aber das Gift bedeutet Gift. bekommen ähnelt become, heißt aber bekommen. will ähnelt will, aber er will heißt er möchte. Lerne solche Wörter mit einer Warnung.",
    exampleDe: "Ich bekomme ein Geschenk. Das ist kein Gift.",
    exampleEn: "I am receiving a present. That is not poison.",
  },
  {
    id: "separable-verbs",
    category: "learning",
    title: "Separable verbs split around the sentence",
    bodyEn:
      "Verbs such as aufstehen, einkaufen and anrufen have a prefix that moves to the end in a main clause: Ich stehe um sieben Uhr auf. The prefix and the verb still belong together.",
    bodyDe:
      "Verben wie aufstehen, einkaufen und anrufen haben eine Vorsilbe, die im Hauptsatz ans Ende wandert: Ich stehe um sieben Uhr auf. Vorsilbe und Verb gehören trotzdem zusammen.",
    exampleDe: "Ich stehe um sieben Uhr auf und rufe meine Mutter an.",
    exampleEn: "I get up at seven and call my mother.",
  },
  {
    id: "three-genders-four-cases",
    category: "language",
    title: "Three genders and four cases",
    bodyEn:
      "German nouns have three genders: masculine, feminine and neuter. The four cases are nominative, accusative, dative and genitive. Articles change with gender, number and case.",
    bodyDe:
      "Deutsche Nomen haben drei Geschlechter: maskulin, feminin und neutrum. Die vier Fälle sind Nominativ, Akkusativ, Dativ und Genitiv. Der Artikel ändert sich mit Genus, Numerus und Kasus.",
    exampleDe: "der Mann, die Frau, das Kind; der Mann, den Mann, dem Mann, des Mannes",
    exampleEn: "the man, the woman, the child; nominative, accusative, dative, genitive",
  },
  {
    id: "german-in-english",
    category: "learning",
    title: "English already uses German words",
    bodyEn:
      "English borrowed words such as kindergarten, wanderlust, schadenfreude, zeitgeist and doppelgänger from German. You already know more German than you think.",
    bodyDe:
      "Englisch hat Wörter wie kindergarten, wanderlust, schadenfreude, zeitgeist und doppelgänger aus dem Deutschen übernommen. Du kennst schon mehr Deutsch, als du denkst.",
    exampleDe: "Kindergarten, Wanderlust, Schadenfreude, Zeitgeist",
    exampleEn: "kindergarten, wanderlust, schadenfreude, zeitgeist",
  },
  {
    id: "umlauts-change-meaning",
    category: "language",
    title: "Umlauts can build plurals",
    bodyEn:
      "Many German plurals add an umlaut and an ending: der Apfel becomes die Äpfel, die Mutter becomes die Mütter, das Buch becomes die Bücher. The umlaut is part of the word, so learn it with the plural.",
    bodyDe:
      "Viele deutsche Pluralformen bekommen einen Umlaut und eine Endung: der Apfel wird zu die Äpfel, die Mutter zu die Mütter, das Buch zu die Bücher. Der Umlaut gehört zum Wort, lerne ihn mit dem Plural.",
    exampleDe: "der Apfel, die Äpfel; das Buch, die Bücher",
    exampleEn: "the apple, the apples; the book, the books",
  },
  {
    id: "man-general-person",
    category: "language",
    title: "man means people in general",
    bodyEn:
      "The pronoun man means one, you or people in general. It always takes a third-person singular verb: In Deutschland trinkt man viel Kaffee. It is not the noun der Mann.",
    bodyDe:
      "Das Pronomen man bedeutet man, du oder die Leute allgemein. Es steht immer mit einem Verb in der dritten Person Singular: In Deutschland trinkt man viel Kaffee. Es ist nicht das Nomen der Mann.",
    exampleDe: "In Deutschland trinkt man viel Kaffee.",
    exampleEn: "In Germany people drink a lot of coffee.",
  },
  {
    id: "german-speaking-countries",
    category: "country",
    title: "German is spoken in more than one country",
    bodyEn:
      "German is an official language in Germany, Austria, Switzerland, Liechtenstein, Luxembourg and Belgium. It is also co-official in South Tyrol in Italy. About 100 million people speak it as a native language.",
    bodyDe:
      "Deutsch ist Amtssprache in Deutschland, Österreich, der Schweiz, Liechtenstein, Luxemburg und Belgien. In Südtirol in Italien ist es außerdem Ko-Amtssprache. Etwa 100 Millionen Menschen sprechen es als Muttersprache.",
    exampleDe: "Deutschland, Österreich, die Schweiz, Liechtenstein",
    exampleEn: "Germany, Austria, Switzerland, Liechtenstein",
  },
  {
    id: "sixteen-states",
    category: "country",
    title: "Germany has 16 federal states",
    bodyEn:
      "Germany is a federal republic with 16 Bundesländer. Berlin, Hamburg and Bremen are city-states. The capital is Berlin, and the country borders nine other countries.",
    bodyDe:
      "Deutschland ist eine Bundesrepublik mit 16 Bundesländern. Berlin, Hamburg und Bremen sind Stadtstaaten. Die Hauptstadt ist Berlin, und das Land grenzt an neun andere Länder.",
    exampleDe: "Bayern, Hessen, Berlin, Hamburg, Bremen",
    exampleEn: "Bavaria, Hesse, Berlin, Hamburg, Bremen",
  },
  {
    id: "zugspitze",
    category: "country",
    title: "The highest mountain is the Zugspitze",
    bodyEn:
      "The Zugspitze is 2,962 metres high and stands on the border between Germany and Austria. Germany also has coastlines on the North Sea and the Baltic Sea.",
    bodyDe:
      "Die Zugspitze ist 2.962 Meter hoch und liegt an der Grenze zwischen Deutschland und Österreich. Deutschland hat außerdem Küsten an der Nordsee und an der Ostsee.",
    exampleDe: "Die Zugspitze ist der höchste Berg Deutschlands.",
    exampleEn: "The Zugspitze is Germany's highest mountain.",
  },
  {
    id: "autobahn-speed",
    category: "country",
    title: "The Autobahn is famous for its fast sections",
    bodyEn:
      "Some sections of the German Autobahn have no general speed limit, but many sections have signs limiting speed. The recommended speed is 130 km/h on unrestricted sections.",
    bodyDe:
      "Einige Abschnitte der deutschen Autobahn haben kein allgemeines Tempolimit, aber viele Abschnitte haben Schilder mit einer Geschwindigkeitsbegrenzung. Auf freien Abschnitten gilt eine empfohlene Richtgeschwindigkeit von 130 km/h.",
    exampleDe: "Auf diesem Abschnitt gibt es kein Tempolimit.",
    exampleEn: "There is no speed limit on this section.",
  },
  {
    id: "pfand",
    category: "culture",
    title: "Bottles have a deposit called Pfand",
    bodyEn:
      "Many plastic bottles, glass bottles and cans carry a deposit, usually 25 cents. You pay it when you buy the drink and get it back when you return the empty container to a shop.",
    bodyDe:
      "Viele Plastikflaschen, Glasflaschen und Dosen haben ein Pfand, meist 25 Cent. Man zahlt es beim Kauf und bekommt es zurück, wenn man den leeren Behälter im Laden abgibt.",
    exampleDe: "Die Flasche kostet einen Euro plus 25 Cent Pfand.",
    exampleEn: "The bottle costs one euro plus a 25 cent deposit.",
  },
  {
    id: "sunday-closed",
    category: "culture",
    title: "Most shops are closed on Sunday",
    bodyEn:
      "Sunday is a protected day of rest in Germany. Most shops are closed, but bakeries at stations, petrol stations, restaurants and some small businesses may open. Plan your shopping for Saturday.",
    bodyDe:
      "Der Sonntag ist in Deutschland ein geschützter Ruhetag. Die meisten Geschäfte sind geschlossen, aber Bäckereien an Bahnhöfen, Tankstellen, Restaurants und einige kleine Läden dürfen öffnen. Plane das Einkaufen für Samstag.",
    exampleDe: "Am Sonntag sind die Geschäfte geschlossen.",
    exampleEn: "The shops are closed on Sunday.",
  },
  {
    id: "bread-varieties",
    category: "culture",
    title: "Germany has a huge bread culture",
    bodyEn:
      "Germany has more than 3,000 registered bread varieties. Bread is often eaten with breakfast and as a snack, with cheese, sausage, jam or butter.",
    bodyDe:
      "In Deutschland gibt es mehr als 3.000 registrierte Brotsorten. Brot isst man oft zum Frühstück und als Snack, mit Käse, Wurst, Marmelade oder Butter.",
    exampleDe: "Zum Frühstück esse ich ein Brötchen mit Käse.",
    exampleEn: "For breakfast I eat a roll with cheese.",
  },
  {
    id: "oktoberfest",
    category: "culture",
    title: "Oktoberfest is the largest Volksfest",
    bodyEn:
      "The Oktoberfest in Munich is the world's largest Volksfest. It starts in September and ends in the first days of October. Millions of visitors come each year.",
    bodyDe:
      "Das Oktoberfest in München ist das größte Volksfest der Welt. Es beginnt im September und endet in den ersten Oktobertagen. Jedes Jahr kommen Millionen Besucher.",
    exampleDe: "Das Oktoberfest findet in München statt.",
    exampleEn: "The Oktoberfest takes place in Munich.",
  },
  {
    id: "christmas-markets",
    category: "culture",
    title: "Christmas markets fill German squares in winter",
    bodyEn:
      "In Advent, almost every city has a Weihnachtsmarkt with lights, stalls, Glühwein and Lebkuchen. Many towns also have a local Weihnachtsmarkt in the village square.",
    bodyDe:
      "Im Advent hat fast jede Stadt einen Weihnachtsmarkt mit Lichtern, Ständen, Glühwein und Lebkuchen. Viele Orte haben auch einen kleinen Weihnachtsmarkt am Dorfplatz.",
    exampleDe: "Auf dem Weihnachtsmarkt trinken wir Kinderpunsch.",
    exampleEn: "At the Christmas market we drink children's punch.",
  },
  {
    id: "feierabend",
    category: "culture",
    title: "Feierabend means more than just five o'clock",
    bodyEn:
      "Feierabend is the end of the working day and the free time after it. It is a protected part of German work culture. Many people do not answer work emails after Feierabend.",
    bodyDe:
      "Feierabend ist das Ende des Arbeitstages und die freie Zeit danach. Er ist ein geschützter Teil der deutschen Arbeitskultur. Viele Menschen lesen nach Feierabend keine Arbeits-E-Mails mehr.",
    exampleDe: "Um 17 Uhr habe ich Feierabend.",
    exampleEn: "At 5 p.m. I finish work for the day.",
  },
  {
    id: "verein-clubs",
    category: "culture",
    title: "Clubs called Vereine organise social life",
    bodyEn:
      "Germany has hundreds of thousands of Vereine: sports clubs, music clubs, carnival clubs, garden clubs and more. Joining a Verein is a common way to meet people and practise German.",
    bodyDe:
      "Deutschland hat Hunderttausende Vereine: Sportvereine, Musikvereine, Karnevalsvereine, Kleingartenvereine und mehr. Ein Verein ist ein häufiger Weg, Leute kennenzulernen und Deutsch zu üben.",
    exampleDe: "Ich spiele Fußball in einem Verein.",
    exampleEn: "I play football in a club.",
  },
  {
    id: "punctuality",
    category: "culture",
    title: "Punctuality is a form of politeness",
    bodyEn:
      "In Germany, arriving on time is expected in work, study and appointments. Five minutes early is usually better than five minutes late. If you are delayed, send a short message.",
    bodyDe:
      "In Deutschland erwartet man bei der Arbeit, im Studium und bei Terminen Pünktlichkeit. Fünf Minuten zu früh sind meist besser als fünf Minuten zu spät. Wenn du dich verspätest, schreibe eine kurze Nachricht.",
    exampleDe: "Der Termin ist um 10 Uhr. Bitte komm pünktlich.",
    exampleEn: "The appointment is at 10. Please come on time.",
  },
  {
    id: "schadenfreude-english",
    category: "learning",
    title: "Some feelings have German names in English",
    bodyEn:
      "English uses German words for feelings that are hard to say in one word: Schadenfreude is pleasure at another person's misfortune, Weltschmerz is world-weariness, and Fernweh is the longing to travel far away.",
    bodyDe:
      "Englisch benutzt deutsche Wörter für Gefühle, die man schwer in einem Wort sagt: Schadenfreude ist Freude über das Pech eines anderen, Weltschmerz ist Weltmüdigkeit und Fernweh ist die Sehnsucht nach der Ferne.",
    exampleDe: "Ich habe Fernweh und möchte nach Berlin reisen.",
    exampleEn: "I have wanderlust and want to travel to Berlin.",
  },
];

export const factCategories: FactCategory[] = [
  "language",
  "country",
  "culture",
  "learning",
];
