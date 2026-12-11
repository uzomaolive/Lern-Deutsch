import type { Exercise } from "../../../schema";

/**
 * Extra practice appended to each mock paper. The official paper stays at
 * 15 Hören, 15 Lesen, 2 Schreiben and 3 Sprechen; these six items add more
 * writing and speaking practice without pretending to be part of the
 * official task count.
 */

export interface ZusatzData {
  listenPrompt: string;
  listenQuestion: string;
  listenOptions: [string, string, string];
  listenCorrect: number;
  listenExplain: string;
  readQuestion: string;
  readA: string;
  readB: string;
  readCorrect: 0 | 1;
  readExplain: string;
  writePrompt1: string;
  writePoints1: string[];
  writeModel1: string;
  writePrompt2: string;
  writePoints2: string[];
  writeModel2: string;
  speakPrompt: string;
  speakChunks: string[];
  speakTranslation: string;
  speakExplain: string;
  speakSituation: string;
  speakOptions: [string, string, string];
  speakCorrect: number;
  speakExplain2: string;
}

export function zusatzExercises(data: ZusatzData): Exercise[] {
  return [
    {
      id: "x-h1",
      type: "listening",
      title: "Zusatz: Hören",
      instruction: data.listenQuestion,
      prompt: data.listenPrompt,
      options: [...data.listenOptions],
      correctIndex: data.listenCorrect,
      explain: data.listenExplain,
    },
    {
      id: "x-r1",
      type: "multiple-choice",
      title: "Zusatz: Lesen",
      instruction: data.readQuestion,
      prompt: "Welche Anzeige passt?",
      options: [data.readA, data.readB],
      correctIndex: data.readCorrect,
      explain: data.readExplain,
    },
    {
      id: "x-w1",
      type: "writing",
      title: "Zusatz: Schreiben 1",
      instruction:
        "Schreiben Sie auf Deutsch. Prüfen Sie danach die Punkte und vergleichen Sie mit der Musterlösung.",
      prompt: data.writePrompt1,
      points: data.writePoints1,
      modelAnswer: data.writeModel1,
      wordCount: "circa 30 Wörter",
    },
    {
      id: "x-w2",
      type: "writing",
      title: "Zusatz: Schreiben 2",
      instruction:
        "Schreiben Sie auf Deutsch. Prüfen Sie danach die Punkte und vergleichen Sie mit der Musterlösung.",
      prompt: data.writePrompt2,
      points: data.writePoints2,
      modelAnswer: data.writeModel2,
      wordCount: "circa 30 Wörter",
    },
    {
      id: "x-s1",
      type: "word-order",
      title: "Zusatz: Sprechen 1",
      instruction: data.speakPrompt,
      chunks: data.speakChunks,
      translation: data.speakTranslation,
      explain: data.speakExplain,
    },
    {
      id: "x-s2",
      type: "multiple-choice",
      title: "Zusatz: Sprechen 2",
      instruction: data.speakSituation,
      prompt: "Was sagen Sie?",
      options: [...data.speakOptions],
      correctIndex: data.speakCorrect,
      explain: data.speakExplain2,
    },
  ];
}

