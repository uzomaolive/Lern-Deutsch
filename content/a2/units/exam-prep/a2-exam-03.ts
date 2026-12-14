import { buildA2Paper } from "./paper-builder";

export const a2Exam03 = buildA2Paper({
  id: "goethe-a2-pruefung-03-wohnen",
  title: "A2 Prüfung 3: Wohnen und Nachbarn",
  summary:
    "Eine vollständige A2-Modellprüfung mit Hören, Lesen, Schreiben und Sprechen rund um Umzug, Wohnungsanzeigen, Nachbarn und Hausordnung.",
  texts: {
    textA:
      "Schöne 2-Zimmer-Wohnung in Lindenau. Ab dem 1. August ist unsere helle Wohnung in der Lindenstraße 14 frei. Sie liegt im dritten Stock und hat 58 Quadratmeter. Das Schlafzimmer ist ruhig zum Hof, das Wohnzimmer geht zur Straße. Die Küche ist neu und hat einen Geschirrspüler. Ein kleines Bad mit Dusche gehört natürlich auch dazu. Der Mietpreis beträgt 650 Euro kalt, hinzu kommen 120 Euro Nebenkosten. Die Kaution beträgt zwei Monatsmieten. Haustiere sind leider nicht erlaubt. Im Haus wohnen viele Familien und ältere Menschen, deshalb ist Ruhe ab 22 Uhr sehr wichtig. Ein Kellerraum und ein Fahrradplatz sind vorhanden. Die Straßenbahnlinie 4 hält direkt vor dem Haus, und der Supermarkt ist nur fünf Gehminuten entfernt. Wenn Sie die Wohnung sehen möchten, schreiben Sie bitte eine E-Mail an familie-berger@post.de. Besichtigungen sind am Samstag von 10 bis 13 Uhr möglich.",
    textB:
      "Information der Hausverwaltung an alle Mieter. Liebe Mieterinnen und Mieter, ab nächster Woche gelten in unserem Haus neue Regeln für den Fahrradkeller und den Müll. Die alten Fahrradständer im Hof werden entfernt, weil der Hof im Frühling neu gestaltet wird. Bitte stellen Sie Ihre Fahrräder ab Montag in den Keller. Dort gibt es Platz für zwanzig Räder. Für den Müll gibt es drei neue Tonnen: eine für Restmüll, eine für Papier und eine für Plastik. Achten Sie bitte darauf, dass Glas nicht in diese Tonnen gehört. Glas bringen Sie weiterhin zum Container an der Ecke. Am Samstag, den 20. April, laden wir alle Nachbarn zu einem Kaffee in den Innenhof ein. Von 15 bis 17 Uhr können wir uns kennenlernen und Fragen stellen. Bei Regen treffen wir uns im Fahrradkeller. Vielen Dank für Ihre Hilfe. Ihre Hausverwaltung Sommer",
    signs: [
      "Hausordnung: Treppenhaus bitte leise benutzen. Fahrräder nicht im Flur abstellen.",
      "Wegen Umzugs am Samstag: Aufzug nur von 9 bis 16 Uhr nutzbar. Bitte Treppe benutzen.",
      "Gelber Sack: Abholung jeden Dienstag früh. Bitte erst am Vorabend an die Straße stellen.",
      "Bitte keine Werbung in den Briefkasten werfen. Vielen Dank!",
      "Nachbarschaftstreff: Jeden ersten Freitag im Monat, 18 Uhr, im Gemeindesaal. Kaffee und Kuchen kostenlos.",
    ],
  },
  listening: [
    {
      question: "Wann kommt der Umzugswagen?",
      text: "Hallo Herr Schulz, hier ist die Umzugsfirma. Wir kommen am Freitag nicht um 8, sondern erst um 10 Uhr. Bitte räumen Sie bis dahin den Eingang frei.",
      options: ["Um 8 Uhr", "Um 10 Uhr", "Am Donnerstag"],
      correct: 1,
      explain: "The moving company comes on Friday at 10 instead of 8 o'clock.",
    },
    {
      question: "Warum ruft Frau Kaya an?",
      text: "Guten Tag, hier ist Frau Kaya aus dem dritten Stock. Es tropft an meiner Decke. Können Sie bitte nach Hause kommen und die Rohre prüfen?",
      options: [
        "Ihre Decke ist nass.",
        "Sie möchte einen Termin beim Arzt.",
        "Sie sucht ihren Schlüssel.",
      ],
      correct: 0,
      explain: "Water is dripping from Frau Kaya's ceiling, so she asks someone to check the pipes.",
    },
    {
      question: "Was sollen die Bewohner am Abend tun?",
      text: "Liebe Hausbewohner, morgen wird das Wasser von 8 bis 12 Uhr abgestellt. Bitte füllen Sie am Abend Wasser in Flaschen ab.",
      options: [
        "Sie sollen die Heizung ausschalten.",
        "Sie sollen im Keller schlafen.",
        "Sie sollen Wasser in Flaschen füllen.",
      ],
      correct: 2,
      explain: "The water is off tomorrow morning, so residents should fill bottles in the evening.",
    },
    {
      question: "Wofür braucht der Kunde die Lampe?",
      text: "Guten Tag, ich suche eine kleine Lampe für meinen Flur. Haben Sie diese Lampe hier auch in Weiß?",
      options: ["Für das Schlafzimmer", "Für den Flur", "Für den Garten"],
      correct: 1,
      explain: "The customer is looking for a small lamp for the hallway.",
    },
    {
      question: "Was sollen die Fahrgäste tun?",
      text: "Liebe Fahrgäste, der Aufzug zu Gleis 3 ist heute außer Betrieb. Bitte nehmen Sie die Treppe.",
      options: ["Den Aufzug nehmen", "Die Treppe nehmen", "Ein Taxi rufen"],
      correct: 1,
      explain: "The elevator to platform 3 is out of service, so passengers should use the stairs.",
    },
    {
      question: "Was ist am Sonntag?",
      text: "Hallo Nina, wir grillen am Sonntag im Garten. Kommst du auch? Wir fangen um 15 Uhr an und jeder bringt etwas mit.",
      options: ["Ein Umzug", "Eine Wohnungsbesichtigung", "Ein Grillfest im Garten"],
      correct: 2,
      explain: "The speaker invites Nina to a barbecue in the garden on Sunday.",
    },
    {
      question: "Was möchte die Person?",
      text: "Guten Tag, ich habe einen Termin beim Mieterverein. Leider muss ich länger arbeiten. Kann ich den Termin auf Donnerstag verschieben?",
      options: [
        "Ihre Wohnung kündigen",
        "Einen neuen Termin am Donnerstag",
        "Einen Schlüssel abholen",
      ],
      correct: 1,
      explain: "The person has to work longer and asks to move the appointment to Thursday.",
    },
    {
      question: "Warum ruft der Elektriker an?",
      text: "Hallo, hier ist der Elektriker. Ich bin auf dem Weg zu Ihnen, aber ich finde das Haus nicht. Ist es links oder rechts von der Kirche?",
      options: [
        "Er möchte wissen, wo das Haus ist.",
        "Er hat den Termin vergessen.",
        "Er braucht neues Werkzeug.",
      ],
      correct: 0,
      explain: "The electrician cannot find the house and asks for directions.",
    },
    {
      question: "Welche Tonne müssen die Mieter am Mittwoch hinstellen?",
      text: "Liebe Mieter, am Mittwoch kommt die Müllabfuhr für Papier. Bitte stellen Sie die blaue Tonne bis 7 Uhr an die Straße.",
      options: [
        "Die blaue Papiertonne",
        "Die gelbe Plastiktonne",
        "Die Restmülltonne",
      ],
      correct: 0,
      explain: "On Wednesday the paper collection comes, so the blue bin must be outside by 7 o'clock.",
    },
    {
      question: "Was sucht die Kundin?",
      text: "Guten Tag, ich brauche einen neuen Vorhang für das Wohnzimmer. Haben Sie etwas in Blau?",
      options: [
        "Einen Vorhang in Blau",
        "Einen Teppich für den Flur",
        "Eine Lampe für die Küche",
      ],
      correct: 0,
      explain: "The customer wants a new blue curtain for the living room.",
    },
    {
      question: "Was möchte der Fahrgast wissen?",
      text: "Guten Tag, ich brauche eine Fahrkarte in die Stadt. Muss ich umsteigen oder fährt der Bus direkt?",
      options: [
        "Ob er umsteigen muss",
        "Wann der Zug abfährt",
        "Wo die Toilette ist",
      ],
      correct: 0,
      explain: "The passenger asks whether he has to change buses.",
    },
    {
      question: "Was bietet Herr Lang an?",
      text: "Hallo Frau Berg, hier ist Herr Lang von nebenan. Ich habe zwei Karten für das Theater am Samstag. Meine Frau ist krank. Möchten Sie mitkommen?",
      options: [
        "Hilfe beim Umzug",
        "Einen Kuchen",
        "Eine Theaterkarte für Samstag",
      ],
      correct: 2,
      explain: "Herr Lang has two theatre tickets for Saturday and invites Frau Berg because his wife is ill.",
    },
    {
      question: "Wann kommt der Schrank?",
      text: "Guten Tag, hier ist Möbel Nord. Leider können wir Ihren Schrank erst am Dienstag liefern, nicht am Montag.",
      options: ["Am Montag", "Am Dienstag", "Am Donnerstag"],
      correct: 1,
      explain: "The furniture shop cannot deliver on Monday and will come on Tuesday instead.",
    },
    {
      question: "Wo ist das Paket?",
      text: "Hallo, hier ist Frau Richter. Ihr Paket wurde bei mir abgegeben. Ich bin heute bis 20 Uhr zu Hause, Sie können es jederzeit abholen.",
      options: [
        "In der Postfiliale",
        "Im Treppenhaus",
        "Bei der Nachbarin Frau Richter",
      ],
      correct: 2,
      explain: "Frau Richter, the neighbour, has the parcel and the owner can pick it up until 20 Uhr.",
    },
    {
      question: "Wann funktioniert die Klingelanlage am Freitag nicht?",
      text: "Liebe Hausbewohner, am Freitag wird die Klingelanlage repariert. Von 9 bis 11 Uhr funktioniert sie nicht. Bitte sagen Sie Ihrem Besuch, dass er anrufen soll.",
      options: ["Von 8 bis 9 Uhr", "Von 9 bis 11 Uhr", "Den ganzen Tag"],
      correct: 1,
      explain: "The doorbell system does not work on Friday from 9 to 11 during the repair.",
    },
  ],
  reading: [
    {
      prompt: "Wie viele Zimmer hat die Wohnung?",
      options: ["Zwei Zimmer", "Drei Zimmer", "Ein Zimmer"],
      correct: 0,
      explain: "Text A describes a 2-Zimmer-Wohnung, so it has two rooms.",
    },
    {
      prompt: "Wie viel bezahlt man insgesamt pro Monat?",
      options: ["650 Euro", "770 Euro", "120 Euro"],
      correct: 1,
      explain: "The rent is 650 euros plus 120 euros for utilities, which makes 770 euros.",
    },
    {
      prompt: "Haustiere sind in der Wohnung erlaubt.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "Text A says Haustiere sind leider nicht erlaubt.",
    },
    {
      prompt: "Man muss ab 22 Uhr leise sein.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The text says quietness after 22 Uhr is very important in the building.",
    },
    {
      prompt: "Wann kann man die Wohnung besichtigen?",
      options: [
        "Am Samstag zwischen 10 und 13 Uhr",
        "Nur am 1. August",
        "Jeden Abend ab 22 Uhr",
      ],
      correct: 0,
      explain: "Viewings are possible on Saturday from 10 to 13.",
    },
    {
      prompt: "Warum werden die Fahrradständer im Hof entfernt?",
      options: [
        "Weil der Hof neu gestaltet wird",
        "Weil sie zu alt sind",
        "Weil die Nachbarn sich beschweren",
      ],
      correct: 0,
      explain: "Text B says the courtyard will be redesigned in spring.",
    },
    {
      prompt: "Die Fahrräder sollen ab Montag im Keller stehen.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The management asks residents to put their bicycles in the basement from Monday.",
    },
    {
      prompt: "Glas gehört in die neue Plastiktonne.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "The letter says glass does not belong in the new bins and should go to the container at the corner.",
    },
    {
      prompt: "Was passiert am Samstag, den 20. April?",
      options: [
        "Die Hausverwaltung lädt die Nachbarn zu Kaffee ein.",
        "Die Mülltonnen werden geliefert.",
        "Die Wohnung wird besichtigt.",
      ],
      correct: 0,
      explain: "On 20 April the management invites all neighbours for coffee in the courtyard.",
    },
    {
      prompt: "Bei Regen findet das Treffen im Innenhof statt.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "If it rains, the meeting takes place in the bicycle cellar, not in the courtyard.",
    },
    {
      prompt: "Was darf man nicht im Treppenhaus tun?",
      options: ["Fahrräder abstellen", "Leise sprechen", "Die Treppe benutzen"],
      correct: 0,
      explain: "Sign 1 says bicycles must not be left in the hallway.",
    },
    {
      prompt: "Was gilt am Samstag für den Aufzug?",
      options: [
        "Er ist den ganzen Tag gesperrt.",
        "Er ist nur von 9 bis 16 Uhr nutzbar.",
        "Er ist nur für den Umzug frei.",
      ],
      correct: 1,
      explain: "Sign 2 says the elevator can be used only from 9 to 16 because of the move.",
    },
    {
      prompt: "Wann soll man den Gelben Sack an die Straße stellen?",
      options: ["Am Dienstag früh", "Am Vorabend", "Sonntags"],
      correct: 1,
      explain: "Sign 3 says collection is Tuesday morning, so put it outside the evening before.",
    },
    {
      prompt: "Was soll man nicht in den Briefkasten werfen?",
      options: ["Briefe", "Werbung", "Karten"],
      correct: 1,
      explain: "Sign 4 asks people not to put advertising in the letterbox.",
    },
    {
      prompt: "Was kostet Kaffee und Kuchen im Nachbarschaftstreff?",
      options: ["Es ist kostenlos", "Zwei Euro", "Fünf Euro"],
      correct: 0,
      explain: "Sign 5 says coffee and cake are free at the neighbourhood meeting.",
    },
  ],
  writing: {
    sms: {
      prompt:
        "Sie ziehen am Wochenende in eine neue Wohnung. Schreiben Sie eine SMS an Ihren Freund Leon.",
      points: [
        "laden Sie ihn zum Helfen ein",
        "sagen Sie, wann er kommen soll",
        "erzählen Sie, was Sie danach gemeinsam machen",
      ],
      modelAnswer:
        "Hallo Leon, ich ziehe am Samstag in meine neue Wohnung. Kannst du mir bitte beim Umzug helfen? Wir fangen um 9 Uhr an. Danach bestellen wir Pizza und trinken Limonade. Liebe Grüße, Tarek",
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt:
        "In Ihrer Wohnung ist die Heizung seit drei Tagen kaputt. Schreiben Sie einen Brief an die Hausverwaltung.",
      points: [
        "melden Sie den Schaden und sagen Sie, seit wann er besteht",
        "beschreiben Sie das Problem genauer",
        "bitten Sie um schnelle Hilfe und nennen Sie Ihre Telefonnummer",
      ],
      modelAnswer:
        "Sehr geehrte Damen und Herren,\n\nseit drei Tagen funktioniert die Heizung in meiner Wohnung nicht mehr. Die Wohnung ist sehr kalt, besonders am Abend. Ich habe bereits versucht, die Heizung neu zu starten, aber sie bleibt kalt. Bitte schicken Sie so schnell wie möglich einen Handwerker zu mir. Sie können mich unter der Nummer 0176 1234567 erreichen. Vielen Dank im Voraus.\n\nMit freundlichen Grüßen\nMarie Hoffmann",
      wordCount: "circa 60 Wörter",
    },
  },
  speaking: {
    wo1: {
      instruction:
        "Bringen Sie den Satz in die richtige Reihenfolge. So können Sie über Ihre Wohnung sprechen.",
      chunks: [
        "Ich",
        "wohne",
        "mit",
        "meiner",
        "Familie",
        "in",
        "einer",
        "kleinen",
        "Wohnung",
        "im",
        "Erdgeschoss.",
      ],
      translation: "I live with my family in a small apartment on the ground floor.",
      explain:
        "In a statement the verb wohne is in second position. After in einer kleinen Wohnung, the adjective has the ending -en.",
    },
    choice: {
      instruction: "Wählen Sie die passende Äußerung und begründen Sie Ihre Meinung.",
      prompt: "Ihre Meinung zum Thema: Leben in der Stadt oder auf dem Land.",
      options: [
        "Ich wohne lieber in der Stadt, weil ich dort schnell einkaufen und zur Arbeit fahren kann.",
        "Ich habe gestern meine Wohnung geputzt.",
        "Meine Nachbarn heißen Müller und wohnen im ersten Stock.",
      ],
      correct: 0,
      explain:
        "This sentence gives an opinion with a reason. The other sentences are simple statements of fact.",
    },
    match: {
      instruction: "Verbinden Sie die Ausdrücke mit ihrer Funktion.",
      pairs: [
        ["Wollen wir am Samstag gemeinsam aufräumen?", "Einen Vorschlag machen"],
        ["Das ist eine gute Idee.", "Zustimmen"],
        ["Leider passt es mir nicht.", "Absagen"],
        ["Treffen wir uns um zehn Uhr im Hof?", "Einen Treffpunkt vorschlagen"],
      ],
    },
    wo2: {
      instruction:
        "Planen Sie gemeinsam mit Ihrem Partner. Bringen Sie den Satz in die richtige Reihenfolge.",
      chunks: [
        "Wollen",
        "wir",
        "am",
        "Sonntag",
        "im",
        "Innenhof",
        "gemeinsam",
        "Kaffee",
        "trinken?",
      ],
      translation: "Shall we drink coffee together in the courtyard on Sunday?",
      explain:
        "Wollen wir ...? is used to make a suggestion. The infinitive trinken goes at the end.",
    },
  },
  zusatz: {
    listen: {
      question: "Wann kommt der Handwerker?",
      text: "Guten Tag, hier ist Frau Wolf von der Hausverwaltung. Am Dienstag kommt ein Handwerker, um Ihre Küche zu reparieren. Bitte sind Sie zwischen 8 und 12 Uhr zu Hause.",
      options: [
        "Am Dienstag zwischen 8 und 12 Uhr",
        "Am Montag ab 8 Uhr",
        "Am Dienstag um 12 Uhr",
      ],
      correct: 0,
      explain: "The handyman comes on Tuesday between 8 and 12, so someone should be home.",
    },
    read: {
      prompt:
        "Im Treppenhaus hängt ein Schild: „Fahrräder bitte nur im Keller abstellen. Der Flur muss frei bleiben.“ Wo stellen Sie Ihr Fahrrad ab?",
      options: ["Im Keller", "Im Treppenhaus", "In der Wohnung"],
      correct: 0,
      explain: "The sign says bicycles should be parked only in the basement.",
    },
    write: {
      prompt:
        "Ihre Nachbarin hat Ihnen beim Umzug geholfen. Schreiben Sie ihr eine kurze Nachricht.",
      points: [
        "bedanken Sie sich für die Hilfe",
        "sagen Sie, was Ihnen besonders gut gefallen hat",
        "laden Sie sie zu etwas ein",
      ],
      modelAnswer:
        "Hallo Frau Sommer, vielen Dank für Ihre Hilfe beim Umzug. Es hat mir sehr gefallen, dass Sie so gut mit angepackt haben. Der Kuchen war auch lecker. Möchten Sie am Samstag auf einen Kaffee und Kuchen zu mir in die neue Wohnung kommen? Ich freue mich sehr. Viele Grüße, Nina",
    },
    wo: {
      instruction:
        "Bringen Sie den Satz in die richtige Reihenfolge. Er passt zur Hausordnung.",
      chunks: [
        "Im",
        "Treppenhaus",
        "darf",
        "man",
        "keine",
        "Fahrräder",
        "abstellen.",
      ],
      translation: "You are not allowed to park bicycles in the stairwell.",
      explain:
        "With the modal verb darf, the infinitive abstellen goes at the end. Keine negates the noun Fahrräder.",
    },
    choice: {
      instruction: "Wählen Sie die passende Äußerung.",
      prompt:
        "Sie möchten einen Nachbarn bitten, in der Nacht leiser zu sein. Was sagen Sie höflich?",
      options: [
        "Entschuldigung, könnten Sie bitte nach 22 Uhr leiser sein?",
        "Sie sind immer viel zu laut!",
        "Ich rufe sofort die Polizei.",
      ],
      correct: 0,
      explain: "Könnten Sie bitte ...? is a polite way to ask a neighbour for something.",
    },
    fill: {
      instruction: "Ergänzen Sie die Lücke.",
      sentence: "In der Hausordnung steht, dass man im Treppenhaus nicht ___ darf.",
      answer: "rauchen",
      hint: "Verb rauchen im Infinitiv",
      translation:
        "The house rules say that you are not allowed to smoke in the stairwell.",
      explain:
        "With the modal verb darf, the infinitive rauchen stays at the end of the sentence.",
    },
  },
});
