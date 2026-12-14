import { buildA2Paper } from "./paper-builder";

export const a2Exam07 = buildA2Paper({
  id: "goethe-a2-pruefung-07-freizeit",
  title: "A2 Prüfung 7: Freizeit und Kultur",
  summary:
    "Practice for the A2 exam with texts and tasks about leisure and culture: events, media, cinema, concerts, museums and hobbies.",
  texts: {
    textA: `Hallo Lena,
wie geht es dir? Am Samstag war ich mit meinem Bruder in der Stadt. Zuerst waren wir im Museum für Moderne Kunst. Die Ausstellung über Fotografie war sehr interessant, und der Eintritt hat nur acht Euro gekostet. Danach wollten wir eigentlich ins Kino gehen, aber der Film war leider ausverkauft. Deshalb haben wir spontan zwei Karten für ein Konzert im Stadtpark gekauft. Die Band spielte schöne Musik aus den Achtzigern, und das Wetter war zum Glück warm.
Am nächsten Wochenende gibt es im Kulturzentrum einen kostenlosen Filmabend. Um 19 Uhr läuft eine Komödie, danach sprechen die Schauspieler mit dem Publikum. Hast du Lust, mitzukommen? Ich hole dich um 18:30 Uhr mit dem Fahrrad ab. Sag mir bitte bis Freitag Bescheid, damit ich die Plätze reservieren kann.
Viele Grüße
Mira`,
    textB: `Immer mehr junge Menschen in Deutschland organisieren ihre Freizeit mit dem Handy. Eine kleine Umfrage in einer Berufsschule zeigt: Filme und Musik sind am beliebtesten, aber viele Jugendliche gehen auch gern zu Konzerten und in Museen.
Von den 120 Befragten schauen 85 jeden Abend Videos oder Serien auf dem Handy. Nur 30 gehen regelmäßig ins Kino, weil die Tickets oft teuer sind. Trotzdem mögen viele das Kino, denn dort trifft man Freunde und sieht einen Film auf einer großen Leinwand.
Bei Konzerten achten die Jugendlichen auf den Preis. Viele kaufen deshalb erst am Tag der Veranstaltung Karten oder besuchen kleine Konzerte in Clubs. Museen finden die meisten interessant, aber sie gehen nur selten hin. Einige wünschen sich mehr Ausstellungen über Musik und Mode.
Am beliebtesten sind jedoch Hobbys wie Fotografieren, Sport und Kochen. Diese Aktivitäten kosten wenig und man kann sie mit Freunden machen. Die Berufsschule plant jetzt einen Kulturtag mit Fotos und Musik.`,
    signs: [
      "Stadtmuseum: Montags geschlossen. Führungen nur samstags um 15 Uhr.",
      "Kino Filmkiste: Heute nur Karten an der Abendkasse, keine Reservierung online.",
      "Konzert im Garten: Einlass ab 18 Uhr, Beginn um 19:30 Uhr. Bei Regen im Saal.",
      "Stadtbibliothek: Medien zurückgeben bitte am Automaten. Neue Ausweise kosten 5 Euro.",
      "Fotogruppe sucht Mitglieder: Treffen jeden Donnerstag um 18 Uhr im Jugendhaus. Kamera kann ausgeliehen werden.",
    ],
  },
  listening: [
    {
      question: "Wo treffen sich die Freunde am Samstag?",
      text: "Wir wollten eigentlich ins Kino gehen, aber der neue Film ist leider ausverkauft. Deshalb treffen wir uns um sieben im Café am Marktplatz.",
      options: [
        "Im Museum am Bahnhof",
        "Im Kino in der Innenstadt",
        "Im Café am Marktplatz",
      ],
      correct: 2,
      explain:
        "The cinema is sold out, so they meet at the café on the market square at seven.",
    },
    {
      question: "Was macht Nina am Wochenende?",
      text: "Am Samstag besuche ich meine Eltern, aber am Sonntag habe ich Zeit. Dann gehe ich mit meiner Schwester in die neue Ausstellung im Stadtmuseum.",
      options: [
        "Sie besucht ihre Eltern und geht danach ins Museum.",
        "Sie fährt mit ihrer Schwester ans Meer.",
        "Sie arbeitet das ganze Wochenende.",
      ],
      correct: 0,
      explain:
        "Nina visits her parents on Saturday and goes to the museum with her sister on Sunday.",
    },
    {
      question: "Wie viel kosten die Karten für Studenten?",
      text: "Die Karten für das Konzert am Freitag kosten zwanzig Euro. Für Studenten gibt es einen Rabatt von fünf Euro.",
      options: [
        "Sie kosten 20 Euro.",
        "Sie kosten 15 Euro.",
        "Sie kosten 25 Euro.",
      ],
      correct: 1,
      explain:
        "Tickets cost 20 euros, and students get a 5 euro discount, so they pay 15 euros.",
    },
    {
      question: "Wann beginnt der Film?",
      text: "Der Film fängt um halb acht an. Bitte seid schon fünfzehn Minuten früher da, weil wir die Karten abholen müssen.",
      options: ["Um 20:15 Uhr", "Um 19:45 Uhr", "Um 19:30 Uhr"],
      correct: 2,
      explain:
        "halb acht means 19:30. They should arrive 15 minutes earlier to collect the tickets.",
    },
    {
      question: "Welches Hobby hat Lukas neu angefangen?",
      text: "Früher habe ich immer Fußball gespielt. Seit diesem Monat lerne ich Gitarre, weil ich in einer Band mitspielen möchte.",
      options: ["Gitarre spielen", "Fußball spielen", "Singen in einer Band"],
      correct: 0,
      explain:
        "Lukas says he has been learning guitar since this month because he wants to play in a band.",
    },
    {
      question: "Wo kann man die Bücher zurückgeben?",
      text: "Die Bibliothek ist heute nur bis 18 Uhr geöffnet. Die Bücher können Sie aber rund um die Uhr in den Kasten vor dem Eingang legen.",
      options: [
        "Nur am Empfang innerhalb der Öffnungszeiten",
        "Im Kasten vor dem Eingang",
        "In der Buchhandlung nebenan",
      ],
      correct: 1,
      explain:
        "Books can be returned around the clock in the box in front of the entrance, even though the library closes at 18:00.",
    },
    {
      question: "Warum kommt Petra später?",
      text: "Entschuldigung, ich komme etwa zwanzig Minuten zu spät. Die Straßenbahn fällt gerade aus, und ich muss den Bus nehmen.",
      options: [
        "Weil die Straßenbahn nicht fährt",
        "Weil sie verschlafen hat",
        "Weil sie erst noch einkaufen geht",
      ],
      correct: 0,
      explain:
        "Petra says the tram is not running, so she has to take the bus and will be about 20 minutes late.",
    },
    {
      question: "Was möchten die beiden am Abend machen?",
      text: "Wir könnten heute Abend zu Hause einen Krimi streamen. Ins Kino zu gehen ist mir zu teuer, und eine Komödie möchte ich nicht sehen.",
      options: [
        "Gemeinsam ins Kino gehen",
        "Eine Komödie im Theater sehen",
        "Einen Krimi zu Hause anschauen",
      ],
      correct: 2,
      explain:
        "They want to watch a thriller at home because going to the cinema is too expensive and they do not want a comedy.",
    },
    {
      question: "Welche Ausstellung ist am Sonntag kostenlos?",
      text: "Im Museum am Fluss kostet die Fotoausstellung normalerweise sechs Euro. Am Sonntag ist der Eintritt aber frei, weil die Stadt ein Fest feiert.",
      options: [
        "Die Ausstellung im Kulturzentrum",
        "Die Fotoausstellung im Museum am Fluss",
        "Alle Ausstellungen an jedem Tag",
      ],
      correct: 1,
      explain:
        "The photo exhibition at the museum by the river is free on Sunday because the city is celebrating a festival.",
    },
    {
      question: "Wann muss man sich für den Malkurs anmelden?",
      text: "Der Malkurs beginnt am fünften April. Wer mitmachen möchte, soll sich bis zum ersten April im Kulturhaus anmelden.",
      options: [
        "Bis zum 5. April",
        "Erst am ersten Kurstag",
        "Bis zum 1. April",
      ],
      correct: 2,
      explain:
        "The course starts on 5 April, and registration closes on 1 April.",
    },
    {
      question: "Was braucht man für den Fotoworkshop?",
      text: "Für den Fotoworkshop am Samstag bringen Sie bitte Ihre eigene Kamera mit. Ein Stativ können Sie bei uns ausleihen.",
      options: ["Ein eigenes Stativ", "Eine eigene Kamera", "Ein neues Handy"],
      correct: 1,
      explain:
        "Participants bring their own camera; a tripod can be borrowed.",
    },
    {
      question: "Wo ist der Eingang zum Konzert?",
      text: "Das Konzert findet im großen Saal statt. Der Haupteingang ist heute geschlossen, bitte gehen Sie durch den Hof zum Seiteneingang.",
      options: [
        "Durch den Hof zum Seiteneingang",
        "Am Haupteingang vorne",
        "Durch das Café im Erdgeschoss",
      ],
      correct: 0,
      explain:
        "The main entrance is closed today, so visitors should use the side entrance through the courtyard.",
    },
    {
      question: "Was sagt der Mann über das Museum?",
      text: "Das Museum ist wirklich schön, aber am Wochenende sind immer viele Touristen da. Ich gehe lieber dienstags hin, dann ist es ruhig.",
      options: [
        "Am Wochenende ist es am ruhigsten.",
        "Das Museum ist nur dienstags geöffnet.",
        "Unter der Woche ist es ruhiger.",
      ],
      correct: 2,
      explain:
        "The man prefers Tuesdays because the museum is quieter during the week than on weekends.",
    },
    {
      question: "Wie möchte Anna das Geld von ihrem Freund haben?",
      text: "Ich habe die Karten schon online bestellt. Gib mir bitte dein Geld in bar, wenn wir uns vor dem Kino treffen, denn mein Handy hat heute keinen Akku.",
      options: [
        "Per Überweisung",
        "In bar vor dem Kino",
        "Mit Karte im Café",
      ],
      correct: 1,
      explain:
        "Anna asks for cash in person in front of the cinema because her phone battery is dead.",
    },
    {
      question: "Was machen die Schüler beim Kulturtag?",
      text: "Am Freitag ist unser Kulturtag in der Schule. Zuerst zeigen wir unsere Fotos, danach spielen drei Gruppen Musik in der Aula.",
      options: [
        "Sie zeigen Fotos und spielen Musik.",
        "Sie besuchen ein Museum und sehen einen Film.",
        "Sie verkaufen Karten für ein Konzert.",
      ],
      correct: 0,
      explain:
        "On Culture Day the students first show photos and then three groups play music in the assembly hall.",
    },
  ],
  reading: [
    {
      prompt: "Mira war am Samstag mit ihrem Bruder im Museum.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "Mira says she went to the museum with her brother on Saturday.",
    },
    {
      prompt: "Wie viel hat der Eintritt ins Museum gekostet?",
      options: ["Zehn Euro", "Acht Euro", "Nichts"],
      correct: 1,
      explain: "The text says the entrance cost only eight euros.",
    },
    {
      prompt: "Warum sind Mira und ihr Bruder nicht ins Kino gegangen?",
      options: [
        "Das Kino hatte geschlossen.",
        "Sie hatten keine Zeit.",
        "Der Film war ausverkauft.",
      ],
      correct: 2,
      explain: "The film was sold out, so they bought concert tickets instead.",
    },
    {
      prompt: "Wann beginnt der Filmabend im Kulturzentrum?",
      options: ["Um 19 Uhr", "Um 18:30 Uhr", "Um 20 Uhr"],
      correct: 0,
      explain: "The film evening starts at 19:00; Mira picks Lena up at 18:30.",
    },
    {
      prompt: "Lena soll Mira bis Samstag Bescheid geben.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain:
        "Mira asks Lena to reply by Friday so she can reserve the seats.",
    },
    {
      prompt: "Was zeigt die Umfrage über Filme und Musik?",
      options: [
        "Nur Jungen interessieren sich dafür.",
        "Sie sind die beliebtesten Freizeitaktivitäten.",
        "Sie werden von den Jugendlichen kaum genutzt.",
      ],
      correct: 1,
      explain:
        "The survey says films and music are the most popular leisure activities.",
    },
    {
      prompt: "85 Jugendliche gehen regelmäßig ins Kino.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain:
        "85 respondents watch videos or series every evening; only 30 go to the cinema regularly.",
    },
    {
      prompt: "Warum gehen viele Jugendliche gern ins Kino?",
      options: [
        "Weil die Karten immer sehr billig sind.",
        "Weil es dort keine Werbung gibt.",
        "Weil man dort Freunde trifft und einen Film auf großer Leinwand sieht.",
      ],
      correct: 2,
      explain:
        "Many like the cinema because they meet friends there and see a film on a big screen.",
    },
    {
      prompt: "Was machen viele Jugendliche wegen der hohen Konzertpreise?",
      options: [
        "Sie kaufen Karten erst am Tag der Veranstaltung oder gehen in kleine Clubs.",
        "Sie gehen gar nicht mehr zu Konzerten.",
        "Sie bitten immer ihre Eltern um Geld.",
      ],
      correct: 0,
      explain:
        "Many buy tickets only on the day of the event or go to small concerts in clubs.",
    },
    {
      prompt: "Welche Aktivitäten kosten wenig?",
      options: [
        "Kino und Konzerte",
        "Reisen und Shoppen",
        "Fotografieren, Sport und Kochen",
      ],
      correct: 2,
      explain:
        "The text says hobbies like photography, sport and cooking cost little and can be done with friends.",
    },
    {
      prompt: "Am Montag kann man das Stadtmuseum nicht besuchen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The sign says the city museum is closed on Mondays.",
    },
    {
      prompt: "Für den Film heute kann man Karten im Internet reservieren.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain:
        "The cinema notice says there are only tickets at the box office today and no online reservations.",
    },
    {
      prompt: "Wo findet das Konzert bei Regen statt?",
      options: ["Im Garten", "Im Saal", "Im Museum"],
      correct: 1,
      explain: "The sign says the concert moves to the hall if it rains.",
    },
    {
      prompt: "Einen neuen Bibliotheksausweis bekommt man für fünf Euro.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The library notice says new cards cost 5 euros.",
    },
    {
      prompt: "Für die Fotogruppe braucht man eine eigene Kamera.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain:
        "The notice says a camera can be borrowed, so members do not need their own.",
    },
  ],
  writing: {
    sms: {
      prompt:
        "Ihre Freundin Lena hat Sie für Samstag ins Kino eingeladen. Sie können leider nicht kommen. Schreiben Sie ihr eine SMS.",
      points: [
        "Entschuldigen Sie sich und sagen Sie, dass Sie nicht kommen können.",
        "Nennen Sie einen Grund für Ihre Absage.",
        "Machen Sie einen neuen Vorschlag für nächste Woche.",
      ],
      modelAnswer: `Hallo Lena, tut mir leid, aber am Samstag kann ich nicht ins Kino kommen. Meine Schwester hat Geburtstag und wir feiern bei meinen Eltern. Hast du am Mittwoch Zeit? Dann könnten wir den Film zusammen sehen. Liebe Grüße, Mia`,
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt:
        "Sie möchten an einem Fotokurs im Kulturzentrum teilnehmen. Schreiben Sie eine E-Mail an das Kulturzentrum.",
      points: [
        "Stellen Sie sich vor und nennen Sie den Kurs, an dem Sie teilnehmen möchten.",
        "Fragen Sie nach Termin, Preis und freien Plätzen.",
        "Bitten Sie um eine schriftliche Bestätigung.",
      ],
      modelAnswer: `Sehr geehrte Damen und Herren,
mein Name ist Anna Weber und ich interessiere mich für den Fotokurs am Samstag. Leider finde ich den genauen Termin und den Preis nicht auf Ihrer Internetseite. Könnten Sie mir bitte schreiben, ob noch Plätze frei sind und wie viel der Kurs kostet? Außerdem möchte ich wissen, ob ich eine eigene Kamera mitbringen muss. Bitte senden Sie mir eine schriftliche Bestätigung meiner Anmeldung.
Mit freundlichen Grüßen
Anna Weber`,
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
        "Thomas",
        "und",
        "arbeite",
        "als",
        "Lehrer",
        "in",
        "Köln.",
      ],
      translation: "My name is Thomas and I work as a teacher in Cologne.",
      explain:
        "Ich heiße ... und arbeite als ... in ... verbindet Name, Beruf und Wohnort in einem Satz.",
    },
    choice: {
      instruction:
        "Sie möchten im Gespräch Ihre Meinung zu einem Kinobesuch sagen. Welche Antwort passt?",
      prompt:
        "Was sagen Sie höflich, wenn Sie anderer Meinung sind?",
      options: [
        "Ich sehe das anders. Ich finde ein Museum interessanter.",
        "Du hast unrecht, das ist falsch.",
        "Das interessiert mich nicht.",
      ],
      correct: 0,
      explain:
        "The first sentence states a different opinion politely and gives a reason. The second is rude, and the third ends the conversation.",
    },
    match: {
      instruction: "Verbinden Sie die Redemittel mit ihrer Funktion.",
      pairs: [
        ["Wie wäre es mit einem Museumsbesuch?", "Vorschlag für eine Aktivität machen"],
        ["Meiner Meinung nach sind Konzerte zu teuer.", "Die eigene Meinung sagen"],
        ["Könnten Sie das bitte wiederholen?", "Um Wiederholung bitten"],
        ["Das klingt gut, ich bin einverstanden.", "Zustimmung ausdrücken"],
      ],
    },
    wo2: {
      instruction:
        "Bauen Sie den Satz für die gemeinsame Planung eines Kinobesuchs.",
      chunks: [
        "Wollen",
        "wir",
        "am",
        "Samstag",
        "zusammen",
        "ins",
        "Kino",
        "gehen?",
      ],
      translation: "Do you want to go to the cinema together on Saturday?",
      explain:
        "Wollen wir ...? is a simple suggestion; the verb gehen stands at the end.",
    },
  },
  zusatz: {
    listen: {
      question: "Was müssen die Besucher vor dem Konzert beachten?",
      text: "Liebe Besucher, das Konzert im Saal beginnt in zehn Minuten. Bitte schalten Sie Ihre Handys aus und nehmen Sie Ihre Plätze ein.",
      options: [
        "Die Handys ausschalten und Platz nehmen",
        "Die Karten an der Kasse abholen",
        "Im Foyer auf die Band warten",
      ],
      correct: 0,
      explain:
        "The announcement asks visitors to switch off their phones and take their seats ten minutes before the concert starts.",
    },
    read: {
      prompt:
        "Sie möchten am Sonntag mit Ihrer Freundin etwas machen, aber Sie haben nur zehn Euro. Was passt?",
      options: [
        "Der kostenlose Filmabend im Kulturzentrum",
        "Das Konzert im Stadtpark für 18 Euro",
        "Der Fotoworkshop für 25 Euro",
      ],
      correct: 0,
      explain:
        "Der Filmabend ist kostenlos und passt deshalb zu Ihrem Budget.",
    },
    write: {
      prompt:
        "Ihre Freundin Paula hat Geburtstag und möchte mit Ihnen ein Konzert besuchen. Schreiben Sie ihr eine E-Mail.",
      points: [
        "Gratulieren Sie Paula zum Geburtstag.",
        "Sagen Sie, ob Sie mitkommen möchten und warum.",
        "Schlagen Sie vor, wo und wann Sie sich treffen.",
      ],
      modelAnswer: `Liebe Paula,
herzlichen Glückwunsch zum Geburtstag! Ich komme gern mit zu dem Konzert, weil ich die Band sehr mag. Wollen wir uns um 18 Uhr am Eingang treffen? Ich freue mich auf dich!
Viele Grüße
Nina`,
      wordCount: "circa 40 Wörter",
    },
    wo: {
      instruction: "Bauen Sie den Satz über Ihren Museumsbesuch.",
      chunks: [
        "Ich",
        "finde,",
        "dass",
        "die",
        "Ausstellung",
        "sehr",
        "interessant",
        "war.",
      ],
      translation: "I think that the exhibition was very interesting.",
      explain:
        "In einem dass-Satz steht das konjugierte Verb am Ende.",
    },
    choice: {
      instruction:
        "Sie möchten mit einer Freundin ins Kino gehen. Welcher Satz ist ein höflicher Vorschlag?",
      prompt: "Welche Aussage passt?",
      options: [
        "Wollen wir am Freitag ins Kino gehen?",
        "Ich will ins Kino, du kommst mit.",
        "Kino ist langweilig, wir gehen nicht.",
      ],
      correct: 0,
      explain:
        "Wollen wir ...? is a friendly suggestion that invites the other person to decide together.",
    },
    fill: {
      instruction:
        "Ergänzen Sie die fehlende Präposition.",
      sentence:
        "Ich interessiere mich sehr ___ moderne Kunst und gehe oft ins Museum.",
      answer: "für",
      hint: "Achten Sie auf die feste Präposition bei 'sich interessieren'.",
      translation:
        "I am very interested in modern art and often go to the museum.",
      explain:
        "The verb sich interessieren always takes the preposition für plus accusative.",
    },
  },
});
