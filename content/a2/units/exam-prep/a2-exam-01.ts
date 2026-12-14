import { buildA2Paper } from "./paper-builder";

export const a2Exam01 = buildA2Paper({
  id: "goethe-a2-pruefung-01-alltag",
  title: "A2 Prüfung 1: Alltag und Termine",
  summary:
    "Eine vollständige A2-Modellprüfung mit Hören, Lesen, Schreiben und Sprechen zu Alltag und Terminen.",
  texts: {
    textA:
      "Liebe Kursteilnehmerinnen und Kursteilnehmer,\n\nder Deutschkurs A2 beginnt am Dienstag, den 10. März, um 18 Uhr. Leider müssen wir den Raum ändern: Der Unterricht findet nicht im Raum 204 statt, sondern im Raum 108 im Erdgeschoss. Bitte kommen Sie am ersten Tag zehn Minuten früher, weil Sie Ihren Ausweis an der Rezeption zeigen müssen. Das Lehrbuch besorgen Sie bitte selbst. In der Bibliothek können Sie es ausleihen. Am ersten Abend sprechen wir über den Kursplan und machen einen kleinen Test. Der Test dauert zwanzig Minuten und ist nicht schwer. Wenn Sie am ersten Termin nicht kommen können, schreiben Sie uns bitte bis Freitag eine E-Mail. Der Unterricht ist zweimal pro Woche, immer dienstags und donnerstags. Am Donnerstag endet der Kurs um 19:30 Uhr. Wir freuen uns auf Sie.\n\nViele Grüße\nIhre Sprachschule Mitte",
    textB:
      "Am Samstag, den 18. Mai, feiert unser Viertel ein großes Straßenfest. Das Fest beginnt um 10 Uhr und endet um 18 Uhr. In dieser Zeit sind die Hauptstraße und der Marktplatz für Autos gesperrt. Sie können das Fest gut mit der U-Bahn erreichen: Nehmen Sie die Linie 3 bis zur Haltestelle Rathaus. Neben dem Rathaus gibt es auch einen Fahrradparkplatz. Um 11 Uhr spielt eine Musikgruppe für Kinder, und um 14 Uhr zeigt der Sportverein einen Tanzkurs. Wer etwas essen möchte, findet auf dem Marktplatz Stände mit Kuchen, Wurst und vegetarischem Essen. Getränke kosten zwei Euro. Bitte bringen Sie eigenes Geschirr mit, denn wir möchten weniger Müll machen. Bei Regen findet das Fest in der Turnhalle in der Schulstraße statt. Die Organisatoren suchen noch Helfer. Wenn Sie zwei Stunden helfen möchten, schreiben Sie eine Nachricht an fest@viertel.de.",
    signs: [
      "Praxis Dr. Weiß: Wegen Urlaub vom 3. bis 12. August geschlossen. Vertretung: Praxis am Bahnhof.",
      "Stadtbibliothek: Montag geschlossen. Dienstag bis Freitag 10 bis 19 Uhr, Samstag 10 bis 14 Uhr.",
      "Achtung! Der Aufzug ist kaputt. Bitte benutzen Sie die Treppe.",
      "Kursraum 2: Heute kein Deutschkurs. Die Lehrerin ist krank. Ersatztermin am Freitag.",
      "Im Supermarkt: Frisches Brot nur bis 18 Uhr. Die Bäckerei ist am Sonntag geschlossen.",
    ],
  },
  listening: [
    {
      question: "Wann hat Frau Meyer ihren Zahnarzttermin?",
      text: "Guten Tag, hier ist Frau Meyer. Mein Zahnarzttermin am Montag um 9 Uhr passt mir leider nicht. Geht es auch am Mittwoch um 14 Uhr?",
      options: ["Am Montag um 9 Uhr", "Am Mittwoch um 14 Uhr", "Am Freitag um 14 Uhr"],
      correct: 1,
      explain: "Frau Meyer says Monday at 9 does not work and asks about Wednesday at 14.",
    },
    {
      question: "Warum ruft Tom an?",
      text: "Hallo, ich bin es, Tom. Bist du heute Abend zu Hause? Ich habe dein Buch vergessen und möchte es dir vorbeibringen.",
      options: [
        "Er möchte ein Buch zurückgeben.",
        "Er möchte gemeinsam kochen.",
        "Er sucht seine Wohnungsschlüssel.",
      ],
      correct: 0,
      explain: "Tom says he forgot the book and wants to bring it over.",
    },
    {
      question: "Was müssen die Fahrgäste tun?",
      text: "Achtung, Reisende nach Hamburg: Der Zug fährt heute von Gleis 7 statt von Gleis 5 ab. Der Zug hat zwanzig Minuten Verspätung.",
      options: [
        "Sie müssen in einen Bus umsteigen.",
        "Sie brauchen eine neue Fahrkarte.",
        "Sie sollen zu Gleis 7 gehen.",
      ],
      correct: 2,
      explain: "The announcement says the train leaves from platform 7 instead of platform 5.",
    },
    {
      question: "Wie viel kosten die Äpfel heute?",
      text: "Schauen Sie, die Äpfel sind heute im Angebot. Ein Kilo kostet sonst drei Euro, heute nur zwei Euro fünfzig.",
      options: ["Zwei Euro fünfzig", "Drei Euro", "Fünf Euro"],
      correct: 0,
      explain: "The apples normally cost three euros, but today they cost two euros fifty.",
    },
    {
      question: "Ab wann kann Lena zur Party kommen?",
      text: "Hallo Lena, ich mache am Samstag eine kleine Geburtstagsparty. Sie beginnt um 19 Uhr, aber du kannst schon um 18:30 Uhr kommen.",
      options: ["Ab 19 Uhr", "Ab 19:30 Uhr", "Ab 18:30 Uhr"],
      correct: 2,
      explain: "The party starts at 19, but Lena can already come at 18:30.",
    },
    {
      question: "Welches Verkehrsmittel nimmt der Mann?",
      text: "Normalerweise fahre ich mit dem Bus zur Arbeit, aber heute ist schönes Wetter. Deshalb nehme ich das Fahrrad.",
      options: ["Den Bus", "Das Fahrrad", "Die U-Bahn"],
      correct: 1,
      explain: "Because the weather is nice today, he takes the bicycle instead of the bus.",
    },
    {
      question: "Was möchte die Frau?",
      text: "Guten Tag, Praxis Dr. Klein. Ich habe einen Termin am Donnerstag. Leider muss ich am Donnerstag arbeiten. Kann ich am Freitag kommen?",
      options: ["Ihren Termin verschieben", "Ihren Termin absagen", "Ihre Adresse ändern"],
      correct: 0,
      explain: "She cannot come on Thursday and asks whether she can come on Friday instead.",
    },
    {
      question: "Wo treffen sich die beiden?",
      text: "Hallo Ben, wir treffen uns heute nicht vor dem Kino, sondern direkt an der Kasse. Ich warte ab 19:15 Uhr dort.",
      options: ["Vor dem Kino", "An der Kasse", "Im Café"],
      correct: 1,
      explain: "They meet at the ticket counter, not in front of the cinema.",
    },
    {
      question: "Was ist heute geschlossen?",
      text: "Liebe Kunden, unsere Bäckerei bleibt heute wegen einer Reparatur geschlossen. Morgen sind wir wieder ab 7 Uhr für Sie da.",
      options: ["Die Apotheke", "Der Supermarkt", "Die Bäckerei"],
      correct: 2,
      explain: "The bakery is closed today because of a repair.",
    },
    {
      question: "Was kauft die Frau?",
      text: "Ich nehme ein Kilo Tomaten und ein Brot. Haben Sie auch Milch? Ja, danke, nur eine Flasche.",
      options: ["Nur Tomaten und Brot", "Tomaten, Brot und Milch", "Nur Milch und Käse"],
      correct: 1,
      explain: "She buys tomatoes, bread, and one bottle of milk.",
    },
    {
      question: "Was möchten die Freunde am Sonntag machen?",
      text: "Wollen wir am Sonntag zusammen frühstücken? Wir könnten in das neue Café am Markt gehen. Es öffnet um 9 Uhr.",
      options: [
        "Im neuen Café frühstücken",
        "Im Markt einkaufen",
        "Im Park Fahrrad fahren",
      ],
      correct: 0,
      explain: "They want to have breakfast together at the new café at the market.",
    },
    {
      question: "Warum kommt der Mann zu spät?",
      text: "Entschuldigung, ich komme etwa zehn Minuten später. Die Straßenbahn ist ausgefallen und ich muss auf den Bus warten.",
      options: [
        "Er hat verschlafen.",
        "Die Straßenbahn ist ausgefallen.",
        "Er hat den Bus verpasst.",
      ],
      correct: 1,
      explain: "The tram is not running, so he has to wait for the bus.",
    },
    {
      question: "Bis wann ist die Apotheke am Samstag geöffnet?",
      text: "Unsere Apotheke ist von Montag bis Freitag von 8 bis 18 Uhr geöffnet. Am Samstag schließen wir bereits um 13 Uhr.",
      options: ["Bis 18 Uhr", "Bis 13 Uhr", "Bis 8 Uhr"],
      correct: 1,
      explain: "On Saturday the pharmacy closes early, at 13 o'clock.",
    },
    {
      question: "Was soll der Mann mitbringen?",
      text: "Guten Tag, hier ist die Praxis Dr. Roth. Bitte bringen Sie zu Ihrem Termin Ihre Versichertenkarte mit. Ihren Ausweis brauchen wir nicht.",
      options: ["Seinen Ausweis", "Ein Rezept", "Seine Versichertenkarte"],
      correct: 2,
      explain: "The practice asks him to bring his insurance card, not his ID.",
    },
    {
      question: "Wo findet die Feier normalerweise statt?",
      text: "Am Freitag wird unsere Nachbarin sechzig Jahre alt. Wir feiern im Garten hinter dem Haus. Bei Regen gehen wir in den Gemeindesaal.",
      options: [
        "Im Garten hinter dem Haus",
        "Im Gemeindesaal",
        "In einem Restaurant",
      ],
      correct: 0,
      explain: "The celebration is in the garden behind the house. The community hall is only for rain.",
    },
  ],
  reading: [
    {
      prompt: "Der Deutschkurs beginnt an einem Dienstag.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "Text A says the course begins on Tuesday, 10 March.",
    },
    {
      prompt: "Der Unterricht findet im Raum 204 statt.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "The course moved from room 204 to room 108 on the ground floor.",
    },
    {
      prompt: "Die Teilnehmer müssen am ersten Tag ihren Ausweis zeigen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "Text A says they must show their ID at reception on the first day.",
    },
    {
      prompt: "Das Lehrbuch bekommt jeder Teilnehmer gratis.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "Participants should get the textbook themselves or borrow it from the library.",
    },
    {
      prompt: "Wer am ersten Termin fehlt, soll sich bis Freitag per E-Mail melden.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "Text A asks anyone who cannot attend the first session to send an email by Friday.",
    },
    {
      prompt: "Am Samstag kann man nicht mit dem Auto durch die Hauptstraße fahren.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The main street is closed to cars from 10 to 18 on Saturday.",
    },
    {
      prompt: "Das Fest beginnt um 11 Uhr.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "The festival is open from 10 to 18. A children's music group plays at 11, but that is not the start.",
    },
    {
      prompt: "Auf dem Fest gibt es auch vegetarisches Essen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The market stalls offer cake, sausage, and vegetarian food.",
    },
    {
      prompt: "Besucher sollen ihr Geschirr selbst mitbringen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "Text B asks visitors to bring their own dishes to reduce waste.",
    },
    {
      prompt: "Bei schlechtem Wetter fällt das Fest aus.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "If it rains, the festival takes place in the gym on Schulstraße.",
    },
    {
      prompt: "Wo kann man am Montag keine Bücher ausleihen?",
      options: ["In der Bäckerei", "In der Stadtbibliothek", "In der Praxis Dr. Weiß"],
      correct: 1,
      explain: "Sign 2 says the Stadtbibliothek is closed on Monday.",
    },
    {
      prompt: "Was macht Dr. Weiß im August?",
      options: [
        "Sie arbeitet am Bahnhof.",
        "Sie macht Urlaub.",
        "Sie öffnet samstags.",
      ],
      correct: 1,
      explain: "Sign 1 says the practice is closed from 3 to 12 August because of holidays. Another practice covers for her.",
    },
    {
      prompt: "Wie kommt man laut Hinweis nach oben?",
      options: ["Mit dem Aufzug", "Mit der Treppe", "Mit der Straßenbahn"],
      correct: 1,
      explain: "Sign 3 says the elevator is broken and asks visitors to use the stairs.",
    },
    {
      prompt: "Was ist heute im Kursraum 2?",
      options: ["Ein Deutschtest", "Ein Ersatztermin", "Kein Unterricht"],
      correct: 2,
      explain: "Sign 4 says there is no German course today because the teacher is ill.",
    },
    {
      prompt: "Wann bekommt man im Supermarkt frisches Brot?",
      options: ["Vor 18 Uhr", "Nur am Sonntag", "Die ganze Nacht"],
      correct: 0,
      explain: "Sign 5 says fresh bread is available only until 18 Uhr.",
    },
  ],
  writing: {
    sms: {
      prompt:
        "Schreiben Sie eine SMS an Ihre Freundin Anna. Sie können heute nicht zum Sportkurs kommen.",
      points: [
        "entschuldigen Sie sich und sagen Sie, warum",
        "machen Sie einen Vorschlag für einen neuen Termin",
        "fragen Sie, ob sie Ihnen die Kursinformationen schickt",
      ],
      modelAnswer:
        "Hallo Anna, es tut mir leid, aber ich kann heute nicht zum Sportkurs kommen, weil ich krank bin. Passt es dir am Donnerstag? Kannst du mir bitte die Kursinformationen schicken? Liebe Grüße, Lara",
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt:
        "Sie konnten einen Termin bei Ihrer Ärztin nicht wahrnehmen. Schreiben Sie einen Brief an die Praxis.",
      points: [
        "nennen Sie Ihren Termin und entschuldigen Sie sich",
        "erklären Sie kurz, warum Sie nicht kommen konnten",
        "bitten Sie um einen neuen Termin und fragen Sie nach einer Uhrzeit",
      ],
      modelAnswer:
        "Sehr geehrte Damen und Herren,\n\nleider konnte ich meinen Termin am Montag, den 12. Mai, um 10 Uhr nicht wahrnehmen. Ich war krank und musste zu Hause bleiben. Ich möchte mich dafür entschuldigen. Könnten Sie mir bitte einen neuen Termin geben? Am besten passt es mir am Donnerstag oder Freitag am Nachmittag. Bitte teilen Sie mir mit, ob einer dieser Termine noch frei ist.\n\nMit freundlichen Grüßen\nPaul Weber",
      wordCount: "circa 60 Wörter",
    },
  },
  speaking: {
    wo1: {
      instruction:
        "Bringen Sie den Satz in die richtige Reihenfolge. So können Sie sich in der Prüfung vorstellen.",
      chunks: [
        "Ich",
        "heiße",
        "Lena",
        "und",
        "wohne",
        "seit",
        "zwei",
        "Jahren",
        "in",
        "Berlin.",
      ],
      translation: "My name is Lena and I have lived in Berlin for two years.",
      explain:
        "In a statement the verb is in second position: Ich heiße ... und wohne ...",
    },
    choice: {
      instruction: "Wählen Sie die passende Äußerung für ein Gespräch.",
      prompt:
        "Sie möchten sagen, dass Sie Termine lieber persönlich machen. Was sagen Sie?",
      options: [
        "Ich mache Termine lieber persönlich, weil man dann alles direkt klären kann.",
        "Ich habe den Termin gestern leider vergessen.",
        "Der Termin ist am Montag um acht Uhr.",
      ],
      correct: 0,
      explain:
        "This sentence gives an opinion about appointments and supports it with a reason.",
    },
    match: {
      instruction: "Verbinden Sie die Ausdrücke mit ihrer Funktion.",
      pairs: [
        ["Meiner Meinung nach ...", "Meinung ausdrücken"],
        ["Das finde ich gut.", "Zustimmen"],
        ["Da bin ich anderer Meinung.", "Widersprechen"],
        ["Wie wäre es am Freitag?", "Einen Vorschlag machen"],
      ],
    },
    wo2: {
      instruction:
        "Planen Sie gemeinsam mit Ihrem Partner. Bringen Sie den Satz in die richtige Reihenfolge.",
      chunks: [
        "Wollen",
        "wir",
        "uns",
        "am",
        "Samstag",
        "um",
        "zehn",
        "Uhr",
        "vor",
        "dem",
        "Bahnhof",
        "treffen?",
      ],
      translation: "Shall we meet on Saturday at ten o'clock in front of the station?",
      explain:
        "Wollen wir ...? is a common way to make a suggestion. The verb treffen goes at the end.",
    },
  },
  zusatz: {
    listen: {
      question: "Wann öffnet das Schwimmbad am Sonntag?",
      text: "Das Schwimmbad ist am Sonntag von 9 bis 17 Uhr geöffnet. Die Kasse schließt eine halbe Stunde früher.",
      options: ["Um 8:30 Uhr", "Um 9 Uhr", "Um 17 Uhr"],
      correct: 1,
      explain: "On Sunday the pool opens at 9 o'clock and closes at 17.",
    },
    read: {
      prompt:
        "In der Bäckerei steht: „Heute nur Barzahlung.“ Sie möchten mit Karte bezahlen. Was ist richtig?",
      options: [
        "Sie können nicht mit Karte bezahlen.",
        "Sie bezahlen mit Karte.",
        "Sie bekommen das Brot gratis.",
      ],
      correct: 0,
      explain: "Barzahlung means cash payment, so card payment is not possible today.",
    },
    write: {
      prompt:
        "Schreiben Sie eine kurze Nachricht an Ihren Nachbarn. Sie können Ihren Paketboten heute nicht zu Hause empfangen.",
      points: [
        "erklären Sie, warum Sie nicht da sind",
        "fragen Sie, ob der Nachbar das Paket annehmen kann",
        "schlagen Sie vor, wann Sie das Paket abholen",
      ],
      modelAnswer:
        "Hallo Herr Yilmaz, ich bin heute bis 18 Uhr bei der Arbeit und kann mein Paket nicht annehmen. Könnten Sie es vielleicht für mich annehmen? Ich komme dann um 19 Uhr vorbei. Vielen Dank und viele Grüße, Sara",
    },
    wo: {
      instruction:
        "Bringen Sie den Satz in die richtige Reihenfolge. Er passt zu einem Termin am Telefon.",
      chunks: [
        "Könnten",
        "Sie",
        "mir",
        "bitte",
        "sagen,",
        "wann",
        "ein",
        "Termin",
        "frei",
        "ist?",
      ],
      translation: "Could you please tell me when an appointment is available?",
      explain:
        "Könnten Sie mir bitte sagen, ...? is a polite request. In the indirect question with wann, the verb ist goes at the end.",
    },
    choice: {
      instruction: "Wählen Sie die richtige Antwort.",
      prompt: "Sie kommen zehn Minuten zu spät zu einem Termin. Was sagen Sie?",
      options: [
        "Entschuldigung, dass ich zu spät komme.",
        "Ich möchte einen Tisch reservieren.",
        "Das macht nichts, ich warte gern.",
      ],
      correct: 0,
      explain: "A short apology is the right reaction when you arrive late to an appointment.",
    },
    fill: {
      instruction: "Ergänzen Sie die Lücke.",
      sentence: "Am Montag habe ich ___ Termin beim Arzt.",
      answer: "einen",
      hint: "der Termin, Akkusativ",
      translation: "On Monday I have an appointment at the doctor's.",
      explain:
        "Termin is masculine. After haben in the accusative, ein becomes einen.",
    },
  },
});
