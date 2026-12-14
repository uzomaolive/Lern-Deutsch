import type { Lesson } from "../../../schema";
import { fill1, listen, mc, wo } from "../lesson-helpers";

export const imHotel: Lesson = {
  id: "im-hotel",
  title: "Im Hotel",
  summary:
    "Check in, ask for room requests, talk about breakfast, make polite complaints, and find solutions at a hotel.",
  status: "ready",
  sections: [
    {
      heading: "Anreise und Check-in",
      blocks: [
        {
          type: "paragraph",
          text: "At the hotel reception (die Rezeption), say that you have a reservation and give your name. The receptionist asks Auf welchen Namen? (Under what name?) and asks for your ID or confirmation. Then you get your key and information about breakfast and the lift.",
        },
        {
          type: "table",
          caption: "Sätze an der Rezeption",
          head: ["Deutsch", "Englisch"],
          rows: [
            ["Guten Tag, ich habe ein Zimmer reserviert.", "Hello, I have booked a room."],
            ["Auf welchen Namen?", "Under what name?"],
            ["Hier ist meine Bestätigung.", "Here is my confirmation."],
            ["Wann ist das Frühstück?", "When is breakfast?"],
            ["Wo ist der Aufzug?", "Where is the lift?"],
            ["Kann ich mein Gepäck hier lassen?", "Can I leave my luggage here?"],
          ],
        },
        {
          type: "example",
          de: "Guten Abend, ich habe ein Doppelzimmer für zwei Nächte reserviert. Mein Name ist Weber.",
          en: "Good evening, I have reserved a double room for two nights. My name is Weber.",
        },
        {
          type: "example",
          de: "Der Check-out ist um elf Uhr. Kann ich mein Gepäck bis drei Uhr hier lassen?",
          en: "Check-out is at eleven. Can I leave my luggage here until three?",
        },
        {
          type: "tip",
          text: "The standard answer to Auf welchen Namen? is Auf den Namen Weber, or simply Mein Name ist Weber.",
        },
      ],
    },
    {
      heading: "Zimmerwünsche und Ausstattung",
      blocks: [
        {
          type: "paragraph",
          text: "Hotel rooms come as ein Einzelzimmer, ein Doppelzimmer, or ein Familienzimmer. Say what you need with Ich hätte gern ... or Ich möchte ...: Ich hätte gern ein ruhiges Zimmer. For a polite request to the staff, use Könnten Sie ...?: Könnten Sie mir bitte ein Zustellbett bringen?",
        },
        {
          type: "table",
          caption: "Zimmer und Wünsche",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["das Einzelzimmer", "the single room", "Ich brauche ein Einzelzimmer für eine Nacht."],
            ["das Doppelzimmer", "the double room", "Wir haben ein Doppelzimmer mit Balkon."],
            ["das Zustellbett", "the extra bed", "Kann ich ein Zustellbett für mein Kind bekommen?"],
            ["die Klimaanlage", "the air conditioning", "Hat das Zimmer eine Klimaanlage?"],
            ["das Frühstück", "the breakfast", "Ist das Frühstück im Preis enthalten?"],
            ["die Rezeption", "the reception", "An der Rezeption bekomme ich den Schlüssel."],
          ],
        },
        {
          type: "example",
          de: "Ich hätte gern ein ruhiges Zimmer mit Blick auf den Garten.",
          en: "I would like a quiet room with a view of the garden.",
        },
        {
          type: "example",
          de: "Könnten Sie mir bitte ein Zustellbett bringen?",
          en: "Could you please bring me an extra bed?",
        },
        {
          type: "tip",
          text: "Use Ich hätte gern ... for wishes and Könnten Sie mir bitte ...? for requests to the staff. Both sound polite and friendly.",
        },
      ],
    },
    {
      heading: "Frühstück und Hotelalltag",
      blocks: [
        {
          type: "paragraph",
          text: "Ask about breakfast time and place: Wann gibt es Frühstück? Wo ist der Frühstücksraum? Use es gibt for what is available: Es gibt ein Büffet, Kaffee und Tee. Other useful questions are Wie lautet das WLAN-Passwort? and Wann putzen Sie das Zimmer?",
        },
        {
          type: "table",
          caption: "Frühstück und Service",
          head: ["Frage", "Antwort", "Englisch"],
          rows: [
            ["Wann gibt es Frühstück?", "Von sieben bis zehn Uhr.", "When is breakfast? From seven to ten."],
            ["Wo ist der Frühstücksraum?", "Im Erdgeschoss, gleich links.", "Where is the breakfast room? On the ground floor, right on the left."],
            ["Wie lautet das WLAN-Passwort?", "Das Passwort steht auf Ihrer Karte.", "What is the Wi-Fi password? The password is on your card."],
            ["Bekommen wir noch Handtücher?", "Ja, ich bringe sie sofort.", "Can we get more towels? Yes, I will bring them right away."],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, wo gibt es Frühstück?",
          en: "Excuse me, where is breakfast served?",
        },
        {
          type: "example",
          de: "Das Frühstück ist im Erdgeschoss. Es gibt Brot, Käse, Obst und Müsli.",
          en: "Breakfast is on the ground floor. There is bread, cheese, fruit, and muesli.",
        },
        {
          type: "tip",
          text: "Es gibt means there is or there are. Im Erdgeschoss means on the ground floor. Both phrases are useful in any hotel.",
        },
      ],
    },
    {
      heading: "Beschwerden und Lösungen",
      blocks: [
        {
          type: "paragraph",
          text: "When something in your room is not working, stay polite and describe the problem clearly. Start with Entschuldigung, ich habe ein Problem, then say what is wrong: Die Heizung funktioniert nicht. Das Zimmer ist sehr laut. Ask for a solution with a polite question: Könnten Sie sich darum kümmern? Kann ich ein anderes Zimmer bekommen?",
        },
        {
          type: "table",
          caption: "Beschwerden und Reaktionen",
          head: ["Beschwerde", "Höfliche Bitte", "Lösung"],
          rows: [
            ["Die Heizung funktioniert nicht.", "Könnten Sie das bitte reparieren?", "Ich schicke sofort einen Techniker."],
            ["Das Zimmer ist zu laut.", "Kann ich ein anderes Zimmer bekommen?", "Wir haben noch ein ruhiges Zimmer."],
            ["Es gibt kein warmes Wasser.", "Könnten Sie sich darum kümmern?", "Das tut mir leid, ich schicke jemanden."],
            ["Das WLAN funktioniert nicht.", "Wie lautet das Passwort?", "Hier ist das Passwort."],
            ["Im Bad gibt es keine Handtücher.", "Könnten Sie mir bitte Handtücher bringen?", "Natürlich, ich bringe sie sofort."],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, die Heizung in Zimmer 12 funktioniert nicht. Könnten Sie das bitte reparieren?",
          en: "Excuse me, the heating in room 12 is not working. Could you please repair it?",
        },
        {
          type: "example",
          de: "Das Zimmer ist sehr laut. Kann ich bitte ein anderes Zimmer bekommen?",
          en: "The room is very loud. Can I please get another room?",
        },
        {
          type: "tip",
          text: "Start complaints with Entschuldigung and use a polite question such as Könnten Sie ...? or Kann ich ...? This sounds friendly and helps you get a solution quickly.",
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
            ["Auf welchem Namen?", "Auf welchen Namen?", "The question uses the accusative after auf: Auf welchen Namen? The answer is Auf den Namen Weber."],
            ["Ich hätte gern ein ruhig Zimmer.", "Ich hätte gern ein ruhiges Zimmer.", "After ein, a neuter adjective takes the ending -es: ein ruhiges Zimmer."],
            ["Könnten Sie bringen mir bitte Handtücher?", "Könnten Sie mir bitte Handtücher bringen?", "With a modal verb, the infinitive bringen goes to the end."],
            ["Die Heizung funktioniert kein.", "Die Heizung funktioniert nicht.", "Use nicht to negate a verb: funktioniert nicht."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-hotel", de: "das Hotel", en: "the hotel", part: "noun n.", plural: "die Hotels", audio: true },
    { id: "die-rezeption", de: "die Rezeption", en: "the reception", part: "noun f.", plural: "die Rezeptionen", audio: true },
    { id: "das-einzelzimmer", de: "das Einzelzimmer", en: "the single room", part: "noun n.", plural: "die Einzelzimmer", audio: true },
    { id: "das-doppelzimmer", de: "das Doppelzimmer", en: "the double room", part: "noun n.", plural: "die Doppelzimmer", audio: true },
    { id: "das-fruehstueck", de: "das Frühstück", en: "the breakfast", part: "noun n.", plural: "die Frühstücke", audio: true },
    { id: "die-bestaetigung", de: "die Bestätigung", en: "the confirmation", part: "noun f.", plural: "die Bestätigungen", audio: true },
    { id: "der-schluessel", de: "der Schlüssel", en: "the key", part: "noun m.", plural: "die Schlüssel", audio: true },
    { id: "das-handtuch", de: "das Handtuch", en: "the towel", part: "noun n.", plural: "die Handtücher", audio: true },
    { id: "der-aufzug", de: "der Aufzug", en: "the lift", part: "noun m.", plural: "die Aufzüge", audio: true },
    { id: "die-heizung", de: "die Heizung", en: "the heating", part: "noun f.", plural: "die Heizungen", audio: true },
    { id: "die-beschwerde", de: "die Beschwerde", en: "the complaint", part: "noun f.", plural: "die Beschwerden", audio: true },
    { id: "sich-beschweren", de: "sich beschweren", en: "to complain", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "ih01",
      "Übung 1: Check-in",
      "Sie stehen an der Rezeption. Was sagen Sie?",
      "Wählen Sie den passenden Satz.",
      [
        "Guten Tag, ich habe ein Zimmer reserviert.",
        "Guten Tag, ich möchte die Rechnung bezahlen.",
        "Guten Tag, wo ist der Bahnhof?",
      ],
      0,
      "At check-in you say that you have a reservation: Ich habe ein Zimmer reserviert.",
    ),
    mc(
      "ih02",
      "Übung 2: Höflich bitten",
      "Wählen Sie die höfliche Form.",
      "___ Sie mir bitte frische Handtücher bringen?",
      ["Könnten", "Kannst", "Möchtest"],
      0,
      "With the formal pronoun Sie, only Könnten Sie ...? is correct and polite. Kannst and Möchtest go with du.",
    ),
    fill1(
      "ih03",
      "Übung 3: Zimmerwunsch",
      "Ergänzen Sie das Adjektiv.",
      "Ich hätte gern ein ___ Zimmer.",
      "ruhiges",
      "Zimmer is neuter (das Zimmer). After ein, the adjective takes the ending -es: ein ruhiges Zimmer.",
      "ruhig, nach ein",
      "I would like a quiet room.",
    ),
    fill1(
      "ih04",
      "Übung 4: Beschwerde",
      "Ergänzen Sie das Verb.",
      "Die Heizung ___ nicht.",
      "funktioniert",
      "funktionieren means to work. Die Heizung funktioniert nicht means the heating is not working.",
      "funktionieren, sie",
      "The heating is not working.",
    ),
    fill1(
      "ih05",
      "Übung 5: Frühstück",
      "Ergänzen Sie die Präposition.",
      "Das Frühstück gibt es ___ Erdgeschoss.",
      "im",
      "im = in dem. With a location, use the dative: im Erdgeschoss.",
      "in + dem",
      "Breakfast is on the ground floor.",
    ),
    wo(
      "ih06",
      "Übung 6: An der Rezeption",
      "Bauen Sie den Satz.",
      ["Ich", "habe", "ein", "Doppelzimmer", "für", "zwei", "Nächte", "reserviert."],
      "The Perfekt uses habe in position 2 and the participle reserviert at the end.",
      "I have reserved a double room for two nights.",
    ),
    wo(
      "ih07",
      "Übung 7: Die Bitte",
      "Bauen Sie den Satz.",
      ["Könnten", "Sie", "mir", "bitte", "ein", "anderes", "Zimmer", "geben?"],
      "Könnten Sie ...? is a polite request. The infinitive geben stands at the end.",
      "Could you please give me another room?",
    ),
    listen(
      "ih08",
      "Übung 8: Hören",
      "Hören Sie die Beschwerde und wählen Sie die richtige Lösung.",
      "Die Heizung in meinem Zimmer funktioniert nicht. Könnten Sie das bitte reparieren?",
      [
        "Ich schicke sofort jemanden.",
        "Das Frühstück beginnt um acht Uhr.",
        "Der Aufzug ist dort rechts.",
      ],
      0,
      "The guest complains that the heating does not work and asks for a repair, so the hotel offers to send someone.",
    ),
  ],
};
