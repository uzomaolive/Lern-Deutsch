import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const reisenPlanen: Lesson = {
  id: "reisen-planen",
  title: "Reisen planen",
  summary:
    "Plan trips with destination, time, and duration, choose transport and accommodation, and ask for tickets, times, and connections.",
  status: "ready",
  sections: [
    {
      heading: "Wohin, wann und wie lange?",
      blocks: [
        {
          type: "paragraph",
          text: "Start a travel plan with the most important facts: destination, time, duration, and people. Use nach for most cities and countries: nach Wien, nach Italien. Use für + accusative for a duration: für eine Woche, für fünf Tage. Use mit + dative for the people you travel with: mit meiner Freundin, mit meiner Familie.",
        },
        {
          type: "table",
          caption: "Reisepläne",
          head: ["Frage", "Antwort", "Beispiel"],
          rows: [
            ["Wohin?", "nach + Stadt oder Land", "Ich fahre nach Österreich."],
            ["Wann?", "am Wochenende, im Juli, nächste Woche", "Im August fahre ich ans Meer."],
            ["Wie lange?", "für + Akkusativ", "Wir bleiben für fünf Tage in Rom."],
            ["Mit wem?", "mit + Dativ", "Ich reise mit meiner Freundin."],
            ["Wo übernachten?", "in + Dativ", "Wir schlafen in einer Jugendherberge."],
          ],
        },
        {
          type: "example",
          de: "Im Sommer fahre ich mit meiner Familie für zwei Wochen nach Frankreich.",
          en: "In summer I am going to France with my family for two weeks.",
        },
        {
          type: "example",
          de: "Ich plane ein langes Wochenende in Hamburg.",
          en: "I am planning a long weekend in Hamburg.",
        },
        {
          type: "tip",
          text: "A few countries have an article: die Schweiz, die Türkei, die USA. Use in + article for them: Ich fahre in die Schweiz, und ich wohne in der Schweiz.",
        },
      ],
    },
    {
      heading: "Verkehrsmittel wählen",
      blocks: [
        {
          type: "paragraph",
          text: "Choose the transport that fits your trip. Use mit + dative for most means of transport: mit dem Zug, mit dem Bus, mit dem Auto, mit dem Fahrrad, mit der Fähre. For planes, use fliegen: Ich fliege nach London. For a specific bus or train, you can also say nehmen: Ich nehme den Bus.",
        },
        {
          type: "table",
          caption: "Verkehrsmittel",
          head: ["Verkehrsmittel", "Ausdruck", "Eigenschaft"],
          rows: [
            ["der Zug", "mit dem Zug fahren", "bequem, umweltfreundlich"],
            ["das Flugzeug", "mit dem Flugzeug fliegen", "schnell, aber oft teuer"],
            ["der Bus", "mit dem Bus fahren", "günstig, gut für kurze Strecken"],
            ["das Auto", "mit dem Auto fahren", "flexibel, aber stressig im Stau"],
            ["die Fähre", "mit der Fähre fahren", "schön, aber langsam"],
            ["das Fahrrad", "mit dem Fahrrad fahren", "gesund und günstig"],
          ],
        },
        {
          type: "example",
          de: "Wir fahren mit dem Zug nach Köln, weil das bequemer ist.",
          en: "We are going to Cologne by train because that is more comfortable.",
        },
        {
          type: "example",
          de: "Für die Insel nehmen wir die Fähre.",
          en: "For the island we take the ferry.",
        },
        {
          type: "tip",
          text: "Learn the transport phrases with their article: mit dem Zug, mit dem Bus, mit dem Auto, mit dem Fahrrad, but mit der Fähre. The article changes with the gender of the noun.",
        },
      ],
    },
    {
      heading: "Tickets, Zeiten und Verbindungen",
      blocks: [
        {
          type: "paragraph",
          text: "When you plan a journey, check the departure (Abfahrt), the arrival (Ankunft), the duration (Fahrtdauer), and the number of changes (Umstiege). At the ticket counter or information desk, ask clear questions. Use um for clock time: um 14:20 Uhr. Use von ... bis for a time span: von 10 bis 12 Uhr.",
        },
        {
          type: "table",
          caption: "Fragen am Schalter",
          head: ["Frage", "Englisch", "Antwortbeispiel"],
          rows: [
            ["Wann fährt der nächste Zug nach München?", "When does the next train to Munich leave?", "Um 14:20 Uhr von Gleis 5."],
            ["Muss ich umsteigen?", "Do I have to change trains?", "Nein, der Zug fährt direkt."],
            ["Wie lange dauert die Fahrt?", "How long does the journey take?", "Etwa zwei Stunden."],
            ["Was kostet eine Rückfahrkarte?", "How much is a return ticket?", "Hin und zurück kostet 49 Euro."],
            ["Gibt es eine Verbindung am Sonntag?", "Is there a connection on Sunday?", "Ja, aber erst am Nachmittag."],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, wann fährt der nächste Zug nach Hamburg?",
          en: "Excuse me, when does the next train to Hamburg leave?",
        },
        {
          type: "example",
          de: "Ich brauche eine Fahrkarte nach Salzburg und zurück.",
          en: "I need a ticket to Salzburg and back.",
        },
        {
          type: "tip",
          text: "dauern takes a time expression without für: Die Fahrt dauert zwei Stunden. For days use am: am Sonntag, am Freitag.",
        },
      ],
    },
    {
      heading: "Unterkunft und Reiseplan",
      blocks: [
        {
          type: "paragraph",
          text: "Choose where to stay: das Hotel, die Jugendherberge, die Ferienwohnung, das Hostel, or der Campingplatz. Book early, especially in summer. Ask about the price, breakfast, Wi-Fi, and the location: Ist das Frühstück im Preis inklusive? Gibt es WLAN? Wie weit ist das Zentrum?",
        },
        {
          type: "table",
          caption: "Unterkünfte",
          head: ["Unterkunft", "Englisch", "Beispiel"],
          rows: [
            ["das Hotel", "the hotel", "Das Hotel liegt direkt am Bahnhof."],
            ["die Jugendherberge", "the youth hostel", "In der Jugendherberge gibt es günstige Mehrbettzimmer."],
            ["die Ferienwohnung", "the holiday apartment", "Die Ferienwohnung hat eine kleine Küche."],
            ["der Campingplatz", "the campsite", "Auf dem Campingplatz kann man Zelte aufstellen."],
          ],
        },
        {
          type: "example",
          de: "Wir suchen eine Ferienwohnung für vier Personen in der Nähe vom Strand.",
          en: "We are looking for a holiday apartment for four people near the beach.",
        },
        {
          type: "example",
          de: "Ist das Frühstück im Preis inklusive?",
          en: "Is breakfast included in the price?",
        },
        {
          type: "tip",
          text: "buchen and reservieren both mean to book. Use Ich möchte ... buchen or Ich möchte ... reservieren for a polite request: Ich möchte ein Zimmer buchen.",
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
            ["Ich fahre mit der Zug.", "Ich fahre mit dem Zug.", "mit takes the dative: der Zug becomes dem Zug."],
            ["Ich fahre nach die Schweiz.", "Ich fahre in die Schweiz.", "Countries with an article use in + article: in die Schweiz."],
            ["Die Fahrt dauert für zwei Stunden.", "Die Fahrt dauert zwei Stunden.", "dauern takes a time expression without für."],
            ["Am Samstag ich fahre nach Wien.", "Am Samstag fahre ich nach Wien.", "When a time expression starts the sentence, the verb is in position 2 and the subject follows it."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-reise", de: "die Reise", en: "the trip, the journey", part: "noun f.", plural: "die Reisen", audio: true },
    { id: "die-fahrkarte", de: "die Fahrkarte", en: "the ticket", part: "noun f.", plural: "die Fahrkarten", audio: true },
    { id: "die-rueckfahrkarte", de: "die Rückfahrkarte", en: "the return ticket", part: "noun f.", plural: "die Rückfahrkarten", audio: true },
    { id: "die-verbindung", de: "die Verbindung", en: "the connection", part: "noun f.", plural: "die Verbindungen", audio: true },
    { id: "die-abfahrt", de: "die Abfahrt", en: "the departure", part: "noun f.", plural: "die Abfahrten", audio: true },
    { id: "die-ankunft", de: "die Ankunft", en: "the arrival", part: "noun f.", plural: "die Ankünfte", audio: true },
    { id: "die-unterkunft", de: "die Unterkunft", en: "the accommodation", part: "noun f.", plural: "die Unterkünfte", audio: true },
    { id: "die-jugendherberge", de: "die Jugendherberge", en: "the youth hostel", part: "noun f.", plural: "die Jugendherbergen", audio: true },
    { id: "die-ferienwohnung", de: "die Ferienwohnung", en: "the holiday apartment", part: "noun f.", plural: "die Ferienwohnungen", audio: true },
    { id: "umsteigen", de: "umsteigen", en: "to change trains", part: "verb", audio: true },
    { id: "buchen", de: "buchen", en: "to book", part: "verb", audio: true },
    { id: "reservieren", de: "reservieren", en: "to reserve", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "rp01",
      "Übung 1: Wohin?",
      "Wählen Sie die richtige Präposition.",
      "Im Sommer fahre ich ___ Italien.",
      ["nach", "in", "zu"],
      0,
      "For most countries and cities use nach: nach Italien, nach Berlin.",
    ),
    mc(
      "rp02",
      "Übung 2: Verkehrsmittel",
      "Wählen Sie die richtige Form.",
      "Wir fahren ___ Zug nach Köln.",
      ["mit dem", "mit der", "mit das"],
      0,
      "der Zug is masculine, and mit takes the dative: mit dem Zug.",
    ),
    fill1(
      "rp03",
      "Übung 3: Dauer",
      "Ergänzen Sie das Verb.",
      "Die Fahrt ___ etwa zwei Stunden.",
      "dauert",
      "dauern means to take (time): Die Fahrt dauert etwa zwei Stunden.",
      "dauern, er/sie/es",
      "The journey takes about two hours.",
    ),
    fill1(
      "rp04",
      "Übung 4: Umsteigen",
      "Ergänzen Sie die Frage.",
      "Muss ich in Frankfurt ___?",
      "umsteigen",
      "umsteigen means to change trains. With a modal verb, the infinitive stands at the end: Muss ich in Frankfurt umsteigen?",
      "umsteigen",
      "Do I have to change trains in Frankfurt?",
    ),
    wo(
      "rp05",
      "Übung 5: Der Reiseplan",
      "Bauen Sie den Satz.",
      ["Im", "August", "fahre", "ich", "mit", "meiner", "Familie", "nach", "Frankreich."],
      "The time expression Im August is in position 1, so the verb fahre follows in position 2 and the subject ich comes after it.",
      "In August I am going to France with my family.",
    ),
    wo(
      "rp06",
      "Übung 6: Am Schalter",
      "Bauen Sie den Satz.",
      ["Haben", "Sie", "noch", "ein", "Zimmer", "frei?"],
      "In a yes/no question the finite verb comes first: Haben Sie ...? The word frei stays at the end.",
      "Do you still have a room available?",
    ),
    {
      ...match(
        "rp07",
        "Übung 7: Reisen",
        "Verbinden Sie Deutsch und Englisch.",
        [
          ["die Fahrkarte", "the ticket"],
          ["die Unterkunft", "the accommodation"],
          ["umsteigen", "to change trains"],
          ["die Ankunft", "the arrival"],
        ],
      ),
      explain:
        "die Fahrkarte is the ticket you buy, die Unterkunft is where you stay, umsteigen means to change trains, and die Ankunft is the arrival at your destination.",
    },
    listen(
      "rp08",
      "Übung 8: Hören",
      "Hören Sie die Frage und wählen Sie die passende Antwort.",
      "Guten Tag, wann fährt der nächste Zug nach München?",
      [
        "Um 14:20 Uhr von Gleis 5.",
        "Ich bleibe drei Nächte.",
        "Das Zimmer kostet 80 Euro.",
      ],
      0,
      "The question asks for the departure time of the next train to Munich, so the answer is a time and a platform.",
    ),
  ],
};
