import { buildA2Paper } from "./paper-builder";

export const a2Exam05 = buildA2Paper({
  id: "goethe-a2-pruefung-05-gesundheit",
  title: "A2 Prüfung 5: Gesundheit und Körper",
  summary:
    "Practice A2 exam skills with texts about doctor visits, healthy habits, accidents and pharmacy. Includes Hören, Lesen, Schreiben, Sprechen and Zusatzaufgaben.",
  texts: {
    textA: `Hallo Mia,

leider liege ich seit zwei Tagen krank im Bett. Am Montag hatte ich Halsschmerzen und Fieber. Ich konnte nicht zur Arbeit gehen und habe bei der Arztpraxis angerufen. Zum Glück hatte ich am Nachmittag einen Termin bei Dr. Weber. Die Ärztin hat mich untersucht und gesagt, dass ich eine Erkältung habe. Sie hat mir Tabletten und ein Nasenspray verschrieben. Ich soll viel Wasser und Kräutertee trinken und mich ausruhen. Heute geht es mir schon etwas besser. Morgen bleibe ich noch zu Hause und schaue nur Serien. Am Donnerstag möchte ich wieder arbeiten, wenn ich kein Fieber mehr habe. Hoffentlich sehen wir uns am Wochenende. Kannst du am Samstag vielleicht einkaufen? Ich brauche noch Obst und Suppe.

Liebe Grüße
Jonas`,
    textB: `Gesundheitswoche im Bürgersaal

Vom 3. bis 7. Juni findet im Bürgersaal eine Gesundheitswoche statt. Jeden Tag gibt es ein anderes Programm. Am Montag informieren Ärzte über gesundes Essen und zeigen einfache Rezepte für den Alltag. Am Dienstag können Besucher bei einem Bewegungskurs mitmachen. Bitte bringen Sie bequeme Kleidung und Sportschuhe mit. Am Mittwoch geht es um Rückenschmerzen am Arbeitsplatz: Eine Physiotherapeutin erklärt einfache Übungen für das Büro. Am Donnerstag beraten Mitarbeiter der Apotheke zu Medikamenten und laden zu einem Vortrag über Schlaf ein. Am Freitag gibt es einen Erste-Hilfe-Kurs für kleine Unfälle zu Hause. Die Veranstaltungen beginnen jeweils um 17 Uhr und dauern etwa 90 Minuten. Der Eintritt ist frei, aber für den Erste-Hilfe-Kurs muss man sich bis Mittwoch im Büro anmelden. Für Kinder gibt es während der Vorträge ein Spielzimmer.`,
    signs: [
      "Apotheke: Montag bis Freitag 8 bis 18 Uhr, Samstag 9 bis 13 Uhr. Sonntag geschlossen.",
      "Praxis Dr. Weber: Sprechstunde nur mit Termin. Bitte melden Sie sich am Empfang an.",
      "Wartezimmer: Bitte Handys ausschalten und leise sprechen.",
      "Gesundheitswoche: Anmeldung für den Erste-Hilfe-Kurs nur noch bis Mittwoch im Büro.",
      "Schwimmbad: Kinder unter 10 Jahren nur in Begleitung eines Erwachsenen.",
    ],
  },
  listening: [
    {
      question: "Wann ist der neue Termin?",
      text: "Guten Tag, hier ist die Praxis Sommer. Die Ärztin ist am Donnerstag krank, deshalb verschieben wir Ihren Termin auf Freitag um elf Uhr.",
      options: ["Am Donnerstag um 10 Uhr", "Am Freitag um 11 Uhr", "Am Freitag um 10 Uhr"],
      correct: 1,
      explain: "The practice moves the appointment to Friday at 11:00 because the doctor is ill on Thursday.",
    },
    {
      question: "Was möchte der Kunde?",
      text: "Guten Tag, ich brauche ein Medikament gegen Husten. Haben Sie etwas, das man ohne Rezept kaufen kann? Ja, fragen Sie bitte drüben an der Theke.",
      options: ["Einen Termin beim Arzt machen", "Ein Medikament gegen Husten kaufen", "Eine Brille abholen"],
      correct: 1,
      explain: "The customer asks for cough medicine that can be bought without a prescription.",
    },
    {
      question: "Wann möchte der Mann Sport machen?",
      text: "Ich möchte ab nächster Woche mehr Sport machen, aber ich habe nur abends Zeit. Gibt es bei Ihnen einen Kurs am Abend? Ja, unser Kurs beginnt jeden Tag um 19 Uhr.",
      options: ["Am Morgen", "Am Abend", "Am Nachmittag"],
      correct: 1,
      explain: "He only has time in the evening, and the course starts at 19:00 every day.",
    },
    {
      question: "Was ist heute geschlossen?",
      text: "Achtung, eine Durchsage im Schwimmbad: Die Rutschbahn ist heute wegen Reparaturarbeiten geschlossen. Das Schwimmbecken ist aber wie gewohnt geöffnet.",
      options: ["Die Rutschbahn", "Das Schwimmbecken", "Das Café"],
      correct: 0,
      explain: "The water slide is closed for repairs, while the pool is open as usual.",
    },
    {
      question: "Wann findet der Kurs wieder statt?",
      text: "Hallo Frau Berger, hier ist Lisa vom Sportverein. Unser Kurs am Mittwoch fällt aus. Wir holen ihn am Samstag um zehn Uhr nach.",
      options: ["Am Mittwoch um zehn Uhr", "Am Samstag um zehn Uhr", "Am Samstag um neun Uhr"],
      correct: 1,
      explain: "The Wednesday course is cancelled and will take place on Saturday at ten o'clock instead.",
    },
    {
      question: "Wo findet der Kunde die Bonbons?",
      text: "Entschuldigung, ich suche Vitaminbonbons. Wo finde ich die? Gehen Sie geradeaus, hinten links neben dem Tee.",
      options: ["Vorne rechts", "An der Kasse", "Hinten links neben dem Tee"],
      correct: 2,
      explain: "The shop assistant says the sweets are at the back on the left next to the tea.",
    },
    {
      question: "Welche Linie soll man nehmen?",
      text: "Information für Reisende: Der Bus Linie 5 fährt heute wegen einer Umleitung nicht über den Hauptbahnhof. Bitte nehmen Sie die Linie 7 bis Rathaus.",
      options: ["Linie 7 bis Rathaus", "Linie 5 bis Hauptbahnhof", "Linie 5 bis Rathaus"],
      correct: 0,
      explain: "Because bus line 5 is diverted, travellers should take line 7 to Rathaus.",
    },
    {
      question: "Was kochen die Freunde?",
      text: "Hallo Paul, ich mache am Samstag einen Kochabend mit gesundem Essen. Wir kochen Gemüsesuppe und Salat. Kommst du um sieben zu mir?",
      options: ["Gemüsesuppe und Salat", "Pizza und Pommes", "Nudeln mit Fleisch"],
      correct: 0,
      explain: "They are cooking vegetable soup and salad together.",
    },
    {
      question: "Was muss der Kunde noch schicken?",
      text: "Guten Tag, hier ist Herr Braun von der Krankenkasse. Wir haben Ihre Unterlagen bekommen. Bitte schicken Sie uns noch eine Kopie Ihres Ausweises.",
      options: ["Seine Unterlagen", "Ein Rezept vom Arzt", "Eine Kopie seines Ausweises"],
      correct: 2,
      explain: "The health insurance has received the documents and still needs a copy of the ID card.",
    },
    {
      question: "Was ist passiert?",
      text: "Hallo, ich brauche Hilfe! Mein Sohn ist beim Fahrradfahren gefallen und hat Schmerzen im Bein. Können Sie einen Krankenwagen schicken?",
      options: [
        "Das Kind hat sich beim Fahrradfahren verletzt",
        "Das Kind hat die Schule verpasst",
        "Das Kind hat sein Fahrrad verkauft",
      ],
      correct: 0,
      explain: "The son fell while riding his bike and hurt his leg.",
    },
    {
      question: "Wie lange hat die Apotheke heute geöffnet?",
      text: "Guten Tag, ich muss noch ein Rezept abholen. Wann schließen Sie heute? Wir haben bis halb sieben geöffnet, also bis 18:30 Uhr.",
      options: ["Bis 18 Uhr", "Bis 19 Uhr", "Bis 18:30 Uhr"],
      correct: 2,
      explain: "The pharmacy closes at half past six, which is 18:30.",
    },
    {
      question: "Was möchte der Freund machen?",
      text: "Hallo Anna, morgen Abend sehe ich einen Film im Kino. Hast du Lust mitzukommen? Die Vorstellung beginnt um acht.",
      options: ["Zusammen ins Kino gehen", "Zu Hause fernsehen", "Im Restaurant essen"],
      correct: 0,
      explain: "He invites Anna to watch a film at the cinema tomorrow evening.",
    },
    {
      question: "Was können die Mitglieder während der Renovierung machen?",
      text: "Liebe Mitglieder, ab Montag ist unser Fitnessstudio wegen Renovierung zwei Wochen geschlossen. Wer weitertrainieren möchte, kann kostenlos unser Studio in der Stadtmitte nutzen.",
      options: [
        "Ihr Training zu Hause bezahlen",
        "Das Studio in der Stadtmitte kostenlos nutzen",
        "Sich im alten Studio anmelden",
      ],
      correct: 1,
      explain: "Members can use the studio in the city centre for free during the renovation.",
    },
    {
      question: "Wann soll der Patient die Tablette nehmen?",
      text: "Guten Morgen, ich soll dreimal am Tag eine Tablette nehmen. Muss ich sie vor oder nach dem Essen nehmen? Bitte nehmen Sie die Tablette immer nach dem Essen.",
      options: ["Vor dem Essen", "Nur am Abend", "Nach dem Essen"],
      correct: 2,
      explain: "The doctor says to take the tablet after meals.",
    },
    {
      question: "Wie kommt man heute zur Universität?",
      text: "Achtung, die Straßenbahn 4 fährt heute nur bis zur Haltestelle Gartenstraße. Fahrgäste Richtung Universität steigen bitte in den Bus 12 um.",
      options: ["Mit der Straßenbahn 4 direkt", "Mit dem Taxi ab Hauptbahnhof", "Mit dem Bus 12 ab Gartenstraße"],
      correct: 2,
      explain: "Tram 4 stops at Gartenstraße, where passengers change to bus 12 towards the university.",
    },
  ],
  reading: [
    {
      prompt: "Wie geht es Jonas heute?",
      options: ["Es geht ihm schon etwas besser", "Er hat starkes Fieber", "Er ist wieder bei der Arbeit"],
      correct: 0,
      explain: "Jonas writes that he is already feeling a little better today.",
    },
    {
      prompt: "Jonas hatte am Montag Halsschmerzen und Fieber.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The email says he had a sore throat and a fever on Monday.",
    },
    {
      prompt: "Was hat die Ärztin Jonas gesagt?",
      options: [
        "Er hat einen gebrochenen Arm",
        "Er hat eine Erkältung und soll sich ausruhen",
        "Er braucht keine Medikamente",
      ],
      correct: 1,
      explain: "The doctor diagnosed a cold, prescribed tablets and a nasal spray, and told him to rest.",
    },
    {
      prompt: "Jonas arbeitet morgen wieder im Büro.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "He says he will stay at home tomorrow and only wants to work again on Thursday.",
    },
    {
      prompt: "Was möchte Jonas von Mia?",
      options: [
        "Sie soll ihn im Krankenhaus besuchen",
        "Sie soll ihm Tabletten bringen",
        "Sie soll am Samstag Obst und Suppe einkaufen",
      ],
      correct: 2,
      explain: "At the end of the email he asks Mia to buy fruit and soup on Saturday.",
    },
    {
      prompt: "Was können Besucher am Dienstag machen?",
      options: [
        "Einen Erste-Hilfe-Kurs besuchen",
        "Bei einem Bewegungskurs mitmachen",
        "Einen Vortrag über Schlaf hören",
      ],
      correct: 1,
      explain: "On Tuesday visitors can take part in an exercise course at the health week.",
    },
    {
      prompt: "Für den Bewegungskurs muss man sich vorher anmelden.",
      options: ["Richtig", "Falsch"],
      correct: 1,
      explain: "The text only asks participants to bring comfortable clothes and sports shoes, not to register.",
    },
    {
      prompt: "Worüber spricht eine Physiotherapeutin am Mittwoch?",
      options: ["Über gesundes Essen", "Über Medikamente in der Apotheke", "Über Rückenschmerzen am Arbeitsplatz"],
      correct: 2,
      explain: "On Wednesday a physiotherapist explains simple exercises for back pain at work.",
    },
    {
      prompt: "Kinder können im Spielzimmer bleiben, während die Eltern bei den Vorträgen sind.",
      options: ["Richtig", "Falsch"],
      correct: 0,
      explain: "The programme offers a playroom for children during the talks.",
    },
    {
      prompt: "Was kostet der Eintritt und was muss man für den Erste-Hilfe-Kurs tun?",
      options: [
        "Der Eintritt kostet fünf Euro, eine Anmeldung ist nicht nötig",
        "Der Eintritt ist frei, aber man muss sich bis Mittwoch anmelden",
        "Alles ist kostenlos und man braucht keine Anmeldung",
      ],
      correct: 1,
      explain: "Entry is free, but for the first-aid course you must register at the office by Wednesday.",
    },
    {
      prompt: "Sie möchten am Sonntag Medikamente kaufen. Was ist richtig?",
      options: [
        "Die Apotheke ist am Sonntag geschlossen",
        "Die Apotheke ist bis 13 Uhr geöffnet",
        "Die Apotheke hat rund um die Uhr offen",
      ],
      correct: 0,
      explain: "The pharmacy sign says Sunday geschlossen, so it is closed on Sunday.",
    },
    {
      prompt: "Sie haben Schmerzen und gehen in die Praxis Dr. Weber. Was müssen Sie tun?",
      options: [
        "Sie gehen direkt ins Sprechzimmer",
        "Sie machen zuerst einen Termin und melden sich am Empfang an",
        "Sie rufen am Sonntag in der Praxis an",
      ],
      correct: 1,
      explain: "The practice sign says consultations only with an appointment and asks patients to register at reception.",
    },
    {
      prompt: "Ihr Handy klingelt im Wartezimmer. Was sollen Sie machen?",
      options: [
        "Laut telefonieren, weil es erlaubt ist",
        "Im Wartezimmer Musik hören",
        "Das Handy ausschalten und leise sprechen",
      ],
      correct: 2,
      explain: "The waiting room sign asks patients to switch off mobile phones and speak quietly.",
    },
    {
      prompt: "Sie möchten am Freitag den Erste-Hilfe-Kurs besuchen und haben sich noch nicht angemeldet. Was gilt?",
      options: [
        "Sie können einfach kommen, eine Anmeldung ist nicht nötig",
        "Sie müssen sich bis Mittwoch im Büro anmelden, sonst ist es zu spät",
        "Sie müssen den Kurs im Schwimmbad bezahlen",
      ],
      correct: 1,
      explain: "Registration for the first-aid course is only possible until Wednesday at the office.",
    },
    {
      prompt: "Sie möchten mit Ihrem achtjährigen Kind schwimmen gehen. Was ist richtig?",
      options: [
        "Das Kind darf nur mit einem Erwachsenen hinein",
        "Das Kind darf allein ins Schwimmbad",
        "Kinder unter zehn Jahren haben freien Eintritt",
      ],
      correct: 0,
      explain: "The pool sign says children under 10 may only enter accompanied by an adult.",
    },
  ],
  writing: {
    sms: {
      prompt: "Sie sind krank und können morgen nicht zum Sport kommen. Schreiben Sie eine SMS an Ihre Freundin Anna.",
      points: [
        "Warum können Sie nicht kommen?",
        "Was haben Sie für Beschwerden?",
        "Wann möchten Sie wieder kommen?",
      ],
      modelAnswer:
        "Hallo Anna, leider kann ich morgen nicht zum Sport kommen. Ich habe seit gestern Fieber und Halsschmerzen. Der Arzt hat mir gesagt, dass ich ruhen soll. Nächste Woche bin ich hoffentlich wieder fit. Viele Grüße, Ben",
      wordCount: "circa 30 Wörter",
    },
    letter: {
      prompt:
        "Sie haben einen Termin bei Frau Dr. Weber und können nicht kommen. Schreiben Sie eine E-Mail an die Arztpraxis.",
      points: [
        "Absage für den Termin",
        "Grund für die Absage",
        "Bitte um einen neuen Termin",
      ],
      modelAnswer:
        "Sehr geehrte Frau Dr. Weber, leider muss ich meinen Termin am Dienstag um 16 Uhr absagen. Ich bin krank und liege mit Fieber im Bett. Bitte geben Sie mir einen neuen Termin, möglichst am Freitagmorgen oder am Montag. Ich bin ab 9 Uhr telefonisch erreichbar. Vielen Dank für Ihr Verständnis und Ihre Hilfe. Mit freundlichen Grüßen, Clara Neumann",
      wordCount: "circa 60 Wörter",
    },
  },
  speaking: {
    wo1: {
      instruction: "Ordnen Sie die Chunks zu einem vollständigen Satz. So stellen Sie sich und Ihren Alltag vor.",
      chunks: ["Ich heiße Karim,", "bin 28 Jahre alt", "und treibe", "gern Sport", "mit meinen Freunden."],
      translation: "My name is Karim, I am 28 years old and I enjoy doing sports with my friends.",
      explain: "When introducing yourself, use Ich heiße ..., bin ... Jahre alt und ... with the verb in second position.",
    },
    choice: {
      instruction: "Lesen Sie die Situation und wählen Sie die beste Antwort.",
      prompt:
        "Ihr Freund sagt: Ich esse jeden Tag Fastfood und mache keinen Sport. Sie möchten ihm einen guten Rat geben. Was sagen Sie?",
      options: [
        "Du solltest mehr Obst und Gemüse essen und dich mehr bewegen.",
        "Du musst gar nichts ändern, Fastfood ist gesund.",
        "Sport ist gefährlich, bleib lieber zu Hause.",
      ],
      correct: 0,
      explain: "Du solltest ... is a polite way to give advice, and the advice about fruit, vegetables and exercise fits the situation.",
    },
    match: {
      instruction: "Ordnen Sie die Redemittel ihren Funktionen zu.",
      pairs: [
        ["Ich habe Schmerzen im Hals.", "I have a sore throat."],
        ["Ich fühle mich nicht gut.", "I do not feel well."],
        ["Meiner Meinung nach ...", "In my opinion ..."],
        ["Was empfehlen Sie mir?", "What do you recommend?"],
      ],
    },
    wo2: {
      instruction: "Ordnen Sie die Chunks. So planen Sie gemeinsam einen gesunden Abend.",
      chunks: ["Wollen wir", "am Samstagabend", "zusammen", "gesund kochen", "und danach spazieren gehen?"],
      translation: "Shall we cook a healthy meal together on Saturday evening and go for a walk afterwards?",
      explain: "Wollen wir ...? introduces a suggestion, and the infinitives kochen and spazieren gehen come at the end.",
    },
  },
  zusatz: {
    listen: {
      question: "Was soll Frau Müller tun?",
      text: "Guten Tag, Frau Müller, hier ist die Apotheke am Markt. Ihr Medikament ist angekommen und Sie können es ab morgen früh abholen. Bitte bringen Sie Ihr Rezept mit.",
      options: [
        "Ihr Medikament in der Apotheke abholen und das Rezept mitbringen",
        "Heute noch in die Apotheke kommen, weil sie geschlossen hat",
        "Ein neues Rezept beim Arzt abgeben",
      ],
      correct: 0,
      explain: "The pharmacy says the medicine has arrived and asks her to collect it from tomorrow morning with her prescription.",
    },
    read: {
      prompt:
        "Sie lesen diesen Hinweis an der Praxis: Liebe Patienten, am Freitag bleibt unsere Praxis geschlossen. In Notfällen rufen Sie bitte die Nummer 116 117 an. Was machen Sie bei einem Notfall am Freitag?",
      options: [
        "Sie rufen die Nummer 116 117 an",
        "Sie gehen am Freitag in die Praxis",
        "Sie warten bis Montag",
      ],
      correct: 0,
      explain: "The notice says the practice is closed on Friday and gives the number 116 117 for emergencies.",
    },
    write: {
      prompt:
        "Sie möchten mit Ihrer Freundin Lena einen gesunden Kochabend planen. Schreiben Sie ihr eine Nachricht.",
      points: [
        "Warum schreiben Sie ihr?",
        "Was möchten Sie kochen?",
        "Wann und wo treffen Sie sich?",
      ],
      modelAnswer:
        "Hallo Lena, ich habe eine Idee: Wollen wir am Freitagabend zusammen gesund kochen? Ich würde Gemüsesuppe und einen Salat machen. Wir können bei mir in der Küche kochen. Passt dir 18 Uhr? Liebe Grüße, Sara",
    },
    wo: {
      instruction: "Bringen Sie die Chunks in die richtige Reihenfolge.",
      chunks: ["Sie sollten", "dreimal am Tag", "eine Tablette", "nach dem Essen", "nehmen."],
      translation: "You should take one tablet three times a day after meals.",
      explain: "With sollten, the infinitive nehmen goes at the end, and nach dem Essen uses the dative case.",
    },
    choice: {
      instruction: "Wählen Sie die richtige Antwort.",
      prompt: "Sie möchten in der Apotheke nach einem Medikament gegen Husten fragen. Was sagen Sie?",
      options: [
        "Guten Tag, ich möchte ein Rezept ausstellen.",
        "Guten Tag, haben Sie etwas gegen Husten?",
        "Guten Tag, ich möchte einen Termin beim Arzt absagen.",
      ],
      correct: 1,
      explain: "Haben Sie etwas gegen Husten? is the natural way to ask for cough medicine in a pharmacy.",
    },
    fill: {
      instruction: "Ergänzen Sie das fehlende Wort.",
      sentence: "Ich habe Fieber und bleibe heute ___ Bett.",
      answer: "im",
      hint: "Präposition mit Dativ, Kurzform von in dem",
      translation: "I have a fever and am staying in bed today.",
      explain: "The expression is im Bett, a contraction of in dem Bett in the dative case.",
    },
  },
});
