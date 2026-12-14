import { buildA2Paper } from "./paper-builder";

export const a2Exam06 = buildA2Paper({
  id: "goethe-a2-pruefung-06-reisen",
  title: "A2 Prüfung 6: Reisen und Verkehr",
  summary:
    "Practice A2 exam skills with texts about trips, tickets, hotels, stations and travel plans. Includes Hören, Lesen, Schreiben, Sprechen and Zusatzaufgaben.",
  texts: {
    textA: `Hallo Mama, hallo Papa,

seit gestern bin ich in Wien. Die Zugfahrt war lang, aber schön. Der Zug hatte leider eine Stunde Verspätung, weil es ein Problem auf der Strecke gab. Am Bahnhof habe ich eine Fahrkarte für die Straßenbahn gekauft und bin zu meinem Hotel gefahren. Das Hotel liegt im Zentrum, ganz nah an der U-Bahn-Station. Heute Morgen habe ich ein Frühstück mit Brot und Kaffee gegessen. Danach bin ich zum Stephansdom gelaufen und habe viele Fotos gemacht. Morgen möchte ich das Museum besuchen und am Abend in einem kleinen Restaurant Schnitzel essen. Am Sonntag fahre ich mit dem Zug zurück. Mein Zug kommt um 19 Uhr am Hauptbahnhof an. Bitte holt mich ab, wenn ihr Zeit habt.

Liebe Grüße
Nora`,
    textB: `Mit dem Fahrrad an den See

Am kommenden Sonntag organisiert der Sportverein eine Fahrradtour zum Silbersee. Die Tour beginnt um 9 Uhr am Bahnhof in Neustadt und dauert etwa vier Stunden. Die Strecke ist 35 Kilometer lang und führt meistens über ruhige Wege am Fluss. Jeder braucht ein eigenes Fahrrad und einen Helm. Bringen Sie außerdem Wasser, eine Jacke und etwas zu essen mit. Unterwegs machen wir eine Pause an einem Café, wo es Kuchen und Getränke gibt. Die Teilnahme kostet fünf Euro für Erwachsene; Kinder bis zwölf Jahre fahren kostenlos mit. Bei Regen findet die Tour nicht statt. Bitte melden Sie sich bis Freitag im Sportbüro an, damit wir genug Plätze planen können. Falls Sie kein Fahrrad haben, können Sie für zehn Euro ein Rad ausleihen.`,
    signs: [
      "Gleis 5: Der ICE nach Hamburg fährt heute von Gleis 8 ab.",
      "Fahrkarten: Bitte lösen Sie Ihre Fahrkarte am Automaten, bevor Sie in den Zug einsteigen.",
      "Hotel Sonne: Das Frühstücksbuffet ist täglich von 7 bis 10 Uhr im Erdgeschoss geöffnet.",
      "Gepäckaufbewahrung: Koffer können Sie im Untergeschoss abgeben. Geöffnet von 8 bis 20 Uhr.",
      "Fahrradmitnahme: In unseren Regionalzügen nur mit gültiger Fahrradkarte erlaubt.",
    ],
  },
  listening: [
    {
      question: "Von welchem Gleis fährt der Zug nach Bamberg?",
      text: "Achtung, eine Information für alle Reisenden: Der Zug nach Bamberg fährt heute nicht von Gleis 2, sondern von Gleis 6 ab.",
      options: ["Gleis 2", "Gleis 6", "Gleis 16"],
      correct: 1,
      explain: "The announcement says the train to Bamberg leaves from platform 6 instead of platform 2.",
    },
    {
      question: "Was kann der Gast ab 11 Uhr machen?",
      text: "Guten Tag, hier ist das Hotel Sonne. Ihr Zimmer ist leider erst ab 15 Uhr fertig, aber Ihr Gepäck können Sie schon ab 11 Uhr an der Rezeption abgeben.",
      options: ["Ins Zimmer gehen", "Frühstücken", "Das Gepäck an der Rezeption abgeben"],
      correct: 2,
      explain: "The room is ready at 15:00, but luggage can be dropped off at reception from 11:00.",
    },
    {
      question: "Was kostet die Fahrkarte ohne Reservierung?",
      text: "Hallo, ich möchte eine Fahrkarte nach Salzburg für morgen früh. Was kostet sie? Die einfache Fahrt kostet 29 Euro, mit Reservierung 34 Euro.",
      options: ["29 Euro", "34 Euro", "39 Euro"],
      correct: 0,
      explain: "The simple ticket costs 29 euros; the reservation is not included in that price.",
    },
    {
      question: "Wann treffen sich die Freunde am Flughafen?",
      text: "Hallo Sara, unser Flug geht morgen erst um 11 Uhr, nicht um 9 Uhr. Wir treffen uns deshalb um 8 Uhr am Flughafen.",
      options: ["Um 9 Uhr", "Um 8 Uhr", "Um 11 Uhr"],
      correct: 1,
      explain: "Because the flight is at 11:00, they meet at the airport at 8:00.",
    },
    {
      question: "Was möchte Lisa am Samstag machen?",
      text: "Hallo Tim, ich habe zwei Karten für das Fußballspiel am Samstag. Hast du Lust, mitzukommen? Das Spiel beginnt um 15:30 Uhr.",
      options: ["Ins Kino gehen", "Im Restaurant essen", "Zum Fußballspiel gehen"],
      correct: 2,
      explain: "Lisa invites Tim to go to the football match with her on Saturday.",
    },
    {
      question: "Wann schließt der Supermarkt?",
      text: "Entschuldigung, wann schließt der Supermarkt heute? Ich brauche noch Brot und Milch. Wir schließen in zehn Minuten, also um 20 Uhr.",
      options: ["In zehn Minuten um 20 Uhr", "In einer Stunde um 20 Uhr", "Schon um 18 Uhr"],
      correct: 0,
      explain: "The supermarket closes in ten minutes, at 20:00.",
    },
    {
      question: "Wie viel Verspätung hat der ICE?",
      text: "Achtung, eine Durchsage: Der ICE 573 nach München hat heute 15 Minuten Verspätung. Er fährt um 10:45 Uhr von Gleis 3 ab.",
      options: ["Fünf Minuten", "Fünfzehn Minuten", "Fünfzig Minuten"],
      correct: 1,
      explain: "The announcement says the train has a delay of 15 minutes.",
    },
    {
      question: "Was ist im Zimmerpreis enthalten?",
      text: "Guten Abend, ich habe ein Zimmer für zwei Nächte reserviert. Ist das Frühstück im Preis enthalten? Ja, das Frühstück ist inklusive, und Sie können ab 7 Uhr frühstücken.",
      options: ["Das Abendessen", "Die Fahrkarte", "Das Frühstück"],
      correct: 2,
      explain: "The receptionist confirms that breakfast is included in the room price.",
    },
    {
      question: "Was möchte der Anrufer?",
      text: "Guten Tag, ich möchte gern einen Tisch für vier Personen am Freitagabend um 19 Uhr reservieren, ist das möglich? Ja, natürlich. Kann ich bitte Ihren Namen haben?",
      options: [
        "Einen Tisch im Restaurant reservieren",
        "Ein Hotelzimmer buchen",
        "Eine Fahrkarte kaufen",
      ],
      correct: 0,
      explain: "The caller wants to reserve a table for four people on Friday evening.",
    },
    {
      question: "Warum kommt die Straßenbahn nicht?",
      text: "Entschuldigung, warum kommt die Straßenbahn nicht? Ich muss um 9 Uhr bei der Arbeit sein. Die Linie 12 hat heute eine Umleitung, nehmen Sie bitte den Bus 5.",
      options: ["Weil sie kaputt ist", "Weil es heute eine Umleitung gibt", "Weil der Fahrer krank ist"],
      correct: 1,
      explain: "Tram line 12 has a diversion today, so the passenger should take bus 5.",
    },
    {
      question: "Was machen die Freunde am Wochenende?",
      text: "Hallo Jan, wir machen am Wochenende einen Ausflug an den See. Wir fahren mit dem Fahrrad und übernachten in einer Jugendherberge. Kommst du mit?",
      options: ["Einen Ausflug mit dem Zug", "Einen Kurs im Hotel", "Einen Ausflug mit dem Fahrrad"],
      correct: 2,
      explain: "They are going on a trip to the lake by bike and staying in a youth hostel.",
    },
    {
      question: "Was kostet die Reisetasche jetzt?",
      text: "Guten Tag, ich möchte diese Reisetasche kaufen. Ist sie wasserfest? Ja, sie ist wasserfest und kostet im Angebot nur 35 Euro statt 50 Euro.",
      options: ["35 Euro", "50 Euro", "85 Euro"],
      correct: 0,
      explain: "The bag is on offer for 35 euros instead of 50 euros.",
    },
    {
      question: "Zu welchem Gate müssen die Fluggäste gehen?",
      text: "Liebe Fluggäste, der Flug nach Rom startet heute von Gate B12 statt von Gate B4. Bitte gehen Sie jetzt zum neuen Gate.",
      options: ["Gate B4", "Gate B12", "Gate B20"],
      correct: 1,
      explain: "The flight to Rome departs from Gate B12 today, not Gate B4.",
    },
    {
      question: "Was soll der Kunde am Freitag tun?",
      text: "Hallo, hier ist Frau Klein vom Reisebüro. Ihre Reise nach Italien ist bestätigt. Bitte holen Sie die Unterlagen am Freitag ab.",
      options: ["Die Reise bezahlen", "Nach Italien fahren", "Die Unterlagen im Reisebüro abholen"],
      correct: 2,
      explain: "The travel agency asks the customer to pick up the documents on Friday.",
    },
    {
      question: "Wo feiern sie, wenn es regnet?",
      text: "Hallo Leute, am Samstag gibt es eine Party bei mir im Garten. Bringt bitte etwas zu trinken mit. Bei Regen feiern wir in der Wohnung.",
      options: ["In der Wohnung", "Im Garten", "In einem Restaurant"],
      correct: 0,
      explain: "If it rains, the party takes place in the flat instead of the garden.",
    },
  ],
  reading: [
    {
      prompt: "Wie war die Zugfahrt nach Wien?",
      options: ["Lang, aber schön", "Kurz und langweilig", "Sehr schnell und billig"],
      correct: 0,
      explain: "Nora says the train journey was long but nice.",
    },
    {
      prompt: "Der Zug hatte eine Stunde Verspätung.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The email says the train was unfortunately an hour late.",
    },
    {
      prompt: "Wo liegt Noras Hotel?",
      options: [
        "Weit außerhalb der Stadt",
        "Im Zentrum, ganz nah an der U-Bahn-Station",
        "Direkt am Hauptbahnhof",
      ],
      correct: 1,
      explain: "The hotel is in the centre, very close to the underground station.",
    },
    {
      prompt: "Nora fährt am Sonntag mit dem Bus nach Hause.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "She travels home by train on Sunday, not by bus.",
    },
    {
      prompt: "Was möchte Nora am Sonntag von ihren Eltern?",
      options: [
        "Dass sie ihr eine Fahrkarte kaufen",
        "Dass sie sie in Wien besuchen",
        "Dass sie sie am Bahnhof abholen",
      ],
      correct: 2,
      explain: "She asks her parents to pick her up from the station if they have time.",
    },
    {
      prompt: "Wann beginnt die Fahrradtour?",
      options: [
        "Um 9 Uhr am Bahnhof in Neustadt",
        "Um 10 Uhr am Silbersee",
        "Um 9 Uhr am Sportbüro",
      ],
      correct: 0,
      explain: "The tour starts at 9 o'clock at the station in Neustadt.",
    },
    {
      prompt: "Jeder Teilnehmer muss einen Helm mitbringen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The notice says everyone needs their own bike and a helmet.",
    },
    {
      prompt: "Was kostet die Teilnahme für einen Erwachsenen?",
      options: ["Nichts, die Tour ist kostenlos", "Fünf Euro", "Zehn Euro"],
      correct: 1,
      explain: "Participation costs five euros for adults; children up to twelve ride for free.",
    },
    {
      prompt: "Die Tour findet auch bei Regen statt.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "The text says the tour does not take place if it rains.",
    },
    {
      prompt: "Was kann man tun, wenn man kein Fahrrad hat?",
      options: [
        "Man muss die Tour absagen",
        "Man kann für zehn Euro ein Rad ausleihen",
        "Man kann kostenlos ein Rad bekommen",
      ],
      correct: 1,
      explain: "You can rent a bike for ten euros if you do not have one.",
    },
    {
      prompt: "Sie haben eine Fahrkarte für den ICE nach Hamburg und stehen am Gleis 5. Was ist richtig?",
      options: ["Der Zug fährt von Gleis 8 ab", "Der Zug wartet am Gleis 5", "Der Zug fällt heute aus"],
      correct: 0,
      explain: "The sign says the ICE to Hamburg leaves from platform 8 today.",
    },
    {
      prompt: "Sie möchten mit dem Zug fahren. Was müssen Sie vor dem Einsteigen machen?",
      options: ["Die Fahrkarte im Zug kaufen", "Die Fahrkarte am Automaten lösen", "Den Zugführer fragen"],
      correct: 1,
      explain: "The sign asks passengers to buy a ticket at the machine before boarding the train.",
    },
    {
      prompt: "Sie wohnen im Hotel Sonne und möchten frühstücken. Wann ist das Frühstück?",
      options: [
        "Nur am Wochenende von 7 bis 10 Uhr",
        "Täglich von 7 bis 10 Uhr im Erdgeschoss",
        "Täglich ab 10 Uhr im Untergeschoss",
      ],
      correct: 1,
      explain: "The hotel sign says the breakfast buffet is open daily from 7 to 10 on the ground floor.",
    },
    {
      prompt: "Sie möchten Ihren Koffer für einige Stunden im Bahnhof abgeben. Was ist richtig?",
      options: [
        "Das ist im Untergeschoss von 8 bis 20 Uhr möglich",
        "Das ist nur am Wochenende möglich",
        "Das ist nur mit Fahrradkarte möglich",
      ],
      correct: 0,
      explain: "Left luggage is in the basement and open from 8 to 20.",
    },
    {
      prompt: "Sie möchten Ihr Fahrrad in einem Regionalzug mitnehmen. Was brauchen Sie?",
      options: ["Nur ein normales Ticket", "Eine gültige Fahrradkarte", "Eine Reservierung im Hotel"],
      correct: 1,
      explain: "The notice says bicycles are allowed in regional trains only with a valid bike ticket.",
    },
  ],
  writing: {
    sms: {
      prompt: "Sie sind auf einer Reise und Ihr Zug hat Verspätung. Schreiben Sie eine SMS an Ihren Freund Lukas.",
      points: [
        "Wo sind Sie und was ist passiert?",
        "Wann kommen Sie an?",
        "Was soll Lukas machen?",
      ],
      modelAnswer:
        "Hallo Lukas, ich sitze gerade im Zug nach Berlin. Der Zug hat leider 30 Minuten Verspätung, weil es ein Problem auf der Strecke gibt. Ich komme erst um 18 Uhr an. Holst du mich bitte vom Bahnhof ab? Viele Grüße, Emma",
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt: "Sie möchten ein Zimmer im Hotel Sonne buchen. Schreiben Sie eine E-Mail an das Hotel.",
      points: [
        "Zeitraum und Anzahl der Personen",
        "Art des Zimmers und besondere Wünsche",
        "Frage nach dem Preis und dem Frühstück",
      ],
      modelAnswer:
        "Sehr geehrte Damen und Herren, ich möchte gern vom 12. bis 15. Juli ein Zimmer für zwei Personen buchen. Wir brauchen ein Doppelzimmer mit Balkon. Haben Sie auch ein Zustellbett für unser Kind? Bitte teilen Sie mir den Preis pro Nacht mit und sagen Sie, ob das Frühstück im Preis enthalten ist. Vielen Dank im Voraus. Mit freundlichen Grüßen, Sabine Koch",
      wordCount: "circa 60 Wörter",
    },
  },
  speaking: {
    wo1: {
      instruction: "Ordnen Sie die Chunks zu einem vollständigen Satz. So stellen Sie sich und Ihre Reisegewohnheiten vor.",
      chunks: ["Ich heiße Emma,", "bin 25 Jahre alt", "und reise", "sehr gern", "mit dem Zug."],
      translation: "My name is Emma, I am 25 years old and I really enjoy travelling by train.",
      explain: "Introduce yourself with Ich heiße ..., bin ... Jahre alt und ... and keep the verb in second position.",
    },
    choice: {
      instruction: "Lesen Sie die Situation und wählen Sie die beste Antwort.",
      prompt:
        "Ihr Freund sagt: Fliegen ist immer besser als Zugfahren. Sie möchten Ihre Meinung sagen. Was sagen Sie?",
      options: [
        "Meiner Meinung nach ist die Bahn oft bequemer und besser für die Umwelt.",
        "Das stimmt, Fliegen ist immer am besten.",
        "Ich fahre nie weg, ich bleibe lieber zu Hause.",
      ],
      correct: 0,
      explain: "Meiner Meinung nach ... introduces your own opinion, and the first answer gives a clear reason for preferring trains.",
    },
    match: {
      instruction: "Ordnen Sie die Redemittel ihren Funktionen zu.",
      pairs: [
        ["Wann fährt der nächste Zug?", "When does the next train leave?"],
        ["Ich möchte ein Zimmer reservieren.", "I would like to book a room."],
        ["Wie viel kostet die Fahrkarte?", "How much does the ticket cost?"],
        ["Wo müssen wir umsteigen?", "Where do we have to change trains?"],
      ],
    },
    wo2: {
      instruction: "Ordnen Sie die Chunks. So planen Sie gemeinsam einen Ausflug.",
      chunks: ["Wollen wir", "am Wochenende", "zusammen", "an den See fahren", "und dort übernachten?"],
      translation: "Shall we go to the lake together this weekend and stay overnight there?",
      explain: "Wollen wir ...? is a suggestion, and the infinitives fahren and übernachten go at the end.",
    },
  },
  zusatz: {
    listen: {
      question: "Was soll der Reisende tun?",
      text: "Achtung, eine Durchsage am Bahnhof: Der Zug nach München fällt heute aus. Bitte nutzen Sie den Regionalzug um 14:20 Uhr von Gleis 5.",
      options: [
        "Den Regionalzug um 14:20 Uhr von Gleis 5 nehmen",
        "Auf den Zug nach München am Gleis 5 warten",
        "Mit dem Bus nach München fahren",
      ],
      correct: 0,
      explain: "The train to Munich is cancelled, so travellers should take the regional train at 14:20 from platform 5.",
    },
    read: {
      prompt:
        "Sie lesen diesen Hinweis im Hotel: Liebe Gäste, am Samstag ist die Rezeption von 12 bis 15 Uhr geschlossen. Wenn Sie früher abreisen möchten, bezahlen Sie bitte am Freitagabend. Was müssen Sie tun, wenn Sie am Samstag um 13 Uhr abreisen möchten?",
      options: [
        "Am Freitagabend an der Rezeption bezahlen",
        "Am Samstag um 13 Uhr an der Rezeption bezahlen",
        "Bis 15 Uhr im Zimmer warten",
      ],
      correct: 0,
      explain: "Because reception is closed on Saturday from 12 to 15, early departures pay on Friday evening.",
    },
    write: {
      prompt:
        "Sie möchten mit Ihrer Freundin Lisa am Wochenende einen Ausflug machen. Schreiben Sie eine SMS an Lisa.",
      points: [
        "Vorschlag für das Ziel",
        "Wann und wie Sie fahren",
        "Was Lisa mitbringen soll",
      ],
      modelAnswer:
        "Hallo Lisa, hast du am Samstag Zeit? Ich möchte gern nach Potsdam fahren. Wir können mit dem Zug um 9 Uhr vom Hauptbahnhof losfahren. Bring bitte etwas zu trinken und eine Jacke mit. Liebe Grüße, Marie",
    },
    wo: {
      instruction: "Bringen Sie die Chunks in die richtige Reihenfolge.",
      chunks: ["Ich möchte", "am Samstag", "mit dem Zug", "nach Hamburg", "fahren."],
      translation: "I would like to travel to Hamburg by train on Saturday.",
      explain: "With möchte, the infinitive fahren goes at the end, while the time and destination come in the middle of the sentence.",
    },
    choice: {
      instruction: "Wählen Sie die richtige Antwort.",
      prompt: "Sie möchten im Hotel wissen, ab wann es Frühstück gibt. Was fragen Sie?",
      options: ["Ab wann gibt es Frühstück?", "Wann muss ich auschecken?", "Wo kann ich mein Auto parken?"],
      correct: 0,
      explain: "Ab wann gibt es Frühstück? asks directly when breakfast starts.",
    },
    fill: {
      instruction: "Ergänzen Sie das fehlende Wort.",
      sentence: "Am Bahnhof steige ich ___ den Zug ein.",
      answer: "in",
      hint: "Verb mit Präposition: einsteigen + Akkusativ",
      translation: "At the station I get into the train.",
      explain: "The separable verb einsteigen takes the preposition in with the accusative: einsteigen in den Zug.",
    },
  },
});
