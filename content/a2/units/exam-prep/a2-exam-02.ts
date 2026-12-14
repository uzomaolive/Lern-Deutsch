import { buildA2Paper } from "./paper-builder";

export const a2Exam02 = buildA2Paper({
  id: "goethe-a2-pruefung-02-einkaufen",
  title: "A2 Prüfung 2: Einkaufen und Service",
  summary:
    "Eine vollständige A2-Modellprüfung mit Hören, Lesen, Schreiben und Sprechen rund um Einkaufen, Reklamationen, Service und Erledigungen im Alltag.",
  texts: {
    textA:
      "Betreff: Reklamation zu meiner Bestellung Nr. 4587\n\nSehr geehrte Damen und Herren,\n\nam 3. April habe ich in Ihrem Online-Shop einen Wasserkocher bestellt. Die Lieferung kam zwei Tage später, aber das Gerät ist leider defekt. Wenn ich das Kabel einstecke, passiert nichts. Ich habe schon versucht, den Stecker zu prüfen, aber der Wasserkocher bleibt kalt. Ich möchte das Gerät reklamieren und bitte Sie um ein neues Exemplar oder um mein Geld zurück. Die Rechnung liegt dieser E-Mail bei. Bitte geben Sie mir bis Freitag Bescheid, wie ich den defekten Wasserkocher zurückschicken kann. Ich brauche den Versandschein von Ihnen, weil ich die Rücksendung nicht selbst bezahlen möchte. Vielen Dank für Ihre Hilfe.\n\nMit freundlichen Grüßen\nKlara Sommer",
    textB:
      "Seit dem 1. September gibt es in der Gartenstraße einen neuen Service-Laden. Er heißt „Kurz erledigt“ und ist Montag bis Samstag von 8 bis 20 Uhr geöffnet. Dort können Sie nicht nur Pakete abgeben, sondern auch Schuhe zur Reparatur bringen, Hemden reinigen lassen und Briefmarken kaufen. Wer keine Zeit hat, kann seine Einkäufe morgens bestellen und am Abend abholen. Der Laden arbeitet mit einem Supermarkt und einer Apotheke zusammen. Für die Lieferung nach Hause bezahlen Kunden drei Euro, ab einem Einkauf von 30 Euro ist die Lieferung kostenlos. Am Samstag gibt es außerdem einen kleinen Reparaturdienst für Fahrräder. Eine Anmeldung ist dafür nicht nötig. Die Inhaberin, Frau Özdemir, sagt: „Wir möchten den Menschen im Viertel Zeit sparen.“ Weitere Informationen finden Sie im Internet unter kurzerledigt.de.",
    signs: [
      "Kasse 3 geschlossen. Bitte gehen Sie zur Kasse 1 oder 2.",
      "Umkleidekabine: Bitte höchstens 6 Kleidungsstücke mitnehmen.",
      "Bäckerei Café Sonne: Mittagstisch von 12 bis 14 Uhr. Sonntag Ruhetag.",
      "Fundbüro im Erdgeschoss: Geöffnet Montag und Donnerstag von 9 bis 12 Uhr.",
      "Achtung: Heute ist der Parkautomat defekt. Bitte bezahlen Sie an der Kasse im Geschäft.",
    ],
  },
  listening: [
    {
      question: "Was kostet das Hemd heute im Angebot?",
      text: "Schauen Sie mal, dieses Hemd kostet normalerweise fünfundzwanzig Euro. Heute bezahlen Sie im Angebot nur achtzehn Euro.",
      options: ["Achtzehn Euro", "Fünfundzwanzig Euro", "Acht Euro"],
      correct: 0,
      explain: "The shirt normally costs 25 euros, but today it is on sale for 18 euros.",
    },
    {
      question: "Was ist das Problem von Frau Brandt?",
      text: "Guten Tag, hier ist Frau Brandt. Ich habe gestern bei Ihnen eine Lampe gekauft, aber sie funktioniert nicht. Können Sie mir bitte helfen?",
      options: [
        "Sie hat die Rechnung verloren.",
        "Ihre Lampe ist kaputt.",
        "Sie möchte eine andere Farbe.",
      ],
      correct: 1,
      explain: "Frau Brandt says the lamp she bought yesterday does not work.",
    },
    {
      question: "Was sollen die Kunden am Abend tun?",
      text: "Liebe Kunden, unsere Kasse hat heute wegen einer Störung nur bis 18 Uhr geöffnet. Bitte nutzen Sie am Abend den Automaten neben dem Eingang.",
      options: [
        "Sie sollen den Automaten nutzen.",
        "Sie sollen morgen wiederkommen.",
        "Sie sollen an die Information gehen.",
      ],
      correct: 0,
      explain: "In the evening customers should use the machine next to the entrance.",
    },
    {
      question: "Wo endet der Bus Linie 12 heute?",
      text: "Der Bus der Linie 12 fährt heute nicht bis zum Hauptbahnhof. Er endet an der Haltestelle Marktplatz. Von dort fährt ein Ersatzbus weiter.",
      options: ["Am Hauptbahnhof", "Am Flughafen", "An der Haltestelle Marktplatz"],
      correct: 2,
      explain: "Today line 12 ends at Marktplatz, where a replacement bus continues.",
    },
    {
      question: "Was schlägt der Mann vor?",
      text: "Hallo Julia, ich habe zwei Karten für das Konzert am Freitag. Hast du Lust mitzukommen? Es beginnt um 20 Uhr.",
      options: [
        "Ins Kino zu gehen",
        "Zusammen zum Konzert zu gehen",
        "Am Freitag zu kochen",
      ],
      correct: 1,
      explain: "He has two tickets for the concert on Friday and invites Julia to come along.",
    },
    {
      question: "Was möchte der Kunde wissen?",
      text: "Guten Morgen, ich möchte dieses Paket nach München schicken. Was kostet der Versand und wie lange dauert die Lieferung?",
      options: [
        "Wie viel der Versand kostet und wie lange es dauert",
        "Wo er Briefmarken kaufen kann",
        "Wann die Post schließt",
      ],
      correct: 0,
      explain: "The customer asks about the shipping price and the delivery time.",
    },
    {
      question: "Warum möchte die Frau den Termin verschieben?",
      text: "Guten Tag, ich habe am Dienstag einen Termin bei Dr. Lang. Ich bin leider erkältet. Kann ich den Termin auf nächste Woche verschieben?",
      options: ["Sie ist im Urlaub.", "Sie hat keine Zeit.", "Sie ist erkältet."],
      correct: 2,
      explain: "She says she has a cold, so she wants to move the appointment to next week.",
    },
    {
      question: "Welche Größe braucht die Kundin?",
      text: "Entschuldigung, haben Sie diese Jacke auch in Größe M? Die Jacke hier in L ist mir zu groß.",
      options: ["Größe L", "Größe M", "Größe S"],
      correct: 1,
      explain: "The jacket in size L is too big, so she asks for size M.",
    },
    {
      question: "Was bietet das Restaurant an?",
      text: "Hallo, hier ist das Restaurant Zur Post. Leider sind wir heute Abend ausgebucht. Wir können Ihnen aber einen Tisch für morgen um 19 Uhr anbieten.",
      options: [
        "Einen Tisch heute Abend",
        "Eine Lieferung nach Hause",
        "Einen Tisch morgen um 19 Uhr",
      ],
      correct: 2,
      explain: "The restaurant is full tonight but offers a table tomorrow at 19 o'clock.",
    },
    {
      question: "Was sollen die Kunden benutzen?",
      text: "Achtung, Kunden im Erdgeschoss: Wegen einer Reinigung ist die Rolltreppe bis 11 Uhr außer Betrieb. Bitte nehmen Sie den Aufzug.",
      options: ["Die Rolltreppe", "Die Treppe im Freien", "Den Aufzug"],
      correct: 2,
      explain: "The escalator is out of service until 11, so customers should take the elevator.",
    },
    {
      question: "Was möchte die Person kaufen?",
      text: "Guten Tag, ich möchte eine Fahrkarte nach Köln, hin und zurück. Wann fährt der nächste Zug?",
      options: [
        "Nur eine Hinfahrt nach Köln",
        "Eine Karte für die Hinfahrt und die Rückfahrt",
        "Eine Wochenkarte",
      ],
      correct: 1,
      explain: "Hin und zurück means a ticket for the outward journey and the return journey.",
    },
    {
      question: "Was soll die Person zum Picknick mitbringen?",
      text: "Am Samstag machen wir ein Picknick im Park. Jeder bringt etwas zu essen mit. Kannst du einen Salat machen?",
      options: ["Einen Salat", "Getränke", "Brot"],
      correct: 0,
      explain: "The speaker asks whether the person can make a salad for the picnic.",
    },
    {
      question: "Was möchte der Kunde?",
      text: "Guten Tag, ich habe gestern eine Packung Kaffee gekauft, aber zu Hause gesehen, dass sie abgelaufen ist. Kann ich sie umtauschen?",
      options: [
        "Den Kaffee umtauschen",
        "Den Kaffee bezahlen",
        "Einen neuen Laden finden",
      ],
      correct: 0,
      explain: "The coffee is past its date, so the customer wants to exchange it.",
    },
    {
      question: "Was ist in der Bäckerei fertig?",
      text: "Hallo Frau Krüger, hier ist die Bäckerei Meyer. Ihr Kuchen ist fertig. Sie können ihn bis 18 Uhr abholen.",
      options: ["Das Brot", "Der Kuchen", "Die Brötchen"],
      correct: 1,
      explain: "The bakery calls because Frau Krüger's cake is ready to pick up until 18 Uhr.",
    },
    {
      question: "Was müssen die Fahrgäste an der Haltestelle Theater tun?",
      text: "Liebe Fahrgäste, wegen Bauarbeiten fährt die Straßenbahnlinie 5 heute nur bis zur Haltestelle Theater. Bitte steigen Sie dort in den Bus 22 um.",
      options: [
        "Sie müssen in den Bus 22 umsteigen.",
        "Sie müssen bis zur Endstation warten.",
        "Sie müssen eine neue Fahrkarte kaufen.",
      ],
      correct: 0,
      explain: "At Theater, passengers have to change to bus line 22.",
    },
  ],
  reading: [
    {
      prompt: "Was hat Frau Sommer bestellt?",
      options: ["Einen Toaster", "Einen Wasserkocher", "Eine Kaffeemaschine"],
      correct: 1,
      explain: "Text A says she ordered a kettle (Wasserkocher) in the online shop.",
    },
    {
      prompt: "Wann kam die Lieferung?",
      options: [
        "Am 3. April",
        "Zwei Tage nach der Bestellung",
        "Nach einer Woche",
      ],
      correct: 1,
      explain: "She ordered on 3 April and the delivery arrived two days later.",
    },
    {
      prompt: "Was ist das Problem mit dem Gerät?",
      options: [
        "Das Gerät ist defekt.",
        "Die Lieferung war zu spät.",
        "Die Rechnung fehlt.",
      ],
      correct: 0,
      explain: "The kettle stays cold when she plugs it in, so the device is defective.",
    },
    {
      prompt: "Was möchte Frau Sommer?",
      options: [
        "Nur eine Reparatur",
        "Einen Rabatt auf den nächsten Einkauf",
        "Ein neues Gerät oder ihr Geld zurück",
      ],
      correct: 2,
      explain: "She asks for a new item or her money back.",
    },
    {
      prompt: "Warum schreibt Frau Sommer die E-Mail?",
      options: [
        "Weil sie die Rücksendung nicht selbst bezahlen möchte",
        "Weil sie die Rechnung verloren hat",
        "Weil sie einen anderen Artikel bestellen möchte",
      ],
      correct: 0,
      explain: "She needs a return label from the shop because she does not want to pay for the return herself.",
    },
    {
      prompt: "Der Laden „Kurz erledigt“ ist sonntags geöffnet.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "Text B says the shop is open Monday to Saturday, so it is closed on Sunday.",
    },
    {
      prompt: "In dem Laden kann man Schuhe reparieren lassen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "Customers can bring shoes for repair, drop off parcels, and buy stamps.",
    },
    {
      prompt: "Die Lieferung nach Hause kostet immer drei Euro.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "Delivery costs three euros, but it is free for purchases of 30 euros or more.",
    },
    {
      prompt: "Für den Fahrradservice am Samstag muss man sich anmelden.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "The text says that no registration is necessary for the bicycle repair service.",
    },
    {
      prompt: "Ein Einkauf von 35 Euro wird kostenlos nach Hause geliefert.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "From 30 euros the delivery is free, so a 35 euro purchase is delivered free.",
    },
    {
      prompt: "An welcher Kasse kann man heute nicht bezahlen?",
      options: ["An Kasse 1", "An Kasse 2", "An Kasse 3"],
      correct: 2,
      explain: "Sign 1 says Kasse 3 is closed today.",
    },
    {
      prompt: "Was müssen Kunden heute tun, wenn sie ihr Auto parken möchten?",
      options: [
        "Sie bezahlen am Automaten.",
        "Sie parken kostenlos.",
        "Sie bezahlen im Geschäft an der Kasse.",
      ],
      correct: 2,
      explain: "The parking machine is broken, so customers pay at the checkout in the shop.",
    },
    {
      prompt: "Wie viele Kleidungsstücke darf man in die Umkleidekabine mitnehmen?",
      options: ["Höchstens sechs", "Genau drei", "So viele man möchte"],
      correct: 0,
      explain: "Sign 2 asks customers to take at most six items into the changing room.",
    },
    {
      prompt: "Wann ist das Café Sonne geschlossen?",
      options: ["Montags", "Am Sonntag", "Von 12 bis 14 Uhr"],
      correct: 1,
      explain: "Sign 3 says Sonntag Ruhetag, so the café is closed on Sundays.",
    },
    {
      prompt: "Wann kann man am Donnerstag ins Fundbüro gehen?",
      options: ["Den ganzen Tag", "Von 12 bis 14 Uhr", "Von 9 bis 12 Uhr"],
      correct: 2,
      explain: "Sign 4 says the lost and found office is open on Mondays and Thursdays from 9 to 12.",
    },
  ],
  writing: {
    sms: {
      prompt:
        "Sie haben im Online-Shop ein Geschenk bestellt. Das Paket ist heute angekommen, aber der Inhalt ist beschädigt. Schreiben Sie eine SMS an Ihre Freundin Mia.",
      points: [
        "erzählen Sie ihr von dem Problem",
        "sagen Sie, was Sie jetzt mit dem Paket machen",
        "fragen Sie, ob sie Ihnen beim Reklamieren hilft",
      ],
      modelAnswer:
        "Hallo Mia, mein Paket ist heute gekommen, aber der Inhalt ist leider kaputt. Ich schicke das Geschenk morgen zurück und verlange mein Geld. Kannst du mir bitte beim Schreiben der Reklamation helfen? Liebe Grüße, Nino",
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt:
        "Sie haben in einem Möbelhaus einen Tisch bestellt. Die Lieferung war beschädigt. Schreiben Sie einen Brief an den Kundenservice.",
      points: [
        "nennen Sie Ihre Bestellnummer und den Artikel",
        "beschreiben Sie den Schaden",
        "fordern Sie eine Lösung und eine Antwort bis zu einem Datum",
      ],
      modelAnswer:
        "Sehr geehrte Damen und Herren,\n\nam 5. Juni habe ich in Ihrem Möbelhaus einen Tisch bestellt, Bestellnummer 7821. Die Lieferung kam pünktlich, aber die Tischplatte hat einen langen Kratzer. Ich möchte den Tisch deshalb reklamieren. Bitte schicken Sie mir einen neuen Tisch oder erstatten Sie den Kaufpreis. Ich bitte Sie um eine Antwort bis zum 15. Juni. Vielen Dank für Ihre Unterstützung.\n\nMit freundlichen Grüßen\nEva Lorenz",
      wordCount: "circa 60 Wörter",
    },
  },
  speaking: {
    wo1: {
      instruction:
        "Bringen Sie den Satz in die richtige Reihenfolge. So können Sie über Ihre Arbeit sprechen.",
      chunks: [
        "Ich",
        "arbeite",
        "als",
        "Verkäuferin",
        "in",
        "einem",
        "kleinen",
        "Geschäft",
        "am",
        "Markt.",
      ],
      translation: "I work as a saleswoman in a small shop at the market.",
      explain:
        "In a statement the verb arbeite is in second position. We use als for professions without an article: als Verkäuferin.",
    },
    choice: {
      instruction: "Wählen Sie die passende Äußerung für ein Gespräch.",
      prompt:
        "Sie möchten sagen, dass Sie lieber im Geschäft einkaufen als online. Was sagen Sie?",
      options: [
        "Ich kaufe lieber im Geschäft, weil ich die Produkte vorher sehen möchte.",
        "Ich habe gestern online einen Pullover bestellt.",
        "Im Geschäft ist es heute sehr voll.",
      ],
      correct: 0,
      explain:
        "This sentence states a preference and gives a reason with weil.",
    },
    match: {
      instruction: "Verbinden Sie die Ausdrücke mit ihrer Bedeutung.",
      pairs: [
        ["Kann ich Ihnen helfen?", "Höfliche Frage an einen Kunden"],
        ["Das ist mir zu teuer.", "Über den Preis sprechen"],
        ["Könnten Sie mir das bitte umtauschen?", "Um einen Umtausch bitten"],
        ["Ich nehme es.", "Sich für einen Kauf entscheiden"],
      ],
    },
    wo2: {
      instruction:
        "Planen Sie gemeinsam mit Ihrem Partner. Bringen Sie den Satz in die richtige Reihenfolge.",
      chunks: [
        "Wollen",
        "wir",
        "am",
        "Samstag",
        "gemeinsam",
        "auf",
        "dem",
        "Wochenmarkt",
        "einkaufen?",
      ],
      translation: "Shall we shop together at the weekly market on Saturday?",
      explain:
        "Wollen wir ...? makes a suggestion. With the modal verb, the infinitive einkaufen goes at the end.",
    },
  },
  zusatz: {
    listen: {
      question: "Bis wann kann man das Paket am Samstag abholen?",
      text: "Ihr Paket liegt in der Filiale in der Bahnhofstraße. Sie können es Montag bis Freitag von 9 bis 19 Uhr abholen. Am Samstag ist die Filiale nur bis 13 Uhr geöffnet.",
      options: ["Bis 13 Uhr", "Bis 19 Uhr", "Bis 9 Uhr"],
      correct: 0,
      explain: "On Saturday the branch is open only until 13 o'clock.",
    },
    read: {
      prompt:
        "Im Schaufenster einer Bäckerei steht: „Frisches Brot jeden Tag ab 7 Uhr. Am Montag haben wir geschlossen.“ Sie möchten am Montag um 8 Uhr Brot kaufen. Was ist richtig?",
      options: [
        "Die Bäckerei ist geschlossen.",
        "Die Bäckerei öffnet um 8 Uhr.",
        "Das Brot ist erst ab 9 Uhr fertig.",
      ],
      correct: 0,
      explain: "The notice says the bakery is closed on Mondays.",
    },
    write: {
      prompt:
        "Sie möchten ein Kleidungsstück, das Sie online gekauft haben, zurückgeben. Schreiben Sie eine kurze E-Mail an den Kundenservice.",
      points: [
        "nennen Sie den Artikel und die Bestellnummer",
        "erklären Sie, warum Sie den Artikel zurückgeben möchten",
        "fragen Sie nach dem weiteren Ablauf",
      ],
      modelAnswer:
        "Guten Tag, ich habe bei Ihnen am 2. Mai eine blaue Jacke in Größe M bestellt. Die Bestellnummer lautet 5531. Leider ist die Jacke zu klein. Wie kann ich sie zurückschicken? Bitte schicken Sie mir einen Versandschein. Vielen Dank und freundliche Grüße, Amir Karim",
    },
    wo: {
      instruction:
        "Bringen Sie den Satz in die richtige Reihenfolge. Er passt zu einer Frage im Geschäft.",
      chunks: [
        "Könnten",
        "Sie",
        "mir",
        "bitte",
        "sagen,",
        "ob",
        "ich",
        "die",
        "Jacke",
        "umtauschen",
        "kann?",
      ],
      translation: "Could you please tell me whether I can exchange the jacket?",
      explain:
        "Ob introduces an indirect yes or no question, and the verb kann goes to the end.",
    },
    choice: {
      instruction: "Wählen Sie die richtige Antwort.",
      prompt:
        "Sie suchen in einem Geschäft die Kasse und möchten höflich fragen. Was sagen Sie?",
      options: [
        "Entschuldigung, wo ist die Kasse?",
        "Die Kasse ist geschlossen.",
        "Ich habe schon bezahlt.",
      ],
      correct: 0,
      explain: "This is a polite question asking where the checkout is.",
    },
    fill: {
      instruction: "Ergänzen Sie die Lücke.",
      sentence: "Ich möchte dieses Kleidungsstück umtauschen, weil es mir nicht ___.",
      answer: "passt",
      hint: "Verb passen, dritte Person Singular",
      translation:
        "I would like to exchange this piece of clothing because it does not fit me.",
      explain:
        "Passen means to fit. With weil, the conjugated verb passt goes to the end.",
    },
  },
});
