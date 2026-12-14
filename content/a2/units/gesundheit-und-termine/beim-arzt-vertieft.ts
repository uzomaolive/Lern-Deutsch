import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const beimArztVertieft: Lesson = {
  id: "beim-arzt-vertieft",
  title: "Beim Arzt (Vertiefung)",
  summary:
    "Describe symptoms and pain, talk with the doctor, understand advice and prescriptions, and ask for a sick note.",
  status: "ready",
  sections: [
    {
      heading: "Symptome und Schmerzen beschreiben",
      blocks: [
        {
          type: "paragraph",
          text: "At the doctor's, say what hurts and how long you have had the problem. Use Ich habe ... for symptoms: Ich habe Kopfschmerzen, Fieber und Husten. Use Mir tut ... weh for pain: Mir tut der Hals weh. In this pattern, the person is in the dative (mir) and the body part is the subject (der Hals).",
        },
        {
          type: "table",
          caption: "Beschwerden und Schmerzen",
          head: ["Beschwerde", "Englisch", "Beispiel"],
          rows: [
            ["Kopfschmerzen", "headache", "Ich habe seit gestern Kopfschmerzen."],
            ["Halsschmerzen", "sore throat", "Mir tut der Hals weh."],
            ["Bauchschmerzen", "stomach ache", "Ich habe Bauchschmerzen."],
            ["Fieber", "fever", "Ich habe 38,5 Grad Fieber."],
            ["Husten", "cough", "Ich habe seit drei Tagen Husten."],
            ["Rückenschmerzen", "back pain", "Mein Rücken tut weh."],
          ],
        },
        {
          type: "example",
          de: "Ich fühle mich nicht gut. Ich habe seit gestern Kopfschmerzen und Fieber.",
          en: "I do not feel well. I have had a headache and a fever since yesterday.",
        },
        {
          type: "example",
          de: "Mir tut der Hals weh und ich habe Husten.",
          en: "My throat hurts and I have a cough.",
        },
        {
          type: "tip",
          text: "Use seit + dative for how long a problem has lasted: seit gestern, seit drei Tagen, seit einer Woche. Say Ich habe seit drei Tagen Husten.",
        },
      ],
    },
    {
      heading: "Im Gespräch beim Arzt",
      blocks: [
        {
          type: "paragraph",
          text: "A doctor's visit follows a clear pattern. The doctor asks about your symptoms and how long you have had them, then examines you. Common instructions are Machen Sie bitte den Mund auf, Atmen Sie tief ein, and Ich messe jetzt Ihren Blutdruck. Answer in full sentences and add details such as how long and how strong the pain is.",
        },
        {
          type: "table",
          caption: "Fragen und Antworten in der Praxis",
          head: ["Frage", "Antwort", "Englisch"],
          rows: [
            ["Was kann ich für Sie tun?", "Ich habe seit gestern starke Kopfschmerzen.", "What can I do for you? I have had a bad headache since yesterday."],
            ["Seit wann haben Sie die Beschwerden?", "Seit drei Tagen.", "Since when have you had the symptoms? For three days."],
            ["Wo tut es weh?", "Mir tut der Hals weh.", "Where does it hurt? My throat hurts."],
            ["Haben Sie Fieber?", "Ja, ich habe 38 Grad Fieber.", "Do you have a fever? Yes, I have a fever of 38 degrees."],
            ["Nehmen Sie Medikamente?", "Nein, zurzeit nehme ich keine.", "Are you taking medication? No, I am not taking any at the moment."],
          ],
        },
        {
          type: "example",
          de: "Arzt: Guten Tag, was kann ich für Sie tun? Patient: Guten Tag, ich habe seit zwei Tagen Halsschmerzen und Fieber.",
          en: "Doctor: Hello, what can I do for you? Patient: Hello, I have had a sore throat and a fever for two days.",
        },
        {
          type: "example",
          de: "Machen Sie bitte den Mund auf. Ich untersuche jetzt Ihren Hals.",
          en: "Please open your mouth. I am going to examine your throat now.",
        },
        {
          type: "tip",
          text: "Describe the strength of the pain with leichte (mild) or starke (severe): Ich habe seit gestern leichte Bauchschmerzen. Ich habe starke Rückenschmerzen.",
        },
      ],
    },
    {
      heading: "Ratschläge und Anweisungen des Arztes",
      blocks: [
        {
          type: "paragraph",
          text: "The doctor gives advice with sollte (should), clear necessities with müssen (must), and prohibitions with dürfen nicht (must not). Direct instructions use the formal imperative with Sie: Nehmen Sie die Tabletten nach dem Essen. The modal verb is in position 2 and the infinitive is at the end.",
        },
        {
          type: "table",
          caption: "Ratschläge in der Praxis",
          head: ["Ausdruck", "Bedeutung", "Beispiel"],
          rows: [
            ["Sie sollten ...", "You should ...", "Sie sollten viel Wasser trinken."],
            ["Sie müssen ...", "You must ...", "Sie müssen drei Tage zu Hause bleiben."],
            ["Sie dürfen nicht ...", "You must not ...", "Sie dürfen nicht Auto fahren."],
            ["Nehmen Sie ...", "Take ... (imperative)", "Nehmen Sie die Tabletten nach dem Essen."],
            ["Vermeiden Sie ...", "Avoid ...", "Vermeiden Sie Alkohol und Nikotin."],
          ],
        },
        {
          type: "example",
          de: "Sie sollten viel trinken und sich ausruhen.",
          en: "You should drink a lot and rest.",
        },
        {
          type: "example",
          de: "Nehmen Sie diese Tabletten zweimal täglich zum Essen.",
          en: "Take these tablets twice a day with food.",
        },
        {
          type: "example",
          de: "Sie dürfen diese Woche keinen Sport machen.",
          en: "You must not do any sport this week.",
        },
        {
          type: "tip",
          text: "Use sollte for friendly advice, müssen for a clear necessity, and dürfen nicht for a prohibition. Nicht müssen is different: it means you do not have to do something.",
        },
      ],
    },
    {
      heading: "Rezept, Krankschreibung und Apotheke",
      blocks: [
        {
          type: "paragraph",
          text: "If you need medicine, the doctor writes a prescription (ein Rezept) for the pharmacy. If you cannot work, ask for a sick note (eine Krankschreibung) for your employer. In the pharmacy you hand in the prescription and pick up the medicine. The doctor or pharmacist explains the dosage: Dreimal täglich eine Tablette nach dem Essen.",
        },
        {
          type: "table",
          caption: "Rezept und Krankmeldung",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["das Rezept", "the prescription", "Hier ist Ihr Rezept für die Apotheke."],
            ["die Krankschreibung", "the sick note", "Ich brauche eine Krankschreibung für meinen Arbeitgeber."],
            ["die Apotheke", "the pharmacy", "Die Apotheke ist gleich neben der Praxis."],
            ["die Tablette", "the tablet", "Nehmen Sie morgens und abends eine Tablette."],
            ["die Salbe", "the ointment", "Tragen Sie die Salbe zweimal täglich auf."],
            ["die Nebenwirkung", "the side effect", "Müdigkeit kann eine Nebenwirkung sein."],
          ],
        },
        {
          type: "example",
          de: "Der Arzt schreibt mir eine Krankschreibung für drei Tage.",
          en: "The doctor writes me a sick note for three days.",
        },
        {
          type: "example",
          de: "In der Apotheke hole ich die Tabletten ab.",
          en: "I pick up the tablets at the pharmacy.",
        },
        {
          type: "tip",
          text: "Krankgeschrieben is an adjective: Ich bin bis Freitag krankgeschrieben. Ich melde mich krank means I report sick to my employer.",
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
            ["Ich habe Hals weh.", "Mir tut der Hals weh.", "With wehtun, the person is in the dative (mir) and the body part is the subject (der Hals)."],
            ["Ich habe für drei Tagen Kopfschmerzen.", "Ich habe seit drei Tagen Kopfschmerzen.", "For a period that started in the past, use seit + dative."],
            ["Sie müssen nicht Auto fahren.", "Sie dürfen nicht Auto fahren.", "dürfen nicht means it is not allowed. nicht müssen means it is not necessary."],
            ["Sie sollte viel trinken.", "Sie sollten viel trinken.", "With the formal pronoun Sie, the verb takes the -en ending: Sie sollten."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-praxis", de: "die Praxis", en: "the doctor's office", part: "noun f.", plural: "die Praxen", audio: true },
    { id: "die-beschwerde", de: "die Beschwerde", en: "the symptom, the complaint", part: "noun f.", plural: "die Beschwerden", audio: true },
    { id: "der-schmerz", de: "der Schmerz", en: "the pain", part: "noun m.", plural: "die Schmerzen", audio: true },
    { id: "die-erkaeltung", de: "die Erkältung", en: "the cold (illness)", part: "noun f.", plural: "die Erkältungen", audio: true },
    { id: "das-rezept", de: "das Rezept", en: "the prescription", part: "noun n.", plural: "die Rezepte", audio: true },
    { id: "die-tablette", de: "die Tablette", en: "the tablet, the pill", part: "noun f.", plural: "die Tabletten", audio: true },
    { id: "die-apotheke", de: "die Apotheke", en: "the pharmacy", part: "noun f.", plural: "die Apotheken", audio: true },
    { id: "die-krankschreibung", de: "die Krankschreibung", en: "the sick note", part: "noun f.", plural: "die Krankschreibungen", audio: true },
    { id: "die-nebenwirkung", de: "die Nebenwirkung", en: "the side effect", part: "noun f.", plural: "die Nebenwirkungen", audio: true },
    { id: "untersuchen", de: "untersuchen", en: "to examine", part: "verb", audio: true },
    { id: "verschreiben", de: "verschreiben", en: "to prescribe", part: "verb", audio: true },
    { id: "sich-ausruhen", de: "sich ausruhen", en: "to rest", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "bz01",
      "Übung 1: Symptome",
      "Wählen Sie den richtigen Ausdruck.",
      "Mir ___ der Hals weh.",
      ["tut", "habe", "bin"],
      0,
      "wehtun follows the dative: Mir tut der Hals weh. Der Hals is the subject of the sentence.",
    ),
    mc(
      "bz02",
      "Übung 2: Seit wann?",
      "Wählen Sie die richtige Präposition.",
      "Ich habe ___ drei Tagen Kopfschmerzen.",
      ["vor", "seit", "für"],
      1,
      "Use seit + dative for a condition that started in the past and continues: seit drei Tagen.",
    ),
    fill1(
      "bz03",
      "Übung 3: Beim Arzt",
      "Ergänzen Sie den Artikel.",
      "Mir tut ___ Rücken weh.",
      "der",
      "Der Rücken is the subject of wehtun and stays in the nominative: der Rücken.",
      "der Rücken (Nominativ)",
      "My back hurts.",
    ),
    fill1(
      "bz04",
      "Übung 4: Rat des Arztes",
      "Ergänzen Sie das Modalverb.",
      "Sie ___ viel Wasser trinken.",
      "sollten",
      "The doctor gives polite advice with sollten: Sie sollten viel Wasser trinken.",
      "sollen, Konjunktiv II, Sie",
      "You should drink a lot of water.",
    ),
    fill1(
      "bz05",
      "Übung 5: Verbot",
      "Ergänzen Sie das Verb.",
      "Sie dürfen diese Woche keinen Sport ___.",
      "machen",
      "With modal verbs, the infinitive goes to the end: dürfen ... machen.",
      "Infinitiv",
      "You must not do any sport this week.",
    ),
    wo(
      "bz06",
      "Übung 6: Der Rat",
      "Bauen Sie den Satz.",
      ["Nehmen", "Sie", "die", "Tabletten", "zweimal", "täglich", "nach", "dem", "Essen."],
      "The formal imperative starts with the verb: Nehmen Sie ... The rest follows in the usual order.",
      "Take the tablets twice a day after meals.",
    ),
    {
      ...match(
        "bz07",
        "Übung 7: In der Praxis",
        "Verbinden Sie Deutsch und Englisch.",
        [
          ["die Krankschreibung", "the sick note"],
          ["das Rezept", "the prescription"],
          ["die Apotheke", "the pharmacy"],
          ["die Nebenwirkung", "the side effect"],
        ],
      ),
      explain:
        "All four words are key terms from a doctor's visit: die Krankschreibung is the sick note, das Rezept the prescription, die Apotheke the pharmacy, and die Nebenwirkung a side effect.",
    },
    listen(
      "bz08",
      "Übung 8: Hören",
      "Hören Sie den Dialog und wählen Sie die richtige Antwort.",
      "Guten Tag, ich habe seit zwei Tagen Halsschmerzen und Fieber.",
      [
        "Der Patient hat Halsschmerzen und Fieber.",
        "Der Patient hat Bauchschmerzen und Husten.",
        "Der Patient fühlt sich sehr gut.",
      ],
      0,
      "seit zwei Tagen Halsschmerzen und Fieber means sore throat and fever for two days.",
    ),
  ],
};