export const zusatzByPaper: Record<string, ZusatzData> = {
  "goethe-a1-pruefung-01-alltag": {
    listenPrompt:
      "Guten Tag, hier ist die Praxis Dr. Berger. Ihr Termin am Freitag um 15 Uhr muss leider verschoben werden. Wir haben noch einen Termin am Montag um 9 Uhr.",
    listenQuestion: "Wann ist der neue Termin?",
    listenOptions: ["Montag um 9 Uhr", "Freitag um 15 Uhr", "Montag um 10 Uhr"],
    listenCorrect: 0,
    listenExplain: "Der neue Termin ist Montag um 9 Uhr.",
    readQuestion: "Sie möchten sich für einen Deutschkurs anmelden.",
    readA: "Sprachschule am Park: Anmeldung online oder im Büro.",
    readB: "Kino Corso: Karten an der Kasse.",
    readCorrect: 0,
    readExplain: "Die Sprachschule nimmt Anmeldungen an.",
    writePrompt1:
      "Sie können am Montag nicht zum Deutschkurs kommen. Schreiben Sie eine E-Mail an Ihre Lehrerin Frau Berger.",
    writePoints1: [
      "Sagen Sie, dass Sie nicht kommen können.",
      "Nennen Sie den Grund.",
      "Fragen Sie nach den Hausaufgaben.",
    ],
    writeModel1:
      "Liebe Frau Berger, leider kann ich am Montag nicht zum Kurs kommen. Ich muss arbeiten. Können Sie mir die Hausaufgaben schicken? Viele Grüße, Anna",
    writePrompt2:
      "Sie möchten einen Termin beim Arzt. Schreiben Sie eine kurze Nachricht an die Praxis.",
    writePoints2: [
      "Nennen Sie Ihren Namen.",
      "Nennen Sie den Grund.",
      "Fragen Sie nach einem Termin.",
    ],
    writeModel2:
      "Guten Tag, mein Name ist Anna Weber. Ich bin krank und brauche einen Termin. Haben Sie diese Woche noch Zeit? Viele Grüße, Anna Weber",
    speakPrompt: "Sie möchten einen Termin machen. Sagen Sie es laut.",
    speakChunks: ["Ich", "möchte", "einen", "Termin", "machen."],
    speakTranslation: "I would like to make an appointment.",
    speakExplain: "Ich möchte + Akkusativ: einen Termin.",
    speakSituation: "Sie verstehen die Frage nicht.",
    speakOptions: [
      "Können Sie das bitte wiederholen?",
      "Ich heiße Anna.",
      "Der Termin ist um drei.",
    ],
    speakCorrect: 0,
    speakExplain2: "Um Wiederholung bitten: Können Sie das bitte wiederholen?",
  },
  "goethe-a1-pruefung-02-einkaufen": {
    listenPrompt:
      "Der Kaffee kostet heute 2 Euro 50 statt 3 Euro. Die Milch ist leider ausverkauft.",
    listenQuestion: "Was ist richtig?",
    listenOptions: [
      "Der Kaffee ist heute billiger.",
      "Die Milch ist im Angebot.",
      "Der Kaffee kostet 3 Euro 50.",
    ],
    listenCorrect: 0,
    listenExplain: "Der Kaffee kostet heute 2,50 Euro, also weniger als 3 Euro.",
    readQuestion: "Sie möchten Obst und Gemüse kaufen.",
    readA: "Wochenmarkt am Marktplatz: frisches Obst und Gemüse, Sa 8-13 Uhr.",
    readB: "Bäckerei Krone: Brot und Kuchen nach Bestellung.",
    readCorrect: 0,
    readExplain: "Der Wochenmarkt verkauft Obst und Gemüse.",
    writePrompt1:
      "Sie möchten einen Tisch im Restaurant reservieren. Schreiben Sie eine E-Mail.",
    writePoints1: [
      "Nennen Sie Datum und Uhrzeit.",
      "Sagen Sie, wie viele Personen kommen.",
      "Fragen Sie nach dem Menü.",
    ],
    writeModel1:
      "Guten Tag, ich möchte einen Tisch für vier Personen am Samstag um 19 Uhr reservieren. Haben Sie noch Platz? Gibt es ein Menü? Viele Grüße, Anna",
    writePrompt2:
      "Sie möchten die Milch umtauschen. Schreiben Sie eine Nachricht an den Supermarkt.",
    writePoints2: [
      "Nennen Sie das Produkt.",
      "Sagen Sie, was nicht in Ordnung ist.",
      "Fragen Sie nach dem Umtausch.",
    ],
    writeModel2:
      "Guten Tag, die Milch von gestern ist leider sauer. Kann ich sie umtauschen? Ich habe die Quittung. Vielen Dank und viele Grüße, Anna",
    speakPrompt: "Sie möchten im Restaurant bestellen. Sagen Sie es laut.",
    speakChunks: ["Ich", "möchte", "eine", "Suppe", "bestellen."],
    speakTranslation: "I would like to order a soup.",
    speakExplain: "Ich möchte + Akkusativ: eine Suppe.",
    speakSituation: "Sie möchten bezahlen.",
    speakOptions: ["Die Rechnung, bitte.", "Guten Appetit.", "Ich heiße Anna."],
    speakCorrect: 0,
    speakExplain2: "Beim Bezahlen: Die Rechnung, bitte.",
  },
  "goethe-a1-pruefung-03-wohnen": {
    listenPrompt:
      "Die Heizung wird am Montag zwischen 9 und 12 Uhr repariert. Bitte sind Sie zu Hause.",
    listenQuestion: "Wann kommt der Handwerker?",
    listenOptions: ["Montag zwischen 9 und 12 Uhr", "Montag zwischen 12 und 15 Uhr", "Freitag zwischen 9 und 12 Uhr"],
    listenCorrect: 0,
    listenExplain: "Die Reparatur ist Montag zwischen 9 und 12 Uhr.",
    readQuestion: "Sie suchen eine Wohnung mit Balkon.",
    readA: "2-Zimmer-Wohnung mit Balkon, 600 Euro kalt.",
    readB: "Zimmer ohne Fenster, 200 Euro.",
    readCorrect: 0,
    readExplain: "Nur die erste Anzeige hat einen Balkon.",
    writePrompt1:
      "Sie möchten die Wohnung besichtigen. Schreiben Sie eine E-Mail an den Vermieter.",
    writePoints1: [
      "Sagen Sie, dass Sie interessiert sind.",
      "Fragen Sie nach einem Termin.",
      "Fragen Sie nach den Nebenkosten.",
    ],
    writeModel1:
      "Guten Tag, ich interessiere mich für die 2-Zimmer-Wohnung. Wann kann ich sie besichtigen? Wie hoch sind die Nebenkosten? Viele Grüße, Anna Weber",
    writePrompt2:
      "Sie können am Samstag nicht zur Besichtigung kommen. Schreiben Sie eine Nachricht.",
    writePoints2: [
      "Entschuldigen Sie sich.",
      "Nennen Sie den Grund.",
      "Fragen Sie nach einem neuen Termin.",
    ],
    writeModel2:
      "Guten Tag, leider kann ich am Samstag nicht zur Besichtigung kommen. Ich muss arbeiten. Geht es auch am Montag? Viele Grüße, Anna Weber",
    speakPrompt: "Sie fragen nach der Miete. Sagen Sie es laut.",
    speakChunks: ["Wie", "viel", "kostet", "die", "Wohnung?"],
    speakTranslation: "How much does the flat cost?",
    speakExplain: "Wie viel kostet ...? fragt nach dem Preis.",
    speakSituation: "Sie möchten den Nachbarn um Hilfe bitten.",
    speakOptions: [
      "Können Sie mir bitte helfen?",
      "Wie spät ist es?",
      "Ich habe keine Zeit.",
    ],
    speakCorrect: 0,
    speakExplain2: "Eine höfliche Bitte: Können Sie mir bitte helfen?",
  },
  "goethe-a1-pruefung-04-arbeit": {
    listenPrompt:
      "Der Kurs beginnt am Montag um 9 Uhr. Bitte bringen Sie Ihren Ausweis mit.",
    listenQuestion: "Was soll der Kunde mitbringen?",
    listenOptions: ["den Ausweis", "das Formular", "das Buch"],
    listenCorrect: 0,
    listenExplain: "Bitte bringen Sie Ihren Ausweis mit.",
    readQuestion: "Sie suchen eine Stelle als Verkäuferin.",
    readA: "Firma Sonne sucht eine Verkäuferin in Vollzeit.",
    readB: "Café am Park sucht einen Kellner am Wochenende.",
    readCorrect: 0,
    readExplain: "Nur die Firma Sonne sucht eine Verkäuferin.",
    writePrompt1:
      "Sie bewerben sich um eine Stelle. Schreiben Sie eine kurze E-Mail an die Firma.",
    writePoints1: [
      "Sagen Sie, für welche Stelle Sie sich bewerben.",
      "Nennen Sie Ihre Erfahrung.",
      "Sagen Sie, wann Sie anfangen können.",
    ],
    writeModel1:
      "Guten Tag, ich bewerbe mich um die Stelle als Verkäuferin. Ich habe zwei Jahre im Supermarkt gearbeitet. Ich kann ab sofort anfangen. Viele Grüße, Anna Weber",
    writePrompt2:
      "Sie können nicht zum Vorstellungsgespräch kommen. Schreiben Sie eine Nachricht.",
    writePoints2: [
      "Entschuldigen Sie sich.",
      "Nennen Sie den Grund.",
      "Fragen Sie nach einem neuen Termin.",
    ],
    writeModel2:
      "Guten Tag, leider kann ich am Donnerstag nicht zum Gespräch kommen. Ich bin krank. Geht es auch am Freitag? Viele Grüße, Anna Weber",
    speakPrompt: "Sie stellen sich im Büro vor. Sagen Sie es laut.",
    speakChunks: ["Ich", "arbeite", "als", "Verkäuferin."],
    speakTranslation: "I work as a saleswoman.",
    speakExplain: "Ich arbeite als + Beruf.",
    speakSituation: "Sie möchten die Chefin sprechen.",
    speakOptions: [
      "Kann ich bitte mit der Chefin sprechen?",
      "Ich möchte einen Kaffee.",
      "Der Kurs ist zu Ende.",
    ],
    speakCorrect: 0,
    speakExplain2: "Eine höfliche Bitte: Kann ich bitte mit der Chefin sprechen?",
  },
  "goethe-a1-pruefung-05-familie": {
    listenPrompt:
      "Am Samstag feiern wir meinen Geburtstag. Die Party beginnt um 19 Uhr im Garten.",
    listenQuestion: "Wo ist die Party?",
    listenOptions: ["im Garten", "im Restaurant", "im Kino"],
    listenCorrect: 0,
    listenExplain: "Die Party ist im Garten.",
    readQuestion: "Sie möchten am Sonntag mit Kindern ins Museum.",
    readA: "Stadtmuseum: Familienticket 12 Euro, sonntags geöffnet.",
    readB: "Stadtbad Süd: sonntags geschlossen.",
    readCorrect: 0,
    readExplain: "Das Stadtmuseum ist sonntags geöffnet und hat ein Familienticket.",
    writePrompt1:
      "Sie laden eine Freundin zu Ihrer Geburtstagsfeier ein. Schreiben Sie eine E-Mail.",
    writePoints1: [
      "Nennen Sie den Anlass.",
      "Nennen Sie Datum und Uhrzeit.",
      "Nennen Sie den Ort.",
    ],
    writeModel1:
      "Liebe Nina, ich feiere am Samstag meinen Geburtstag. Die Party beginnt um 19 Uhr bei mir zu Hause. Kommst du auch? Viele Grüße, Anna",
    writePrompt2:
      "Sie können nicht zur Party Ihrer Freundin kommen. Schreiben Sie eine Nachricht.",
    writePoints2: [
      "Entschuldigen Sie sich.",
      "Nennen Sie den Grund.",
      "Wünschen Sie ihr viel Spaß.",
    ],
    writeModel2:
      "Liebe Nina, leider kann ich nicht zu deiner Party kommen. Ich muss am Samstag arbeiten. Ich wünsche dir viel Spaß! Viele Grüße, Anna",
    speakPrompt: "Sie laden einen Freund ein. Sagen Sie es laut.",
    speakChunks: ["Kommst", "du", "am", "Samstag", "zur", "Party?"],
    speakTranslation: "Are you coming to the party on Saturday?",
    speakExplain: "Ja/Nein-Frage: Verb zuerst, dann Subjekt.",
    speakSituation: "Sie reagieren auf eine Einladung.",
    speakOptions: ["Ja, gern!", "Tut mir leid, ich habe keine Zeit.", "Guten Morgen."],
    speakCorrect: 0,
    speakExplain2: "Eine Einladung annehmen: Ja, gern!",
  },
  "goethe-a1-pruefung-06-gesundheit": {
    listenPrompt:
      "Die Praxis ist am Mittwochnachmittag geschlossen. In dringenden Fällen rufen Sie 112 an.",
    listenQuestion: "Wann ist die Praxis geschlossen?",
    listenOptions: ["am Mittwochnachmittag", "am Montagmorgen", "am Freitagabend"],
    listenCorrect: 0,
    listenExplain: "Mittwochnachmittag ist die Praxis geschlossen.",
    readQuestion: "Sie brauchen ein Medikament.",
    readA: "Apotheke am Markt: geöffnet bis 18 Uhr.",
    readB: "Buchhandlung am Markt: Bücher und Zeitschriften.",
    readCorrect: 0,
    readExplain: "Medikamente bekommt man in der Apotheke.",
    writePrompt1:
      "Sie sind krank und können nicht zur Arbeit kommen. Schreiben Sie eine E-Mail an Ihren Chef.",
    writePoints1: [
      "Sagen Sie, dass Sie krank sind.",
      "Nennen Sie den Grund.",
      "Sagen Sie, wann Sie wieder kommen.",
    ],
    writeModel1:
      "Guten Tag Herr Krause, ich bin krank und kann heute nicht zur Arbeit kommen. Ich habe Fieber. Morgen habe ich einen Termin beim Arzt. Viele Grüße, Anna Weber",
    writePrompt2:
      "Sie möchten einen Termin beim Arzt. Schreiben Sie eine Nachricht an die Praxis.",
    writePoints2: [
      "Nennen Sie Ihren Namen.",
      "Beschreiben Sie die Beschwerden.",
      "Fragen Sie nach einem Termin.",
    ],
    writeModel2:
      "Guten Tag, mein Name ist Anna Weber. Ich habe starke Kopfschmerzen und brauche einen Termin. Haben Sie heute noch Zeit? Viele Grüße, Anna Weber",
    speakPrompt: "Sie beschreiben Ihre Schmerzen. Sagen Sie es laut.",
    speakChunks: ["Ich", "habe", "starke", "Kopfschmerzen."],
    speakTranslation: "I have a bad headache.",
    speakExplain: "Ich habe + Akkusativ: starke Kopfschmerzen.",
    speakSituation: "Sie möchten ein Medikament kaufen.",
    speakOptions: [
      "Ich brauche dieses Medikament.",
      "Ich möchte ein Zimmer.",
      "Ich fahre nach Berlin.",
    ],
    speakCorrect: 0,
    speakExplain2: "In der Apotheke: Ich brauche dieses Medikament.",
  },
  "goethe-a1-pruefung-07-reisen": {
    listenPrompt:
      "Der Zug nach München fährt heute von Gleis 7 ab. Er hat 10 Minuten Verspätung.",
    listenQuestion: "Von welchem Gleis fährt der Zug?",
    listenOptions: ["Gleis 7", "Gleis 3", "Gleis 10"],
    listenCorrect: 0,
    listenExplain: "Der Zug fährt von Gleis 7.",
    readQuestion: "Sie möchten am Sonntag eine Fahrkarte kaufen.",
    readA: "Fahrkartenautomat am Gleis: täglich, rund um die Uhr.",
    readB: "Schalter: sonntags geschlossen.",
    readCorrect: 0,
    readExplain: "Der Automat ist auch sonntags offen.",
    writePrompt1:
      "Sie buchen ein Hotelzimmer. Schreiben Sie eine E-Mail an das Hotel.",
    writePoints1: [
      "Nennen Sie das Zimmer.",
      "Nennen Sie Anreise und Abreise.",
      "Fragen Sie nach dem Frühstück.",
    ],
    writeModel1:
      "Guten Tag, ich möchte ein Einzelzimmer für zwei Nächte buchen. Ich komme am Freitag und fahre am Sonntag. Ist das Frühstück im Preis enthalten? Viele Grüße, Anna Weber",
    writePrompt2:
      "Sie kommen später im Hotel an. Schreiben Sie eine kurze Nachricht.",
    writePoints2: [
      "Sagen Sie, dass Sie später kommen.",
      "Nennen Sie die neue Zeit.",
      "Fragen Sie nach dem Schlüssel.",
    ],
    writeModel2:
      "Guten Tag, leider komme ich erst um 22 Uhr an. Können Sie den Schlüssel für mich hinterlegen? Vielen Dank und viele Grüße, Anna Weber",
    speakPrompt: "Sie kaufen eine Fahrkarte. Sagen Sie es laut.",
    speakChunks: ["Ich", "möchte", "eine", "Fahrkarte", "nach", "Berlin."],
    speakTranslation: "I would like a ticket to Berlin.",
    speakExplain: "Ich möchte + Akkusativ: eine Fahrkarte.",
    speakSituation: "Sie fragen nach dem Weg zum Bahnhof.",
    speakOptions: [
      "Wie komme ich zum Bahnhof?",
      "Wie viel kostet das Hotel?",
      "Ich habe Hunger.",
    ],
    speakCorrect: 0,
    speakExplain2: "Nach dem Weg fragen: Wie komme ich zum Bahnhof?",
  },
  "goethe-a1-pruefung-08-stadt": {
    listenPrompt:
      "Die U-Bahn-Linie 2 endet heute am Nordpark. Bitte steigen Sie dort in den Bus um.",
    listenQuestion: "Wo endet die U-Bahn?",
    listenOptions: ["am Nordpark", "am Hauptbahnhof", "am Marktplatz"],
    listenCorrect: 0,
    listenExplain: "Die U-Bahn endet heute am Nordpark.",
    readQuestion: "Sie möchten am Dienstag ins Museum.",
    readA: "Stadtmuseum: montags geschlossen, Di-So 10-18 Uhr.",
    readB: "Stadtmuseum: nur montags geöffnet.",
    readCorrect: 0,
    readExplain: "Dienstag ist geöffnet, Montag ist geschlossen.",
    writePrompt1:
      "Sie sind neu in der Stadt und schreiben an eine Freundin. Erzählen Sie von Ihrem Alltag.",
    writePoints1: [
      "Sagen Sie, wo Sie wohnen.",
      "Nennen Sie Ihren Lieblingsort.",
      "Fragen Sie nach einem Treffen.",
    ],
    writeModel1:
      "Liebe Lena, ich wohne jetzt in Berlin. Meine Wohnung ist im Zentrum. Ich mag den Park am Fluss. Besuchst du mich bald? Viele Grüße, Anna",
    writePrompt2:
      "Sie fragen in der Touristinformation nach einem Stadtplan. Schreiben Sie eine kurze Nachricht.",
    writePoints2: [
      "Bitten Sie um einen Stadtplan.",
      "Fragen Sie nach Sehenswürdigkeiten.",
      "Bedanken Sie sich.",
    ],
    writeModel2:
      "Guten Tag, können Sie mir bitte einen Stadtplan schicken? Welche Sehenswürdigkeiten empfehlen Sie? Vielen Dank und viele Grüße, Anna Weber",
    speakPrompt: "Sie fragen nach dem Weg. Sagen Sie es laut.",
    speakChunks: ["Entschuldigung,", "wie", "komme", "ich", "zum", "Bahnhof?"],
    speakTranslation: "Excuse me, how do I get to the station?",
    speakExplain: "Wie komme ich zu ...? ist die Standardfrage.",
    speakSituation: "Sie reagieren auf eine Wegbeschreibung.",
    speakOptions: ["Danke, ich verstehe.", "Ich heiße Anna.", "Guten Appetit."],
    speakCorrect: 0,
    speakExplain2: "Auf eine Erklärung reagiert man mit Danke, ich verstehe.",
  },
  "goethe-a1-pruefung-09-lernen": {
    listenPrompt:
      "Der Deutschkurs A1 beginnt am 3. Oktober. Die Anmeldung ist online oder im Büro möglich.",
    listenQuestion: "Wie kann man sich anmelden?",
    listenOptions: ["online oder im Büro", "nur telefonisch", "nur am Samstag"],
    listenCorrect: 0,
    listenExplain: "Die Anmeldung ist online oder im Büro möglich.",
    readQuestion: "Sie suchen einen Abendkurs.",
    readA: "Sprachschule am Park: Abendkurse von 18 bis 20 Uhr.",
    readB: "Bäckerei Krone: täglich ab 6 Uhr geöffnet.",
    readCorrect: 0,
    readExplain: "Nur die Sprachschule bietet Abendkurse an.",
    writePrompt1:
      "Sie möchten einen Deutschkurs besuchen. Schreiben Sie eine E-Mail an die Sprachschule.",
    writePoints1: [
      "Nennen Sie das Niveau.",
      "Nennen Sie Ihre Wunschzeit.",
      "Fragen Sie nach der Anmeldung.",
    ],
    writeModel1:
      "Guten Tag, ich möchte einen Deutschkurs A1 besuchen. Ich habe Zeit am Abend. Beginnt der Kurs im Oktober? Wie kann ich mich anmelden? Viele Grüße, Anna Weber",
    writePrompt2:
      "Sie können am ersten Kurstag nicht kommen. Schreiben Sie eine Nachricht an die Sprachschule.",
    writePoints2: [
      "Entschuldigen Sie sich.",
      "Nennen Sie den Grund.",
      "Fragen Sie nach den Materialien.",
    ],
    writeModel2:
      "Guten Tag, leider kann ich am ersten Kurstag nicht kommen. Ich bin krank. Können Sie mir die Materialien schicken? Viele Grüße, Anna Weber",
    speakPrompt: "Sie fragen nach dem Kurs. Sagen Sie es laut.",
    speakChunks: ["Wann", "beginnt", "der", "Deutschkurs?"],
    speakTranslation: "When does the German course start?",
    speakExplain: "Wann + Verb + Subjekt: Wann beginnt der Deutschkurs?",
    speakSituation: "Sie verstehen eine Aufgabe nicht.",
    speakOptions: [
      "Können Sie das bitte wiederholen?",
      "Ich möchte einen Kaffee.",
      "Der Kurs ist billig.",
    ],
    speakCorrect: 0,
    speakExplain2: "Um Wiederholung bitten: Können Sie das bitte wiederholen?",
  },
  "goethe-a1-pruefung-10-feste": {
    listenPrompt:
      "Das Fest beginnt am Samstag um 18 Uhr. Bei Regen findet es in der Halle statt.",
    listenQuestion: "Wo ist das Fest bei Regen?",
    listenOptions: ["in der Halle", "im Garten", "im Restaurant"],
    listenCorrect: 0,
    listenExplain: "Bei Regen findet das Fest in der Halle statt.",
    readQuestion: "Sie möchten am 24. Dezember einkaufen.",
    readA: "Supermarkt Müller: am 24.12. bis 14 Uhr geöffnet.",
    readB: "Supermarkt Müller: am 24.12. geschlossen.",
    readCorrect: 0,
    readExplain: "Der Supermarkt ist am 24.12. bis 14 Uhr geöffnet.",
    writePrompt1:
      "Sie planen eine Feier. Schreiben Sie eine E-Mail an Ihre Freundin.",
    writePoints1: [
      "Nennen Sie den Anlass.",
      "Nennen Sie Datum und Uhrzeit.",
      "Nennen Sie den Ort.",
    ],
    writeModel1:
      "Liebe Lena, ich feiere am Samstag meinen Geburtstag. Die Party beginnt um 19 Uhr im Restaurant Sonne. Kommst du auch? Viele Grüße, Anna",
    writePrompt2:
      "Sie laden einen Freund ein und sagen, was er mitbringen soll. Schreiben Sie eine Nachricht.",
    writePoints2: [
      "Nennen Sie die Feier.",
      "Sagen Sie, was er mitbringen soll.",
      "Fragen Sie nach einer Antwort.",
    ],
    writeModel2:
      "Lieber Paul, ich feiere am Samstag Geburtstag. Bitte bring einen Salat mit. Kannst du kommen? Viele Grüße, Anna",
    speakPrompt: "Sie gratulieren zum Geburtstag. Sagen Sie es laut.",
    speakChunks: ["Herzlichen", "Glückwunsch", "zum", "Geburtstag!"],
    speakTranslation: "Happy birthday!",
    speakExplain: "Herzlichen Glückwunsch zum Geburtstag!",
    speakSituation: "Sie reagieren auf ein Geschenk.",
    speakOptions: [
      "Vielen Dank! Das ist nett.",
      "Ich habe kein Geschenk.",
      "Gute Nacht.",
    ],
    speakCorrect: 0,
    speakExplain2: "Auf ein Geschenk reagiert man mit Vielen Dank!",
  },
};
