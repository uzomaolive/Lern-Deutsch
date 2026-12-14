import { buildA2Paper } from "./paper-builder";

export const a2Exam04 = buildA2Paper({
  id: "goethe-a2-pruefung-04-arbeit",
  title: "A2 Prüfung 4: Arbeit und Beruf",
  summary:
    "Practice A2 exam skills with texts about jobs, appointments, work calls and career plans. Includes Hören, Lesen, Schreiben, Sprechen and Zusatzaufgaben.",
  texts: {
    textA: `Hallo Samira,

seit Montag arbeite ich in einer Bäckerei im Zentrum. Die Arbeit beginnt um sechs Uhr, deshalb stehe ich jeden Tag sehr früh auf. Ich verkaufe Brot und Kuchen, kassiere und räume die Regale auf. Am Anfang war ich nervös, denn ich musste viele Sorten kennenlernen und die Kaffeemaschine bedienen. Jetzt klappt es schon viel besser. Meine Chefin heißt Frau Krüger und ist sehr freundlich. Sie hat mir am ersten Tag alles genau erklärt. Am Freitag haben wir ein kurzes Teamtreffen, dort sprechen wir über die neue Woche. Ich arbeite noch bis Ende August, danach beginne ich eine Ausbildung als Verkäuferin. Ich bin sehr gespannt. Hast du am Sonntag Zeit? Wir könnten zusammen in den Park gehen.

Liebe Grüße
Lena`,
    textB: `Tag der Berufe im Stadtteilhaus

Am Samstag, 18. Mai, findet von 10 bis 16 Uhr ein Tag der Berufe im Stadtteilhaus am Marktplatz statt. Betriebe aus der Region stellen mehr als zwanzig Berufe vor. Besucher können Fragen stellen und kurze Gespräche mit Fachleuten führen. Für Schüler gibt es einen Bewerbungsworkshop über Lebenslauf, Anschreiben und Vorstellungsgespräch. Der Workshop beginnt um 11 Uhr und dauert etwa eine Stunde. Eine Anmeldung ist nicht nötig, aber die Plätze sind begrenzt. Wer schon eine Bewerbung schreiben möchte, kann sie mitbringen. Fachleute prüfen den Text und geben Tipps. Auch die Agentur für Arbeit ist dabei und informiert über Kurse und Ausbildungen. Im Erdgeschoss gibt es einen Cafébereich mit Kaffee und Kuchen. Der Eintritt ist kostenlos. Hunde dürfen leider nicht mit in das Gebäude. Weitere Informationen erhalten Sie im Internet oder telefonisch montags bis freitags zwischen 9 und 12 Uhr.`,
    signs: [
      "Wegen einer Besprechung bleibt unser Büro am Freitag geschlossen.",
      "Bitte klingeln Sie am Eingang und warten Sie im Flur.",
      "Bewerbungen nehmen wir nur per E-Mail an: jobs@betrieb.de",
      "Kaffeeküche: Bitte spülen Sie Ihre Tasse nach dem Gebrauch.",
      "Fortbildung Computerkurs: Anmeldung bis 15. März im Sekretariat.",
    ],
  },
  listening: [
    {
      question: "Wann ist der neue Termin von Frau Meyer?",
      text: "Guten Tag, Frau Meyer, hier ist die Praxis Sommer. Ihr Termin am Dienstag um 10 Uhr muss leider verschoben werden. Wir haben jetzt am Mittwoch um 14 Uhr frei.",
      options: ["Am Dienstag um 10 Uhr", "Am Mittwoch um 14 Uhr", "Am Donnerstag um 10 Uhr"],
      correct: 1,
      explain: "The caller moves the appointment to Wednesday at 14:00.",
    },
    {
      question: "Warum ruft Herr Klein an?",
      text: "Guten Tag, hier ist Herr Klein von der Firma Bauer. Ich rufe wegen Ihrer Bewerbung an. Können Sie morgen um 15 Uhr zu einem Gespräch kommen?",
      options: [
        "Er möchte einen Termin für ein Bewerbungsgespräch machen",
        "Er möchte eine Bestellung ändern",
        "Er fragt nach der Mittagspause",
      ],
      correct: 0,
      explain: "He calls about the application and invites the person to an interview tomorrow at 15:00.",
    },
    {
      question: "Was möchte die Kundin?",
      text: "Entschuldigung, haben Sie diese Jacke auch in Größe L? Ich sehe hier nur Größe M. Ja, schauen Sie bitte hinten im Regal, dort liegen noch mehrere.",
      options: ["Die Jacke zurückgeben", "Eine andere Farbe sehen", "Die Jacke in einer anderen Größe kaufen"],
      correct: 2,
      explain: "She asks for size L because she only sees size M.",
    },
    {
      question: "Von welchem Gleis fährt der Zug nach Köln?",
      text: "Achtung, der Zug nach Köln fährt heute nicht von Gleis 4, sondern von Gleis 7 ab. Der Zug hat zehn Minuten Verspätung.",
      options: ["Gleis 4", "Gleis 7", "Gleis 10"],
      correct: 1,
      explain: "The announcement says the train leaves from platform 7 instead of platform 4.",
    },
    {
      question: "Was soll Ben bis Donnerstag machen?",
      text: "Hallo Ben, wir feiern am Samstag meinen Geburtstag bei mir zu Hause mit Pizza und Salat. Kommst du auch? Sag mir bitte bis Donnerstag Bescheid.",
      options: ["Eine Pizza mitbringen", "Einen Salat kochen", "Sagen, ob er kommt"],
      correct: 2,
      explain: "Ben should tell her by Thursday whether he is coming.",
    },
    {
      question: "Wann bekommt der Patient einen Termin?",
      text: "Guten Tag, Praxis Sommer. Heute ist leider alles voll, aber morgen früh um acht Uhr haben wir noch einen Termin frei.",
      options: ["Morgen um 8 Uhr", "Heute Nachmittag", "Nächste Woche"],
      correct: 0,
      explain: "The practice offers an appointment tomorrow morning at 8:00.",
    },
    {
      question: "Wann beginnt die Besprechung?",
      text: "Guten Morgen, hier ist Frau Lang aus dem Büro. Die Besprechung um 9 Uhr beginnt heute erst um halb zehn. Bitte bringen Sie den Bericht mit.",
      options: ["Um neun Uhr", "Um halb zehn", "Um zehn Uhr"],
      correct: 1,
      explain: "The meeting starts at 9:30, not at 9:00.",
    },
    {
      question: "Wie viel muss der Kunde bezahlen?",
      text: "Ich nehme ein Brot, einen Liter Milch und sechs Eier. Was macht das zusammen? Das sind elf Euro fünfzig.",
      options: ["11,50 Euro", "15,00 Euro", "10,50 Euro"],
      correct: 0,
      explain: "The total price is eleven euros and fifty cents.",
    },
    {
      question: "Was soll die Person nehmen?",
      text: "Der Bus 24 kommt heute wegen einer Baustelle nicht. Nehmen Sie bitte die Straßenbahn 3 bis zur Haltestelle Marktplatz.",
      options: ["Den Bus 24", "Ein Taxi", "Die Straßenbahn 3"],
      correct: 2,
      explain: "Bus 24 is cancelled, so the person should take tram 3.",
    },
    {
      question: "Wo findet die Firmenfeier statt?",
      text: "Herr und Frau Nowak, wir laden Sie herzlich zu unserer Firmenfeier ein. Sie findet am Freitag ab 18 Uhr im Restaurant Sonne statt. Bitte antworten Sie bis Montag.",
      options: ["Im Büro", "Im Restaurant Sonne", "Bei Familie Nowak zu Hause"],
      correct: 1,
      explain: "The company party takes place at Restaurant Sonne on Friday from 18:00.",
    },
    {
      question: "Warum kommt Tom nicht zum Kurs?",
      text: "Hallo, ich bin es, Tom. Ich kann heute nicht zum Abendkurs kommen, weil ich länger im Büro arbeiten muss. Können wir die Hausaufgaben morgen besprechen?",
      options: ["Er ist krank", "Er hat keine Hausaufgaben", "Er muss länger arbeiten"],
      correct: 2,
      explain: "Tom has to work longer in the office, so he cannot come to the evening course.",
    },
    {
      question: "Was braucht der Kunde für den Umtausch?",
      text: "Guten Tag, ich habe gestern dieses Hemd gekauft, aber es ist zu klein, kann ich es umtauschen? Ja, natürlich. Haben Sie den Kassenzettel?",
      options: ["Den Kassenzettel", "Eine neue Größe", "Eine Kreditkarte"],
      correct: 0,
      explain: "The shop asks for the receipt for the exchange.",
    },
    {
      question: "Was sollen die Autofahrer morgen tun?",
      text: "Liebe Hörer, morgen früh gibt es auf der Autobahn A2 zwischen Ausfahrt Nord und Ost eine Sperrung. Fahren Sie bitte über die Landstraße.",
      options: ["Die Autobahn A2 normal benutzen", "Über die Landstraße fahren", "Zu Hause bleiben"],
      correct: 1,
      explain: "Because part of the A2 is closed, drivers should use the country road.",
    },
    {
      question: "Wann hat der Patient den Termin?",
      text: "Guten Tag, hier ist die Zahnarztpraxis Weber. Ihr Termin am Montag um 16 Uhr ist leider nicht möglich, deshalb verschieben wir ihn auf Dienstag um 11 Uhr.",
      options: ["Am Dienstag um 11 Uhr", "Am Montag um 16 Uhr", "Am Dienstag um 16 Uhr"],
      correct: 0,
      explain: "The Monday appointment was moved to Tuesday at 11:00.",
    },
    {
      question: "Wo treffen sich die Freunde?",
      text: "Hallo Julia, ich mache am Sonntag einen Ausflug zum See. Wir grillen und schwimmen, und wir treffen uns um zehn am Bahnhof.",
      options: ["Am See", "Im Restaurant", "Am Bahnhof"],
      correct: 2,
      explain: "They meet at the train station at ten o'clock before the trip to the lake.",
    },
  ],
  reading: [
    {
      prompt: "Wo arbeitet Lena jetzt?",
      options: ["In einem Büro am Bahnhof", "In einer Bäckerei im Zentrum", "In einer Schule im Norden"],
      correct: 1,
      explain: "Lena writes that she has been working in a bakery in the city centre since Monday.",
    },
    {
      prompt: "Lena muss jeden Tag sehr früh aufstehen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "Her work starts at six o'clock, so she gets up very early every day.",
    },
    {
      prompt: "Was war am Anfang schwierig für Lena?",
      options: [
        "Die langen Arbeitszeiten am Abend",
        "Der weite Weg zur Bäckerei",
        "Viele Sorten und die Kaffeemaschine",
      ],
      correct: 2,
      explain: "At the beginning she had to learn many types of bread and pastries and use the coffee machine.",
    },
    {
      prompt: "Lena arbeitet nur bis Ende August in der Bäckerei.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "She writes that she works there until the end of August and then starts a training programme.",
    },
    {
      prompt: "Was möchte Lena am Sonntag machen?",
      options: ["In der Bäckerei Kuchen backen", "Mit Samira in den Park gehen", "Ihre Chefin zu Hause besuchen"],
      correct: 1,
      explain: "She asks Samira if she has time on Sunday and suggests going to the park together.",
    },
    {
      prompt: "Wann findet der Tag der Berufe statt?",
      options: ["Am Freitagabend", "Am Samstag von 10 bis 16 Uhr", "Am Sonntagmorgen"],
      correct: 1,
      explain: "The notice says the event takes place on Saturday from 10 to 16.",
    },
    {
      prompt: "Für den Bewerbungsworkshop muss man sich vorher anmelden.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "The text says that no registration is needed, although places are limited.",
    },
    {
      prompt: "Was können Besucher mitbringen?",
      options: ["Ihre Bewerbung", "Ihren Hund", "Ihr Mittagessen"],
      correct: 0,
      explain: "Anyone who wants to write an application can bring it along.",
    },
    {
      prompt: "Im Gebäude sind keine Hunde erlaubt.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The text says dogs are unfortunately not allowed in the building.",
    },
    {
      prompt: "Wie kann man weitere Informationen bekommen?",
      options: [
        "Nur persönlich im Stadtteilhaus",
        "Im Internet oder telefonisch am Vormittag",
        "Nur per Brief",
      ],
      correct: 1,
      explain: "Further information is available online or by phone Monday to Friday from 9 to 12.",
    },
    {
      prompt: "Sie möchten an der Fortbildung teilnehmen. Was müssen Sie tun?",
      options: [
        "Sie müssen sich bis 15. März im Sekretariat anmelden",
        "Sie müssen am Freitag ins Büro kommen",
        "Sie müssen zuerst eine Bewerbung per E-Mail schicken",
      ],
      correct: 0,
      explain: "The sign about the computer course says registration is open until 15 March at the secretariat.",
    },
    {
      prompt: "Sie möchten sich bewerben. Wie schicken Sie Ihre Unterlagen?",
      options: ["Persönlich im Büro", "Nur per E-Mail", "Bei der Kaffeeküche"],
      correct: 1,
      explain: "The sign states that applications are accepted only by email.",
    },
    {
      prompt: "Sie wollen am Freitag ins Büro kommen. Warum geht das nicht?",
      options: [
        "Das Büro ist wegen einer Besprechung geschlossen",
        "Das Büro ist bis 20 Uhr geöffnet",
        "Im Büro findet ein Computerkurs statt",
      ],
      correct: 0,
      explain: "One sign says the office stays closed on Friday because of a meeting.",
    },
    {
      prompt: "Sie trinken in der Kaffeeküche einen Kaffee. Was ist danach wichtig?",
      options: ["Die Tür abschließen", "Im Flur warten", "Die Tasse nach dem Gebrauch spülen"],
      correct: 2,
      explain: "The sign in the kitchen asks people to wash their cup after use.",
    },
    {
      prompt: "Sie stehen vor dem Büro und die Tür ist geschlossen. Was ist richtig?",
      options: ["Einfach hineingehen", "Im Flur warten und nicht klingeln", "Klingeln und im Flur warten"],
      correct: 2,
      explain: "The sign asks visitors to ring at the entrance and wait in the hallway.",
    },
  ],
  writing: {
    sms: {
      prompt: "Sie haben eine neue Arbeit und schreiben Ihrem Freund Tom eine SMS. Berichten Sie von Ihrem ersten Tag.",
      points: [
        "Wo arbeiten Sie jetzt und was machen Sie dort?",
        "Wie war Ihr erster Tag und wie sind die Kollegen?",
        "Wann und wo möchten Sie sich mit Tom treffen?",
      ],
      modelAnswer:
        "Hallo Tom, ich habe eine gute Nachricht: Ich arbeite jetzt in einem Büro in der Innenstadt. Der erste Tag war stressig, aber meine Kollegen sind sehr nett. Hast du am Samstag um 15 Uhr Zeit? Wir könnten uns im Park treffen. Viele Grüße, Lara",
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt:
        "Sie möchten einen Computerkurs am Abend besuchen und schreiben eine E-Mail an Frau Berger vom Bildungszentrum.",
      points: [
        "Für welchen Kurs interessieren Sie sich und warum?",
        "Warum können Sie nur am Abend teilnehmen?",
        "Bitte um Informationen zu Beginn, Preis und Anmeldung.",
      ],
      modelAnswer:
        "Sehr geehrte Frau Berger, ich habe Ihre Anzeige für den Computerkurs gelesen und möchte mich gern anmelden. Ich arbeite jeden Tag mit dem Computer und habe schon gute Grundkenntnisse. Da ich vormittags arbeite, brauche ich einen Platz im Abendkurs. Bitte teilen Sie mir mit, wann der Kurs beginnt und was er kostet. Vielen Dank für Ihre Hilfe. Mit freundlichen Grüßen, Markus Weber",
      wordCount: "circa 60 Wörter",
    },
  },
  speaking: {
    wo1: {
      instruction: "Ordnen Sie die Chunks zu einem vollständigen Satz. So stellen Sie sich und Ihren Beruf vor.",
      chunks: ["Ich arbeite seit", "zwei Jahren", "als Verkäufer", "in einem kleinen", "Geschäft in Hamburg."],
      translation: "I have been working as a salesperson in a small shop in Hamburg for two years.",
      explain: "Use seit + dative for duration, als for professions without an article, and put the verb in second position.",
    },
    choice: {
      instruction: "Lesen Sie die Situation und wählen Sie die beste Antwort.",
      prompt: "Ihr Partner sagt: Ich finde, ein Bürojob ist langweilig. Sie möchten höflich widersprechen. Was sagen Sie?",
      options: [
        "Da bin ich anderer Meinung. Ich arbeite gern im Büro.",
        "Das stimmt. Büroarbeit ist wirklich langweilig.",
        "Ich weiß nicht, was ein Büro ist.",
      ],
      correct: 0,
      explain: "Da bin ich anderer Meinung is a polite way to disagree, followed by your own opinion.",
    },
    match: {
      instruction: "Ordnen Sie die Redemittel ihren Funktionen zu.",
      pairs: [
        ["Meiner Meinung nach ...", "In my opinion ..."],
        ["Was meinst du dazu?", "What do you think about it?"],
        ["Ich bin anderer Meinung.", "I disagree."],
        ["Das stimmt, aber ...", "That is true, but ..."],
      ],
    },
    wo2: {
      instruction: "Ordnen Sie die Chunks. So machen Sie einen Vorschlag für ein gemeinsames Treffen.",
      chunks: ["Wollen wir", "am Freitag nach der Arbeit", "zusammen etwas trinken", "gehen?"],
      translation: "Shall we go for a drink together on Friday after work?",
      explain: "Wollen wir ...? is a suggestion, and the infinitive gehen comes at the end of the sentence.",
    },
  },
  zusatz: {
    listen: {
      question: "Was möchte der Anrufer?",
      text: "Guten Tag, hier ist Peter Schwarz. Ich habe Ihre Anzeige für den Lagerhelfer gelesen. Ich habe schon Erfahrung im Lager und kann sofort anfangen.",
      options: [
        "Er möchte sich auf eine Stelle bewerben",
        "Er möchte eine Bestellung aufgeben",
        "Er möchte einen Termin absagen",
      ],
      correct: 0,
      explain: "Peter mentions the job advertisement and his experience, so he wants to apply for the position.",
    },
    read: {
      prompt:
        "Sie lesen diese Nachricht Ihrer Chefin: Die Besprechung morgen fällt aus. Bitte arbeiten Sie von zu Hause und schicken Sie mir den Bericht bis 12 Uhr. Was sollen Sie tun?",
      options: [
        "Den Bericht bis 12 Uhr schicken und von zu Hause arbeiten",
        "Ins Büro zur Besprechung kommen",
        "Bis morgen Abend warten",
      ],
      correct: 0,
      explain: "The message cancels the meeting and asks you to work from home and send the report by 12:00.",
    },
    write: {
      prompt:
        "Bei Ihrer Firma ist eine Stelle frei. Schreiben Sie eine E-Mail an Ihren Freund Max und erzählen Sie ihm davon.",
      points: [
        "Warum schreiben Sie ihm?",
        "Welche Stelle ist frei und was sind die Aufgaben?",
        "Wie kann Max sich bewerben?",
      ],
      modelAnswer:
        "Hallo Max, bei uns in der Firma ist eine Stelle als Verkäufer frei. Du würdest im Laden helfen, Kunden beraten und die Kasse machen. Das wäre etwas für dich! Schick deine Bewerbung bitte bis Freitag an Frau Berger. Viele Grüße, Nina",
    },
    wo: {
      instruction: "Bringen Sie die Chunks in die richtige Reihenfolge.",
      chunks: ["Ich möchte", "mich gern", "für den Computerkurs", "am Abend", "anmelden."],
      translation: "I would like to register for the evening computer course.",
      explain: "With möchte, the infinitive anmelden goes at the end, and the reflexive pronoun mich comes after the verb.",
    },
    choice: {
      instruction: "Wählen Sie die richtige Antwort.",
      prompt: "Sie kommen zu spät zu einem Termin im Büro. Was sagen Sie höflich?",
      options: [
        "Entschuldigung, dass ich zu spät komme. Der Bus hatte Verspätung.",
        "Ich bin zu spät, das ist nicht mein Problem.",
        "Sie müssen länger warten, ich komme jetzt.",
      ],
      correct: 0,
      explain: "A short apology with a reason is polite and appropriate in a professional setting.",
    },
    fill: {
      instruction: "Ergänzen Sie das fehlende Wort.",
      sentence: "Ich bewerbe mich ___ eine neue Stelle im Büro.",
      answer: "um",
      hint: "Verb mit Präposition: sich bewerben + Akkusativ",
      translation: "I am applying for a new job in an office.",
      explain: "The verb sich bewerben takes the preposition um with the accusative: sich bewerben um eine Stelle.",
    },
  },
});
