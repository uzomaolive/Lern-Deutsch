import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const bewerbungBasics: Lesson = {
  id: "bewerbung-basics",
  title: "Bewerbung: Lebenslauf",
  summary:
    "Learn the parts of a job application, describe your education and work history, and write formal sentences for a cover letter.",
  status: "ready",
  sections: [
    {
      heading: "Die Bewerbung: Was gehört dazu?",
      blocks: [
        {
          type: "paragraph",
          text: "A Bewerbung (job application) usually has three parts: das Anschreiben (cover letter), der Lebenslauf (resume or CV), and die Zeugnisse (certificates). You send them after you read eine Stellenanzeige (job advertisement). The goal is to show that you fit the job.",
        },
        {
          type: "table",
          caption: "Teile einer Bewerbung",
          head: ["Teil", "Englisch", "Beispiel"],
          rows: [
            ["das Anschreiben", "cover letter", "Im Anschreiben erkläre ich, warum ich die Stelle möchte."],
            ["der Lebenslauf", "resume, CV", "Der Lebenslauf zeigt meine Ausbildung und Erfahrung."],
            ["die Zeugnisse", "certificates, references", "Ich habe gute Zeugnisse von der Schule."],
            ["die Stellenanzeige", "job advertisement", "In der Stellenanzeige steht, was die Firma sucht."],
          ],
        },
        {
          type: "example",
          de: "Ich habe Ihre Stellenanzeige gelesen.",
          en: "I have read your job advertisement.",
        },
        {
          type: "example",
          de: "Ich bewerbe mich um die Stelle als Verkäuferin.",
          en: "I am applying for the position as a saleswoman.",
        },
        {
          type: "tip",
          text: "Use sich bewerben um + accusative for the job: Ich bewerbe mich um die Stelle. Use bei + dative for the company: Ich bewerbe mich bei einer Firma.",
        },
      ],
    },
    {
      heading: "Der Lebenslauf: Ausbildung und Berufserfahrung",
      blocks: [
        {
          type: "paragraph",
          text: "Der Lebenslauf lists your education and work history in clear stations. Important sections are Persönliche Daten, Schulbildung, Ausbildung, Berufserfahrung, and Kenntnisse. Use the Perfekt for past stations: Von 2022 bis 2025 habe ich eine Ausbildung gemacht.",
        },
        {
          type: "table",
          caption: "Stationen im Lebenslauf",
          head: ["Abschnitt", "Beispiel"],
          rows: [
            ["Persönliche Daten", "Name, Adresse, Telefonnummer, E-Mail"],
            ["Schulbildung", "2014 bis 2022: Gymnasium, Abschluss: Abitur"],
            ["Ausbildung", "2022 bis 2025: Ausbildung zur Verkäuferin"],
            ["Berufserfahrung", "Seit 2025: Verkäuferin in einem Supermarkt"],
            ["Kenntnisse", "Deutsch, Englisch, Spanisch, Computer"],
          ],
        },
        {
          type: "example",
          de: "Von 2022 bis 2025 habe ich eine Ausbildung zur Verkäuferin gemacht.",
          en: "From 2022 to 2025 I did an apprenticeship as a saleswoman.",
        },
        {
          type: "example",
          de: "Seit 2025 arbeite ich in einem Supermarkt.",
          en: "Since 2025 I have been working in a supermarket.",
        },
        {
          type: "tip",
          text: "Use von ... bis for a finished period in the past and seit for a period that started in the past and continues now. With seit, German uses the present tense: Seit 2025 arbeite ich in einem Supermarkt.",
        },
      ],
    },
    {
      heading: "Das Anschreiben: formelle Sätze",
      blocks: [
        {
          type: "paragraph",
          text: "A cover letter is formal. Start with Sehr geehrte Frau ... or Sehr geehrter Herr ..., then explain why you are writing. End with a friendly sentence and Mit freundlichen Grüßen. Use Sie (formal you) throughout the letter.",
        },
        {
          type: "table",
          caption: "Formelle Sätze für die Bewerbung",
          head: ["Teil", "Beispielsatz"],
          rows: [
            ["Anrede", "Sehr geehrte Frau Müller, / Sehr geehrter Herr Schmidt,"],
            ["Einleitung", "Ich habe Ihre Stellenanzeige gelesen und bewerbe mich um die Stelle als Verkäuferin."],
            ["Erfahrung", "Ich habe zwei Jahre Erfahrung im Verkauf."],
            ["Stärke", "Ich bin zuverlässig, flexibel und teamfähig."],
            ["Schluss", "Auf ein persönliches Gespräch freue ich mich sehr."],
            ["Gruß", "Mit freundlichen Grüßen"],
          ],
        },
        {
          type: "example",
          de: "Sehr geehrte Frau Müller,",
          en: "Dear Ms Müller,",
        },
        {
          type: "example",
          de: "Vielen Dank für Ihre Stellenanzeige. Ich interessiere mich sehr für die Stelle als Verkäuferin.",
          en: "Thank you for your job advertisement. I am very interested in the position as a saleswoman.",
        },
        {
          type: "example",
          de: "Mit freundlichen Grüßen",
          en: "Kind regards",
        },
        {
          type: "tip",
          text: "After Sehr geehrte Frau Müller, write a comma and continue on the next line with a lowercase ich. Use Frau for a woman and Herr for a man: Sehr geehrte Frau Müller, Sehr geehrter Herr Schmidt.",
        },
      ],
    },
    {
      heading: "Fähigkeiten und Stärken",
      blocks: [
        {
          type: "paragraph",
          text: "Employers want to know what you can do. Describe languages, computer skills, and personal strengths with simple sentences. Personal strengths are adjectives such as zuverlässig (reliable), pünktlich (punctual), flexibel (flexible), and teamfähig (able to work in a team). Useful patterns are Ich kann gut ..., Ich habe Erfahrung im ..., and Ich bin ... .",
        },
        {
          type: "table",
          caption: "Fähigkeiten beschreiben",
          head: ["Bereich", "Beispielsatz"],
          rows: [
            ["Sprachen", "Ich spreche Englisch und ein wenig Spanisch."],
            ["Computer", "Ich kann gut mit dem Computer arbeiten."],
            ["Erfahrung", "Ich habe Erfahrung im Verkauf."],
            ["Teamarbeit", "Ich arbeite gern im Team."],
            ["Zuverlässigkeit", "Ich bin zuverlässig und pünktlich."],
            ["Flexibilität", "Ich bin flexibel und lerne schnell."],
          ],
        },
        {
          type: "example",
          de: "Ich kann gut mit Zahlen arbeiten.",
          en: "I am good with numbers.",
        },
        {
          type: "example",
          de: "Ich habe gute Kenntnisse in Englisch und Spanisch.",
          en: "I have good knowledge of English and Spanish.",
        },
        {
          type: "tip",
          text: "Use gern to describe what you enjoy: Ich arbeite gern im Team. Use gut to describe ability: Ich kann gut mit dem Computer arbeiten.",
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
              "Ich bewerbe mich für die Stelle als Verkäufer.",
              "Ich bewerbe mich um die Stelle als Verkäufer.",
              "The fixed phrase is sich bewerben um + accusative.",
            ],
            [
              "Sehr geehrter Frau Müller,",
              "Sehr geehrte Frau Müller,",
              "Frau Müller is feminine, so the adjective ends in -e: Sehr geehrte. With a man you write Sehr geehrter Herr Müller.",
            ],
            [
              "Ich habe drei Jahre Erfahrung bei Verkauf.",
              "Ich habe drei Jahre Erfahrung im Verkauf.",
              "Use im + dative for a field of work: im Verkauf, im Büro, im Handwerk.",
            ],
            [
              "Ich freue mich über ein persönliches Gespräch.",
              "Ich freue mich auf ein persönliches Gespräch.",
              "sich freuen auf + accusative is used for something in the future.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-bewerbung", de: "die Bewerbung", en: "the application", part: "noun f.", plural: "die Bewerbungen", audio: true },
    { id: "der-lebenslauf", de: "der Lebenslauf", en: "the resume, the CV", part: "noun m.", plural: "die Lebensläufe", audio: true },
    { id: "das-anschreiben", de: "das Anschreiben", en: "the cover letter", part: "noun n.", plural: "die Anschreiben", audio: true },
    { id: "die-stellenanzeige", de: "die Stellenanzeige", en: "the job advertisement", part: "noun f.", plural: "die Stellenanzeigen", audio: true },
    { id: "die-ausbildung", de: "die Ausbildung", en: "the vocational training, the apprenticeship", part: "noun f.", plural: "die Ausbildungen", audio: true },
    { id: "die-erfahrung", de: "die Erfahrung", en: "the experience", part: "noun f.", plural: "die Erfahrungen", audio: true },
    { id: "die-faehigkeit", de: "die Fähigkeit", en: "the skill, the ability", part: "noun f.", plural: "die Fähigkeiten", audio: true },
    { id: "die-stelle", de: "die Stelle", en: "the position, the job", part: "noun f.", plural: "die Stellen", audio: true },
    { id: "das-zeugnis", de: "das Zeugnis", en: "the certificate, the reference", part: "noun n.", plural: "die Zeugnisse", audio: true },
    { id: "sich-bewerben", de: "sich bewerben", en: "to apply", part: "verb", phrase: true, audio: true },
    { id: "zuverlaessig", de: "zuverlässig", en: "reliable", part: "adjective", audio: true },
    { id: "teamfaehig", de: "teamfähig", en: "able to work in a team", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "bb01",
      "Übung 1: Sich bewerben",
      "Wählen Sie die richtige Präposition.",
      "Ich bewerbe mich ___ die Stelle als Verkäuferin.",
      ["um", "für", "auf"],
      0,
      "The fixed phrase is sich bewerben um + accusative: Ich bewerbe mich um die Stelle.",
    ),
    mc(
      "bb02",
      "Übung 2: Die Anrede",
      "Wählen Sie die richtige Endung.",
      "Sehr ___ Frau Müller,",
      ["geehrte", "geehrter", "geehrten"],
      0,
      "Frau is feminine, so the adjective ends in -e: Sehr geehrte Frau Müller. With a man you write Sehr geehrter Herr Müller.",
    ),
    fill1(
      "bb03",
      "Übung 3: Erfahrung",
      "Ergänzen Sie das Nomen.",
      "Ich habe drei Jahre ___ im Verkauf.",
      "Erfahrung",
      "Erfahrung haben means to have experience. The phrase is Erfahrung im Verkauf.",
      "die Erfahrung",
      "I have three years of experience in sales.",
    ),
    fill1(
      "bb04",
      "Übung 4: Seit wann?",
      "Ergänzen Sie das Verb.",
      "Seit 2025 ___ ich in einem Supermarkt.",
      "arbeite",
      "Use seit for something that started in the past and continues now. seit 2025 arbeite ich ...",
      "arbeiten, ich",
      "Since 2025 I have been working in a supermarket.",
    ),
    wo(
      "bb05",
      "Übung 5: Die Ausbildung",
      "Bauen Sie den Satz.",
      ["Ich", "habe", "von", "2022", "bis", "2025", "eine", "Ausbildung", "gemacht."],
      "In the Perfekt, the helping verb habe is in position two and the participle gemacht stands at the end. von ... bis describes a past period.",
      "I did an apprenticeship from 2022 to 2025.",
    ),
    wo(
      "bb06",
      "Übung 6: Der Schluss",
      "Bauen Sie den Satz.",
      ["Auf", "ein", "persönliches", "Gespräch", "freue", "ich", "mich", "sehr."],
      "The prepositional phrase Auf ein persönliches Gespräch comes first, so the verb freue is in position two and the subject ich follows. sich freuen auf + accusative is used for something in the future.",
      "I look forward to a personal interview very much.",
    ),
    {
      ...match(
        "bb07",
        "Übung 7: Wortschatz Bewerbung",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        [
          ["der Lebenslauf", "the resume, CV"],
          ["das Anschreiben", "the cover letter"],
          ["die Stellenanzeige", "the job advertisement"],
          ["die Ausbildung", "the vocational training"],
          ["die Fähigkeit", "the skill"],
        ],
      ),
      explain: "These are the key parts of an application: der Lebenslauf lists your stations, das Anschreiben is the cover letter, die Stellenanzeige is the job ad, die Ausbildung is your training, and die Fähigkeit is a skill.",
    },
    listen(
      "bb08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Ich habe zwei Jahre Erfahrung im Verkauf und bin teamfähig.",
      [
        "I have two years of experience in sales and I am a team player.",
        "I have two years of experience and I lead a team.",
        "I have worked in sales for two years but I prefer to work alone.",
      ],
      0,
      "Erfahrung im Verkauf means experience in sales, and teamfähig means able to work in a team.",
    ),
  ],
};
