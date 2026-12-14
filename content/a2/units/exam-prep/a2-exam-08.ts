import { buildA2Paper } from "./paper-builder";

export const a2Exam08 = buildA2Paper({
  id: "goethe-a2-pruefung-08-lernen",
  title: "A2 Prüfung 8: Lernen und Zukunft",
  summary:
    "Practice for the A2 exam with texts and tasks about school, courses, applications, career plans and the future.",
  texts: {
    textA: `Hallo Samira,
letzte Woche habe ich mich für einen Abendkurs an der Volkshochschule angemeldet. Der Kurs heißt „Deutsch für den Beruf“ und findet jeden Dienstag und Donnerstag von 18 bis 20 Uhr statt. Er dauert drei Monate und kostet 120 Euro. Zum Glück kann ich die Gebühr in zwei Raten bezahlen.
Ich möchte den Kurs machen, weil ich mich im Herbst um eine Stelle als Bürokaufmann bewerben will. Für die Bewerbung brauche ich gute Deutschkenntnisse und ein Zertifikat. Außerdem lernen wir im Kurs, wie man kurze E-Mails und Berichte schreibt.
Leider habe ich noch keinen Computer zu Hause. Deshalb übe ich im Moment in der Bibliothek. Kannst du mir am Wochenende vielleicht helfen, einen einfachen Lebenslauf zu schreiben? Das würde mir sehr helfen.
Viele Grüße
Jonas`,
    textB: `Am letzten Freitag hatte die neunte Klasse der Gesamtschule einen Zukunftstag. Zuerst kamen fünf Personen aus verschiedenen Berufen in die Schule: eine Krankenschwester, ein Informatiker, eine Floristin, ein Koch und eine Polizistin. Sie erzählten von ihrer Ausbildung und ihrem Arbeitsalltag. Die Schülerinnen und Schüler durften viele Fragen stellen.
Danach gab es zwei Workshops. In einem Workshop übten die Jugendlichen, wie man einen Bewerbungsbrief schreibt und ein kurzes Gespräch führt. Im anderen Workshop lernten sie, wie man im Internet nach Praktikumsplätzen sucht. Viele waren überrascht, wie wichtig gute Noten und pünktliche Bewerbungen sind.
Am Ende mussten alle einen kurzen Text schreiben: Wo möchten sie in fünf Jahren arbeiten und was wollen sie dafür tun? Die Lehrerin war zufrieden, denn die Ergebnisse waren sehr unterschiedlich und kreativ. Ein Schüler möchte Arzt werden, eine Schülerin träumt von einer eigenen Bäckerei. Der nächste Zukunftstag findet im Mai statt.`,
    signs: [
      "Sprachschule Lingua: Anmeldung für den Abendkurs nur noch bis Freitag im Büro.",
      "Stadtbibliothek: Arbeitsplätze mit Internet im zweiten Stock. Bitte leise sprechen.",
      "Bewerbungshilfe im Jugendhaus: Jeden Mittwoch von 15 bis 17 Uhr. Kostenlos, ohne Termin.",
      "Berufsschule Nord: Praktikumsmesse am 12. Juni in der Aula. Firmen stellen sich vor.",
      "Computerraum: Drucken kostet 10 Cent pro Seite. Bitte am Automaten bezahlen.",
    ],
  },
  listening: [
    {
      question: "An welchen Tagen hat Maria den Computerkurs?",
      text: "Am Montag und Mittwoch mache ich einen Computerkurs. Am Freitag habe ich aber Zeit für unser Treffen.",
      options: [
        "Am Dienstag und Donnerstag",
        "Am Montag und Mittwoch",
        "Nur am Freitag",
      ],
      correct: 1,
      explain:
        "Maria says her computer course takes place on Monday and Wednesday.",
    },
    {
      question: "Was möchte Tim nach der Schule machen?",
      text: "Nach der Schule möchte ich nicht sofort studieren. Ich mache zuerst eine Ausbildung als Elektriker und vielleicht studiere ich später.",
      options: [
        "Sofort an die Universität gehen",
        "Ein Jahr in Italien arbeiten",
        "Eine Ausbildung als Elektriker machen",
      ],
      correct: 2,
      explain:
        "Tim wants to start with an apprenticeship as an electrician and maybe study later.",
    },
    {
      question: "Wann beginnt der neue Deutschkurs?",
      text: "Der neue Deutschkurs beginnt am Dienstag, den zwölften September, um neun Uhr. Bitte kommen Sie zehn Minuten früher.",
      options: [
        "Am 12. September um 9 Uhr",
        "Am 12. September um 9:10 Uhr",
        "Am 2. September um 9 Uhr",
      ],
      correct: 0,
      explain:
        "The course starts on 12 September at 9:00; participants should arrive ten minutes earlier.",
    },
    {
      question: "Wo muss Lisa ihren Lebenslauf abgeben?",
      text: "Ich habe meine Bewerbung schon per E-Mail geschickt. Den Lebenslauf muss ich aber noch persönlich im Büro abgeben.",
      options: ["Nur per E-Mail", "Bei der Bank", "Im Büro"],
      correct: 2,
      explain:
        "Lisa already sent her application by email, but she still has to hand in her CV in person at the office.",
    },
    {
      question: "Was macht Paul am Samstag?",
      text: "Eigentlich wollte ich am Samstag lernen, aber mein Bruder braucht Hilfe beim Umzug. Am Sonntag lerne ich dann für die Prüfung.",
      options: [
        "Er lernt den ganzen Samstag für die Prüfung.",
        "Er hilft seinem Bruder beim Umzug.",
        "Er besucht einen Kurs in der Schule.",
      ],
      correct: 1,
      explain:
        "Paul helps his brother move on Saturday and studies for his exam on Sunday.",
    },
    {
      question: "Welche Sprache spricht der Mann schon gut?",
      text: "Ich lerne gerade Spanisch, aber ich spreche schon ziemlich gut Englisch und ein bisschen Französisch.",
      options: ["Englisch", "Spanisch", "Französisch"],
      correct: 0,
      explain:
        "He is learning Spanish now, but he already speaks English well and a little French.",
    },
    {
      question:
        "Wie viel kostet die Prüfung, wenn man sich bis Ende April anmeldet?",
      text: "Die Prüfung im Juni kostet achtzig Euro. Wenn Sie sich bis Ende April anmelden, bekommen Sie zwanzig Euro Rabatt.",
      options: ["80 Euro", "100 Euro", "60 Euro"],
      correct: 2,
      explain:
        "The exam costs 80 euros, and early registration by the end of April gives a 20 euro discount, so it costs 60 euros.",
    },
    {
      question: "Was sagt die Lehrerin über die Hausaufgaben?",
      text: "Die Hausaufgaben sind nicht schwer, aber ihr müsst sie bis Donnerstag abgeben. Wer krank ist, kann mir die Aufgaben auch per E-Mail schicken.",
      options: [
        "Man muss sie bis Freitag per Post schicken.",
        "Sie sind leicht, müssen aber bis Donnerstag abgegeben werden.",
        "Es gibt keine Hausaufgaben mehr.",
      ],
      correct: 1,
      explain:
        "The teacher says the homework is not difficult, but it must be handed in by Thursday.",
    },
    {
      question: "Welchen Beruf möchte Anna später haben?",
      text: "Ich interessiere mich sehr für Tiere und Medizin. Deshalb möchte ich Tierärztin werden und in einer großen Praxis arbeiten.",
      options: ["Tierärztin", "Krankenschwester", "Lehrerin"],
      correct: 0,
      explain:
        "Anna is interested in animals and medicine, so she wants to become a veterinarian.",
    },
    {
      question: "Was muss man für den Online-Kurs mitbringen?",
      text: "Für den Online-Kurs brauchen Sie keinen Computer im Kursraum. Bringen Sie bitte nur ein Heft und einen Stift mit, denn die Laptops stellen wir.",
      options: [
        "Einen eigenen Laptop",
        "Ein Lehrbuch und ein Wörterbuch",
        "Ein Heft und einen Stift",
      ],
      correct: 2,
      explain:
        "Students only need a notebook and a pen; laptops are provided.",
    },
    {
      question: "Wo findet die Berufsmesse statt?",
      text: "Die Berufsmesse ist dieses Jahr nicht in der Stadthalle, sondern in der Berufsschule am Bahnhof. Der Bus Nummer fünf fährt direkt dorthin.",
      options: [
        "In der Stadthalle",
        "In der Berufsschule am Bahnhof",
        "Im Rathaus am Markt",
      ],
      correct: 1,
      explain:
        "This year the career fair takes place at the vocational school near the station, not in the town hall.",
    },
    {
      question: "Bis wann kann man sich für das Praktikum bewerben?",
      text: "Unser Betrieb nimmt Praktikanten im Sommer. Schicken Sie Ihre Bewerbung bitte bis zum fünfzehnten Mai an unsere Personalabteilung.",
      options: [
        "Bis zum 15. Mai",
        "Bis zum 5. Mai",
        "Erst im Sommer",
      ],
      correct: 0,
      explain:
        "Applications for a summer internship must be sent to the personnel department by 15 May.",
    },
    {
      question: "Warum ruft Frau Berger an?",
      text: "Guten Tag, hier ist Frau Berger von der Sprachschule. Ihr Kurs beginnt morgen leider erst um zehn Uhr, nicht um neun.",
      options: [
        "Um einen neuen Lehrer vorzustellen",
        "Um die Kurszeit zu ändern",
        "Um die Prüfung zu verschieben",
      ],
      correct: 1,
      explain:
        "Frau Berger calls to say the course starts at 10:00 tomorrow instead of 9:00.",
    },
    {
      question: "Was macht Ben nach dem Abschluss?",
      text: "Meine Eltern möchten, dass ich Medizin studiere, aber ich möchte lieber eine Ausbildung als Koch machen. Kochen ist mein Hobby.",
      options: [
        "Er möchte Medizin studieren.",
        "Er möchte Lehrer werden.",
        "Er möchte Koch werden.",
      ],
      correct: 2,
      explain:
        "Ben's parents want him to study medicine, but he prefers to train as a cook.",
    },
    {
      question: "Was braucht man für die Anmeldung an der Volkshochschule?",
      text: "Für die Anmeldung zum Kurs brauchen wir Ihren Personalausweis und ein Foto. Das Formular füllen Sie bitte vor Ort aus.",
      options: [
        "Personalausweis und Foto",
        "Nur das Formular",
        "Ein Schulzeugnis und einen Lebenslauf",
      ],
      correct: 0,
      explain:
        "For registration you need your identity card and a photo, and you fill out the form on site.",
    },
  ],
  reading: [
    {
      prompt: "Jonas besucht den Deutschkurs an drei Abenden pro Woche.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain:
        "Jonas attends the course on Tuesday and Thursday, so two evenings per week, not three.",
    },
    {
      prompt: "Wie viel kostet der Kurs insgesamt?",
      options: ["60 Euro", "120 Euro", "240 Euro"],
      correct: 1,
      explain:
        "The course costs 120 euros in total; he can pay this amount in two instalments.",
    },
    {
      prompt: "Warum macht Jonas den Kurs?",
      options: [
        "Er möchte Deutschlehrer werden.",
        "Er muss den Kurs für die Schule machen.",
        "Er möchte sich im Herbst als Bürokaufmann bewerben.",
      ],
      correct: 2,
      explain:
        "Jonas wants to apply for a job as an office clerk in autumn, so he needs good German and a certificate.",
    },
    {
      prompt: "Wo kann Jonas im Moment am Computer üben?",
      options: [
        "In der Bibliothek",
        "Bei Samira zu Hause",
        "In der Volkshochschule",
      ],
      correct: 0,
      explain:
        "Jonas has no computer at home and currently practices in the library.",
    },
    {
      prompt: "Jonas bittet Samira, ihm beim Lebenslauf zu helfen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain:
        "Jonas asks Samira to help him write a simple CV at the weekend.",
    },
    {
      prompt: "Wer besuchte die Schule am Zukunftstag?",
      options: [
        "Nur Eltern der Schüler",
        "Fünf Personen aus verschiedenen Berufen",
        "Drei Lehrer aus anderen Schulen",
      ],
      correct: 1,
      explain:
        "Five people from different professions visited the school and talked about their training and daily work.",
    },
    {
      prompt: "Was machten die Schüler in den Workshops?",
      options: [
        "Sie kochten ein Mittagessen für die Gäste.",
        "Sie schrieben eine Prüfung in Mathematik.",
        "Sie übten Bewerbungen und suchten nach Praktika.",
      ],
      correct: 2,
      explain:
        "In the workshops the students practiced writing applications and learned how to search for internships online.",
    },
    {
      prompt:
        "Die Schüler mussten am Ende einen Text über ihre Zukunftspläne schreiben.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain:
        "At the end, all students had to write a short text about where they want to work in five years and what they want to do for it.",
    },
    {
      prompt: "Wie fand die Lehrerin die Ergebnisse?",
      options: [
        "Sie war zufrieden, weil sie unterschiedlich und kreativ waren.",
        "Sie fand alle Texte zu kurz und langweilig.",
        "Sie wollte den Zukunftstag sofort abschaffen.",
      ],
      correct: 0,
      explain:
        "The teacher was satisfied because the results were very different and creative.",
    },
    {
      prompt: "Wann ist der nächste Zukunftstag?",
      options: ["Am nächsten Freitag", "Im Mai", "Im Herbst"],
      correct: 1,
      explain: "The text says the next Zukunftstag takes place in May.",
    },
    {
      prompt: "Man kann sich noch bis Freitag für den Abendkurs anmelden.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain:
        "The sign says registration for the evening course is possible until Friday at the office.",
    },
    {
      prompt: "Wo findet man Arbeitsplätze mit Internet?",
      options: ["Im Erdgeschoss", "Im zweiten Stock", "Nur zu Hause"],
      correct: 1,
      explain:
        "The library sign says there are workstations with internet on the second floor.",
    },
    {
      prompt:
        "Wann kann man ohne Termin Hilfe bei der Bewerbung bekommen?",
      options: [
        "Mittwochs von 15 bis 17 Uhr",
        "Jeden Tag am Morgen",
        "Nur samstags nach Absprache",
      ],
      correct: 0,
      explain:
        "The youth centre offers free application help every Wednesday from 15:00 to 17:00 without an appointment.",
    },
    {
      prompt: "Auf der Praktikumsmesse kann man Firmen kennenlernen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain:
        "The sign says companies will present themselves at the internship fair in the school hall.",
    },
    {
      prompt: "Was kostet eine gedruckte Seite im Computerraum?",
      options: ["1 Euro", "Nichts", "10 Cent"],
      correct: 2,
      explain:
        "The computer room notice says printing costs 10 cents per page, paid at the machine.",
    },
  ],
  writing: {
    sms: {
      prompt:
        "Ihre Freundin Mia hat eine wichtige Prüfung nicht bestanden. Schreiben Sie ihr eine SMS.",
      points: [
        "Reagieren Sie auf die Nachricht und trösten Sie Mia.",
        "Schlagen Sie vor, zusammen zu lernen.",
        "Fragen Sie, wann sie Zeit hat.",
      ],
      modelAnswer: `Liebe Mia, das tut mir sehr leid! Mach dir keine Sorgen, beim nächsten Mal klappt es bestimmt. Ich kann dir gern beim Lernen helfen. Wann hast du diese Woche Zeit? Wir könnten uns am Donnerstag bei mir treffen. Liebe Grüße, Lea`,
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt:
        "Sie möchten einen Abendkurs an der Volkshochschule besuchen. Schreiben Sie eine E-Mail an das Sekretariat.",
      points: [
        "Nennen Sie den Kurs und Ihren Namen.",
        "Fragen Sie nach den Kurszeiten und dem Preis.",
        "Bitten Sie um Informationen zur Anmeldung.",
      ],
      modelAnswer: `Sehr geehrte Damen und Herren,
mein Name ist Daniel Schmidt und ich interessiere mich für den Abendkurs „Englisch für den Beruf“. Könnten Sie mir bitte mitteilen, an welchen Tagen der Kurs stattfindet und wie hoch die Kursgebühr ist? Gibt es vielleicht eine Ermäßigung für Berufstätige? Außerdem möchte ich gern wissen, wie und bis wann ich mich anmelden muss. Vielen Dank im Voraus für Ihre Hilfe.
Mit freundlichen Grüßen
Daniel Schmidt`,
      wordCount: "circa 60 Wörter",
    },
  },
  speaking: {
    wo1: {
      instruction:
        "Bauen Sie Ihre Vorstellung für den ersten Teil der Prüfung.",
      chunks: [
        "Ich",
        "heiße",
        "Sofia",
        "und",
        "arbeite",
        "als",
        "Krankenschwester",
        "in",
        "Berlin.",
      ],
      translation: "My name is Sofia and I work as a nurse in Berlin.",
      explain:
        "Ich heiße ... und arbeite als ... in ... verbindet Name, Beruf und Wohnort in einem Satz.",
    },
    choice: {
      instruction:
        "Sie sprechen über Lernen und Zukunft. Welche Antwort passt?",
      prompt:
        "Was sagen Sie, wenn Sie Ihre Meinung zu Online-Kursen äußern möchten?",
      options: [
        "Online-Kurse sind doof, alle sind schlecht.",
        "Ich finde Online-Kurse praktisch, weil ich flexibel lernen kann.",
        "Ich habe keine Ahnung, das ist mir egal.",
      ],
      correct: 1,
      explain:
        "The second sentence states a clear opinion and gives a reason with weil. The first is rude and too general, and the third avoids giving an opinion.",
    },
    match: {
      instruction: "Verbinden Sie die Redemittel mit ihrer Funktion.",
      pairs: [
        ["Könnten Sie mir bitte weitere Informationen schicken?", "Höfliche Bitte in einer E-Mail"],
        ["Ich möchte mich für den Kurs anmelden.", "Sich für einen Kurs anmelden"],
        ["Meiner Meinung nach lernt man online gut.", "Eine Meinung äußern"],
        ["Wie wäre es, wenn wir zusammen üben?", "Einen Vorschlag machen"],
      ],
    },
    wo2: {
      instruction:
        "Bauen Sie den Satz für die gemeinsame Planung einer Lernstunde.",
      chunks: [
        "Wollen",
        "wir",
        "morgen",
        "zusammen",
        "für",
        "die",
        "Prüfung",
        "lernen?",
      ],
      translation: "Shall we study together for the exam tomorrow?",
      explain:
        "Wollen wir ...? is a simple suggestion; the verb lernen stands at the end.",
    },
  },
  zusatz: {
    listen: {
      question: "Was sollen die Teilnehmer für den Kurs mitbringen?",
      text: "Guten Morgen! Für den Computerkurs heute Nachmittag brauchen Sie kein eigenes Gerät. Bringen Sie bitte nur Ihren Personalausweis und ein Heft mit.",
      options: [
        "Einen Personalausweis und ein Heft",
        "Einen eigenen Laptop",
        "Ein Lehrbuch und ein Wörterbuch",
      ],
      correct: 0,
      explain:
        "Participants only need their identity card and a notebook; no own device is required.",
    },
    read: {
      prompt:
        "Sie möchten im Sommer ein Praktikum in einem Büro machen und suchen einen kurzen Kurs zur Vorbereitung. Was passt?",
      options: [
        "Ein Wochenendkurs für Bürokommunikation",
        "Ein Kochkurs für Anfänger",
        "Ein Fotoworkshop im Stadtpark",
      ],
      correct: 0,
      explain:
        "Der Wochenendkurs für Bürokommunikation bereitet direkt auf die Arbeit im Büro vor.",
    },
    write: {
      prompt:
        "Sie möchten sich für ein Praktikum in einer Bäckerei bewerben. Schreiben Sie eine E-Mail an Frau Klein.",
      points: [
        "Stellen Sie sich vor und sagen Sie, warum Sie das Praktikum machen möchten.",
        "Nennen Sie Ihre Erfahrungen oder Stärken.",
        "Fragen Sie nach den Arbeitszeiten und bitten Sie um eine Antwort.",
      ],
      modelAnswer: `Sehr geehrte Frau Klein,
mein Name ist Laura Meyer und ich möchte mich für ein Praktikum in Ihrer Bäckerei bewerben. Ich backe gern und bin zuverlässig. Könnten Sie mir bitte sagen, wann das Praktikum beginnt und welche Arbeitszeiten es gibt? Ich freue mich auf Ihre Antwort.
Mit freundlichen Grüßen
Laura Meyer`,
      wordCount: "circa 50 Wörter",
    },
    wo: {
      instruction: "Bauen Sie den Satz über Ihre Zukunftspläne.",
      chunks: [
        "Nach",
        "der",
        "Schule",
        "möchte",
        "ich",
        "eine",
        "Ausbildung",
        "als",
        "Mechaniker",
        "machen.",
      ],
      translation:
        "After school I would like to do an apprenticeship as a mechanic.",
      explain:
        "After the time expression Nach der Schule, the conjugated verb möchte comes in second position.",
    },
    choice: {
      instruction:
        "Sie schreiben eine formelle E-Mail an eine Firma. Welche Anrede ist richtig?",
      prompt: "Welche Anrede passt?",
      options: [
        "Sehr geehrte Damen und Herren,",
        "Hallo Leute,",
        "Hi zusammen,",
      ],
      correct: 0,
      explain:
        "Sehr geehrte Damen und Herren is the standard formal greeting when you do not know the person's name.",
    },
    fill: {
      instruction: "Ergänzen Sie die fehlende Präposition.",
      sentence:
        "Ich möchte mich ___ einen Platz im Abendkurs bewerben.",
      answer: "um",
      hint: "Achten Sie auf die feste Präposition bei 'sich bewerben'.",
      translation:
        "I would like to apply for a place in the evening course.",
      explain:
        "The verb sich bewerben takes the preposition um plus accusative.",
    },
  },
});
