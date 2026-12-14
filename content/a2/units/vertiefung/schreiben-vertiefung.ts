import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const schreibenVertiefung: Lesson = {
  id: "schreiben-vertiefung",
  title: "Schreiben: E-Mails, Nachrichten und Beschreibungen",
  summary:
    "Practice writing German emails, messages, invitations, complaints, and descriptions with model answers, useful phrases, structure, and checklists.",
  status: "ready",
  sections: [
    {
      heading: "E-Mails und Nachrichten: Aufbau",
      blocks: [
        {
          type: "paragraph",
          text: "German emails and messages follow a clear structure: greeting, short introduction, the main request or news, a closing sentence, and a sign-off with your name. Formal emails also need a subject line (Betreff). Formal emails use Sehr geehrte Frau ..., Sehr geehrter Herr ..., or Sehr geehrte Damen und Herren, and end with Mit freundlichen Grüßen and your full name. Informal emails and messages use Hallo ..., Liebe ..., or Lieber ... and end with Liebe Grüße, Viele Grüße, or Liebe Grüße plus your first name. Messages on a phone are shorter, but the register still matters.",
        },
        {
          type: "table",
          caption: "Formell und informell schreiben",
          head: ["Teil", "Formell", "Informell"],
          rows: [
            ["Anrede", "Sehr geehrte Frau Müller,", "Hallo Lea, / Liebe Lea,"],
            ["Einleitung", "Ich schreibe Ihnen wegen ...", "Ich wollte dir kurz schreiben, weil ..."],
            ["Anliegen", "Könnten Sie mir bitte ...?", "Kannst du mir bitte ...?"],
            ["Schluss", "Ich freue mich auf Ihre Antwort.", "Ich freue mich auf deine Antwort."],
            ["Grußformel", "Mit freundlichen Grüßen, Lea Weber", "Liebe Grüße, Lea"],
          ],
        },
        {
          type: "example",
          de: "Sehr geehrte Frau Weber, ich schreibe Ihnen wegen meiner Bestellung. Mit freundlichen Grüßen, Lea Müller",
          en: "Dear Ms. Weber, I am writing to you about my order. Kind regards, Lea Müller",
        },
        {
          type: "example",
          de: "Hallo Ben, ich wollte dir kurz schreiben. Liebe Grüße, Lea",
          en: "Hello Ben, I wanted to write to you quickly. Best wishes, Lea",
        },
        {
          type: "tip",
          text: "Keep one register from start to finish. A formal email uses Sie, Ihnen, Ihr, and your full name; an informal message uses du, dir, dein, and your first name. Do not mix Hallo with Ihnen or Sehr geehrte with dein.",
        },
      ],
    },
    {
      heading: "Einladungen, Zusagen und Absagen",
      blocks: [
        {
          type: "paragraph",
          text: "A good invitation names the occasion, date, time, and place, and asks for a reply. In informal messages, use du forms: Ich lade dich herzlich zu meiner Feier ein. In formal invitations, use Sie forms: Wir laden Sie herzlich zu unserer Feier ein. When you accept, thank the person and confirm clearly. When you decline, thank the person, give a short reason, and if possible suggest another time. Match the register of your reply to the register of the invitation.",
        },
        {
          type: "table",
          caption: "Nützliche Wendungen für Einladungen",
          head: ["Ziel", "Formell (Sie)", "Informell (du)"],
          rows: [
            ["Einladen", "Wir laden Sie herzlich zu unserer Feier ein.", "Ich lade dich herzlich zu meiner Geburtstagsfeier ein."],
            ["Termin nennen", "Die Feier beginnt am Samstag um 19 Uhr.", "Wir treffen uns am Samstag um 19 Uhr."],
            ["Zusagen", "Vielen Dank, ich nehme gern teil.", "Danke, ich komme sehr gern!"],
            ["Absagen", "Leider kann ich nicht teilnehmen, weil ich krank bin.", "Schade, ich kann leider nicht kommen, weil ich krank bin."],
            ["Um Antwort bitten", "Bitte geben Sie mir bis Mittwoch Bescheid.", "Gib mir bitte bis Mittwoch Bescheid."],
          ],
        },
        {
          type: "example",
          de: "Hast du am Samstag Zeit? Ich feiere meinen Geburtstag und lade dich herzlich ein.",
          en: "Do you have time on Saturday? I am celebrating my birthday and cordially invite you.",
        },
        {
          type: "example",
          de: "Vielen Dank für die Einladung. Leider kann ich nicht kommen, weil ich am Samstag arbeiten muss.",
          en: "Thank you for the invitation. Unfortunately I cannot come because I have to work on Saturday.",
        },
        {
          type: "tip",
          text: "When you decline, always add a reason and a friendly sentence such as Das tut mir leid or Wie schade. A suggestion for a new date keeps the contact warm: Hast du am Sonntag Zeit?",
        },
      ],
    },
    {
      heading: "Beschwerden und Bitten",
      blocks: [
        {
          type: "paragraph",
          text: "A complaint (Beschwerde) should be clear, factual, and polite. Start with the formal greeting, name the order or invoice, describe the problem exactly, say what you want, and set a reasonable deadline. Avoid angry words and insults. Formal complaints use Sie and phrases such as Ich schreibe Ihnen wegen ..., Leider ist ... beschädigt angekommen, Ich bitte Sie um ..., and Bitte antworten Sie mir bis .... A polite request in a shop or office uses Könnten Sie mir bitte ...? or Würden Sie bitte ...?.",
        },
        {
          type: "table",
          caption: "Aufbau einer Beschwerde",
          head: ["Schritt", "Beispiel"],
          rows: [
            ["Anlass nennen", "Ich schreibe Ihnen wegen meiner Bestellung vom 5. Mai."],
            ["Problem beschreiben", "Leider ist die Lieferung beschädigt angekommen."],
            ["Lösung verlangen", "Ich bitte Sie um Ersatz oder um eine Rückerstattung."],
            ["Frist setzen", "Bitte antworten Sie mir bis Freitag."],
            ["Höflich schließen", "Mit freundlichen Grüßen, Lea Weber"],
          ],
        },
        {
          type: "example",
          de: "Sehr geehrte Damen und Herren, ich schreibe Ihnen wegen meiner Bestellung vom 5. Mai.",
          en: "Dear Sir or Madam, I am writing to you about my order of 5 May.",
        },
        {
          type: "example",
          de: "Leider ist die Lampe beschädigt angekommen. Ich bitte Sie um einen Ersatz.",
          en: "Unfortunately the lamp arrived damaged. I am asking you for a replacement.",
        },
        {
          type: "tip",
          text: "Describe the facts first, then the solution you want. A clear complaint says what happened, what you need, and when you need an answer. Stay formal with Sie and end with Mit freundlichen Grüßen and your full name.",
        },
      ],
    },
    {
      heading: "Beschreibungen und Erlebnisse",
      blocks: [
        {
          type: "paragraph",
          text: "In a description, start with a general impression, then add details in a logical order, and finish with your opinion or feeling. Describe a place with location words and adjectives: Der Park liegt im Zentrum und hat viele alte Bäume. Describe an event with time connectors: Zuerst ..., danach ..., am Nachmittag ..., zum Schluss .... For a spoken-style message about a past event, the Perfekt is natural: Wir sind an den See gefahren. For a written story, the Präteritum is also possible, but keep the tense consistent. Check adjective endings and use connectors to guide the reader.",
        },
        {
          type: "table",
          caption: "Nützliche Wendungen für Beschreibungen",
          head: ["Ziel", "Nützliche Wendungen"],
          rows: [
            ["Allgemeiner Eindruck", "Mein Lieblingsort ist ... / Ich möchte von ... erzählen."],
            ["Lage und Details", "Der Ort liegt ... / Besonders gefällt mir ..."],
            ["Reihenfolge", "Zuerst ... Danach ... Am Nachmittag ... Zum Schluss ..."],
            ["Meinung und Gefühl", "Ich finde ... sehr schön. / Es hat mir gut gefallen."],
          ],
        },
        {
          type: "example",
          de: "Meine Wohnung liegt im dritten Stock und hat einen kleinen Balkon.",
          en: "My apartment is on the third floor and has a small balcony.",
        },
        {
          type: "example",
          de: "Zuerst haben wir den Markt besucht, danach haben wir am Fluss zu Mittag gegessen.",
          en: "First we visited the market, then we had lunch by the river.",
        },
        {
          type: "tip",
          text: "Make a short checklist before you write: Do I answer every point in the task? Is the register consistent? Are the verbs in the right position? Are the adjective endings correct? Is the closing friendly and complete?",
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
              "Sehr geehrte Frau Müller, ich schreibe Ihnen, weil ich habe ein Problem.",
              "Sehr geehrte Frau Müller, ich schreibe Ihnen, weil ich ein Problem habe.",
              "In a weil clause, the finite verb habe goes to the end.",
            ],
            [
              "Hallo Frau Müller, ich schreibe Ihnen wegen meiner Bestellung.",
              "Sehr geehrte Frau Müller, ich schreibe Ihnen wegen meiner Bestellung.",
              "A formal business email needs the formal greeting Sehr geehrte Frau Müller, not the informal Hallo.",
            ],
            [
              "Ich freue mich auf deine Antwort. Mit freundlichen Grüßen",
              "Ich freue mich auf Ihre Antwort. Mit freundlichen Grüßen",
              "In a formal email, keep the formal possessive Ihre, not the informal deine.",
            ],
            [
              "Ich möchte mich beschweren über die Lieferung.",
              "Ich möchte mich über die Lieferung beschweren.",
              "With a modal verb, the infinitive beschweren stands at the end, after the prepositional object über die Lieferung.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-e-mail", de: "die E-Mail", en: "the email", part: "noun f.", plural: "die E-Mails", audio: true },
    { id: "die-nachricht", de: "die Nachricht", en: "the message", part: "noun f.", plural: "die Nachrichten", audio: true },
    { id: "die-einladung", de: "die Einladung", en: "the invitation", part: "noun f.", plural: "die Einladungen", audio: true },
    { id: "die-beschwerde", de: "die Beschwerde", en: "the complaint", part: "noun f.", plural: "die Beschwerden", audio: true },
    { id: "die-anrede", de: "die Anrede", en: "the greeting, the form of address", part: "noun f.", plural: "die Anreden", audio: true },
    { id: "die-grussformel", de: "die Grußformel", en: "the closing formula", part: "noun f.", plural: "die Grußformeln", audio: true },
    { id: "der-termin", de: "der Termin", en: "the appointment", part: "noun m.", plural: "die Termine", audio: true },
    { id: "die-lieferung", de: "die Lieferung", en: "the delivery", part: "noun f.", plural: "die Lieferungen", audio: true },
    { id: "sich-bedanken", de: "sich bedanken", en: "to thank, to say thank you", part: "verb", audio: true },
    { id: "einladen", de: "einladen", en: "to invite", part: "verb", audio: true },
    { id: "beschreiben", de: "beschreiben", en: "to describe", part: "verb", audio: true },
    { id: "verschieben", de: "verschieben", en: "to postpone, to reschedule", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "scv01",
      "Übung 1: Die richtige Anrede",
      "Wählen Sie die passende Anrede für eine formelle E-Mail an Frau Müller.",
      "Welche Anrede passt in eine formelle E-Mail an Frau Müller?",
      ["Sehr geehrte Frau Müller,", "Hallo Frau Müller,", "Hey Frau Müller,"],
      0,
      "EN: A formal email starts with Sehr geehrte Frau Müller, followed by a comma. Hallo and Hey are informal greetings and do not fit a formal business email. DE: Eine formelle E-Mail beginnt mit Sehr geehrte Frau Müller, gefolgt von einem Komma. Hallo und Hey sind informelle Begrüßungen und passen nicht in eine formelle Geschäfts-E-Mail.",
    ),
    mc(
      "scv02",
      "Übung 2: Die richtige Grußformel",
      "Wählen Sie den passenden Abschluss für eine formelle E-Mail.",
      "Wie beenden Sie eine formelle E-Mail an eine Behörde?",
      ["Mit freundlichen Grüßen", "Liebe Grüße", "Tschüss"],
      0,
      "EN: Mit freundlichen Grüßen is the standard formal closing for letters and emails, usually followed by your full name on the next line. Liebe Grüße and Tschüss are informal and belong in messages to friends or family. DE: Mit freundlichen Grüßen ist der übliche formelle Abschluss für Briefe und E-Mails, normalerweise gefolgt vom vollen Namen in der nächsten Zeile. Liebe Grüße und Tschüss sind informell und gehören in Nachrichten an Freunde oder Familie.",
    ),
    mc(
      "scv03",
      "Übung 3: Beschwerde mit Modalverb",
      "Wählen Sie den korrekten Satz.",
      "Welcher Satz ist in einer formellen Beschwerde richtig?",
      [
        "Ich möchte mich über die Lieferung beschweren.",
        "Ich möchte mich beschweren über die Lieferung.",
        "Ich möchte beschweren mich über die Lieferung.",
      ],
      0,
      "EN: In a main clause with a modal verb, the finite möchte is in position two and the infinitive beschweren goes to the end. The reflexive pronoun mich comes before the prepositional object über die Lieferung: Ich möchte mich über die Lieferung beschweren. DE: In einem Hauptsatz mit Modalverb steht das finite möchte an zweiter Stelle, und der Infinitiv beschweren steht am Ende. Das Reflexivpronomen mich steht vor der Präpositionalphrase über die Lieferung: Ich möchte mich über die Lieferung beschweren.",
    ),
    fill1(
      "scv04",
      "Übung 4: Deine Antwort",
      "Ergänzen Sie die Präposition.",
      "Hallo Lea, ich freue mich ___ deine Antwort.",
      "auf",
      "EN: The fixed phrase is sich freuen auf + accusative, used for something in the future: Ich freue mich auf deine Antwort. In an informal message, deine Antwort is informal and matches Hallo Lea. DE: Die feste Wendung lautet sich freuen auf + Akkusativ für etwas in der Zukunft: Ich freue mich auf deine Antwort. In einer informellen Nachricht ist deine Antwort informell und passt zu Hallo Lea.",
      "sich freuen + Präposition, Zukunft",
      "Hello Lea, I am looking forward to your answer.",
    ),
    fill1(
      "scv05",
      "Übung 5: Weil ich ein Problem habe",
      "Ergänzen Sie die Konjunktion.",
      "Sehr geehrte Frau Weber, ich schreibe Ihnen, ___ ich ein Problem mit meiner Bestellung habe.",
      "weil",
      "EN: The sentence gives a reason for writing, so it needs weil. The finite verb habe stands at the end of the subordinate clause, and Ihnen keeps the formal register. DE: Der Satz nennt einen Grund für das Schreiben, deshalb braucht er weil. Das finite Verb habe steht am Ende des Nebensatzes, und Ihnen bleibt im formellen Register.",
      "Konjunktion für einen Grund",
      "Dear Ms. Weber, I am writing to you because I have a problem with my order.",
    ),
    wo(
      "scv06",
      "Übung 6: Ich lade dich ein",
      "Bauen Sie den Satz.",
      ["Ich", "lade", "dich", "herzlich", "zu", "meiner", "Feier", "ein."],
      "EN: einladen is separable: the finite form lade stands in position two and the prefix ein goes to the end. The accusative pronoun dich is the person invited, and zu meiner Feier is dative. DE: einladen ist trennbar: Die finite Form lade steht an zweiter Stelle, und das Präfix ein steht am Ende. Das Akkusativpronomen dich ist die eingeladene Person, und zu meiner Feier steht im Dativ.",
      "I cordially invite you to my party.",
    ),
    wo(
      "scv07",
      "Übung 7: Bitte senden Sie mir",
      "Bauen Sie den Satz.",
      ["Bitte", "senden", "Sie", "mir", "die", "Rechnung", "bis", "Freitag."],
      "EN: This is a formal request. The infinitive senden with Sie works as a polite imperative: Bitte senden Sie mir die Rechnung bis Freitag. mir is dative, die Rechnung is accusative, and bis Freitag sets the deadline. DE: Das ist eine formelle Bitte. Der Infinitiv senden mit Sie wirkt als höflicher Imperativ: Bitte senden Sie mir die Rechnung bis Freitag. mir steht im Dativ, die Rechnung im Akkusativ, und bis Freitag nennt die Frist.",
      "Please send me the invoice by Friday.",
    ),
    {
      ...match(
        "scv08",
        "Übung 8: Anrede und Grußformel verbinden",
        "Verbinden Sie den deutschen Ausdruck mit seiner Funktion.",
        [
          ["Sehr geehrte Frau Müller,", "formal greeting to a woman"],
          ["Mit freundlichen Grüßen", "formal closing for a letter or email"],
          ["Hallo Lea,", "informal greeting to a friend"],
          ["Liebe Grüße", "informal closing for a message"],
          ["Leider kann ich nicht kommen, weil ich krank bin.", "polite decline with a reason"],
        ],
      ),
      explain:
        "EN: Formal writing uses Sehr geehrte ... and Mit freundlichen Grüßen, while informal messages use Hallo ... and Liebe Grüße. A polite decline states the refusal and gives a reason with weil plus a verb at the end. DE: Formelle Texte benutzen Sehr geehrte ... und Mit freundlichen Grüßen, während informelle Nachrichten Hallo ... und Liebe Grüße benutzen. Eine höfliche Absage nennt die Ablehnung und gibt einen Grund mit weil und dem Verb am Ende.",
    },
    listen(
      "scv09",
      "Übung 9: Hören",
      "Hören Sie den Text und wählen Sie die passende Beschreibung.",
      "Guten Tag, ich schreibe Ihnen wegen meiner Bestellung vom 5. Mai. Leider ist die Lieferung beschädigt angekommen.",
      [
        "A formal complaint about a damaged delivery.",
        "An informal invitation to a birthday party.",
        "A short message postponing a meeting with a friend.",
      ],
      0,
      "EN: The formal greeting and Ihnen show the formal register, and wegen meiner Bestellung introduces a problem with an order. Leider ist die Lieferung beschädigt angekommen describes damage, so this is a complaint. DE: Die formelle Begrüßung und Ihnen zeigen das formelle Register, und wegen meiner Bestellung leitet ein Problem mit einer Bestellung ein. Leider ist die Lieferung beschädigt angekommen beschreibt einen Schaden, deshalb ist das eine Beschwerde.",
    ),
    {
      ...write(
        "scv10",
        "Übung 10: Eine Einladung schreiben",
        "Schreiben Sie eine Nachricht an eine Freundin und laden Sie sie zu Ihrer Geburtstagsfeier ein. Nennen Sie Anlass, Datum, Uhrzeit und Ort und bitten Sie um Antwort.",
        "Schreiben Sie eine informelle Einladung zu Ihrer Geburtstagsfeier.",
        [
          "Informelle Anrede mit Hallo oder Liebe ...",
          "Anlass, Datum, Uhrzeit und Ort nennen.",
          "Um Antwort bis zu einem Termin bitten.",
          "Informelle Grußformel mit deinem Namen.",
        ],
        "Hallo Lea,\nich lade dich herzlich zu meiner Geburtstagsfeier ein. Ich feiere am Samstag, 20. Juni, ab 19 Uhr bei mir zu Hause. Wir grillen im Garten und hören Musik. Hast du Zeit? Gib mir bitte bis Mittwoch Bescheid.\nLiebe Grüße\nMara",
        "circa 40 Wörter",
      ),
      explain:
        "EN: The message uses the informal register consistently: Hallo Lea, dich, dein name at the end, and the du question Hast du Zeit? It names the occasion, date, time, and place, and asks for a reply by Wednesday. DE: Die Nachricht bleibt durchgehend informell: Hallo Lea, dich, dein Name am Ende und die du-Frage Hast du Zeit? Sie nennt Anlass, Datum, Uhrzeit und Ort und bittet um Antwort bis Mittwoch.",
    },
    {
      ...write(
        "scv11",
        "Übung 11: Anfrage an eine Sprachschule",
        "Schreiben Sie eine formelle E-Mail an eine Sprachschule. Sie möchten einen Deutschkurs im Sommer besuchen. Fragen Sie nach Terminen, Kosten und Niveau und bitten Sie um Informationen.",
        "Schreiben Sie eine formelle Anfrage an eine Sprachschule.",
        [
          "Formelle Anrede mit Sehr geehrte Damen und Herren,",
          "Ihr Anliegen klar nennen: Deutschkurs im Sommer.",
          "Nach Terminen, Kosten und Niveau fragen.",
          "Formelle Grußformel mit vollem Namen.",
        ],
        "Sehr geehrte Damen und Herren,\nich möchte im Sommer einen Deutschkurs bei Ihnen besuchen. Ich lerne seit einem Jahr Deutsch und bin auf dem Niveau A2. Könnten Sie mir bitte Informationen zu den Terminen und den Kosten schicken? Gibt es auch einen Intensivkurs? Ich freue mich auf Ihre Antwort.\nMit freundlichen Grüßen\nLea Weber",
        "circa 55 Wörter",
      ),
      explain:
        "EN: The email keeps the formal register with Sehr geehrte Damen und Herren, Ihnen, Könnten Sie mir bitte, Ihre Antwort, and the full name after Mit freundlichen Grüßen. It states the request and asks clearly about dates, costs, and level. DE: Die E-Mail bleibt formell mit Sehr geehrte Damen und Herren, Ihnen, Könnten Sie mir bitte, Ihre Antwort und dem vollen Namen nach Mit freundlichen Grüßen. Sie nennt das Anliegen und fragt klar nach Terminen, Kosten und Niveau.",
    },
    {
      ...write(
        "scv12",
        "Übung 12: Eine Beschwerde schreiben",
        "Schreiben Sie eine formelle Beschwerde an einen Online-Shop. Ihre Bestellung ist beschädigt angekommen. Beschreiben Sie das Problem, verlangen Sie eine Lösung und setzen Sie eine Frist.",
        "Schreiben Sie eine formelle Beschwerde an einen Online-Shop.",
        [
          "Formelle Anrede und Bezug auf die Bestellung.",
          "Das Problem sachlich beschreiben.",
          "Eine Lösung verlangen, zum Beispiel Ersatz oder Rückerstattung.",
          "Eine Frist setzen und formell schließen.",
        ],
        "Sehr geehrte Damen und Herren,\nam 5. Mai habe ich bei Ihnen eine Tischlampe bestellt. Leider ist die Lampe beschädigt angekommen. Der Schalter funktioniert nicht und der Schirm hat einen Kratzer. Ich bitte Sie um einen Ersatz oder um eine Rückerstattung des Kaufpreises. Bitte antworten Sie mir bis Freitag.\nMit freundlichen Grüßen\nLea Weber",
        "circa 60 Wörter",
      ),
      explain:
        "EN: The complaint follows the classic structure: formal greeting, reference to the order, a factual description of the damage, a clear request for a replacement or refund, a deadline, and a formal closing. The tone stays polite and factual with Sie, Ihnen, and bitte. DE: Die Beschwerde folgt der klassischen Struktur: formelle Anrede, Bezug auf die Bestellung, sachliche Beschreibung des Schadens, klare Bitte um Ersatz oder Rückerstattung, eine Frist und ein formeller Abschluss. Der Ton bleibt höflich und sachlich mit Sie, Ihnen und bitte.",
    },
    {
      ...write(
        "scv13",
        "Übung 13: Einen Lieblingsort beschreiben",
        "Beschreiben Sie Ihren Lieblingsort in fünf bis sechs Sätzen. Nennen Sie, wo der Ort liegt, wie er aussieht und warum Sie ihn mögen.",
        "Beschreiben Sie Ihren Lieblingsort in fünf bis sechs Sätzen.",
        [
          "Fünf bis sechs Sätze auf Deutsch.",
          "Lage und Aussehen beschreiben.",
          "Adjektive mit richtigen Endungen benutzen.",
          "Ihre Meinung am Schluss begründen.",
        ],
        "Mein Lieblingsort ist ein kleiner Park in meiner Stadt. Er liegt nicht weit von meiner Wohnung entfernt. Im Park gibt es viele alte Bäume und einen ruhigen Teich. Auf einer Bank am Wasser sitze ich oft und lese ein Buch. Besonders gefällt mir die Stille am Morgen. Ich finde den Park ideal für eine Pause.",
        "circa 60 Wörter",
      ),
      explain:
        "EN: The model starts with a general impression, then gives the location and details with adjectives (kleiner Park, viele alte Bäume, einen ruhigen Teich) and a phrase of place (auf einer Bank am Wasser). It ends with a personal opinion and a reason. Check the adjective endings and the dative after gefallen: Besonders gefällt mir die Stille. DE: Der Mustertext beginnt mit einem allgemeinen Eindruck, nennt dann die Lage und Details mit Adjektiven (kleiner Park, viele alte Bäume, einen ruhigen Teich) sowie eine Ortsangabe (auf einer Bank am Wasser) und endet mit einer persönlichen Meinung und Begründung. Prüfe die Adjektivendungen und den Dativ bei gefallen: Besonders gefällt mir die Stille.",
    },
    {
      ...write(
        "scv14",
        "Übung 14: Einen schönen Tag beschreiben",
        "Beschreiben Sie einen schönen Tag oder ein Erlebnis in fünf bis sechs Sätzen. Benutzen Sie Reihenfolge-Wörter wie zuerst, danach und zum Schluss.",
        "Beschreiben Sie einen schönen Tag oder ein Erlebnis in fünf bis sechs Sätzen.",
        [
          "Fünf bis sechs Sätze auf Deutsch.",
          "Reihenfolge-Wörter wie zuerst, danach und zum Schluss.",
          "Genaue Details zu Ort, Personen und Aktivitäten.",
          "Gefühl oder Meinung am Schluss.",
        ],
        "Am Samstag habe ich einen schönen Tag mit meiner Schwester verbracht. Zuerst sind wir mit dem Zug an den See gefahren. Danach haben wir ein Picknick gemacht und sind im Wasser geschwommen. Am Nachmittag haben wir ein Eis gegessen und Fotos gemacht. Zum Schluss sind wir müde, aber glücklich nach Hause zurückgekehrt. Es war ein wunderschöner Tag.",
        "circa 60 Wörter",
      ),
      explain:
        "EN: The description uses the Perfekt for actions in a spoken-style report of a past day, and war for a past state. The connectors Zuerst, Danach, Am Nachmittag, and Zum Schluss guide the reader through the order of events, and the last sentence gives a feeling and opinion. DE: Die Beschreibung benutzt das Perfekt für Handlungen in einem gesprochenen Bericht über einen vergangenen Tag und war für einen vergangenen Zustand. Die Verbindungswörter Zuerst, Danach, Am Nachmittag und Zum Schluss führen durch die Reihenfolge der Ereignisse, und der letzte Satz nennt Gefühl und Meinung.",
    },
    {
      ...write(
        "scv15",
        "Übung 15: Eine Einladung absagen",
        "Schreiben Sie eine Nachricht an eine Freundin. Sie können nicht zu ihrer Einladung kommen. Sagen Sie höflich ab, nennen Sie einen Grund und schlagen Sie einen neuen Termin vor.",
        "Schreiben Sie eine informelle Absage mit einem neuen Terminvorschlag.",
        [
          "Informelle Anrede mit Hallo oder Liebe ...",
          "Höflich absagen und einen Grund nennen.",
          "Einen neuen Termin vorschlagen.",
          "Informelle Grußformel mit deinem Namen.",
        ],
        "Hallo Nina,\nvielen Dank für deine Einladung. Leider kann ich am Samstag nicht kommen, weil meine Mutter Geburtstag hat. Das tut mir wirklich leid. Hast du am Sonntag Zeit? Dann könnten wir uns allein im Café treffen. Schreib mir bitte, ob das für dich passt.\nLiebe Grüße\nLea",
        "circa 55 Wörter",
      ),
      explain:
        "EN: The message thanks Nina, declines politely with Leider, gives a reason with weil and the verb at the end, and suggests a new meeting. It stays informal with deine, dich, dir, and Liebe Grüße, matching the register of a friend. DE: Die Nachricht bedankt sich bei Nina, sagt mit Leider höflich ab, nennt einen Grund mit weil und dem Verb am Ende und schlägt ein neues Treffen vor. Sie bleibt informell mit deine, dich, dir und Liebe Grüße und passt damit zum Register unter Freunden.",
    },
    {
      ...write(
        "scv16",
        "Übung 16: Einen Termin verschieben",
        "Schreiben Sie eine formelle E-Mail an eine Arztpraxis. Sie haben am Dienstag einen Termin, können aber nicht kommen. Bitten Sie höflich um einen neuen Termin.",
        "Schreiben Sie eine formelle E-Mail an eine Arztpraxis und verschieben Sie Ihren Termin.",
        [
          "Formelle Anrede mit Sehr geehrte Damen und Herren,",
          "Den Termin nennen und höflich absagen.",
          "Einen Grund nennen und um einen neuen Termin bitten.",
          "Formelle Grußformel mit vollem Namen.",
        ],
        "Sehr geehrte Damen und Herren,\nleider muss ich meinen Termin am Dienstag, 12. Mai, um 10 Uhr absagen. Ich bin an diesem Tag beruflich unterwegs. Könnten Sie mir bitte einen neuen Termin in der nächsten Woche geben? Mir passt am besten Donnerstag am Nachmittag. Vielen Dank für Ihr Verständnis.\nMit freundlichen Grüßen\nLea Weber",
        "circa 60 Wörter",
      ),
      explain:
        "EN: The email stays formal with Sehr geehrte Damen und Herren, Könnten Sie mir bitte, Ihr Verständnis, and your full name after Mit freundlichen Grüßen. It names the appointment, cancels politely with leider, gives a reason, and suggests a new time. DE: Die E-Mail bleibt formell mit Sehr geehrte Damen und Herren, Könnten Sie mir bitte, Ihr Verständnis und dem vollen Namen nach Mit freundlichen Grüßen. Sie nennt den Termin, sagt mit leider höflich ab, nennt einen Grund und schlägt eine neue Zeit vor.",
    },
  ],
};
