import { buildA2Paper } from "./paper-builder";

export const a2Exam10 = buildA2Paper({
  id: "goethe-a2-pruefung-10-feste",
  title: "A2 Prüfung 10: Feste und Feiern",
  summary:
    "Practice for the A2 exam with texts, listening tasks and writing prompts about invitations, celebrations, gifts, holidays and traditions.",
  texts: {
    textA:
      "Liebe Julia,\nnächsten Samstag werde ich 30 Jahre alt und ich möchte eine kleine Party im Garten machen. Die Feier beginnt um 18 Uhr. Meine Schwester kocht eine große Paella mit Gemüse und Reis, und mein Bruder bringt Getränke und Brot mit. Du musst nichts mitbringen, nur gute Laune! Bei schönem Wetter machen wir Spiele im Garten. Wenn es regnet, feiern wir in der Wohnung.\nMeine Eltern kommen auch. Sie bringen meinen Lieblingskuchen mit. Nach dem Essen mache ich Fotos von allen Gästen. Danach singen wir und tanzen bis spät in die Nacht. Ich freue mich sehr, wenn du kommst. Bitte schreib mir bis Donnerstag, ob du Zeit hast. Sag auch deinem Freund Tom Bescheid, er ist natürlich auch eingeladen.\nLiebe Grüße\nMarkus",
    textB:
      "Sommerfest im Viertel\nAm ersten Wochenende im Juli feiern wir wieder unser Sommerfest auf dem Marktplatz. Von 14 bis 22 Uhr gibt es Musik, Spiele für Kinder und Essen aus verschiedenen Ländern. Unsere Nachbarn aus Italien machen Pizza, und eine Familie aus der Türkei backt frisches Brot. Der Eintritt ist frei, Getränke kosten aber zwei Euro.\nUm 16 Uhr beginnt ein Umzug durch die Straßen. Alle Kinder basteln vorher bunte Laternen. Wer mitmachen möchte, kommt am Freitag um 17 Uhr in den Gemeindesaal.\nWir suchen noch Helfer: Bitte bringen Sie einen Kuchen mit oder helfen Sie beim Aufräumen. Spenden für das Tierheim sind willkommen. Bei Regen findet das Fest in der Schule statt. Das Programm hängt im Schaufenster der Bäckerei.",
    signs: [
      "Bitte keine Glasflaschen auf den Festplatz bringen!",
      "Anmeldung für den Kuchenwettbewerb bis Freitag an der Information.",
      "Feuerwerk um 22 Uhr. Bitte halten Sie Abstand zum Wasser!",
      "Geschenke für das Geburtstagskind bitte im Foyer abgeben.",
      "Ab 22 Uhr keine laute Musik mehr! Bitte Rücksicht auf die Nachbarn.",
    ],
  },
  listening: [
    {
      question: "Was soll Tina zur Geburtstagsfeier mitbringen?",
      text: "Hallo Tina, hier ist Oma. Am Sonntag feiern wir meinen Geburtstag und essen um 13 Uhr zu Mittag. Kannst du eine Torte mitbringen?",
      options: ["Getränke.", "Blumen.", "Eine Torte."],
      correct: 2,
      explain:
        "Oma fragt Tina ausdrücklich, ob sie eine Torte mitbringen kann. Das Mittagessen ist um 13 Uhr.",
    },
    {
      question: "Wie viel kosten die zwei Konzertkarten?",
      text: "Guten Tag, ich möchte zwei Karten für das Konzert am Freitag kaufen. Das macht zusammen 30 Euro.",
      options: ["15 Euro.", "30 Euro.", "50 Euro."],
      correct: 1,
      explain:
        "Die zwei Karten kosten zusammen 30 Euro. 15 Euro wäre nur der Preis für eine Karte.",
    },
    {
      question: "Welche Straße ist am Samstag gesperrt?",
      text: "Und hier ist der Verkehr: Am Samstag ist die Hauptstraße wegen eines Festes gesperrt. Bitte fahren Sie über die Bahnhofstraße.",
      options: ["Die Bahnhofstraße.", "Die Hauptstraße.", "Die Gartenstraße."],
      correct: 1,
      explain:
        "Die Hauptstraße ist am Samstag gesperrt. Die Bahnhofstraße ist die empfohlene Umleitung.",
    },
    {
      question: "Was dürfen sie Anna nicht verraten?",
      text: "Hi, ich bin's, Lukas. Wir machen am Freitag eine Überraschungsparty für Anna. Sie darf nichts wissen, komm bitte um 19 Uhr zu mir!",
      options: [
        "Dass Lukas am Freitag Geburtstag hat.",
        "Dass es eine Überraschungsparty gibt.",
        "Dass Anna um 19 Uhr kommen soll.",
      ],
      correct: 1,
      explain:
        "Anna weiß nichts von der Party. Deshalb darf sie nicht erfahren, dass es eine Überraschungsparty gibt.",
    },
    {
      question: "Für welche Uhrzeit bekommt die Gruppe einen Tisch?",
      text: "Guten Abend, wir möchten für Samstag einen Tisch für sechs Personen reservieren. Um 19 Uhr ist noch frei, um 20 Uhr leider nicht mehr.",
      options: ["Um 19 Uhr.", "Um 20 Uhr.", "Um 18 Uhr."],
      correct: 0,
      explain:
        "Um 19 Uhr ist noch ein Tisch frei. Um 20 Uhr ist das Restaurant leider ausgebucht.",
    },
    {
      question: "Wann öffnet die Bäckerei nach dem Feiertag wieder?",
      text: "Achtung, liebe Kunden: Am Montag ist Feiertag, deshalb bleibt unsere Bäckerei geschlossen. Am Dienstag öffnen wir wie immer um 7 Uhr.",
      options: [
        "Am Montag um 7 Uhr.",
        "Am Dienstag um 9 Uhr.",
        "Am Dienstag um 7 Uhr.",
      ],
      correct: 2,
      explain:
        "Am Montag ist die Bäckerei wegen des Feiertags geschlossen. Am Dienstag öffnet sie wie immer um 7 Uhr.",
    },
    {
      question: "Was ist ein gutes Geschenk für Papa?",
      text: "Was schenken wir Papa zum Geburtstag? Er liest gern, deshalb wäre ein neues Buch gut. Über die Krawatte von letztem Jahr hat er sich nicht gefreut.",
      options: ["Ein neues Buch.", "Eine Krawatte.", "Ein Fahrrad."],
      correct: 0,
      explain:
        "Papa liest gern, deshalb ist ein neues Buch ein gutes Geschenk. Über die Krawatte hat er sich nicht gefreut.",
    },
    {
      question: "Wie wird das Wetter am Wochenende?",
      text: "Für das Wochenende gibt es viel Sonne und warmes Wetter. Perfekt für das Straßenfest am Sonntag.",
      options: [
        "Regnerisch und kalt.",
        "Windig und nass.",
        "Sonnig und warm.",
      ],
      correct: 2,
      explain:
        "Die Wettervorhersage meldet viel Sonne und warmes Wetter, ideal für das Straßenfest.",
    },
    {
      question: "Warum fällt die Party am Samstag aus?",
      text: "Hallo Sarah, hier ist Jana. Leider muss ich unsere Party am Samstag absagen, weil ich krank bin. Wir feiern nächste Woche.",
      options: [
        "Jana ist krank.",
        "Sarah hat keine Zeit.",
        "Das Wetter ist schlecht.",
      ],
      correct: 0,
      explain:
        "Jana sagt, dass sie krank ist. Deshalb sagt sie die Party ab und verschiebt die Feier auf nächste Woche.",
    },
    {
      question: "Was müssen die Fahrgäste am Hauptbahnhof machen?",
      text: "Liebe Fahrgäste, wegen des Umzugs fährt die Straßenbahnlinie 4 heute nur bis zum Hauptbahnhof. Von dort können Sie den Bus nehmen.",
      options: [
        "Sie können weiter mit der Linie 4 fahren.",
        "Sie müssen in den Bus umsteigen.",
        "Sie müssen ein Taxi nehmen.",
      ],
      correct: 1,
      explain:
        "Die Linie 4 endet heute am Hauptbahnhof. Dort können die Fahrgäste in den Bus umsteigen.",
    },
    {
      question: "Was backt der Sprecher für das Fest?",
      text: "Für das Essen beim Fest bringt jeder etwas mit: Maria macht einen Salat, ich backe Brot, und wer möchte, kann einen Kuchen mitbringen.",
      options: ["Einen Kuchen.", "Einen Salat.", "Brot."],
      correct: 2,
      explain:
        "Der Sprecher sagt: ich backe Brot. Maria macht einen Salat, und Kuchen ist nur eine Möglichkeit für andere Gäste.",
    },
    {
      question: "Was braucht die Kundin für den Umtausch der Vase?",
      text: "Guten Tag, ich habe diese Vase als Geschenk gekauft. Kann ich sie umtauschen, wenn sie meiner Mutter nicht gefällt? Ja, mit dem Kassenzettel geht das innerhalb von 14 Tagen.",
      options: [
        "Ein Foto.",
        "Den Kassenzettel.",
        "Eine Geburtstagskarte.",
      ],
      correct: 1,
      explain:
        "Die Vase kann man innerhalb von 14 Tagen umtauschen, aber nur mit dem Kassenzettel.",
    },
    {
      question: "Bis wann sollen die Eltern die Anmeldung zurückgeben?",
      text: "Hallo Eltern, wir laden alle Kinder der Klasse 2b zu unserem Schulfest am Freitag ein. Bitte geben Sie bis Mittwoch die Anmeldung zurück.",
      options: ["Bis Freitag.", "Bis Montag.", "Bis Mittwoch."],
      correct: 2,
      explain:
        "Das Schulfest ist am Freitag, aber die Anmeldung muss schon bis Mittwoch zurückgegeben werden.",
    },
    {
      question:
        "Was machen viele Menschen in Deutschland um Mitternacht an Silvester?",
      text: "In Deutschland feiern viele Menschen Silvester mit Freunden. Um Mitternacht wünschen sie sich 'Gutes neues Jahr' und sehen sich das Feuerwerk an.",
      options: [
        "Sie gehen früh schlafen.",
        "Sie sehen sich ein Feuerwerk an.",
        "Sie fahren in den Urlaub.",
      ],
      correct: 1,
      explain:
        "Um Mitternacht wünschen sie sich ein gutes neues Jahr und sehen sich das Feuerwerk an.",
    },
    {
      question: "Wo soll die Person nach der verlorenen Tasche fragen?",
      text: "Entschuldigung, haben Sie eine schwarze Tasche gefunden? Ich habe sie beim Fest verloren. Schauen Sie bitte beim Fundbüro vorbei, es ist gleich neben dem Eingang.",
      options: [
        "Im Café am Marktplatz.",
        "In der Bäckerei.",
        "Beim Fundbüro neben dem Eingang.",
      ],
      correct: 2,
      explain:
        "Die Person soll beim Fundbüro fragen. Das Fundbüro liegt gleich neben dem Eingang.",
    },
  ],
  reading: [
    {
      prompt:
        "Markus feiert seinen 30. Geburtstag mit einer kleinen Party.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain:
        "Markus schreibt, dass er nächsten Samstag 30 Jahre alt wird und eine kleine Party im Garten machen möchte.",
    },
    {
      prompt: "Was kocht die Schwester von Markus?",
      options: [
        "Einen Kuchen.",
        "Eine Paella mit Gemüse und Reis.",
        "Nur Brot.",
      ],
      correct: 1,
      explain:
        "Im Text steht: Meine Schwester kocht eine große Paella mit Gemüse und Reis.",
    },
    {
      prompt: "Was müssen die Gäste mitbringen?",
      options: [
        "Getränke und Brot.",
        "Einen Kuchen.",
        "Nur gute Laune.",
      ],
      correct: 2,
      explain:
        "Markus schreibt: Du musst nichts mitbringen, nur gute Laune! Getränke und Brot bringt sein Bruder mit.",
    },
    {
      prompt: "Bis wann soll Julia Markus antworten?",
      options: ["Bis Donnerstag.", "Bis Samstag.", "Bis Sonntag."],
      correct: 0,
      explain:
        "Markus bittet Julia, ihm bis Donnerstag zu schreiben, ob sie Zeit hat.",
    },
    {
      prompt: "Wo feiern Markus und seine Gäste, wenn es regnet?",
      options: [
        "Im Garten.",
        "In der Wohnung.",
        "In einem Restaurant.",
      ],
      correct: 1,
      explain:
        "Im Text steht: Wenn es regnet, feiern wir in der Wohnung.",
    },
    {
      prompt: "Wann beginnt das Sommerfest auf dem Marktplatz?",
      options: ["Um 12 Uhr.", "Um 16 Uhr.", "Um 14 Uhr."],
      correct: 2,
      explain:
        "Das Fest läuft von 14 bis 22 Uhr. Um 16 Uhr beginnt nur der Umzug durch die Straßen.",
    },
    {
      prompt: "Was machen die Nachbarn aus Italien auf dem Fest?",
      options: [
        "Sie machen Pizza.",
        "Sie backen Brot.",
        "Sie basteln Laternen.",
      ],
      correct: 0,
      explain:
        "Die Nachbarn aus Italien machen Pizza. Das Brot backt eine Familie aus der Türkei.",
    },
    {
      prompt: "Was müssen die Kinder vor dem Umzug machen?",
      options: [
        "Sie backen Brot.",
        "Sie basteln bunte Laternen.",
        "Sie singen ein Lied.",
      ],
      correct: 1,
      explain:
        "Im Text steht: Alle Kinder basteln vorher bunte Laternen.",
    },
    {
      prompt: "Wo findet das Fest bei Regen statt?",
      options: [
        "Im Gemeindesaal.",
        "In der Bäckerei.",
        "In der Schule.",
      ],
      correct: 2,
      explain:
        "Bei Regen findet das Fest in der Schule statt. Im Gemeindesaal treffen sich nur die Helfer am Freitag.",
    },
    {
      prompt: "Wofür sind Spenden willkommen?",
      options: [
        "Für das Tierheim.",
        "Für die Schule.",
        "Für den Marktplatz.",
      ],
      correct: 0,
      explain: "Im Text steht: Spenden für das Tierheim sind willkommen.",
    },
    {
      prompt: "Was darf man auf den Festplatz nicht mitbringen?",
      options: ["Glasflaschen.", "Kuchen.", "Laternen."],
      correct: 0,
      explain:
        "Der Hinweis verbietet Glasflaschen auf dem Festplatz: Bitte keine Glasflaschen auf den Festplatz bringen!",
    },
    {
      prompt:
        "Bis wann kann man sich für den Kuchenwettbewerb anmelden?",
      options: ["Bis Mittwoch.", "Bis Freitag.", "Bis Samstag."],
      correct: 1,
      explain:
        "Laut Hinweis ist die Anmeldung für den Kuchenwettbewerb bis Freitag an der Information möglich.",
    },
    {
      prompt: "Worauf sollen die Besucher beim Feuerwerk achten?",
      options: [
        "Sie sollen im Foyer warten.",
        "Sie sollen Fotos machen.",
        "Sie sollen Abstand zum Wasser halten.",
      ],
      correct: 2,
      explain:
        "Der Hinweis zum Feuerwerk bittet die Besucher, Abstand zum Wasser zu halten.",
    },
    {
      prompt: "Wo kann man Geschenke für das Geburtstagskind abgeben?",
      options: ["Im Foyer.", "An der Information.", "Am Wasser."],
      correct: 0,
      explain:
        "Der Hinweis sagt: Geschenke für das Geburtstagskind bitte im Foyer abgeben.",
    },
    {
      prompt: "Was gilt ab 22 Uhr auf dem Fest?",
      options: [
        "Man darf nur leise Musik machen.",
        "Es soll keine laute Musik mehr geben.",
        "Man muss den Festplatz sofort verlassen.",
      ],
      correct: 1,
      explain:
        "Der Hinweis bittet um Rücksicht auf die Nachbarn und verbietet laute Musik ab 22 Uhr. Leise Musik ist erlaubt, aber keine laute.",
    },
  ],
  writing: {
    sms: {
      prompt:
        "Ihre Freundin Anna hat Geburtstag und lädt Sie zu einer Party ein. Schreiben Sie ihr eine SMS.",
      points: [
        "Bedanken Sie sich für die Einladung.",
        "Sagen Sie, ob Sie kommen können.",
        "Fragen Sie, was Sie mitbringen sollen.",
      ],
      modelAnswer:
        "Liebe Anna, vielen Dank für die Einladung zu deiner Geburtstagsfeier! Ich komme sehr gern am Samstag und freue mich schon auf dich. Soll ich einen Salat oder einen Kuchen mitbringen? Sag mir einfach Bescheid. Bis bald, Lisa",
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt:
        "Sie möchten für das Sommerfest in Ihrem Viertel helfen. Schreiben Sie einen Brief an das Organisationsteam.",
      points: [
        "Nennen Sie, wie Sie helfen möchten.",
        "Fragen Sie nach der Uhrzeit und dem Treffpunkt.",
        "Bieten Sie an, einen Kuchen mitzubringen.",
      ],
      modelAnswer:
        "Sehr geehrte Damen und Herren,\nvielen Dank für die Einladung zum Sommerfest. Ich möchte gern als Helfer mitmachen. Ich kann beim Aufbau am Freitag ab 16 Uhr helfen oder am Samstag Getränke verkaufen.\nKönnten Sie mir bitte mitteilen, wann genau ich kommen soll und wo wir uns treffen? Außerdem backe ich gern einen Apfelkuchen für das Buffet.\nMit freundlichen Grüßen\nThomas Weber",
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
        "Elena",
        "und",
        "feiere",
        "gern",
        "Feste",
        "mit meiner Familie.",
      ],
      translation:
        "My name is Elena and I like celebrating festivals with my family.",
      explain:
        "In the main clause the verb comes in second position: Ich heiße Elena. In the second clause the subject ich is left out after und: und feiere gern Feste mit meiner Familie.",
    },
    choice: {
      instruction:
        "Wählen Sie die Antwort, die Ihre Meinung höflich ausdrückt.",
      prompt:
        "Ihr Partner fragt: 'Findest du, dass Kinder zu jedem Geburtstag ein teures Geschenk brauchen?' Wie antworten Sie freundlich und sagen Ihre Meinung?",
      options: [
        "Das Wetter am Wochenende soll sonnig werden.",
        "Meiner Meinung nach sind teure Geschenke nicht wichtig. Gemeinsame Zeit ist schöner.",
        "Das ist mir egal, ich schenke nie etwas.",
      ],
      correct: 1,
      explain:
        "The second answer stays on topic and gives a polite opinion with Meiner Meinung nach. The first answer changes the topic, and the third sounds unfriendly and does not explain an opinion.",
    },
    match: {
      instruction: "Ordnen Sie die Redemittel ihrer Bedeutung zu.",
      pairs: [
        ["Wie wäre es, wenn wir eine Party machen?", "How about we have a party?"],
        ["Ich lade dich herzlich ein.", "I cordially invite you."],
        ["Bring bitte einen Kuchen mit.", "Please bring a cake."],
        [
          "Kannst du mir bitte beim Aufräumen helfen?",
          "Can you please help me clean up?",
        ],
      ],
    },
    wo2: {
      instruction:
        "Ordnen Sie die Satzteile zu einem Vorschlag für eine gemeinsame Feier.",
      chunks: [
        "Sollen",
        "wir",
        "am Samstag",
        "ab 15 Uhr",
        "im Park",
        "ein Picknick",
        "machen?",
      ],
      translation:
        "Shall we have a picnic in the park on Saturday from 3 pm?",
      explain:
        "With Sollen wir ...? you make a suggestion. The verb sollen is in second position, and the infinitive machen goes at the end.",
    },
  },
  zusatz: {
    listen: {
      question: "Was machen sie am Sonntag?",
      text: "Hallo Jonas, hier ist Opa mit einer neuen Nummer. Kannst du mich am Sonntag zum Mittagessen anrufen? Wir grillen im Garten.",
      options: [
        "Sie gehen im Garten spazieren.",
        "Sie grillen im Garten.",
        "Sie essen im Restaurant.",
      ],
      correct: 1,
      explain:
        "Opa sagt, dass sie am Sonntag im Garten grillen. Er möchte, dass Jonas ihn zum Mittagessen anruft.",
    },
    read: {
      prompt:
        "Im Geschenkeladen steht: 'Geschenke können Sie innerhalb von 14 Tagen mit dem Kassenzettel umtauschen. Ohne Kassenzettel ist kein Umtausch möglich.' Was braucht man für einen Umtausch?",
      options: [
        "Den Kassenzettel.",
        "Eine Geburtstagskarte.",
        "Einen Ausweis.",
      ],
      correct: 0,
      explain:
        "Der Hinweis sagt, dass man Geschenke nur mit dem Kassenzettel umtauschen kann. Ohne Kassenzettel ist kein Umtausch möglich.",
    },
    write: {
      prompt:
        "Ihre Freundin heiratet und Sie können nicht zur Hochzeit kommen. Schreiben Sie eine SMS.",
      points: [
        "Sagen Sie, dass Sie leider nicht kommen können.",
        "Nennen Sie den Grund.",
        "Wünschen Sie Ihrer Freundin alles Gute.",
      ],
      modelAnswer:
        "Liebe Marie, es tut mir sehr leid, aber ich kann am Samstag nicht zu deiner Hochzeit kommen, weil ich krank bin. Ich denke an dich und wünsche euch beiden alles Gute! Liebe Grüße, Anna",
    },
    wo: {
      instruction: "Ordnen Sie die Satzteile zu einem vollständigen Satz.",
      chunks: [
        "Wir",
        "schenken",
        "meiner Mutter",
        "zum Geburtstag",
        "eine Kaffeemaschine.",
      ],
      translation:
        "We are giving my mother a coffee machine for her birthday.",
      explain:
        "The verb schenken takes two objects: meiner Mutter is dative (the person receiving), and eine Kaffeemaschine is accusative (the gift).",
    },
    choice: {
      instruction: "Wählen Sie den passenden Gruß.",
      prompt:
        "Sie schreiben eine formelle Einladung an die Schulleitung. Welcher Gruß passt?",
      options: [
        "Bis bald, Leute!",
        "Mit freundlichen Grüßen",
        "Liebe Grüße, dein Team",
      ],
      correct: 1,
      explain:
        "Mit freundlichen Grüßen is the standard formal closing. The other two are informal and therefore not suitable for the school leadership.",
    },
    fill: {
      instruction: "Ergänzen Sie das fehlende Wort.",
      sentence: "Am Sonntag ___ wir den Geburtstag meiner Oma.",
      answer: "feiern",
      hint: "Verb im Präsens: to celebrate",
      translation: "On Sunday we celebrate my grandmother's birthday.",
      explain:
        "The subject is wir, so the present tense verb is feiern: Wir feiern den Geburtstag meiner Oma.",
    },
  },
});
