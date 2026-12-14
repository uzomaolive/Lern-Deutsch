import { buildA2Paper } from "./paper-builder";

export const a2Exam09 = buildA2Paper({
  id: "goethe-a2-pruefung-09-medien",
  title: "A2 Prüfung 9: Medien und Kommunikation",
  summary:
    "Practice for the A2 exam with texts, listening tasks and writing prompts about phones, the internet, messages, news and communication.",
  texts: {
    textA:
      "Liebe Mia,\nseit zwei Wochen haben wir bei uns zu Hause eine neue Regel: Beim Abendessen liegen alle Handys in einer Schublade. Am Anfang war das komisch, denn ich lese oft Nachrichten oder schreibe meiner Freundin. Aber jetzt sprechen wir wieder mehr miteinander. Mein Bruder erzählt von der Schule, und meine Eltern hören zu.\nUnter der Woche darf ich mein Handy nur zwei Stunden am Tag benutzen. Das klingt streng, aber ich schlafe jetzt besser. Am Wochenende schreibe ich noch viele Nachrichten, aber ich mache auch Fotos für mein Blog.\nMeine Mutter sagt, das Internet ist nicht schlecht. Man muss nur wissen, wie man es benutzt. Ich glaube, sie hat recht. Wie ist das bei dir? Schreib mir bald!\nLiebe Grüße\nLena",
    textB:
      "Neu in der Stadtbibliothek: Unsere Medienwoche\nVom 12. bis 17. Mai können Jugendliche und Erwachsene in der Stadtbibliothek viele Medien ausprobieren. Am Montag um 16 Uhr zeigt ein Junge aus der Klasse 9, wie man einen Podcast aufnimmt. Bringen Sie ein Handy oder ein Tablet mit, wenn Sie möchten.\nAm Dienstag gibt es einen Vortrag über falsche Nachrichten im Internet. Eine Journalistin erklärt, wie man Fotos und Texte prüft.\nAm Donnerstag öffnen wir unseren Computerraum. Wer Fragen zu E-Mails, Passwörtern oder Online-Banken hat, bekommt Hilfe von Studenten. Die Hilfe ist kostenlos, aber Sie müssen sich vorher anmelden.\nAm Samstag zeigen wir einen Film über die Geschichte des Radios. Danach sprechen wir über alte und neue Medien. Alle Kurse sind gratis. Für Jugendliche unter 14 Jahren brauchen die Eltern eine Unterschrift. Weitere Informationen finden Sie an der Information oder im Internet.",
    signs: [
      "Bitte schalten Sie im Wartezimmer Ihr Handy aus.",
      "Kostenloses WLAN: Der Zugangscode steht an der Kasse.",
      "Zeitungen und Zeitschriften bitte im Café lassen.",
      "Computer nur für Mitglieder der Bibliothek.",
      "Ab 22 Uhr bitte leise telefonieren!",
    ],
  },
  listening: [
    {
      question: "Wann treffen sich Clara und Ben?",
      text: "Hallo Ben, hier ist Clara. Der Film beginnt heute erst um 20 Uhr, nicht um 18 Uhr. Wir treffen uns um Viertel vor acht vor dem Kino.",
      options: [
        "Um 18 Uhr vor dem Kino.",
        "Um 19:45 Uhr vor dem Kino.",
        "Um 20 Uhr im Kino.",
      ],
      correct: 1,
      explain:
        "Clara sagt, dass der Film um 20 Uhr beginnt. Sie treffen sich um Viertel vor acht, also um 19:45 Uhr, vor dem Kino.",
    },
    {
      question: "Was funktioniert heute bis 14 Uhr nicht?",
      text: "Achtung, eine Information für unsere Kunden: Wegen einer Störung ist das Internet heute bis 14 Uhr nicht verfügbar. Telefonieren ist aber möglich.",
      options: ["Das Internet.", "Das Telefon.", "Der Fernseher."],
      correct: 0,
      explain:
        "Die Störung betrifft nur das Internet. Telefonieren ist laut Ansage möglich.",
    },
    {
      question: "Wann findet der Bibliothekskurs jetzt statt?",
      text: "Hallo, hier ist Frau Klein von der Bibliothek. Ihr Kurs am Mittwoch fällt leider aus. Wir verschieben ihn auf Freitag um 17 Uhr.",
      options: [
        "Am Mittwoch um 17 Uhr.",
        "Am Freitag um 17 Uhr.",
        "Am Freitag um 16 Uhr.",
      ],
      correct: 1,
      explain:
        "Frau Klein sagt, dass der Kurs von Mittwoch auf Freitag um 17 Uhr verschoben wird.",
    },
    {
      question: "Wie viel kostet das Handy diese Woche?",
      text: "Unser Angebot diese Woche: Das neue Handy X kostet nur 280 Euro statt 300 Euro. Die Kamera ist sehr gut und macht schöne Fotos.",
      options: ["200 Euro.", "300 Euro.", "280 Euro."],
      correct: 2,
      explain:
        "Das Angebot nennt 280 Euro. Die 300 Euro sind nur der alte Preis.",
    },
    {
      question: "Wie wird das Wetter morgen Nachmittag?",
      text: "Und nun das Wetter für morgen: Am Vormittag regnet es, aber am Nachmittag scheint die Sonne. Die Temperaturen liegen bei 15 Grad.",
      options: ["Es regnet.", "Es schneit.", "Es scheint die Sonne."],
      correct: 2,
      explain:
        "Am Vormittag regnet es, aber am Nachmittag scheint die Sonne.",
    },
    {
      question: "Was machen die Freunde vor dem Fußballspiel?",
      text: "Wollen wir am Samstag zusammen Fußball schauen? Das Spiel beginnt um 18 Uhr. Wir könnten uns bei mir treffen und vorher Pizza machen.",
      options: [
        "Sie gehen ins Kino.",
        "Sie essen Pizza.",
        "Sie kaufen Handys.",
      ],
      correct: 1,
      explain: "Sie wollen sich vor dem Spiel treffen und Pizza machen.",
    },
    {
      question: "Wann ist der neue Termin in der Praxis?",
      text: "Guten Tag, hier ist die Praxis Dr. Weber. Ihr Termin am Donnerstag um 9 Uhr muss leider verschoben werden. Wir hätten noch Mittwoch um 15 Uhr frei.",
      options: [
        "Donnerstag um 9 Uhr.",
        "Mittwoch um 9 Uhr.",
        "Mittwoch um 15 Uhr.",
      ],
      correct: 2,
      explain:
        "Der Termin am Donnerstag wird verschoben. Als neuer Termin wird Mittwoch um 15 Uhr angeboten.",
    },
    {
      question: "Von welchem Gleis fährt der Zug nach Hamburg?",
      text: "Liebe Fahrgäste, der Zug nach Hamburg fährt heute nicht von Gleis 3, sondern von Gleis 5. Der Zug hat zehn Minuten Verspätung.",
      options: ["Von Gleis 3.", "Von Gleis 5.", "Von Gleis 10."],
      correct: 1,
      explain:
        "Der Zug fährt heute von Gleis 5 statt von Gleis 3. Zehn Minuten ist nur die Verspätung.",
    },
    {
      question: "Was macht die Frau jeden Tag?",
      text: "In unserem heutigen Podcast sprechen wir mit einer jungen Frau. Sie macht jeden Tag ein Foto und zeigt es online. Sie sagt, sie ist zu oft im Internet.",
      options: [
        "Sie schreibt einen Brief.",
        "Sie ruft ihre Eltern an.",
        "Sie macht ein Foto.",
      ],
      correct: 2,
      explain:
        "Die Frau macht jeden Tag ein Foto und zeigt es online.",
    },
    {
      question: "Wann ist der Laden wieder geöffnet?",
      text: "Kundeninformation: Unser Laden bleibt am Montag geschlossen, weil wir renovieren. Am Dienstag sind wir ab 9 Uhr wieder für Sie da.",
      options: [
        "Am Dienstag ab 9 Uhr.",
        "Am Montag ab 9 Uhr.",
        "Am Dienstag ab 14 Uhr.",
      ],
      correct: 0,
      explain:
        "Der Laden ist am Montag geschlossen und öffnet am Dienstag ab 9 Uhr wieder.",
    },
    {
      question: "Warum kommt Anna später?",
      text: "Schau mal, Anna hat mir eine Nachricht geschickt. Sie kommt heute Abend zehn Minuten später, weil ihr Bus Verspätung hat.",
      options: [
        "Ihr Bus hat Verspätung.",
        "Sie hat die Nachricht nicht gelesen.",
        "Sie muss länger arbeiten.",
      ],
      correct: 0,
      explain:
        "Anna schreibt, dass ihr Bus Verspätung hat. Deshalb kommt sie zehn Minuten später.",
    },
    {
      question: "Was sollen Autofahrer nach Norden machen?",
      text: "Auf der A7 gibt es zwischen Hamburg und Flensburg einen Stau. Wenn Sie nach Norden fahren, nehmen Sie am besten die Landstraße.",
      options: [
        "Sie sollen die Autobahn nehmen.",
        "Sie sollen die Landstraße nehmen.",
        "Sie sollen zu Hause bleiben.",
      ],
      correct: 1,
      explain:
        "Wegen des Staus auf der A7 wird Autofahrern nach Norden die Landstraße empfohlen.",
    },
    {
      question: "Wie viel kosten die zwei Konzertkarten?",
      text: "Guten Abend, ich habe zwei Karten für das Konzert am Freitag reserviert und möchte sie jetzt bezahlen. Das macht zusammen 40 Euro.",
      options: ["20 Euro.", "60 Euro.", "40 Euro."],
      correct: 2,
      explain:
        "Die zwei Karten kosten zusammen 40 Euro, also 20 Euro pro Karte.",
    },
    {
      question: "Was machen die Schüler morgen in der Deutschstunde?",
      text: "Liebe Schülerinnen und Schüler, morgen fällt der Deutschunterricht aus. Stattdessen sehen wir uns in der Aula einen Film über das Leben in Berlin an.",
      options: [
        "Sie schreiben einen Test.",
        "Sie sehen einen Film.",
        "Sie fahren nach Berlin.",
      ],
      correct: 1,
      explain:
        "Der Unterricht fällt aus. Die Schüler sehen stattdessen in der Aula einen Film über Berlin.",
    },
    {
      question: "Warum hat Lisa die E-Mail nicht gesehen?",
      text: "Hallo Tom, hier ist Lisa. Ich habe gestern deine E-Mail leider nicht gesehen, weil mein Computer kaputt war. Kannst du mir bitte ein Foto von dem Text schicken?",
      options: [
        "Sie war im Urlaub.",
        "Sie hatte keine E-Mail-Adresse.",
        "Ihr Computer war kaputt.",
      ],
      correct: 2,
      explain:
        "Lisa sagt, dass ihr Computer kaputt war. Deshalb konnte sie die E-Mail nicht lesen.",
    },
  ],
  reading: [
    {
      prompt:
        "Lena darf ihr Handy unter der Woche nur zwei Stunden am Tag benutzen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain:
        "Im Text steht: Unter der Woche darf ich mein Handy nur zwei Stunden am Tag benutzen.",
    },
    {
      prompt: "Beim Abendessen liegen die Handys auf dem Esstisch.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain:
        "Im Text steht, dass die Handys beim Abendessen in einer Schublade liegen.",
    },
    {
      prompt:
        "Warum spricht Lenas Familie beim Essen wieder mehr miteinander?",
      options: [
        "Weil die Handys in einer Schublade liegen.",
        "Weil Lenas Bruder nicht mehr zur Schule geht.",
        "Weil die Eltern kein Internet mehr haben.",
      ],
      correct: 0,
      explain:
        "Lena schreibt, dass die Handys beim Essen in einer Schublade liegen und sie deshalb wieder mehr miteinander sprechen.",
    },
    {
      prompt: "Was macht Lena am Wochenende?",
      options: [
        "Sie benutzt gar kein Handy mehr.",
        "Sie schreibt Nachrichten und macht Fotos für ihren Blog.",
        "Sie sieht jeden Abend mit ihrer Familie fern.",
      ],
      correct: 1,
      explain:
        "Am Wochenende schreibt Lena viele Nachrichten und macht Fotos für ihr Blog.",
    },
    {
      prompt: "Was sagt Lenas Mutter über das Internet?",
      options: [
        "Es ist immer schlecht für Jugendliche.",
        "Kinder sollten es gar nicht benutzen.",
        "Man muss wissen, wie man es richtig benutzt.",
      ],
      correct: 2,
      explain:
        "Lenas Mutter sagt, dass das Internet nicht schlecht ist. Man muss nur wissen, wie man es benutzt.",
    },
    {
      prompt: "Wo findet die Medienwoche statt?",
      options: [
        "In der Stadtbibliothek.",
        "In einer Schule.",
        "In einem Kino.",
      ],
      correct: 0,
      explain:
        "Die Medienwoche findet in der Stadtbibliothek statt. Ein Junge aus der Klasse 9 ist nur einer der Referenten.",
    },
    {
      prompt: "Was soll man am Montag mitbringen, wenn man möchte?",
      options: [
        "Einen Computer.",
        "Ein Handy oder ein Tablet.",
        "Ein Buch über das Radio.",
      ],
      correct: 1,
      explain:
        "Im Text steht: Bringen Sie ein Handy oder ein Tablet mit, wenn Sie möchten.",
    },
    {
      prompt:
        "Wer erklärt am Dienstag, wie man falsche Nachrichten erkennt?",
      options: [
        "Ein Junge aus der Klasse 9.",
        "Ein Student.",
        "Eine Journalistin.",
      ],
      correct: 2,
      explain:
        "Am Dienstag hält eine Journalistin einen Vortrag darüber, wie man Fotos und Texte prüft.",
    },
    {
      prompt: "Für die Hilfe im Computerraum muss man sich vorher anmelden.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain:
        "Im Text steht: Die Hilfe ist kostenlos, aber Sie müssen sich vorher anmelden.",
    },
    {
      prompt: "Was passiert am Samstag in der Bibliothek?",
      options: [
        "Es gibt einen Vortrag über Online-Banken.",
        "Die Bibliothek bleibt den ganzen Tag geschlossen.",
        "Es gibt einen Film und ein Gespräch über Medien.",
      ],
      correct: 2,
      explain:
        "Am Samstag zeigen sie einen Film über die Geschichte des Radios und sprechen danach über alte und neue Medien.",
    },
    {
      prompt: "Was bedeutet der Hinweis Nr. 1?",
      options: [
        "Man soll das Handy ausschalten.",
        "Man muss sein Handy aufladen.",
        "Man darf dort nur laut telefonieren.",
      ],
      correct: 0,
      explain:
        "Der Hinweis bittet darum, das Handy im Wartezimmer auszuschalten. Telefonieren ist dort also nicht erwünscht.",
    },
    {
      prompt:
        "Sie möchten kostenlos im Internet surfen. Wo finden Sie den Zugangscode?",
      options: ["Im Wartezimmer.", "An der Kasse.", "In der Bibliothek."],
      correct: 1,
      explain:
        "Der Hinweis zum kostenlosen WLAN sagt, dass der Zugangscode an der Kasse steht.",
    },
    {
      prompt: "Was sollen Besucher mit Zeitungen und Zeitschriften machen?",
      options: [
        "Sie sollen sie mit nach Hause nehmen.",
        "Sie sollen sie an der Kasse bezahlen.",
        "Sie sollen sie im Café lassen.",
      ],
      correct: 2,
      explain:
        "Der Hinweis sagt: Zeitungen und Zeitschriften bitte im Café lassen.",
    },
    {
      prompt: "Wer darf die Computer in der Bibliothek benutzen?",
      options: [
        "Alle Besucher ohne Anmeldung.",
        "Nur Mitglieder der Bibliothek.",
        "Nur Studenten und Schüler.",
      ],
      correct: 1,
      explain:
        "Der Hinweis besagt, dass die Computer nur für Mitglieder der Bibliothek sind.",
    },
    {
      prompt: "Was gilt ab 22 Uhr für Telefonate?",
      options: [
        "Man soll leise telefonieren.",
        "Man darf gar nicht mehr telefonieren.",
        "Man muss das Telefon ausschalten.",
      ],
      correct: 0,
      explain:
        "Ab 22 Uhr soll man leise telefonieren. Telefonieren ist erlaubt, aber nicht laut.",
    },
  ],
  writing: {
    sms: {
      prompt:
        "Ihre Freundin Nina hat eine neue Handynummer. Schreiben Sie ihr eine SMS.",
      points: [
        "Reagieren Sie auf die neue Nummer.",
        "Fragen Sie, ob Nina am Wochenende Zeit hat.",
        "Machen Sie einen Vorschlag für ein Treffen.",
      ],
      modelAnswer:
        "Hallo Nina, danke für deine neue Nummer! Ich habe sie gleich gespeichert. Hast du am Samstag Zeit? Wir könnten uns um 15 Uhr im Café treffen und über die Medienwoche sprechen. Liebe Grüße, Lena",
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt:
        "Sie möchten an einem Kurs der Stadtbibliothek teilnehmen. Schreiben Sie einen Brief an die Stadtbibliothek.",
      points: [
        "Nennen Sie den Kurs und warum Sie daran teilnehmen möchten.",
        "Fragen Sie nach dem Preis und der Anmeldung.",
        "Bitten Sie um eine Bestätigung.",
      ],
      modelAnswer:
        "Sehr geehrte Damen und Herren,\nich habe Ihre Ankündigung zur Medienwoche gelesen und möchte gern an dem Vortrag über falsche Nachrichten im Internet teilnehmen. Ich interessiere mich sehr für dieses Thema, weil ich jeden Tag Nachrichten lese.\nKönnten Sie mir bitte mitteilen, ob der Vortrag kostenlos ist und wie ich mich anmelden kann? Bitte schicken Sie mir auch eine Bestätigung.\nMit freundlichen Grüßen\nLena Hoffmann",
      wordCount: "circa 60 Wörter",
    },
  },
  speaking: {
    wo1: {
      instruction:
        "Bringen Sie die Satzteile in die richtige Reihenfolge und stellen Sie sich vor.",
      chunks: [
        "Ich",
        "heiße",
        "Sara,",
        "wohne",
        "in Berlin",
        "und",
        "arbeite",
        "als Krankenschwester.",
      ],
      translation:
        "My name is Sara, I live in Berlin and I work as a nurse.",
      explain:
        "In a main clause the verb comes in second position: Ich heiße Sara. In the second and third clause the subject ich is left out: wohne in Berlin und arbeite als Krankenschwester.",
    },
    choice: {
      instruction:
        "Wählen Sie die Antwort, die Ihre Meinung höflich ausdrückt.",
      prompt:
        "Ihr Partner fragt: 'Was denkst du über soziale Medien?' Wie antworten Sie freundlich und sagen Ihre Meinung?",
      options: [
        "Meiner Meinung nach verbringen viele Menschen zu viel Zeit in sozialen Medien.",
        "Das Wetter ist heute wirklich schön, findest du nicht?",
        "Ich habe keine Lust zu reden. Frag jemand anderen.",
      ],
      correct: 0,
      explain:
        "Only the first answer stays on topic and states an opinion politely with the phrase Meiner Meinung nach. The second answer changes the topic, and the third is unfriendly.",
    },
    match: {
      instruction: "Ordnen Sie die Redemittel ihrer Bedeutung zu.",
      pairs: [
        ["Meiner Meinung nach ...", "In my opinion ..."],
        ["Da bin ich anderer Meinung.", "I disagree with you."],
        [
          "Könntest du das bitte wiederholen?",
          "Could you please repeat that?",
        ],
        ["Stimmst du mir zu?", "Do you agree with me?"],
      ],
    },
    wo2: {
      instruction:
        "Ordnen Sie die Satzteile zu einem Vorschlag für ein gemeinsames Treffen.",
      chunks: [
        "Wollen",
        "wir",
        "am Samstag",
        "zusammen",
        "ins Kino",
        "gehen",
        "und",
        "danach",
        "ein Eis",
        "essen?",
      ],
      translation:
        "Shall we go to the cinema together on Saturday and have an ice cream afterwards?",
      explain:
        "With Wollen wir ...? you make a suggestion. The conjugated verb wollen is in second position, and the infinitives gehen and essen go at the end.",
    },
  },
  zusatz: {
    listen: {
      question: "Wie schickt Mia die Fotos?",
      text: "Hallo Paul, hier ist Mia. Ich schicke dir die Fotos von unserem Ausflug per E-Mail. Schau bitte heute Abend in dein Postfach.",
      options: ["Per SMS.", "Mit einem Brief.", "Per E-Mail."],
      correct: 2,
      explain:
        "Mia sagt ausdrücklich, dass sie die Fotos per E-Mail schickt. Sie bittet Paul, in sein Postfach zu schauen.",
    },
    read: {
      prompt:
        "Im Internetcafé steht: 'Eine Stunde Internet kostet 2 Euro. Für Studenten nur 1,50 Euro.' Was kostet eine Stunde Internet für Studenten?",
      options: ["1,50 Euro.", "2 Euro.", "3 Euro."],
      correct: 0,
      explain:
        "Der Hinweis nennt einen Sonderpreis für Studenten: 1,50 Euro pro Stunde. Der normale Preis ist 2 Euro.",
    },
    write: {
      prompt:
        "Ihre Freundin hat Geburtstag und Sie können nicht zu der Feier kommen. Schreiben Sie eine SMS.",
      points: [
        "Gratulieren Sie Ihrer Freundin zum Geburtstag.",
        "Erklären Sie, warum Sie nicht kommen können.",
        "Machen Sie einen Vorschlag für ein Treffen.",
      ],
      modelAnswer:
        "Hallo Clara, alles Gute zum Geburtstag! Leider kann ich heute nicht zu deiner Feier kommen, weil ich krank bin. Ich hoffe, ihr habt viel Spaß. Wollen wir uns nächste Woche auf einen Kaffee treffen? Liebe Grüße, Tom",
    },
    wo: {
      instruction: "Ordnen Sie die Satzteile zu einem vollständigen Satz.",
      chunks: [
        "Ich",
        "rufe",
        "dich",
        "heute Abend",
        "nach der Arbeit",
        "an.",
      ],
      translation: "I will call you tonight after work.",
      explain:
        "The verb anrufen is separable: the prefix an goes to the end of the sentence, while rufe stays in second position.",
    },
    choice: {
      instruction: "Wählen Sie die passende Anrede.",
      prompt:
        "Sie schreiben eine E-Mail an ein Amt. Welche Anrede ist richtig?",
      options: [
        "Hallo Leute,",
        "Sehr geehrte Damen und Herren,",
        "Na, du!",
      ],
      correct: 1,
      explain:
        "To an official office you write formally. Sehr geehrte Damen und Herren is the standard formal greeting. The other options are too informal.",
    },
    fill: {
      instruction: "Ergänzen Sie das fehlende Wort.",
      sentence: "Könnten Sie mir bitte die Informationen ___?",
      answer: "schicken",
      hint: "Verb im Infinitiv: to send",
      translation: "Could you please send me the information?",
      explain:
        "After the modal verb könnten, the main verb goes to the end of the sentence in the infinitive form: schicken.",
    },
  },
});
