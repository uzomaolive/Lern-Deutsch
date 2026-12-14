import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const berufswahl: Lesson = {
  id: "berufswahl",
  title: "Berufswahl",
  summary:
    "Talk about dream jobs, career plans, required skills, and why a job suits you.",
  status: "ready",
  sections: [
    {
      heading: "Berufe und Wünsche",
      blocks: [
        {
          type: "paragraph",
          text: "Use werden to say what you want to become: Ich möchte Lehrerin werden. Was möchtest du werden? Use möchten for polite wishes and wollen for stronger plans. In Germany many jobs have a masculine and a feminine form: der Lehrer, die Lehrerin; der Arzt, die Ärztin.",
        },
        {
          type: "table",
          caption: "Berufe",
          head: ["Beruf (m.)", "Beruf (f.)", "Arbeitsort"],
          rows: [
            ["der Lehrer", "die Lehrerin", "die Schule"],
            ["der Arzt", "die Ärztin", "das Krankenhaus"],
            ["der Ingenieur", "die Ingenieurin", "die Firma"],
            ["der Verkäufer", "die Verkäuferin", "das Geschäft"],
            ["der Programmierer", "die Programmiererin", "das Büro"],
            ["der Krankenpfleger", "die Krankenpflegerin", "das Krankenhaus"],
          ],
        },
      ],
    },
    {
      heading: "Warum dieser Beruf?",
      blocks: [
        {
          type: "paragraph",
          text: "To explain a choice, use weil with the verb at the end: Ich möchte Lehrerin werden, weil ich gern mit Kindern arbeite. Other useful reasons: weil mir der Beruf Spaß macht, weil ich gut mit Menschen umgehen kann, weil ich gern helfe.",
        },
        {
          type: "example",
          de: "Ich möchte Programmierer werden, weil ich gern Probleme löse.",
          en: "I want to become a programmer because I like solving problems.",
        },
        {
          type: "example",
          de: "Sie möchte Ärztin werden, weil sie Menschen helfen will.",
          en: "She wants to become a doctor because she wants to help people.",
        },
      ],
    },
    {
      heading: "Eigenschaften und Fähigkeiten",
      blocks: [
        {
          type: "table",
          caption: "Was braucht man?",
          head: ["Eigenschaft", "Bedeutung", "Beispiel"],
          rows: [
            ["geduldig", "patient", "Lehrer brauchen Geduld."],
            ["kommunikativ", "good with communication", "Verkäufer sind kommunikativ."],
            ["zuverlässig", "reliable", "Ein Arzt muss zuverlässig sein."],
            ["kreativ", "creative", "Designer sind oft kreativ."],
            ["teamfähig", "able to work in a team", "Ingenieure arbeiten im Team."],
          ],
        },
        {
          type: "tip",
          text: "Use gern to say what you like doing at work: Ich arbeite gern mit Kindern. Use gut to say what you are good at: Ich bin gut organisiert.",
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
            ["Ich möchte Lehrer werden. (for a woman)", "Ich möchte Lehrerin werden.", "Use the feminine job title for a woman."],
            ["Ich will Lehrerin zu werden.", "Ich möchte Lehrerin werden.", "No zu after werden + job."],
            ["Ich möchte Lehrerin werden, weil ich arbeite gern mit Kindern.", "Ich möchte Lehrerin werden, weil ich gern mit Kindern arbeite.", "The verb goes to the end after weil."],
            ["Mein Traumberuf ist Arztin.", "Mein Traumberuf ist Ärztin.", "Use the umlaut: Ärztin."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "der-beruf", de: "der Beruf", en: "the job, profession", part: "noun m.", plural: "die Berufe", audio: true },
    { id: "der-traumberuf", de: "der Traumberuf", en: "the dream job", part: "noun m.", plural: "die Traumberufe", audio: true },
    { id: "werden", de: "werden", en: "to become", part: "verb", audio: true },
    { id: "die-lehrerin", de: "die Lehrerin", en: "the teacher (f.)", part: "noun f.", plural: "die Lehrerinnen", audio: true },
    { id: "der-arzt", de: "der Arzt", en: "the doctor (m.)", part: "noun m.", plural: "die Ärzte", audio: true },
    { id: "die-firma", de: "die Firma", en: "the company", part: "noun f.", plural: "die Firmen", audio: true },
    { id: "zuverlaessig", de: "zuverlässig", en: "reliable", part: "adjective", audio: true },
    { id: "geduldig", de: "geduldig", en: "patient", part: "adjective", audio: true },
    { id: "kreativ", de: "kreativ", en: "creative", part: "adjective", audio: true },
    { id: "teamfaehig", de: "teamfähig", en: "able to work in a team", part: "adjective", audio: true },
  ],
  exercises: [
    mc("bw01", "Übung 1: werden", "Wählen Sie die richtige Form.", "Ich möchte Lehrerin ___.", ["sein", "werden", "haben"], 1, "Use werden for becoming a profession."),
    mc("bw02", "Übung 2: Berufe", "Welche weibliche Form ist richtig?", "der Arzt → ___", ["die Ärztin", "die Arztin", "die Ärzte"], 0, "der Arzt → die Ärztin."),
    fill1("bw03", "Übung 3: weil", "Ergänzen Sie das Verb am Ende.", "Ich möchte Lehrerin werden, weil ich gern mit Kindern ___.", "arbeite", "The verb goes to the end after weil.", "arbeiten, ich", "I want to become a teacher because I like working with children."),
    fill1("bw04", "Übung 4: Eigenschaften", "Ergänzen Sie das passende Adjektiv.", "Ein Arzt muss ___ sein, denn er muss sich auf seine Arbeit verlassen können.", "zuverlässig", "zuverlässig = reliable.", "zuverlässig / kreativ", "A doctor must be reliable."),
    wo("bw05", "Übung 5: Der Satz", "Bauen Sie den Satz.", ["Ich", "möchte", "Programmierer", "werden,", "weil", "ich", "gern", "Probleme", "löse."], "weil sends the verb to the end.", "I want to become a programmer because I like solving problems."),
    wo("bw06", "Übung 6: Der Satz", "Bauen Sie den Satz.", ["Was", "möchtest", "du", "werden?"], "werden at the end of the question.", "What do you want to become?"),
    match("bw07", "Übung 7: Eigenschaften", "Verbinden Sie das Adjektiv mit der Bedeutung.", [["geduldig", "patient"], ["zuverlässig", "reliable"], ["kreativ", "creative"], ["teamfähig", "able to work in a team"]]),
    listen("bw08", "Übung 8: Hören", "Hören Sie den Satz und wählen Sie die richtige Bedeutung.", "Sie möchte Ärztin werden, weil sie Menschen helfen will.", ["She wants to become a doctor because she wants to help people.", "She is a doctor and helps people.", "She wants to help the doctor."], 0, "möchte ... werden = wants to become."),
    cards("bw09", "Übung 9: Berufe", "Sagen Sie den Satz laut, dann drehen Sie die Karte um.", [{ front: "Ich möchte Lehrerin werden.", back: "I want to become a teacher." }, { front: "Mein Traumberuf ist Programmierer.", back: "My dream job is programmer." }, { front: "Ich arbeite gern mit Menschen.", back: "I like working with people." }]),
  ],
};
