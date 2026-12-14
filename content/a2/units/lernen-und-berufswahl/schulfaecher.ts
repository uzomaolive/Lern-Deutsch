import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const schulfaecher: Lesson = {
  id: "schulfaecher",
  title: "Schulfächer",
  summary:
    "Talk about school subjects, the timetable, favourite subjects, and how you learn best.",
  status: "ready",
  sections: [
    {
      heading: "Schulfächer und der Stundenplan",
      blocks: [
        {
          type: "paragraph",
          text: "At school you learn many subjects. In German, subject names are often feminine or neuter, and in everyday speech they usually take no article: Mathematik, Deutsch, Englisch, Biologie, Geschichte, Erdkunde, Kunst, Musik, Sport, Informatik. Say which subject is your favourite with Mein Lieblingsfach ist ... .",
        },
        {
          type: "table",
          caption: "Schulfächer",
          head: ["Fach", "Beispielsatz"],
          rows: [
            ["Mathematik", "Mathematik ist manchmal schwer, aber sehr nützlich."],
            ["Deutsch", "In Deutsch lesen wir viele Texte."],
            ["Englisch", "Wir sprechen im Unterricht viel Englisch."],
            ["Biologie", "Biologie finde ich interessant."],
            ["Geschichte", "In Geschichte lernen wir viel über die Vergangenheit."],
            ["Kunst", "Im Kunstunterricht malen wir Bilder."],
            ["Sport", "Sport macht Spaß, weil wir viel spielen."],
          ],
        },
        {
          type: "paragraph",
          text: "Der Stundenplan shows which subjects you have on each day. Use am + day: Am Montag habe ich Mathematik, Deutsch und Sport. Die Pause ist nach der zweiten Stunde.",
        },
        {
          type: "example",
          de: "Am Montag habe ich sechs Stunden Unterricht.",
          en: "On Monday I have six lessons.",
        },
        {
          type: "example",
          de: "Mein Lieblingsfach ist Biologie, weil wir viel über Tiere und Pflanzen lernen.",
          en: "My favourite subject is biology because we learn a lot about animals and plants.",
        },
        {
          type: "tip",
          text: "Days of the week take am: am Montag, am Dienstag, am Mittwoch. The plural of das Fach is die Fächer, and das Lieblingsfach means favourite subject.",
        },
      ],
    },
    {
      heading: "Über Lieblingsfächer sprechen",
      blocks: [
        {
          type: "paragraph",
          text: "To talk about your favourite subjects, use phrases such as Mein Lieblingsfach ist ..., Ich mag ... gern, Ich finde ... interessant, and Ich bin gut in ... . To give a reason, use weil and put the verb at the end: Ich mag Englisch, weil ich die Sprache interessant finde.",
        },
        {
          type: "table",
          caption: "Über die Schule sprechen",
          head: ["Deutsch", "Englisch"],
          rows: [
            ["Mein Lieblingsfach ist Geschichte.", "My favourite subject is history."],
            ["Ich mag Mathematik nicht, weil sie mir zu schwer ist.", "I do not like maths because it is too difficult for me."],
            ["Ich bin gut in Englisch.", "I am good at English."],
            ["Warum lernst du gern Biologie?", "Why do you like learning biology?"],
            ["Weil die Themen spannend sind.", "Because the topics are exciting."],
          ],
        },
        {
          type: "example",
          de: "Mein Lieblingsfach ist Kunst, weil ich gern zeichne.",
          en: "My favourite subject is art because I like drawing.",
        },
        {
          type: "example",
          de: "Ich bin gut in Deutsch, aber in Mathematik muss ich mehr üben.",
          en: "I am good at German, but I need to practise maths more.",
        },
        {
          type: "tip",
          text: "Use gut in + dative for subjects: gut in Englisch, gut in Mathematik, gut in Geschichte. The pronoun for die Mathematik or die Biologie is sie, not es: Biologie finde ich interessant. Sie ist mein Lieblingsfach.",
        },
      ],
    },
    {
      heading: "Schule in Deutschland",
      blocks: [
        {
          type: "paragraph",
          text: "Kinder gehen in Deutschland meistens vier Jahre in die Grundschule. Danach gehen sie auf verschiedene Schulen wie das Gymnasium, die Realschule oder die Gesamtschule. Am Ende des Schuljahres bekommen die Schülerinnen und Schüler ein Zeugnis mit Noten. Die Note 1 ist sehr gut, die Note 6 ist ungenügend.",
        },
        {
          type: "table",
          caption: "Wichtige Begriffe rund um die Schule",
          head: ["Begriff", "Bedeutung", "Beispiel"],
          rows: [
            ["die Grundschule", "primary school", "In der Grundschule lernen Kinder lesen und schreiben."],
            ["das Gymnasium", "grammar school", "Nach der Grundschule geht er auf das Gymnasium."],
            ["die Note", "grade", "In Englisch habe ich eine gute Note."],
            ["das Zeugnis", "school report", "Am Freitag bekommen wir das Zeugnis."],
            ["die Hausaufgaben", "homework", "Die Hausaufgaben mache ich nach dem Essen."],
            ["die Pause", "break", "In der Pause treffe ich meine Freunde."],
            ["die Klasse", "class", "Meine Klasse hat 25 Schülerinnen und Schüler."],
          ],
        },
        {
          type: "example",
          de: "In Deutschland gehen die Kinder meistens vier Jahre in die Grundschule.",
          en: "In Germany children usually go to primary school for four years.",
        },
        {
          type: "example",
          de: "Am Ende des Jahres bekommen alle ein Zeugnis.",
          en: "At the end of the year everyone gets a school report.",
        },
        {
          type: "tip",
          text: "die Note means a grade in a subject: eine gute Note, eine schlechte Note. The plural is die Noten. das Zeugnis has the plural die Zeugnisse.",
        },
      ],
    },
    {
      heading: "Lernen und Vorlieben",
      blocks: [
        {
          type: "paragraph",
          text: "Everyone learns differently. Say what helps you learn with phrases such as Ich lerne gern mit Karteikarten, Ich wiederhole die Vokabeln jeden Abend, or Am besten lerne ich am Morgen. Use gern to show that you enjoy something and nicht gern to show that you do not enjoy it.",
        },
        {
          type: "table",
          caption: "Lernen und Vorlieben",
          head: ["Satz", "Bedeutung"],
          rows: [
            ["Ich lerne gern in der Gruppe.", "I like learning in a group."],
            ["Ich wiederhole die Vokabeln mit einer App.", "I revise the vocabulary with an app."],
            ["Am besten lerne ich am Abend.", "I learn best in the evening."],
            ["Ich brauche nach zwei Stunden eine Pause.", "I need a break after two hours."],
            ["In der Prüfung muss ich ruhig bleiben.", "In the exam I have to stay calm."],
          ],
        },
        {
          type: "example",
          de: "Ich mache meine Hausaufgaben immer direkt nach der Schule.",
          en: "I always do my homework right after school.",
        },
        {
          type: "example",
          de: "Wenn ich etwas nicht verstehe, frage ich die Lehrerin.",
          en: "When I do not understand something, I ask the teacher.",
        },
        {
          type: "tip",
          text: "Use gern after the conjugated verb: Ich lerne gern Englisch. To say you do not like something, put nicht before gern: Ich lerne nicht gern Mathematik.",
        },
      ],
    },
    {
      heading: "Die häufigsten Fehler",
      blocks: [
        {
          type: "table",
          caption: "Fehler und die Lösung",
          head: ["Fehler", "Besser", "Warum"],
          rows: [
            [
              "Meine Lieblingsfach ist Sport.",
              "Mein Lieblingsfach ist Sport.",
              "Lieblingsfach is neuter (das Fach), so the possessive is mein.",
            ],
            [
              "In der Schule ich habe viele Fächer.",
              "In der Schule habe ich viele Fächer.",
              "When the place comes first, the verb stays in position two and the subject follows: habe ich.",
            ],
            [
              "Ich mag nicht Mathematik.",
              "Ich mag Mathematik nicht.",
              "In a simple sentence with a definite object, nicht usually stands at the end: Ich mag Mathematik nicht.",
            ],
            [
              "Ich lerne viel, weil ich habe morgen eine Prüfung.",
              "Ich lerne viel, weil ich morgen eine Prüfung habe.",
              "In a weil clause, the conjugated verb goes to the end: ... eine Prüfung habe.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-schulfach", de: "das Schulfach", en: "the school subject", part: "noun n.", plural: "die Schulfächer", audio: true },
    { id: "das-lieblingsfach", de: "das Lieblingsfach", en: "the favourite subject", part: "noun n.", plural: "die Lieblingsfächer", audio: true },
    { id: "der-stundenplan", de: "der Stundenplan", en: "the timetable", part: "noun m.", plural: "die Stundenpläne", audio: true },
    { id: "die-note", de: "die Note", en: "the grade", part: "noun f.", plural: "die Noten", audio: true },
    { id: "die-hausaufgabe", de: "die Hausaufgabe", en: "the homework", part: "noun f.", plural: "die Hausaufgaben", audio: true },
    { id: "die-pause", de: "die Pause", en: "the break", part: "noun f.", plural: "die Pausen", audio: true },
    { id: "das-zeugnis", de: "das Zeugnis", en: "the school report", part: "noun n.", plural: "die Zeugnisse", audio: true },
    { id: "die-klasse", de: "die Klasse", en: "the class", part: "noun f.", plural: "die Klassen", audio: true },
    { id: "die-sprache", de: "die Sprache", en: "the language", part: "noun f.", plural: "die Sprachen", audio: true },
    { id: "die-pruefung", de: "die Prüfung", en: "the exam", part: "noun f.", plural: "die Prüfungen", audio: true },
    { id: "wiederholen", de: "wiederholen", en: "to repeat, to revise", part: "verb", audio: true },
    { id: "verstehen", de: "verstehen", en: "to understand", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "sf01",
      "Übung 1: Mein Lieblingsfach",
      "Wählen Sie die richtige Form.",
      "___ Lieblingsfach ist Biologie.",
      ["Mein", "Meine", "Meinen"],
      0,
      "das Fach is neuter, so the possessive is mein: Mein Lieblingsfach ist Biologie.",
    ),
    mc(
      "sf02",
      "Übung 2: Gut in einem Fach",
      "Wählen Sie die richtige Präposition.",
      "Ich bin gut ___ Mathematik.",
      ["in", "an", "für"],
      0,
      "Use gut in + dative for school subjects: Ich bin gut in Mathematik.",
    ),
    fill1(
      "sf03",
      "Übung 3: Der Stundenplan",
      "Ergänzen Sie das Verb.",
      "Am Montag ___ ich Mathematik und Englisch.",
      "habe",
      "haben → ich habe. With a time expression first, the verb stays in position two: Am Montag habe ich ...",
      "haben, ich",
      "On Monday I have maths and English.",
    ),
    fill1(
      "sf04",
      "Übung 4: Vokabeln lernen",
      "Ergänzen Sie das Verb.",
      "Ich ___ die Vokabeln jeden Abend.",
      "wiederhole",
      "wiederholen → ich wiederhole. The verb is in position two after ich.",
      "wiederholen, ich",
      "I revise the vocabulary every evening.",
    ),
    wo(
      "sf05",
      "Übung 5: In der Schule",
      "Bauen Sie den Satz.",
      ["In", "der", "Schule", "habe", "ich", "viele", "Fächer."],
      "The place In der Schule comes first, so the verb habe is in position two and the subject ich follows.",
      "At school I have many subjects.",
    ),
    wo(
      "sf06",
      "Übung 6: Englisch lernen",
      "Bauen Sie den Satz.",
      ["Ich", "lerne", "gern", "Englisch,", "weil", "die", "Sprache", "wichtig", "ist."],
      "In a weil clause, the conjugated verb ist stands at the end: ... weil die Sprache wichtig ist.",
      "I like learning English because the language is important.",
    ),
    {
      ...match(
        "sf07",
        "Übung 7: Wortschatz Schule",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        [
          ["das Schulfach", "the school subject"],
          ["der Stundenplan", "the timetable"],
          ["die Hausaufgaben", "the homework"],
          ["die Note", "the grade"],
          ["die Pause", "the break"],
        ],
      ),
      explain: "These words describe school life: das Schulfach is a subject, der Stundenplan shows your lessons, die Hausaufgaben are tasks for home, die Note is a grade, and die Pause is a break.",
    },
    listen(
      "sf08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Am Dienstag habe ich Geschichte und Kunst.",
      [
        "On Tuesday I have history and art.",
        "On Tuesday I have geography and music.",
        "On Wednesday I have history and art.",
      ],
      0,
      "Dienstag means Tuesday, Geschichte means history, and Kunst means art.",
    ),
  ],
};
