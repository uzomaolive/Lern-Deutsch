/**
 * Survival phrases for everyday situations in German-speaking countries.
 * This is shared reference content, not part of the A1 or A2 course progress
 * model. All categories are practical, bilingual, and checked by tests.
 */

export type SurvivalCategoryId =
  | "supermarket"
  | "doctor"
  | "train-station"
  | "immigration-office"
  | "work"
  | "bank"
  | "apartment"
  | "appointments";

export type SurvivalRegister = "formal" | "informal" | "neutral";

export interface BilingualText {
  de: string;
  en: string;
}

export interface SurvivalPhrase {
  de: string;
  en: string;
  register: SurvivalRegister;
  /** Optional usage note in German and English. */
  note?: BilingualText;
}

export interface DialogueLine {
  /** Speaker label in German, for example the role or a first name. */
  speaker: string;
  /** English description of the speaker's role. */
  role: string;
  de: string;
  en: string;
  register: SurvivalRegister;
  /** Optional tone or grammar note in German and English. */
  note?: BilingualText;
}

export interface SurvivalCategory {
  id: SurvivalCategoryId;
  title: string;
  titleDe: string;
  intro: BilingualText;
  phrases: SurvivalPhrase[];
  /** Dominant register for the whole conversation. */
  dialogueRegister: "formal" | "informal";
  dialogue: DialogueLine[];
  tips: BilingualText[];
}

