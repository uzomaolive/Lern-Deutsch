import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const amBahnhof: Lesson = {
  id: "am-bahnhof",
  title: "Am Bahnhof",
  summary:
    "Find your way around the station, understand announcements, buy tickets, and ask for help with delays and changes.",
  status: "ready",
  sections: [
    {
      heading: "Orientierung im Bahnhof",
      blocks: [
        {
          type: "paragraph",
          text: "At a German station, signs and announcements use a small set of key words: Abfahrt (departure), Ankunft (arrival), Gleis or Bahnsteig (platform), Umstieg (change), and Ausgang (exit). Ask for help with simple questions: Entschuldigung, wo ist Gleis 4? Wie komme ich zum Bahnsteig? Wo ist der Fahrkartenschalter?",
        },
        {
          type: "table",
          caption: "Wichtige Orte am Bahnhof",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["das Gleis / der Bahnsteig", "the platform", "Der Zug nach Berlin fährt von Gleis 7."],
            ["der Fahrkartenschalter", "the ticket counter", "Am Schalter kaufe ich die Fahrkarte."],
            ["der Automat", "the machine", "Ich kaufe ein Ticket am Automaten."],
            ["die Information", "the information desk", "Die Information ist in der Haupthalle."],
            ["die Anzeigetafel", "the departure board", "Auf der Anzeigetafel sehe ich die Abfahrtszeit."],
            ["die Gleisänderung", "the platform change", "Achtung, eine Gleisänderung! Der Zug fährt von Gleis 9."],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, wo finde ich Gleis 4?",
          en: "Excuse me, where do I find platform 4?",
        },
        {
          type: "example",
          de: "Der Fahrkartenschalter ist dort rechts neben der Information.",
          en: "The ticket counter is over there on the right next to the information desk.",
        },
        {
          type: "tip",
          text: "Use von + dative for the departure platform: Der Zug fährt von Gleis 5. Gleis and Bahnsteig are often used in the same way in announcements.",
        },
      ],
    },
    {
      heading: "Durchsagen verstehen",
      blocks: [
        {
          type: "paragraph",
          text: "Station announcements are short and often use the present tense for a future departure: Der Zug nach Hamburg fährt heute von Gleis 6 ab. Listen for key words such as Gleis, Verspätung, ausfallen, and Gleisänderung. If a train is cancelled, ask for an alternative connection.",
        },
        {
          type: "table",
          caption: "Durchsagen am Bahnhof",
          head: ["Durchsage", "Bedeutung", "Was tun?"],
          rows: [
            ["Der Zug hat 15 Minuten Verspätung.", "The train is 15 minutes late.", "Wait on the platform."],
            ["Der Zug fällt aus.", "The train is cancelled.", "Ask for an alternative connection."],
            ["Der Zug fährt von Gleis 9 statt Gleis 7.", "The train leaves from platform 9 instead of 7.", "Go to platform 9."],
            ["Der Zug endet in Hamm.", "The train terminates in Hamm.", "Change trains if necessary."],
            ["Bitte einsteigen, Türen schließen!", "Please board, doors closing.", "Get on the train now."],
          ],
        },
        {
          type: "example",
          de: "Achtung, der Regionalzug nach Bonn hat zehn Minuten Verspätung.",
          en: "Attention, the regional train to Bonn is ten minutes late.",
        },
        {
          type: "example",
          de: "Der Intercity nach Basel fährt heute von Gleis 8 ab.",
          en: "The Intercity to Basel leaves from platform 8 today.",
        },
        {
          type: "tip",
          text: "Listen for the three key words: Gleis (platform), Verspätung (delay), and Gleisänderung (platform change). They tell you where to go and when.",
        },
      ],
    },
    {
      heading: "Fahrkarten kaufen und sich erkundigen",
      blocks: [
        {
          type: "paragraph",
          text: "You can buy tickets at the counter (am Schalter) or at a machine (am Automaten). At the counter, say your destination and whether you want a single ticket or a return ticket. Ask about the time, the platform, and changes. At the machine, choose the destination and pay by card or in cash.",
        },
        {
          type: "table",
          caption: "Am Fahrkartenschalter",
          head: ["Deutsch", "Englisch"],
          rows: [
            ["Ich möchte eine Fahrkarte nach Köln, bitte.", "I would like a ticket to Cologne, please."],
            ["Einfach oder hin und zurück?", "One way or return?"],
            ["Was kostet das?", "How much is it?"],
            ["Kann ich mit Karte zahlen?", "Can I pay by card?"],
            ["Muss ich umsteigen?", "Do I have to change trains?"],
            ["Von welchem Gleis fährt der Zug?", "Which platform does the train leave from?"],
          ],
        },
        {
          type: "example",
          de: "Guten Tag, ich brauche eine Rückfahrkarte nach Freiburg.",
          en: "Hello, I need a return ticket to Freiburg.",
        },
        {
          type: "example",
          de: "Entschuldigung, können Sie mir helfen? Ich verstehe die Durchsage nicht.",
          en: "Excuse me, can you help me? I do not understand the announcement.",
        },
        {
          type: "tip",
          text: "The question Von welchem Gleis fährt der Zug? uses von + dative: von welchem Gleis. Answer with von Gleis 5.",
        },
      ],
    },
    {
      heading: "Verspätung, Umstieg und Hilfe",
      blocks: [
        {
          type: "paragraph",
          text: "When something goes wrong, stay calm and ask a staff member. Describe the problem and ask for a solution: Mein Zug hat 20 Minuten Verspätung. Verpasse ich meinen Anschluss? Gibt es eine andere Verbindung? Use umsteigen for changing trains, einsteigen for getting on, and aussteigen for getting off.",
        },
        {
          type: "table",
          caption: "Probleme und Lösungen",
          head: ["Problem", "Frage", "Lösung"],
          rows: [
            ["Verspätung", "Wie viel Verspätung hat der Zug?", "Ich warte auf Gleis 5."],
            ["Anschluss verpasst", "Gibt es eine andere Verbindung?", "Ich nehme den nächsten Zug."],
            ["Gleisänderung", "Von welchem Gleis fährt der Zug jetzt?", "Ich gehe schnell zu Gleis 9."],
            ["Zug fällt aus", "Kann ich das Ticket umtauschen?", "Ich frage am Schalter."],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, ich habe meinen Anschluss verpasst. Gibt es eine andere Verbindung nach Ulm?",
          en: "Excuse me, I missed my connection. Is there another connection to Ulm?",
        },
        {
          type: "example",
          de: "Mein Zug hatte Verspätung, deshalb habe ich meinen Anschluss verpasst.",
          en: "My train was late, so I missed my connection.",
        },
        {
          type: "tip",
          text: "umsteigen, einsteigen, and aussteigen are separable verbs: Ich steige in Stuttgart um. Ich steige in den Zug ein. Ich steige am Hauptbahnhof aus.",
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
            ["Der Zug fährt aus Gleis 5.", "Der Zug fährt von Gleis 5 ab.", "Use von + dative for the platform and abfahren for a departure."],
            ["Der Zug ist 10 Minuten Verspätung.", "Der Zug hat 10 Minuten Verspätung.", "Use haben with Verspätung: Der Zug hat Verspätung."],
            ["Ich verpasse mein Anschluss.", "Ich verpasse meinen Anschluss.", "der Anschluss is masculine; in the accusative it becomes meinen Anschluss."],
            ["Der Zug ausfällt heute.", "Der Zug fällt heute aus.", "ausfallen is separable: the prefix aus goes to the end."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "der-bahnhof", de: "der Bahnhof", en: "the station", part: "noun m.", plural: "die Bahnhöfe", audio: true },
    { id: "das-gleis", de: "das Gleis", en: "the platform, the track", part: "noun n.", plural: "die Gleise", audio: true },
    { id: "die-durchsage", de: "die Durchsage", en: "the announcement", part: "noun f.", plural: "die Durchsagen", audio: true },
    { id: "die-verspaetung", de: "die Verspätung", en: "the delay", part: "noun f.", plural: "die Verspätungen", audio: true },
    { id: "der-anschluss", de: "der Anschluss", en: "the connection", part: "noun m.", plural: "die Anschlüsse", audio: true },
    { id: "die-gleisaenderung", de: "die Gleisänderung", en: "the platform change", part: "noun f.", plural: "die Gleisänderungen", audio: true },
    { id: "der-fahrkartenschalter", de: "der Fahrkartenschalter", en: "the ticket counter", part: "noun m.", plural: "die Fahrkartenschalter", audio: true },
    { id: "umsteigen", de: "umsteigen", en: "to change trains", part: "verb", audio: true },
    { id: "einsteigen", de: "einsteigen", en: "to get on, to board", part: "verb", audio: true },
    { id: "aussteigen", de: "aussteigen", en: "to get off", part: "verb", audio: true },
    { id: "verpassen", de: "verpassen", en: "to miss", part: "verb", audio: true },
    { id: "ausfallen", de: "ausfallen", en: "to be cancelled", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "bh01",
      "Übung 1: Durchsage",
      "Was bedeutet die Durchsage?",
      "Der Zug nach Bonn fährt von Gleis 9.",
      [
        "The train to Bonn leaves from platform 9.",
        "The train to Bonn is cancelled.",
        "The train to Bonn is 9 minutes late.",
      ],
      0,
      "von Gleis 9 means from platform 9.",
    ),
    mc(
      "bh02",
      "Übung 2: Verspätung",
      "Wählen Sie das richtige Verb.",
      "Der Zug ___ 20 Minuten Verspätung.",
      ["hat", "ist", "fährt"],
      0,
      "In German you say Der Zug hat Verspätung.",
    ),
    fill1(
      "bh03",
      "Übung 3: Umsteigen",
      "Ergänzen Sie das Verb.",
      "Wir müssen in Köln ___.",
      "umsteigen",
      "umsteigen means to change trains. With müssen, the infinitive goes to the end: Wir müssen in Köln umsteigen.",
      "to change trains",
      "We have to change trains in Cologne.",
    ),
    fill1(
      "bh04",
      "Übung 4: Gleis",
      "Ergänzen Sie die Präposition.",
      "Der Zug fährt ___ Gleis 5 ab.",
      "von",
      "Use von + dative for the platform: Der Zug fährt von Gleis 5 ab.",
      "___ Gleis 5",
      "The train leaves from platform 5.",
    ),
    wo(
      "bh05",
      "Übung 5: Die Durchsage",
      "Bauen Sie den Satz.",
      ["Der", "Zug", "nach", "Berlin", "hat", "zehn", "Minuten", "Verspätung."],
      "The subject is Der Zug nach Berlin. The finite verb hat is in position 2, and Minuten Verspätung follows.",
      "The train to Berlin is ten minutes late.",
    ),
    wo(
      "bh06",
      "Übung 6: Am Schalter",
      "Bauen Sie den Satz.",
      ["Ich", "möchte", "eine", "Fahrkarte", "nach", "Köln,", "bitte."],
      "The modal verb möchte is in position 2, and the object eine Fahrkarte nach Köln follows.",
      "I would like a ticket to Cologne, please.",
    ),
    {
      ...match(
        "bh07",
        "Übung 7: Bahnhof",
        "Verbinden Sie Deutsch und Englisch.",
        [
          ["die Durchsage", "the announcement"],
          ["das Gleis", "the platform"],
          ["die Verspätung", "the delay"],
          ["umsteigen", "to change trains"],
          ["ausfallen", "to be cancelled"],
        ],
      ),
      explain:
        "Listen for these words in station announcements: die Durchsage is the announcement, das Gleis the platform, die Verspätung the delay, umsteigen means to change trains, and ausfallen means to be cancelled.",
    },
    listen(
      "bh08",
      "Übung 8: Hören",
      "Hören Sie die Durchsage und wählen Sie die richtige Antwort.",
      "Achtung, der Zug nach München fährt heute von Gleis 12 statt Gleis 4.",
      [
        "Der Zug fährt von einem anderen Gleis.",
        "Der Zug fällt heute aus.",
        "Der Zug hat zwölf Minuten Verspätung.",
      ],
      0,
      "von Gleis 12 statt Gleis 4 means there is a platform change (Gleisänderung).",
    ),
  ],
};
