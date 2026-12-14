import type { Lesson } from "../../../schema";
import { fill1, listen, mc, wo } from "../lesson-helpers";

export const unfaelle: Lesson = {
  id: "unfaelle",
  title: "Unfälle",
  summary:
    "Report accidents and injuries in the Perfekt, use reflexive dative pronouns with body parts, and ask for help in an emergency.",
  status: "ready",
  sections: [
    {
      heading: "Ein Unfall: Was ist passiert?",
      blocks: [
        {
          type: "paragraph",
          text: "To tell what happened, use the Perfekt: haben or sein plus the participle (Partizip II). Most verbs take haben: Ich habe mir den Arm gebrochen. Verbs of movement and change of state take sein: Ich bin gestürzt, er ist gefallen, sie ist gekommen.",
        },
        {
          type: "table",
          caption: "Unfälle im Perfekt",
          head: ["Infinitiv", "Perfekt", "Beispiel"],
          rows: [
            ["stürzen", "ist gestürzt", "Ich bin auf der Straße gestürzt."],
            ["fallen", "ist gefallen", "Er ist von der Leiter gefallen."],
            ["sich verletzen", "hat sich verletzt", "Sie hat sich am Knie verletzt."],
            ["sich den Arm brechen", "hat sich den Arm gebrochen", "Ich habe mir den Arm gebrochen."],
            ["passieren", "ist passiert", "Was ist passiert?"],
            ["rufen", "hat gerufen", "Mein Nachbar hat den Krankenwagen gerufen."],
          ],
        },
        {
          type: "example",
          de: "Gestern ist etwas Schlimmes passiert.",
          en: "Yesterday something bad happened.",
        },
        {
          type: "example",
          de: "Beim Fußball ist mein Freund gestürzt und hat sich das Bein gebrochen.",
          en: "During football my friend fell and broke his leg.",
        },
        {
          type: "tip",
          text: "The conjugated form of haben or sein is in position 2, and the participle stands at the end: Ich habe den Krankenwagen gerufen. Er ist ins Krankenhaus gekommen.",
        },
      ],
    },
    {
      heading: "Sich verletzen: Dativ oder Akkusativ?",
      blocks: [
        {
          type: "paragraph",
          text: "With body parts, German often uses a reflexive dative pronoun and a definite article: Ich habe mir den Arm gebrochen. Literally, you say I broke the arm for myself. The body part (den Arm) is the accusative object, and the person (mir) is dative. With sich verletzen and no body part object, use the accusative reflexive pronoun: Ich habe mich verletzt.",
        },
        {
          type: "table",
          caption: "Reflexivpronomen",
          head: ["Person", "Dativ (Körperteil)", "Akkusativ"],
          rows: [
            ["ich", "mir", "mich"],
            ["du", "dir", "dich"],
            ["er/sie/es", "sich", "sich"],
            ["wir", "uns", "uns"],
            ["ihr", "euch", "euch"],
            ["sie/Sie", "sich", "sich"],
          ],
        },
        {
          type: "table",
          caption: "Beispiele mit Körperteil",
          head: ["Satz", "Englisch"],
          rows: [
            ["Ich habe mir den Arm gebrochen.", "I broke my arm."],
            ["Er hat sich das Bein gebrochen.", "He broke his leg."],
            ["Sie hat sich die Hand geschnitten.", "She cut her hand."],
            ["Wir haben uns die Knie verletzt.", "We hurt our knees."],
          ],
        },
        {
          type: "example",
          de: "Ich habe mich am Knie verletzt.",
          en: "I hurt my knee.",
        },
        {
          type: "example",
          de: "Ich habe mir das Knie verletzt.",
          en: "I hurt my knee.",
        },
        {
          type: "tip",
          text: "Learn the pattern as a chunk: sich (Dativ) + den Arm, das Bein, die Hand + brechen. The reflexive pronoun changes with the person: ich habe mir, du hast dir, er hat sich.",
        },
      ],
    },
    {
      heading: "Hilfe holen: Notruf und Krankenwagen",
      blocks: [
        {
          type: "paragraph",
          text: "In an emergency, stay calm and get help. In Germany and in many other European countries, the emergency number is 112. Say what happened, where it happened, and who is injured. Use clear, short sentences: Hilfe! Rufen Sie einen Krankenwagen! Gibt es hier einen Arzt?",
        },
        {
          type: "table",
          caption: "Sätze im Notfall",
          head: ["Deutsch", "Englisch", "Situation"],
          rows: [
            ["Rufen Sie bitte einen Krankenwagen!", "Please call an ambulance!", "emergency"],
            ["Gibt es hier einen Arzt oder eine Ärztin?", "Is there a doctor here?", "asking for help"],
            ["Ich habe mir den Fuß verstaucht.", "I have sprained my foot.", "injury"],
            ["Es blutet stark.", "It is bleeding badly.", "bleeding"],
            ["Die Notrufnummer ist 112.", "The emergency number is 112.", "phone"],
            ["Mein Freund ist gestürzt und kann nicht aufstehen.", "My friend has fallen and cannot get up.", "reporting"],
          ],
        },
        {
          type: "example",
          de: "Hilfe! Mein Freund ist von der Leiter gefallen. Bitte rufen Sie einen Krankenwagen!",
          en: "Help! My friend has fallen off the ladder. Please call an ambulance!",
        },
        {
          type: "example",
          de: "Ich habe mich am Fuß verletzt und kann nicht gehen.",
          en: "I have hurt my foot and cannot walk.",
        },
        {
          type: "tip",
          text: "Use the formal imperative with Sie when you ask strangers for help: Rufen Sie bitte einen Krankenwagen! Helfen Sie mir bitte!",
        },
      ],
    },
    {
      heading: "Nach dem Unfall: Berichten und erzählen",
      blocks: [
        {
          type: "paragraph",
          text: "When you tell an accident story, go step by step: time (gestern, am Samstag), place (auf der Straße, beim Sport), what happened, the injury, the help, and the result. Connecting words make the story clear: zuerst, dabei, danach, zum Glück, leider.",
        },
        {
          type: "table",
          caption: "Eine Geschichte erzählen",
          head: ["Ausdruck", "Bedeutung", "Beispiel"],
          rows: [
            ["zuerst", "first", "Zuerst bin ich Fahrrad gefahren."],
            ["dabei", "at that moment, in the process", "Dabei habe ich mir den Arm gebrochen."],
            ["danach", "afterwards", "Danach hat mein Freund einen Krankenwagen gerufen."],
            ["zum Glück", "fortunately", "Zum Glück ist nichts Schlimmes passiert."],
            ["leider", "unfortunately", "Leider musste ich drei Tage zu Hause bleiben."],
          ],
        },
        {
          type: "example",
          de: "Gestern habe ich mich in der Küche geschnitten. Es war nicht schlimm, aber ich habe ein Pflaster gebraucht.",
          en: "Yesterday I cut myself in the kitchen. It was not bad, but I needed a plaster.",
        },
        {
          type: "example",
          de: "Am Montag ist mein Kollege von der Treppe gefallen. Zum Glück hat er sich nur leicht verletzt.",
          en: "On Monday my colleague fell down the stairs. Fortunately, he only hurt himself slightly.",
        },
        {
          type: "tip",
          text: "Use dabei when something happens during another action: Ich bin gestürzt. Dabei habe ich mir den Arm gebrochen. Use zum Glück for good news and leider for bad news.",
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
            ["Ich habe mich den Arm gebrochen.", "Ich habe mir den Arm gebrochen.", "With a body part as the object (den Arm), the reflexive pronoun is dative: mir."],
            ["Gestern habe ich gestürzt.", "Gestern bin ich gestürzt.", "Verbs of movement and change of state take sein in the Perfekt: bin gestürzt."],
            ["Zum Glück nichts ist passiert.", "Zum Glück ist nichts passiert.", "When an expression starts the sentence, the finite verb stays in position 2."],
            ["Er hat sich den Bein gebrochen.", "Er hat sich das Bein gebrochen.", "Bein is neuter: das Bein, not den Bein."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "der-unfall", de: "der Unfall", en: "the accident", part: "noun m.", plural: "die Unfälle", audio: true },
    { id: "der-notfall", de: "der Notfall", en: "the emergency", part: "noun m.", plural: "die Notfälle", audio: true },
    { id: "die-verletzung", de: "die Verletzung", en: "the injury", part: "noun f.", plural: "die Verletzungen", audio: true },
    { id: "der-krankenwagen", de: "der Krankenwagen", en: "the ambulance", part: "noun m.", plural: "die Krankenwagen", audio: true },
    { id: "das-krankenhaus", de: "das Krankenhaus", en: "the hospital", part: "noun n.", plural: "die Krankenhäuser", audio: true },
    { id: "der-notruf", de: "der Notruf", en: "the emergency call", part: "noun m.", plural: "die Notrufe", audio: true },
    { id: "der-arm", de: "der Arm", en: "the arm", part: "noun m.", plural: "die Arme", audio: true },
    { id: "das-bein", de: "das Bein", en: "the leg", part: "noun n.", plural: "die Beine", audio: true },
    { id: "sich-verletzen", de: "sich verletzen", en: "to injure oneself", part: "verb", audio: true },
    { id: "sich-brechen", de: "sich brechen", en: "to break (a bone)", part: "verb", audio: true, tip: "Often with a body part: sich den Arm brechen." },
    { id: "stuerzen", de: "stürzen", en: "to fall", part: "verb", audio: true },
    { id: "bluten", de: "bluten", en: "to bleed", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "uf01",
      "Übung 1: Im Perfekt",
      "Wählen Sie die richtige Form.",
      "Ich ___ mir den Arm gebrochen.",
      ["habe", "bin", "hat"],
      0,
      "sich den Arm brechen takes haben in the Perfekt: Ich habe mir den Arm gebrochen.",
    ),
    mc(
      "uf02",
      "Übung 2: Stürzen",
      "Wählen Sie das richtige Hilfsverb.",
      "Gestern ___ ich auf der Straße gestürzt.",
      ["habe", "bin", "ist"],
      1,
      "stürzen is a change of movement, so the Perfekt uses sein: Ich bin gestürzt.",
    ),
    fill1(
      "uf03",
      "Übung 3: Reflexivpronomen",
      "Ergänzen Sie das Reflexivpronomen im Dativ.",
      "Er hat ___ das Bein gebrochen.",
      "sich",
      "Er is third person singular, so the reflexive dative pronoun is sich: Er hat sich das Bein gebrochen.",
      "er, Dativ",
      "He broke his leg.",
    ),
    fill1(
      "uf04",
      "Übung 4: Verletzt",
      "Ergänzen Sie das Reflexivpronomen im Akkusativ.",
      "Ich habe ___ am Knie verletzt.",
      "mich",
      "With sich verletzen and a body part after an, the reflexive pronoun is accusative: Ich habe mich am Knie verletzt.",
      "ich, Akkusativ",
      "I hurt my knee.",
    ),
    fill1(
      "uf05",
      "Übung 5: Notfall",
      "Ergänzen Sie das Partizip.",
      "Mein Nachbar hat den Krankenwagen ___.",
      "gerufen",
      "The Perfekt of rufen is hat gerufen: hat ... gerufen.",
      "rufen, Partizip II",
      "My neighbour called the ambulance.",
    ),
    wo(
      "uf06",
      "Übung 6: Der Unfall",
      "Bauen Sie den Satz.",
      ["Mein", "Bruder", "ist", "von", "der", "Leiter", "gefallen."],
      "gefallen is a verb of movement, so the Perfekt uses ist. The participle stands at the end.",
      "My brother fell off the ladder.",
    ),
    wo(
      "uf07",
      "Übung 7: Die Verletzung",
      "Bauen Sie den Satz.",
      ["Sie", "hat", "sich", "die", "Hand", "geschnitten."],
      "With a body part in the accusative (die Hand), the reflexive pronoun is dative: sich. The participle geschnitten is at the end.",
      "She cut her hand.",
    ),
    listen(
      "uf08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Am Samstag bin ich gestürzt und habe mir das Knie verletzt.",
      [
        "On Saturday I fell and hurt my knee.",
        "On Saturday I broke my arm while playing football.",
        "On Saturday I called the ambulance for my neighbour.",
      ],
      0,
      "bin gestürzt means fell, and habe mir das Knie verletzt means hurt my knee.",
    ),
  ],
};