export const survivalCategories: SurvivalCategory[] = [
  {
    id: "supermarket",
    title: "At the supermarket",
    titleDe: "Im Supermarkt",
    intro: {
      de: "Im Supermarkt kauft man Lebensmittel, Getränke und Dinge für den Alltag. An der Kasse fragt man oft nach einer Tüte, einer Kundenkarte oder nach Bargeld.",
      en: "In the supermarket you buy food, drinks, and everyday items. At the checkout you are often asked about a bag, a loyalty card, or cash.",
    },
    phrases: [
      {
        de: "Entschuldigung, wo finde ich das Brot?",
        en: "Excuse me, where can I find the bread?",
        register: "formal",
        note: {
          de: "Höfliche Frage an Personal oder andere Kundinnen und Kunden.",
          en: "A polite question to staff or other shoppers.",
        },
      },
      {
        de: "Ich suche Milch ohne Laktose.",
        en: "I am looking for lactose-free milk.",
        register: "neutral",
      },
      {
        de: "Haben Sie eine Tüte?",
        en: "Do you have a bag?",
        register: "formal",
        note: {
          de: "Tüte ist das übliche Wort für eine Tragetasche.",
          en: "Tüte is the common word for a carrier bag.",
        },
      },
      {
        de: "Wie hoch ist das Pfand?",
        en: "What is the deposit?",
        register: "neutral",
        note: {
          de: "Pfand ist ein Pfandgeld auf viele Flaschen und Dosen. Leere Behälter gibt man im Laden zurück.",
          en: "Pfand is a deposit on many bottles and cans. You return empty containers at the shop.",
        },
      },
      {
        de: "Kann ich mit Karte zahlen?",
        en: "Can I pay by card?",
        register: "neutral",
        note: {
          de: "Kartenzahlung ist fast überall möglich, Bargeld bleibt aber praktisch.",
          en: "Card payment is accepted almost everywhere, but cash is still handy.",
        },
      },
      {
        de: "Bezahlen Sie bar oder mit Karte?",
        en: "Are you paying in cash or by card?",
        register: "formal",
      },
      {
        de: "Können Sie mir helfen?",
        en: "Can you help me?",
        register: "formal",
      },
      {
        de: "Wo ist die Kasse?",
        en: "Where is the checkout?",
        register: "neutral",
      },
    ],
    dialogueRegister: "formal",
    dialogue: [
      {
        speaker: "Kundin",
        role: "customer",
        de: "Guten Tag, entschuldigen Sie. Wo finde ich die Nudeln?",
        en: "Good afternoon, excuse me. Where can I find the pasta?",
        register: "formal",
        note: {
          de: "Entschuldigen Sie ist eine höfliche Art, jemanden anzusprechen.",
          en: "Entschuldigen Sie is a polite way to get someone's attention.",
        },
      },
      {
        speaker: "Kassierer",
        role: "cashier",
        de: "Guten Tag. Die Nudeln finden Sie in Gang drei, links neben dem Reis.",
        en: "Good afternoon. You will find the pasta in aisle three, on the left next to the rice.",
        register: "formal",
        note: {
          de: "Gang bedeutet hier ein Regalweg im Geschäft.",
          en: "Gang here means an aisle in the shop.",
        },
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Danke. Haben Sie auch frisches Brot?",
        en: "Thank you. Do you also have fresh bread?",
        register: "formal",
      },
      {
        speaker: "Kassierer",
        role: "cashier",
        de: "Ja, die Bäckerei ist hinten rechts. Möchten Sie ein Laib oder Scheiben?",
        en: "Yes, the bakery is at the back on the right. Would you like a loaf or slices?",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Ein Laib, bitte. Und wo stehen die Eier?",
        en: "One loaf, please. And where are the eggs?",
        register: "neutral",
      },
      {
        speaker: "Kassierer",
        role: "cashier",
        de: "Die Eier finden Sie bei den Milchprodukten, gleich um die Ecke.",
        en: "You will find the eggs with the dairy products, just around the corner.",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Vielen Dank. Kann ich mit Karte zahlen?",
        en: "Many thanks. Can I pay by card?",
        register: "neutral",
      },
      {
        speaker: "Kassierer",
        role: "cashier",
        de: "Ja, natürlich. Haben Sie eine Kundenkarte?",
        en: "Yes, of course. Do you have a loyalty card?",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Nein, leider nicht. Ist Barzahlung auch möglich?",
        en: "No, unfortunately not. Is cash payment also possible?",
        register: "neutral",
      },
      {
        speaker: "Kassierer",
        role: "cashier",
        de: "Natürlich. Das macht zwölf Euro fünfzig. Brauchen Sie eine Tüte?",
        en: "Of course. That comes to twelve euros fifty. Do you need a bag?",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Nein, danke, ich habe eine Tasche dabei. Hier ist die Karte.",
        en: "No, thank you, I have a bag with me. Here is the card.",
        register: "neutral",
      },
      {
        speaker: "Kassierer",
        role: "cashier",
        de: "Danke, bitte stecken Sie die Karte in das Gerät. Auf Wiedersehen!",
        en: "Thank you, please insert the card into the terminal. Goodbye!",
        register: "formal",
      },
    ],
    tips: [
      {
        de: "In Deutschland gibt es auf viele Flaschen und Dosen ein Pfand. Leere Behälter geben Sie im Supermarkt zurück und bekommen das Geld an der Kasse.",
        en: "In Germany many bottles and cans carry a deposit (Pfand). You return empty containers at the supermarket and get the money back at the checkout.",
      },
      {
        de: "Sonntags sind die meisten Supermärkte geschlossen, deshalb plant man den Einkauf besser für einen anderen Tag.",
        en: "Most supermarkets are closed on Sundays, so it is better to plan shopping for another day.",
      },
    ],
  },
  {
    id: "doctor",
    title: "At the doctor's office",
    titleDe: "Beim Arzt",
    intro: {
      de: "Beim Arzt beschreibt man zuerst die Beschwerden und die Dauer. Danach folgen Untersuchung, Diagnose und ein Rezept oder eine Krankschreibung.",
      en: "At the doctor's office you first describe your symptoms and how long you have had them. Then come the examination, diagnosis, and a prescription or sick note.",
    },
    phrases: [
      {
        de: "Ich habe seit zwei Tagen Kopfschmerzen.",
        en: "I have had a headache for two days.",
        register: "neutral",
        note: {
          de: "Nach seit steht der Dativ. Für eine Zeit, die in der Vergangenheit beginnt und andauert, nutzt man das Präsens.",
          en: "Seit takes the dative. For a period that began in the past and continues, German uses the present tense.",
        },
      },
      {
        de: "Ich fühle mich nicht gut.",
        en: "I do not feel well.",
        register: "neutral",
      },
      {
        de: "Können Sie mich heute noch untersuchen?",
        en: "Can you examine me today?",
        register: "formal",
      },
      {
        de: "Tut das weh?",
        en: "Does that hurt?",
        register: "neutral",
      },
      {
        de: "Nehmen Sie regelmäßig Medikamente?",
        en: "Do you take medication regularly?",
        register: "formal",
      },
      {
        de: "Brauchen Sie eine Krankschreibung?",
        en: "Do you need a sick note?",
        register: "formal",
        note: {
          de: "Eine Krankschreibung bestätigt dem Arbeitgeber, dass man krank ist und nicht arbeiten kann.",
          en: "A Krankschreibung confirms to the employer that someone is ill and cannot work.",
        },
      },
      {
        de: "Können Sie mir ein Rezept ausstellen?",
        en: "Can you write me a prescription?",
        register: "formal",
        note: {
          de: "Rezept bedeutet hier ein ärztliches Rezept für Medikamente, nicht ein Kochrezept.",
          en: "Rezept here means a doctor's prescription for medicine, not a cooking recipe.",
        },
      },
      {
        de: "Ich bin gegen Penicillin allergisch.",
        en: "I am allergic to penicillin.",
        register: "neutral",
      },
    ],
    dialogueRegister: "formal",
    dialogue: [
      {
        speaker: "Ärztin",
        role: "doctor",
        de: "Guten Tag, nehmen Sie bitte Platz. Was führt Sie heute zu mir?",
        en: "Good afternoon, please take a seat. What brings you here today?",
        register: "formal",
        note: {
          de: "Was führt Sie heute zu mir ist eine höfliche Frage nach dem Grund des Besuchs.",
          en: "Was führt Sie heute zu mir is a polite way to ask about the reason for the visit.",
        },
      },
      {
        speaker: "Patient",
        role: "patient",
        de: "Guten Tag, Frau Doktor. Ich habe seit drei Tagen Halsschmerzen und Fieber.",
        en: "Good afternoon, Doctor. I have had a sore throat and a fever for three days.",
        register: "formal",
      },
      {
        speaker: "Ärztin",
        role: "doctor",
        de: "Haben Sie auch Husten oder Schluckbeschwerden?",
        en: "Do you also have a cough or difficulty swallowing?",
        register: "formal",
      },
      {
        speaker: "Patient",
        role: "patient",
        de: "Ja, das Schlucken tut weh. Und ich fühle mich sehr müde.",
        en: "Yes, swallowing hurts. And I feel very tired.",
        register: "neutral",
        note: {
          de: "Das Schlucken ist ein nominalisiertes Verb und hat den Artikel das.",
          en: "Das Schlucken is a nominalised verb and takes the article das.",
        },
      },
      {
        speaker: "Ärztin",
        role: "doctor",
        de: "Bitte öffnen Sie den Mund und sagen Sie Ah.",
        en: "Please open your mouth and say ah.",
        register: "formal",
      },
      {
        speaker: "Patient",
        role: "patient",
        de: "Ist es etwas Ernstes?",
        en: "Is it something serious?",
        register: "neutral",
      },
      {
        speaker: "Ärztin",
        role: "doctor",
        de: "Nein, es ist eine Erkältung. Sie sollten zwei Tage zu Hause bleiben und viel trinken.",
        en: "No, it is a cold. You should stay at home for two days and drink plenty of fluids.",
        register: "formal",
      },
      {
        speaker: "Patient",
        role: "patient",
        de: "Brauche ich Antibiotika?",
        en: "Do I need antibiotics?",
        register: "neutral",
      },
      {
        speaker: "Ärztin",
        role: "doctor",
        de: "Nein, bei einer Erkältung helfen Antibiotika nicht. Ich verschreibe Ihnen ein Medikament gegen die Halsschmerzen.",
        en: "No, antibiotics do not help with a cold. I will prescribe you a medicine for the sore throat.",
        register: "formal",
      },
      {
        speaker: "Patient",
        role: "patient",
        de: "Vielen Dank. Können Sie mir auch eine Krankschreibung geben?",
        en: "Thank you very much. Can you also give me a sick note?",
        register: "formal",
      },
      {
        speaker: "Ärztin",
        role: "doctor",
        de: "Natürlich. Die Krankschreibung bekommen Sie vorne an der Anmeldung. Gute Besserung!",
        en: "Of course. You will get the sick note at reception at the front. Get well soon!",
        register: "formal",
      },
      {
        speaker: "Patient",
        role: "patient",
        de: "Vielen Dank, Frau Doktor. Auf Wiedersehen.",
        en: "Thank you very much, Doctor. Goodbye.",
        register: "formal",
      },
    ],
    tips: [
      {
        de: "In Deutschland ruft man bei akuten Beschwerden oft zuerst in der Praxis an. Viele Praxen haben feste Sprechstunden und vergeben Termine.",
        en: "In Germany people with acute symptoms often call the practice first. Many practices have fixed consultation hours and give appointments.",
      },
      {
        de: "Notfälle gehen in die Notaufnahme des Krankenhauses oder rufen die 112. Für kleine Beschwerden ist die Hausarztpraxis die richtige Adresse.",
        en: "Emergencies go to the hospital emergency department or call 112. For minor complaints, the family doctor's practice is the right place.",
      },
    ],
  },
  {
    id: "train-station",
    title: "At the train station",
    titleDe: "Am Bahnhof",
    intro: {
      de: "Am Bahnhof kauft man Fahrkarten, sucht das richtige Gleis und fragt nach Verspätungen oder Umstiegen. Deutsche Züge haben oft eine Reservierung für bestimmte Plätze.",
      en: "At the train station you buy tickets, find the right platform, and ask about delays or changes of train. German trains often offer seat reservations.",
    },
    phrases: [
      {
        de: "Entschuldigen Sie, wann fährt der nächste Zug nach Berlin?",
        en: "Excuse me, when does the next train to Berlin leave?",
        register: "formal",
      },
      {
        de: "Von welchem Gleis fährt der Zug ab?",
        en: "Which platform does the train leave from?",
        register: "neutral",
        note: {
          de: "Gleis ist das deutsche Wort für Bahnsteig oder Zugspur.",
          en: "Gleis is the German word for platform or track.",
        },
      },
      {
        de: "Hin und zurück, bitte.",
        en: "A return ticket, please.",
        register: "neutral",
        note: {
          de: "Hin und zurück bedeutet eine Fahrt zum Ziel und wieder zurück.",
          en: "Hin und zurück means a trip to the destination and back again.",
        },
      },
      {
        de: "Einfach nach Köln, zweite Klasse, bitte.",
        en: "One way to Cologne, second class, please.",
        register: "neutral",
        note: {
          de: "Einfach bedeutet nur eine Fahrt ohne Rückfahrt.",
          en: "Einfach means a single journey without a return trip.",
        },
      },
      {
        de: "Hat der Zug Verspätung?",
        en: "Is the train delayed?",
        register: "neutral",
      },
      {
        de: "Muss ich in Köln umsteigen?",
        en: "Do I have to change trains in Cologne?",
        register: "neutral",
      },
      {
        de: "Ist dieser Platz noch frei?",
        en: "Is this seat still free?",
        register: "neutral",
      },
      {
        de: "Können Sie mir sagen, wo Gleis fünf ist?",
        en: "Can you tell me where platform five is?",
        register: "formal",
      },
    ],
    dialogueRegister: "formal",
    dialogue: [
      {
        speaker: "Reisende",
        role: "traveller",
        de: "Guten Tag. Ich möchte morgen nach Hamburg fahren. Können Sie mir sagen, wann der nächste Zug fährt?",
        en: "Good afternoon. I would like to travel to Hamburg tomorrow. Can you tell me when the next train leaves?",
        register: "formal",
      },
      {
        speaker: "Mitarbeiter",
        role: "ticket clerk",
        de: "Guten Tag. Der Intercity fährt morgen um 8:42 Uhr von Gleis sieben ab.",
        en: "Good afternoon. The Intercity leaves tomorrow at 8:42 from platform seven.",
        register: "neutral",
      },
      {
        speaker: "Reisende",
        role: "traveller",
        de: "Brauche ich eine Reservierung?",
        en: "Do I need a reservation?",
        register: "neutral",
      },
      {
        speaker: "Mitarbeiter",
        role: "ticket clerk",
        de: "Im Intercity ist die Reservierung nicht Pflicht, aber sie ist empfehlenswert.",
        en: "On the Intercity a reservation is not compulsory, but it is recommended.",
        register: "neutral",
      },
      {
        speaker: "Reisende",
        role: "traveller",
        de: "Dann nehme ich eine Reservierung für einen Fensterplatz. Was kostet die Fahrkarte?",
        en: "Then I will take a reservation for a window seat. How much is the ticket?",
        register: "neutral",
      },
      {
        speaker: "Mitarbeiter",
        role: "ticket clerk",
        de: "Hin und zurück in der zweiten Klasse kostet 89 Euro. Möchten Sie eine BahnCard?",
        en: "A return ticket in second class costs 89 euros. Would you like a BahnCard?",
        register: "formal",
        note: {
          de: "Die BahnCard ist eine Rabattkarte der Deutschen Bahn für Zugfahrten.",
          en: "The BahnCard is a discount card for train travel.",
        },
      },
      {
        speaker: "Reisende",
        role: "traveller",
        de: "Lohnt sich die BahnCard für mich?",
        en: "Is the BahnCard worth it for me?",
        register: "neutral",
      },
      {
        speaker: "Mitarbeiter",
        role: "ticket clerk",
        de: "Mit der BahnCard 25 sparen Sie 25 Prozent auf flexible Fahrkarten. Sie kostet 59 Euro pro Jahr.",
        en: "With the BahnCard 25 you save 25 percent on flexible tickets. It costs 59 euros per year.",
        register: "formal",
      },
      {
        speaker: "Reisende",
        role: "traveller",
        de: "Das lohnt sich für mich. Bitte einmal Hin und zurück mit BahnCard 25.",
        en: "That is worth it for me. One return ticket with BahnCard 25, please.",
        register: "neutral",
      },
      {
        speaker: "Mitarbeiter",
        role: "ticket clerk",
        de: "Gern. Soll ich Ihnen den Sitzplatz am Fenster oder am Gang reservieren?",
        en: "Gladly. Should I reserve the window seat or the aisle seat for you?",
        register: "formal",
      },
      {
        speaker: "Reisende",
        role: "traveller",
        de: "Am Fenster, bitte. Und können Sie mir sagen, ob der Zug pünktlich ist?",
        en: "Window, please. And can you tell me whether the train is on time?",
        register: "formal",
      },
      {
        speaker: "Mitarbeiter",
        role: "ticket clerk",
        de: "Laut Fahrplan ja. Bitte prüfen Sie am Morgen noch einmal die Anzeige. Gute Reise!",
        en: "According to the timetable, yes. Please check the display again in the morning. Have a good trip!",
        register: "formal",
      },
    ],
    tips: [
      {
        de: "Vor der Fahrt sollten Sie die Gleisnummer auf den Anzeigen prüfen. Kurzfristige Gleisänderungen sind in Deutschland häufig.",
        en: "Before you travel, check the platform number on the displays. Last-minute platform changes are common in Germany.",
      },
      {
        de: "In Fernzügen braucht man für die erste Klasse eine andere Fahrkarte als für die zweite Klasse. Wer viel reist, kann mit einer BahnCard sparen.",
        en: "On long-distance trains you need a different ticket for first class than for second class. If you travel often, a BahnCard can save you money.",
      },
    ],
  },
  {
    id: "immigration-office",
    title: "At the immigration office",
    titleDe: "Bei der Ausländerbehörde",
    intro: {
      de: "Bei der Ausländerbehörde beantragt man Aufenthaltstitel, meldet Veränderungen und bringt wichtige Dokumente mit. Termine sind oft knapp, deshalb lohnt sich eine gute Vorbereitung.",
      en: "At the immigration office you apply for residence permits, report changes, and bring important documents. Appointments are often scarce, so good preparation pays off.",
    },
    phrases: [
      {
        de: "Ich habe einen Termin um zehn Uhr.",
        en: "I have an appointment at ten o'clock.",
        register: "neutral",
      },
      {
        de: "Ich möchte meinen Aufenthaltstitel verlängern.",
        en: "I would like to extend my residence permit.",
        register: "neutral",
      },
      {
        de: "Welche Dokumente muss ich mitbringen?",
        en: "Which documents do I need to bring?",
        register: "neutral",
      },
      {
        de: "Ich habe alle Unterlagen dabei.",
        en: "I have all the documents with me.",
        register: "neutral",
      },
      {
        de: "Können Sie mir bitte das Formular geben?",
        en: "Can you please give me the form?",
        register: "formal",
      },
      {
        de: "Wo muss ich unterschreiben?",
        en: "Where do I have to sign?",
        register: "neutral",
      },
      {
        de: "Wann bekomme ich die Antwort?",
        en: "When will I get the answer?",
        register: "neutral",
      },
      {
        de: "Bitte sprechen Sie langsam.",
        en: "Please speak slowly.",
        register: "formal",
      },
    ],
    dialogueRegister: "formal",
    dialogue: [
      {
        speaker: "Sachbearbeiter",
        role: "caseworker",
        de: "Guten Morgen. Sie haben einen Termin um zehn Uhr? Darf ich bitte Ihren Ausweis sehen?",
        en: "Good morning. You have an appointment at ten o'clock? May I please see your ID?",
        register: "formal",
      },
      {
        speaker: "Antragstellerin",
        role: "applicant",
        de: "Guten Morgen. Ja, hier ist mein Ausweis. Das Formular habe ich auch ausgefüllt.",
        en: "Good morning. Yes, here is my ID. I have also filled in the form.",
        register: "formal",
      },
      {
        speaker: "Sachbearbeiter",
        role: "caseworker",
        de: "Danke. Ihr Aufenthaltstitel läuft im Mai ab? Möchten Sie ihn verlängern?",
        en: "Thank you. Your residence permit expires in May? Would you like to extend it?",
        register: "formal",
      },
      {
        speaker: "Antragstellerin",
        role: "applicant",
        de: "Ja, genau. Hier sind alle Unterlagen für Sie: der Mietvertrag, der Arbeitsvertrag und meine Versicherungskarte.",
        en: "Yes, exactly. Here are all the documents for you: the rental contract, the employment contract, and my insurance card.",
        register: "formal",
      },
      {
        speaker: "Sachbearbeiter",
        role: "caseworker",
        de: "Sehr gut. Fehlt noch ein aktuelles Foto. Haben Sie eines mitgebracht?",
        en: "Very good. We still need a recent photo. Did you bring one?",
        register: "formal",
      },
      {
        speaker: "Antragstellerin",
        role: "applicant",
        de: "Ja, hier bitte. Reicht das Foto?",
        en: "Yes, here you go. Is the photo sufficient?",
        register: "neutral",
      },
      {
        speaker: "Sachbearbeiter",
        role: "caseworker",
        de: "Das Foto ist in Ordnung. Wie lange wohnen Sie schon in München?",
        en: "The photo is fine. How long have you lived in Munich?",
        register: "formal",
      },
      {
        speaker: "Antragstellerin",
        role: "applicant",
        de: "Seit zwei Jahren. Ich arbeite als Krankenschwester im Krankenhaus.",
        en: "For two years. I work as a nurse at the hospital.",
        register: "neutral",
      },
      {
        speaker: "Sachbearbeiter",
        role: "caseworker",
        de: "Danke. Die Bearbeitung dauert etwa vier Wochen. Wir schicken Ihnen eine Nachricht, sobald der neue Aufenthaltstitel fertig ist.",
        en: "Thank you. Processing takes about four weeks. We will send you a message as soon as the new residence permit is ready.",
        register: "formal",
      },
      {
        speaker: "Antragstellerin",
        role: "applicant",
        de: "Kann ich in dieser Zeit mit meinem alten Aufenthaltstitel weiterarbeiten?",
        en: "Can I keep working with my old residence permit during this time?",
        register: "neutral",
      },
      {
        speaker: "Sachbearbeiter",
        role: "caseworker",
        de: "Sie bekommen eine Fiktionsbescheinigung. Damit dürfen Sie weiterarbeiten, bis die Entscheidung da ist.",
        en: "You will receive a temporary certificate. It allows you to keep working until the decision is made.",
        register: "formal",
        note: {
          de: "Eine Fiktionsbescheinigung bestätigt, dass der Aufenthalt während der Bearbeitung vorläufig erlaubt ist.",
          en: "A Fiktionsbescheinigung confirms that your stay is provisionally permitted while the application is being processed.",
        },
      },
      {
        speaker: "Antragstellerin",
        role: "applicant",
        de: "Vielen Dank für Ihre Hilfe. Auf Wiedersehen!",
        en: "Thank you very much for your help. Goodbye!",
        register: "formal",
      },
    ],
    tips: [
      {
        de: "Bringen Sie zu jedem Termin alle Originaldokumente und Kopien mit. Fehlt ein Papier, kann der Termin oft nicht abgeschlossen werden.",
        en: "Bring all original documents and copies to every appointment. If a paper is missing, the appointment often cannot be completed.",
      },
      {
        de: "Viele Behörden vergeben Termine online oder telefonisch. Bewahren Sie alle Briefe und Bescheinigungen auf, bis die Entscheidung schriftlich da ist.",
        en: "Many authorities issue appointments online or by phone. Keep all letters and certificates until the decision arrives in writing.",
      },
    ],
  },
  {
    id: "work",
    title: "At work",
    titleDe: "Bei der Arbeit",
    intro: {
      de: "Im Arbeitsalltag spricht man mit Kolleginnen und Kollegen oft informell, mit Vorgesetzten und Kundinnen und Kunden eher formell. Hier gibt es typische Sätze für Besprechungen, Pausen und kleine Gefallen.",
      en: "In everyday work you often speak informally with colleagues, and more formally with managers and clients. Here are typical phrases for meetings, breaks, and small favours.",
    },
    phrases: [
      {
        de: "Hast du kurz Zeit?",
        en: "Do you have a moment?",
        register: "informal",
      },
      {
        de: "Kannst du mir bitte helfen?",
        en: "Can you please help me?",
        register: "informal",
      },
      {
        de: "Ich habe eine Frage zur Aufgabe.",
        en: "I have a question about the task.",
        register: "neutral",
      },
      {
        de: "Wann ist die Besprechung?",
        en: "When is the meeting?",
        register: "neutral",
      },
      {
        de: "Können wir das später besprechen?",
        en: "Can we discuss that later?",
        register: "neutral",
      },
      {
        de: "Ich mache das bis heute Nachmittag fertig.",
        en: "I will finish that by this afternoon.",
        register: "neutral",
      },
      {
        de: "Sag Bescheid, wenn du etwas brauchst.",
        en: "Let me know if you need anything.",
        register: "informal",
        note: {
          de: "Sag Bescheid ist eine informelle Aufforderung und bedeutet so viel wie melde dich.",
          en: "Sag Bescheid is an informal way to say let me know.",
        },
      },
      {
        de: "Hast du Lust auf einen Kaffee?",
        en: "Do you fancy a coffee?",
        register: "informal",
      },
    ],
    dialogueRegister: "informal",
    dialogue: [
      {
        speaker: "Lena",
        role: "colleague",
        de: "Hallo Tom! Hast du kurz Zeit? Ich habe eine Frage zum neuen Projekt.",
        en: "Hi Tom! Do you have a moment? I have a question about the new project.",
        register: "informal",
        note: {
          de: "Hallo, der Vorname und du sind unter Kolleginnen und Kollegen in vielen Firmen normal.",
          en: "Hallo, the first name, and du are normal among colleagues in many companies.",
        },
      },
      {
        speaker: "Tom",
        role: "colleague",
        de: "Klar, setz dich. Worum geht es?",
        en: "Sure, sit down. What is it about?",
        register: "informal",
      },
      {
        speaker: "Lena",
        role: "colleague",
        de: "Die Präsentation für Montag ist noch nicht fertig. Kannst du mir beim Layout helfen?",
        en: "The presentation for Monday is not finished yet. Can you help me with the layout?",
        register: "informal",
      },
      {
        speaker: "Tom",
        role: "colleague",
        de: "Na klar. Schick mir die Datei, dann schaue ich sie mir heute Nachmittag an.",
        en: "Of course. Send me the file, and I will look at it this afternoon.",
        register: "informal",
      },
      {
        speaker: "Lena",
        role: "colleague",
        de: "Super, danke! Hast du auch Zeit für ein kurzes Treffen um zwei?",
        en: "Great, thanks! Do you also have time for a short meeting at two?",
        register: "informal",
      },
      {
        speaker: "Tom",
        role: "colleague",
        de: "Um zwei habe ich leider eine Telefonkonferenz. Passt es dir auch um halb drei?",
        en: "At two I unfortunately have a phone conference. Would half past two work for you too?",
        register: "informal",
      },
      {
        speaker: "Lena",
        role: "colleague",
        de: "Ja, um halb drei passt es mir gut. Sollen wir uns in Raum zwei treffen?",
        en: "Yes, half past two works well for me. Shall we meet in room two?",
        register: "informal",
      },
      {
        speaker: "Tom",
        role: "colleague",
        de: "Gern. Bring bitte deinen Laptop mit, dann können wir die Datei direkt besprechen.",
        en: "Gladly. Please bring your laptop so we can discuss the file directly.",
        register: "informal",
      },
      {
        speaker: "Lena",
        role: "colleague",
        de: "Mach ich. Übrigens, hast du schon Mittagspause gemacht?",
        en: "I will. By the way, have you had your lunch break yet?",
        register: "informal",
        note: {
          de: "Mach ich ist die kurze Form von Das mache ich und im Alltag sehr üblich.",
          en: "Mach ich is short for Das mache ich and very common in everyday speech.",
        },
      },
      {
        speaker: "Tom",
        role: "colleague",
        de: "Noch nicht. Wollen wir nach dem Treffen zusammen etwas essen gehen?",
        en: "Not yet. Shall we go and eat something together after the meeting?",
        register: "informal",
      },
      {
        speaker: "Lena",
        role: "colleague",
        de: "Gute Idee. Die Kantine hat heute Suppe und Pasta.",
        en: "Good idea. The canteen has soup and pasta today.",
        register: "neutral",
      },
      {
        speaker: "Tom",
        role: "colleague",
        de: "Perfekt, dann bis um halb drei!",
        en: "Perfect, see you at half past two then!",
        register: "neutral",
      },
    ],
    tips: [
      {
        de: "In vielen deutschen Firmen duzen sich Kolleginnen und Kollegen, während neue Mitarbeitende oder Vorgesetzte zuerst gesiezt werden. Warte am besten, bis dir jemand das Du anbietet.",
        en: "In many German companies colleagues use du with each other, while new employees or managers are addressed with Sie at first. It is best to wait until someone offers you the informal du.",
      },
      {
        de: "Pausen sind in Deutschland oft kurz und fest geplant. Zur Mittagszeit trifft man sich häufig in der Kantine oder isst am Schreibtisch.",
        en: "Breaks in Germany are often short and scheduled. At lunchtime people often meet in the canteen or eat at their desks.",
      },
    ],
  },
  {
    id: "bank",
    title: "At the bank",
    titleDe: "Bei der Bank",
    intro: {
      de: "Bei der Bank eröffnet man ein Konto, holt sich eine Bankkarte und klärt Überweisungen oder Gebühren. Für die meisten Anliegen braucht man einen Termin und einen Ausweis.",
      en: "At the bank you open an account, get a bank card, and sort out transfers or fees. Most business requires an appointment and an ID.",
    },
    phrases: [
      {
        de: "Ich möchte ein Girokonto eröffnen.",
        en: "I would like to open a checking account.",
        register: "neutral",
        note: {
          de: "Ein Girokonto ist ein normales Konto für tägliche Zahlungen, Gehalt und Überweisungen.",
          en: "A Girokonto is a standard current account for daily payments, salary, and transfers.",
        },
      },
      {
        de: "Welche Unterlagen brauchen Sie von mir?",
        en: "Which documents do you need from me?",
        register: "formal",
      },
      {
        de: "Kostet das Konto eine monatliche Gebühr?",
        en: "Does the account cost a monthly fee?",
        register: "neutral",
      },
      {
        de: "Ich möchte Geld überweisen.",
        en: "I would like to transfer money.",
        register: "neutral",
      },
      {
        de: "Wie lange dauert die Überweisung?",
        en: "How long does the transfer take?",
        register: "neutral",
      },
      {
        de: "Meine Karte wurde gesperrt.",
        en: "My card has been blocked.",
        register: "neutral",
      },
      {
        de: "Können Sie mir bitte die Gebühren erklären?",
        en: "Can you please explain the fees to me?",
        register: "formal",
      },
      {
        de: "Ich habe meinen Ausweis und die Anmeldebestätigung dabei.",
        en: "I have my ID and the registration certificate with me.",
        register: "neutral",
        note: {
          de: "Die Anmeldebestätigung bekommt man bei der Anmeldung der Wohnung.",
          en: "You receive the registration certificate when you register your address.",
        },
      },
    ],
    dialogueRegister: "formal",
    dialogue: [
      {
        speaker: "Bankberater",
        role: "bank adviser",
        de: "Guten Tag. Sie möchten ein Girokonto eröffnen? Dann zeige ich Ihnen gern die passenden Angebote.",
        en: "Good afternoon. You would like to open a checking account? Then I will gladly show you the suitable options.",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Guten Tag. Ja, genau. Ich wohne seit Kurzem in Deutschland und brauche ein Konto für mein Gehalt.",
        en: "Good afternoon. Yes, exactly. I have lived in Germany for a short time and need an account for my salary.",
        register: "formal",
        note: {
          de: "Seit Kurzem bedeutet seit einer kurzen Zeit. Kurzem wird hier großgeschrieben.",
          en: "Seit Kurzem means for a short time. Kurzem is capitalised here as a noun-like adjective.",
        },
      },
      {
        speaker: "Bankberater",
        role: "bank adviser",
        de: "Dafür brauchen wir Ihren Ausweis und Ihre Anmeldebestätigung. Haben Sie beides dabei?",
        en: "For that we need your ID and your registration certificate. Do you have both with you?",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Ja, hier bitte. Ist das Konto kostenlos?",
        en: "Yes, here you go. Is the account free of charge?",
        register: "neutral",
      },
      {
        speaker: "Bankberater",
        role: "bank adviser",
        de: "Unser Basiskonto kostet drei Euro im Monat. Bei einem regelmäßigen Geldeingang ist das Konto für Sie kostenlos.",
        en: "Our basic account costs three euros a month. If money arrives regularly, the account is free for you.",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Das klingt gut. Bekomme ich auch eine Bankkarte?",
        en: "That sounds good. Will I also get a bank card?",
        register: "neutral",
      },
      {
        speaker: "Bankberater",
        role: "bank adviser",
        de: "Ja, die Bankkarte schicken wir Ihnen innerhalb von zehn Werktagen zu. Die PIN erhalten Sie separat.",
        en: "Yes, we will send you the bank card within ten working days. You will receive the PIN separately.",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Kann ich mit der Karte auch kontaktlos bezahlen?",
        en: "Can I also pay contactlessly with the card?",
        register: "neutral",
      },
      {
        speaker: "Bankberater",
        role: "bank adviser",
        de: "Oft ist eine Zahlung bis zu 50 Euro ohne PIN möglich. Bei größeren Beträgen geben Sie bitte die PIN ein.",
        en: "A payment of up to 50 euros is often possible without a PIN. For larger amounts, please enter the PIN.",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Und wie kann ich Geld auf mein Konto überweisen?",
        en: "And how can I transfer money to my account?",
        register: "neutral",
      },
      {
        speaker: "Bankberater",
        role: "bank adviser",
        de: "Dafür nutzen Sie am besten unsere App oder das Online-Banking. Ich helfe Ihnen gern beim Einrichten.",
        en: "It is best to use our app or online banking for that. I will gladly help you set it up.",
        register: "formal",
      },
      {
        speaker: "Kundin",
        role: "customer",
        de: "Vielen Dank für Ihre Beratung. Auf Wiedersehen!",
        en: "Thank you very much for your advice. Goodbye!",
        register: "formal",
      },
    ],
    tips: [
      {
        de: "Für ein Konto in Deutschland braucht man in der Regel einen gültigen Ausweis und oft eine Anmeldebestätigung. Online-Banken akzeptieren manchmal auch andere Nachweise.",
        en: "To open an account in Germany you usually need a valid ID and often a registration certificate. Online banks sometimes accept other proof.",
      },
      {
        de: "Überweisungen dauern innerhalb Deutschlands meist einen Werktag, am Wochenende länger. Prüfen Sie die IBAN immer zweimal, bevor Sie Geld senden.",
        en: "Transfers within Germany usually take one working day, longer at weekends. Always check the IBAN twice before sending money.",
      },
    ],
  },
  {
    id: "apartment",
    title: "Renting an apartment",
    titleDe: "Wohnung mieten",
    intro: {
      de: "Bei der Wohnungssuche spricht man mit Vermieterinnen und Vermietern, liest Mietverträge und klärt Nebenkosten und Kaution. Besichtigungen laufen oft in Gruppen und mit vielen Fragen ab.",
      en: "When looking for a flat you talk to landlords, read rental contracts, and clarify service charges and deposits. Viewings often take place in groups and involve many questions.",
    },
    phrases: [
      {
        de: "Ist die Wohnung noch frei?",
        en: "Is the apartment still available?",
        register: "neutral",
      },
      {
        de: "Ab wann ist die Wohnung frei?",
        en: "From when is the apartment available?",
        register: "neutral",
      },
      {
        de: "Wann kann ich die Wohnung besichtigen?",
        en: "When can I view the apartment?",
        register: "neutral",
      },
      {
        de: "Wie hoch ist die Warmmiete?",
        en: "How much is the rent including utilities?",
        register: "neutral",
        note: {
          de: "Die Warmmiete enthält die Kaltmiete und die Nebenkosten. Strom ist oft nicht enthalten.",
          en: "Warm rent includes the basic rent and service charges. Electricity is often not included.",
        },
      },
      {
        de: "Sind die Nebenkosten in der Miete enthalten?",
        en: "Are the service charges included in the rent?",
        register: "neutral",
      },
      {
        de: "Wie hoch ist die Kaution?",
        en: "How much is the deposit?",
        register: "neutral",
      },
      {
        de: "Ist eine Küche vorhanden?",
        en: "Is a kitchen included?",
        register: "neutral",
        note: {
          de: "In vielen deutschen Wohnungen gibt es keine Einbauküche. Deshalb lohnt sich diese Frage.",
          en: "Many German apartments do not come with a fitted kitchen, so this question is worth asking.",
        },
      },
      {
        de: "Können Sie mir bitte den Mietvertrag schicken?",
        en: "Can you please send me the rental contract?",
        register: "formal",
      },
    ],
    dialogueRegister: "formal",
    dialogue: [
      {
        speaker: "Interessentin",
        role: "prospective tenant",
        de: "Guten Tag, Herr Bauer. Ich rufe wegen der Anzeige für die Zweizimmerwohnung an. Ist sie noch frei?",
        en: "Good afternoon, Mr Bauer. I am calling about the advert for the two-room apartment. Is it still available?",
        register: "formal",
        note: {
          de: "Eine Zweizimmerwohnung hat zwei Wohnräume, ein Badezimmer und oft eine Küche.",
          en: "A Zweizimmerwohnung has two living rooms, a bathroom, and often a kitchen.",
        },
      },
      {
        speaker: "Vermieter",
        role: "landlord",
        de: "Guten Tag, Frau Yilmaz. Ja, die Wohnung ist noch frei. Möchten Sie sie am Samstag besichtigen?",
        en: "Good afternoon, Ms Yilmaz. Yes, the apartment is still available. Would you like to view it on Saturday?",
        register: "formal",
      },
      {
        speaker: "Interessentin",
        role: "prospective tenant",
        de: "Sehr gern. Wie hoch ist die Warmmiete?",
        en: "Yes, gladly. How much is the rent including utilities?",
        register: "neutral",
      },
      {
        speaker: "Vermieter",
        role: "landlord",
        de: "Die Warmmiete beträgt 950 Euro. Strom und Internet zahlen Sie extra.",
        en: "The rent including utilities is 950 euros. You pay for electricity and internet separately.",
        register: "formal",
      },
      {
        speaker: "Interessentin",
        role: "prospective tenant",
        de: "Sind Küche und Balkon im Preis enthalten?",
        en: "Are the kitchen and balcony included in the price?",
        register: "neutral",
      },
      {
        speaker: "Vermieter",
        role: "landlord",
        de: "Die Küche ist vorhanden und im Mietvertrag enthalten. Der Balkon gehört zur Wohnung.",
        en: "The kitchen is there and included in the rental contract. The balcony belongs to the apartment.",
        register: "neutral",
      },
      {
        speaker: "Interessentin",
        role: "prospective tenant",
        de: "Wie hoch ist die Kaution und wann wäre der Einzug möglich?",
        en: "How much is the deposit and when would moving in be possible?",
        register: "neutral",
      },
      {
        speaker: "Vermieter",
        role: "landlord",
        de: "Die Kaution beträgt drei Monatsmieten. Sie können die Wohnung ab dem ersten Juli beziehen.",
        en: "The deposit is three months' rent. You can move into the apartment from the first of July.",
        register: "formal",
      },
      {
        speaker: "Interessentin",
        role: "prospective tenant",
        de: "Können Sie mir bitte den Mietvertrag vorab per E-Mail schicken? Ich möchte ihn in Ruhe lesen.",
        en: "Can you please send me the rental contract in advance by email? I would like to read it carefully.",
        register: "formal",
      },
      {
        speaker: "Vermieter",
        role: "landlord",
        de: "Ja, natürlich. Ich schicke Ihnen den Vertrag heute Abend. Haben Sie noch Fragen?",
        en: "Yes, of course. I will send you the contract this evening. Do you have any more questions?",
        register: "formal",
      },
      {
        speaker: "Interessentin",
        role: "prospective tenant",
        de: "Nur eine Frage: Sind Haustiere in der Wohnung erlaubt?",
        en: "Just one question: Are pets allowed in the apartment?",
        register: "neutral",
      },
      {
        speaker: "Vermieter",
        role: "landlord",
        de: "Kleine Haustiere wie eine Katze sind erlaubt. Für Hunde fragen Sie bitte vorher.",
        en: "Small pets such as a cat are allowed. For dogs, please ask in advance.",
        register: "formal",
      },
    ],
    tips: [
      {
        de: "Bei einer Besichtigung kommen oft viele Interessenten gleichzeitig. Bringen Sie Unterlagen wie Ihre letzten Gehaltsnachweise und eine kurze Selbstauskunft mit.",
        en: "Viewings often have many interested people at the same time. Bring documents such as your recent payslips and a short self-disclosure form.",
      },
      {
        de: "Die Kaution ist gesetzlich auf höchstens drei Nettokaltmieten begrenzt. Sie darf in drei gleichen Monatsraten gezahlt werden.",
        en: "By law the deposit is limited to a maximum of three months' rent excluding utilities. It may be paid in three equal monthly instalments.",
      },
    ],
  },
  {
    id: "appointments",
    title: "Making appointments",
    titleDe: "Termine machen",
    intro: {
      de: "Termine macht man telefonisch, online oder persönlich, zum Beispiel beim Arzt, bei der Bank oder für ein Gespräch im Büro. Wichtig sind ein klares Datum, eine Uhrzeit und eine kurze Bestätigung.",
      en: "You make appointments by phone, online, or in person, for example at the doctor's, at the bank, or for a meeting at the office. A clear date, a time, and a short confirmation matter.",
    },
    phrases: [
      {
        de: "Ich möchte einen Termin vereinbaren.",
        en: "I would like to make an appointment.",
        register: "neutral",
      },
      {
        de: "Haben Sie am Dienstagvormittag noch einen Termin frei?",
        en: "Do you still have an appointment available on Tuesday morning?",
        register: "formal",
      },
      {
        de: "Geht es auch nächste Woche?",
        en: "Would next week work too?",
        register: "neutral",
      },
      {
        de: "Passt Ihnen um 14 Uhr?",
        en: "Does 2 p.m. suit you?",
        register: "formal",
      },
      {
        de: "Können Sie mir bitte einen früheren Termin anbieten?",
        en: "Can you please offer me an earlier appointment?",
        register: "formal",
      },
      {
        de: "Ich muss den Termin leider absagen.",
        en: "Unfortunately, I have to cancel the appointment.",
        register: "neutral",
      },
      {
        de: "Kann ich den Termin verschieben?",
        en: "Can I reschedule the appointment?",
        register: "neutral",
      },
      {
        de: "Können Sie mir das bitte schriftlich bestätigen?",
        en: "Can you please confirm that in writing?",
        register: "formal",
      },
    ],
    dialogueRegister: "formal",
    dialogue: [
      {
        speaker: "Mitarbeiterin",
        role: "medical receptionist",
        de: "Praxis Dr. Nguyen. Guten Tag, was kann ich für Sie tun?",
        en: "Dr. Nguyen's practice. Good afternoon, how can I help you?",
        register: "formal",
      },
      {
        speaker: "Anruferin",
        role: "caller",
        de: "Guten Tag. Ich möchte einen Termin für eine Vorsorgeuntersuchung vereinbaren.",
        en: "Good afternoon. I would like to make an appointment for a check-up.",
        register: "formal",
      },
      {
        speaker: "Mitarbeiterin",
        role: "medical receptionist",
        de: "Gern. Möchten Sie lieber vormittags oder nachmittags kommen?",
        en: "Gladly. Would you prefer to come in the morning or in the afternoon?",
        register: "formal",
      },
      {
        speaker: "Anruferin",
        role: "caller",
        de: "Am liebsten vormittags. Geht es am Dienstag?",
        en: "Mornings would be best. Would Tuesday work?",
        register: "neutral",
      },
      {
        speaker: "Mitarbeiterin",
        role: "medical receptionist",
        de: "Am Dienstag ist leider alles belegt. Hätten Sie am Mittwoch um 9:30 Uhr Zeit?",
        en: "Unfortunately Tuesday is fully booked. Would you have time on Wednesday at 9:30?",
        register: "formal",
      },
      {
        speaker: "Anruferin",
        role: "caller",
        de: "Mittwoch um 9:30 Uhr passt mir gut. Ist das bei Dr. Nguyen?",
        en: "Wednesday at 9:30 works well for me. Is that with Dr. Nguyen?",
        register: "neutral",
      },
      {
        speaker: "Mitarbeiterin",
        role: "medical receptionist",
        de: "Ja, der Termin ist bei Frau Dr. Nguyen. Wie lautet Ihr Name, bitte?",
        en: "Yes, the appointment is with Dr. Nguyen. What is your name, please?",
        register: "formal",
        note: {
          de: "Wie lautet Ihr Name, bitte ist eine formelle Frage am Telefon. Unter Freunden sagt man Wie heißt du?",
          en: "Wie lautet Ihr Name, bitte is a formal question on the phone. Among friends people say Wie heißt du?",
        },
      },
      {
        speaker: "Anruferin",
        role: "caller",
        de: "Mein Name ist Sofia Rossi. Soll ich meine Versicherungskarte mitbringen?",
        en: "My name is Sofia Rossi. Should I bring my insurance card?",
        register: "neutral",
      },
      {
        speaker: "Mitarbeiterin",
        role: "medical receptionist",
        de: "Bitte bringen Sie Ihre Versicherungskarte und Ihren Ausweis mit. Kommen Sie bitte zehn Minuten früher.",
        en: "Please bring your insurance card and your ID. Please come ten minutes earlier.",
        register: "formal",
      },
      {
        speaker: "Anruferin",
        role: "caller",
        de: "Gut. Können Sie mir den Termin noch per E-Mail bestätigen?",
        en: "Good. Can you confirm the appointment by email?",
        register: "formal",
      },
      {
        speaker: "Mitarbeiterin",
        role: "medical receptionist",
        de: "Ja, ich schicke Ihnen gleich eine Bestätigung. Falls Sie verhindert sind, sagen Sie bitte 24 Stunden vorher ab.",
        en: "Yes, I will send you a confirmation right away. If you cannot make it, please cancel 24 hours in advance.",
        register: "formal",
      },
      {
        speaker: "Anruferin",
        role: "caller",
        de: "Ja, ich sage rechtzeitig ab. Vielen Dank und auf Wiederhören!",
        en: "Yes, I will cancel in time. Thank you very much and goodbye!",
        register: "formal",
        note: {
          de: "Auf Wiederhören sagt man am Telefon. Persönlich sagt man Auf Wiedersehen.",
          en: "Auf Wiederhören is used on the phone. In person you say Auf Wiedersehen.",
        },
      },
    ],
    tips: [
      {
        de: "Für viele Termine in Deutschland braucht man eine Bestätigung per Telefon, E-Mail oder App. Kommen Sie pünktlich; bei Verspätungen ist ein kurzer Anruf höflich.",
        en: "For many appointments in Germany you need a confirmation by phone, email, or app. Arrive on time; if you are running late, a quick call is polite.",
      },
      {
        de: "Einen Termin sollte man frühzeitig absagen, wenn man ihn nicht wahrnehmen kann. So kann die Praxis oder das Amt den Platz an jemand anderen vergeben.",
        en: "You should cancel an appointment early if you cannot make it. That way the practice or office can give the slot to someone else.",
      },
    ],
  },
];
