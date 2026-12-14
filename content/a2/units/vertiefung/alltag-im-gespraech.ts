import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const alltagImGespraech: Lesson = {
  id: "alltag-im-gespraech",
  title: "Alltag im Gespräch: natürliche Antworten",
  summary:
    "Practice natural everyday conversations with matched formal and informal responses, polite versus casual register, reactions, and follow-up questions.",
  status: "ready",
  sections: [
    {
      heading: "Register: formell und informell",
      blocks: [
        {
          type: "paragraph",
          text: "German has two address systems. Informal speech uses du with the pronoun forms dich, dir, and dein: Wie geht es dir? Formal speech uses Sie with Ihnen and Ihr: Wie geht es Ihnen? The verb form changes too: du bist, du hast, du kannst become Sie sind, Sie haben, Sie können. Use du with friends, family, children, and people who offer it. Use Sie with strangers, customers, officials, and in many formal service situations. Keep the same register through the whole conversation.",
        },
        {
          type: "table",
          caption: "du und Sie im Vergleich",
          head: ["Funktion", "Informell (du)", "Formell (Sie)"],
          rows: [
            ["Frage nach dem Befinden", "Wie geht es dir?", "Wie geht es Ihnen?"],
            ["Hilfe anbieten", "Kannst du mir helfen?", "Können Sie mir helfen?"],
            ["Antwort und Rückfrage", "Mir geht es gut, danke. Und dir?", "Mir geht es gut, danke. Und Ihnen?"],
            ["Dank", "Danke dir!", "Vielen Dank!"],
            ["Name", "Wie heißt du?", "Wie heißen Sie?"],
            ["Abschied", "Bis später! Tschüss!", "Auf Wiedersehen!"],
          ],
        },
        {
          type: "example",
          de: "Guten Tag, Frau Weber. Wie geht es Ihnen? Danke, gut. Und Ihnen?",
          en: "Good day, Mrs. Weber. How are you? Thank you, good. And you?",
        },
        {
          type: "example",
          de: "Hallo Ben, wie geht es dir? Super, danke. Und dir?",
          en: "Hello Ben, how are you? Great, thanks. And you?",
        },
        {
          type: "tip",
          text: "Match the whole response, not just the verb. If someone asks Wie geht es dir?, answer with Und dir? If someone asks Wie geht es Ihnen?, answer with Und Ihnen? Mixing du and Ihnen in one turn sounds unnatural.",
        },
      ],
    },
    {
      heading: "Natürlich reagieren",
      blocks: [
        {
          type: "paragraph",
          text: "Natural conversation needs more than short factual answers. React to the other person first, show interest, sympathy, surprise, or agreement, and then add a follow-up question. A simple reaction such as Wirklich? or Das tut mir leid keeps the conversation open. Add a question that matches the other person's register. For example, after a good news story you can say Wie schön! and then ask Erzähl mir mehr! with a friend, or Erzählen Sie mir mehr! with a formal acquaintance.",
        },
        {
          type: "table",
          caption: "Reaktion und Anschluss",
          head: ["Situation", "Natürliche Reaktion", "Follow-up informell", "Follow-up formell"],
          rows: [
            ["Gute Nachricht", "Wie schön! Das freut mich.", "Erzähl mir mehr!", "Erzählen Sie mir mehr!"],
            ["Schlechte Nachricht", "Das tut mir leid.", "Kann ich dir helfen?", "Kann ich Ihnen helfen?"],
            ["Überraschung", "Wirklich? Das wusste ich nicht.", "Seit wann weißt du das?", "Seit wann wissen Sie das?"],
            ["Zustimmung", "Da stimme ich zu.", "Was meinst du dazu?", "Was meinen Sie dazu?"],
          ],
        },
        {
          type: "example",
          de: "Ich habe die Prüfung bestanden! Wie schön! Herzlichen Glückwunsch!",
          en: "I passed the exam! How nice! Congratulations!",
        },
        {
          type: "example",
          de: "Leider habe ich meinen Schlüssel verloren. Oh nein, das tut mir leid.",
          en: "Unfortunately I lost my key. Oh no, I am sorry.",
        },
        {
          type: "tip",
          text: "Use a reaction and a follow-up question together. A reaction alone can end the exchange, and a question alone can sound like an interview. Das tut mir leid works in both registers, while Erzähl mir mehr and Erzählen Sie mir mehr clearly show the difference between du and Sie.",
        },
      ],
    },
    {
      heading: "Nachfragen und Small Talk",
      blocks: [
        {
          type: "paragraph",
          text: "Small talk stays alive through follow-up questions. Ask open questions with W-words such as was, wo, woher, wann, wie, and warum, and match the verb form and pronouns to the register. If the other person says du, use du forms and dein or dir. If the other person says Sie, use Sie forms and Ihr or Ihnen. A short echo such as Ach, interessant! followed by a question sounds natural and friendly.",
        },
        {
          type: "table",
          caption: "Small-Talk-Fragen nach Register",
          head: ["Thema", "Informell (du)", "Formell (Sie)"],
          rows: [
            ["Wochenende", "Was machst du am Wochenende?", "Was machen Sie am Wochenende?"],
            ["Herkunft", "Woher kommst du?", "Woher kommen Sie?"],
            ["Wohnort", "Wo wohnst du?", "Wo wohnen Sie?"],
            ["Beruf", "Was machst du beruflich?", "Was machen Sie beruflich?"],
            ["Erfahrung", "Hast du schon ...?", "Haben Sie schon ...?"],
            ["Meinung", "Wie findest du ...?", "Wie finden Sie ...?"],
            ["Rückfrage", "Und du? Was machst du?", "Und Sie? Was machen Sie?"],
          ],
        },
        {
          type: "example",
          de: "Und du? Was machst du am Wochenende?",
          en: "And you? What are you doing at the weekend?",
        },
        {
          type: "example",
          de: "Und Sie? Was machen Sie am Wochenende?",
          en: "And you? What are you doing at the weekend?",
        },
        {
          type: "tip",
          text: "Be careful with short return questions. After Wie geht es dir? the return question is Und dir? After Was machst du? the return question is Und du? After Wie geht es Ihnen? the return question is Und Ihnen? After Was machen Sie? the return question is Und Sie?",
        },
      ],
    },
    {
      heading: "Höfliche und lockere Gespräche",
      blocks: [
        {
          type: "paragraph",
          text: "In formal situations, politeness in German often uses the Konjunktiv II forms könnten, würden, or hätten plus bitte. In casual situations with friends, direct du forms are normal and friendly, especially with bitte or mal: Kannst du mir kurz helfen? Warte bitte einen Moment! A formal request to a stranger needs Sie throughout: Könnten Sie mir bitte helfen? Do not mix Sie in the verb with du in the pronoun or the other way around.",
        },
        {
          type: "table",
          caption: "Formell und informell",
          head: ["Ziel", "Formell", "Informell"],
          rows: [
            ["Bitte um Hilfe", "Könnten Sie mir bitte helfen?", "Kannst du mir kurz helfen?"],
            ["Um Geduld bitten", "Würden Sie bitte einen Moment warten?", "Warte bitte einen Moment!"],
            ["Danken", "Vielen Dank für Ihre Hilfe.", "Danke dir für deine Hilfe!"],
            ["Sich entschuldigen", "Entschuldigung, das war mein Fehler.", "Entschuldige, das war mein Fehler."],
            ["Verabschieden", "Auf Wiedersehen! Einen schönen Tag noch!", "Tschüss! Bis später!"],
          ],
        },
        {
          type: "example",
          de: "Guten Tag! Was kann ich für Sie tun? Guten Tag, ich hätte gern zwei Brötchen.",
          en: "Good day! What can I do for you? Good day, I would like two rolls.",
        },
        {
          type: "example",
          de: "Hey, hast du kurz Zeit? Klar, was gibt es?",
          en: "Hey, do you have a moment? Sure, what is going on?",
        },
        {
          type: "tip",
          text: "In a shop, at the doctor's office, or in an official office, start with Sie. With friends and family, du is normal. If someone explicitly offers du, you can switch to du, but keep the rest of the conversation consistent.",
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
              "Entschuldigung, können Sie mir helfen? Klar, was brauchst du?",
              "Entschuldigung, können Sie mir helfen? Natürlich, was brauchen Sie?",
              "The formal cue können Sie requires a formal response with brauchen Sie. brauchst du mixes the registers.",
            ],
            [
              "Wie geht es dir? Mir geht es gut, danke. Und Ihnen?",
              "Wie geht es dir? Mir geht es gut, danke. Und dir?",
              "The informal question with dir needs the informal return question Und dir? Ihnen is formal.",
            ],
            [
              "Wie geht es Ihnen? Mir geht es gut, danke. Und dir?",
              "Wie geht es Ihnen? Mir geht es gut, danke. Und Ihnen?",
              "The formal question with Ihnen needs the formal return question Und Ihnen? dir is informal.",
            ],
            [
              "Guten Tag, ich heiße Lea. Und du?",
              "Guten Tag, ich heiße Lea. Und Sie?",
              "A formal introduction with Guten Tag to a stranger uses the Sie form: Und Sie? Und du is informal.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "wie-geht-es-ihnen", de: "Wie geht es Ihnen?", en: "How are you? (formal)", part: "phrase", audio: true },
    { id: "wie-geht-es-dir", de: "Wie geht es dir?", en: "How are you? (informal)", part: "phrase", audio: true },
    { id: "entschuldigung", de: "Entschuldigung", en: "excuse me, sorry", part: "expression", audio: true },
    { id: "das-tut-mir-leid", de: "Das tut mir leid.", en: "I am sorry.", part: "phrase", audio: true },
    { id: "kein-problem", de: "Kein Problem.", en: "No problem.", part: "phrase", audio: true },
    { id: "alles-klar", de: "Alles klar.", en: "All right, got it.", part: "phrase", audio: true },
    { id: "wie-schade", de: "Wie schade!", en: "What a pity!", part: "phrase", audio: true },
    { id: "gut-zu-wissen", de: "Gut zu wissen.", en: "Good to know.", part: "phrase", audio: true },
    { id: "und-sie", de: "Und Sie?", en: "And you? (formal)", part: "phrase", audio: true },
    { id: "das-gespraech", de: "das Gespräch", en: "the conversation", part: "noun n.", plural: "die Gespräche", audio: true },
    { id: "die-antwort", de: "die Antwort", en: "the answer", part: "noun f.", plural: "die Antworten", audio: true },
    { id: "die-frage", de: "die Frage", en: "the question", part: "noun f.", plural: "die Fragen", audio: true },
  ],
  exercises: [
    mc(
      "aig01",
      "Übung 1: Wie geht es dir?",
      "Wählen Sie die natürliche Antwort, die zum Register passt.",
      "A: Hallo Tom, wie geht es dir?\nB: ___",
      [
        "Mir geht es gut, danke. Und dir?",
        "Mir geht es gut, danke. Und Ihnen?",
        "Mir geht es gut, danke. Und wem?",
      ],
      0,
      "EN: The question uses the informal dir with the name Tom, so the natural return question is Und dir? Und Ihnen? switches to the formal register, and Und wem? does not fit this conversation. DE: Die Frage benutzt die informelle Form dir mit dem Namen Tom, deshalb ist die natürliche Rückfrage Und dir? Und Ihnen? wechselt ins formelle Register, und Und wem? passt nicht in dieses Gespräch.",
    ),
    mc(
      "aig02",
      "Übung 2: Wie geht es Ihnen?",
      "Wählen Sie die natürliche Antwort, die zum Register passt.",
      "A: Guten Tag, Frau Müller. Wie geht es Ihnen?\nB: ___",
      [
        "Guten Tag. Mir geht es gut, danke. Und Ihnen?",
        "Guten Tag. Mir geht es gut, danke. Und dir?",
        "Hallo. Mir geht es super, danke. Und Ihnen?",
      ],
      0,
      "EN: The formal greeting Guten Tag, Frau Müller and the pronoun Ihnen require a formal answer with Guten Tag and the return question Und Ihnen? Und dir? is informal, and Hallo is too casual for this formal greeting. DE: Die formelle Begrüßung Guten Tag, Frau Müller und das Pronomen Ihnen verlangen eine formelle Antwort mit Guten Tag und der Rückfrage Und Ihnen? Und dir? ist informell, und Hallo ist für diese formelle Begrüßung zu locker.",
    ),
    mc(
      "aig03",
      "Übung 3: Können Sie mir helfen?",
      "Wählen Sie die natürliche Antwort, die zum Register passt.",
      "A: Entschuldigung, können Sie mir helfen?\nB: ___",
      [
        "Ja, natürlich. Was brauchen Sie?",
        "Ja, klar. Was brauchst du?",
        "Ja, natürlich. Was brauchen wir?",
      ],
      0,
      "EN: The question uses formal Sie, so the answer must stay formal with Was brauchen Sie? Was brauchst du? mixes the formal question with an informal answer, and Was brauchen wir? changes the subject to we. DE: Die Frage benutzt die formelle Anrede Sie, deshalb muss die Antwort formell bleiben: Was brauchen Sie? Was brauchst du? mischt die formelle Frage mit einer informellen Antwort, und Was brauchen wir? ändert das Subjekt zu wir.",
    ),
    mc(
      "aig04",
      "Übung 4: Kannst du mir das Salz geben?",
      "Wählen Sie die natürliche Antwort, die zum Register passt.",
      "A: Kannst du mir bitte das Salz geben?\nB: ___",
      [
        "Klar, hier bitte.",
        "Ja, natürlich. Was brauchen Sie?",
        "Selbstverständlich, ich gebe Ihnen das Salz.",
      ],
      0,
      "EN: The question uses the informal du form Kannst du, so the answer should stay informal: Klar, hier bitte. The other two options address the person with formal Sie or Ihnen, which does not match the du question. DE: Die Frage benutzt die informelle du-Form Kannst du, deshalb sollte die Antwort informell bleiben: Klar, hier bitte. Die anderen beiden Optionen sprechen die Person mit formellem Sie oder Ihnen an, was nicht zur du-Frage passt.",
    ),
    mc(
      "aig05",
      "Übung 5: Und Sie?",
      "Wählen Sie die natürliche Antwort, die zum Register passt.",
      "A: Guten Tag, ich heiße Lea Weber. Und Sie?\nB: ___",
      [
        "Guten Tag, ich heiße Ahmed Karim. Freut mich.",
        "Hallo, ich heiße Ahmed. Freut mich. Und du?",
        "Hi, ich bin Ahmed. Freut mich.",
      ],
      0,
      "EN: The formal introduction with Guten Tag and Und Sie? requires a formal reply with Guten Tag and a full name. Hallo and Hi are casual, and Und du? mixes the informal register into a formal introduction. DE: Die formelle Vorstellung mit Guten Tag und Und Sie? verlangt eine formelle Antwort mit Guten Tag und vollem Namen. Hallo und Hi sind locker, und Und du? mischt das informelle Register in eine formelle Vorstellung.",
    ),
    mc(
      "aig06",
      "Übung 6: Hast du am Samstag Zeit?",
      "Wählen Sie die natürliche Antwort, die zum Register passt.",
      "A: Hey, hast du am Samstag Zeit?\nB: ___",
      [
        "Ja, klar! Was hast du vor?",
        "Ja, natürlich. Was haben Sie vor?",
        "Ja, ich habe Zeit. Und Ihnen?",
      ],
      0,
      "EN: The informal cue Hey and the du form hast du require an informal answer with Was hast du vor? The other options use formal Sie or Ihnen and break the register. DE: Der informelle Hinweis Hey und die du-Form hast du verlangen eine informelle Antwort mit Was hast du vor? Die anderen Optionen benutzen formelles Sie oder Ihnen und brechen das Register.",
    ),
    fill1(
      "aig07",
      "Übung 7: Und dir?",
      "Ergänzen Sie die informelle Rückfrage.",
      "A: Wie geht es dir? B: Gut, danke. Und ___?",
      "dir",
      "EN: The question uses the informal dir, so the return question is Und dir? Using Ihnen here would mix the registers. DE: Die Frage benutzt die informelle Form dir, deshalb lautet die Rückfrage Und dir? Ihnen würde hier die Register mischen.",
      "informelle Form, Rückfrage auf Wie geht es dir?",
      "How are you? Good, thanks. And you?",
    ),
    fill1(
      "aig08",
      "Übung 8: Und Ihnen?",
      "Ergänzen Sie die formelle Rückfrage.",
      "A: Wie geht es Ihnen? B: Danke, gut. Und ___?",
      "Ihnen",
      "EN: The question uses the formal Ihnen, so the return question is Und Ihnen? Using dir would mix the registers. DE: Die Frage benutzt die formelle Form Ihnen, deshalb lautet die Rückfrage Und Ihnen? dir würde die Register mischen.",
      "formelle Form, Rückfrage auf Wie geht es Ihnen?",
      "How are you? Thanks, good. And you?",
    ),
    fill1(
      "aig09",
      "Übung 9: Was brauchen Sie?",
      "Ergänzen Sie die formelle Anrede.",
      "A: Entschuldigung, können Sie mir helfen? B: Ja, natürlich. Was brauchen ___?",
      "Sie",
      "EN: The request uses formal Sie, so the response stays formal: Was brauchen Sie? The informal du would mix registers in the same exchange. DE: Die Bitte benutzt die formelle Anrede Sie, deshalb bleibt die Antwort formell: Was brauchen Sie? Das informelle du würde im selben Gespräch die Register mischen.",
      "formelle Anrede, Subjekt",
      "Excuse me, can you help me? Yes, of course. What do you need?",
    ),
    wo(
      "aig10",
      "Übung 10: Hallo Ben",
      "Bauen Sie die informelle Begrüßung.",
      ["Hallo", "Ben,", "wie", "geht", "es", "dir?"],
      "EN: Hallo Ben is informal, so the question ends with dir: Wie geht es dir? The W-word wie comes first, then the verb geht in position two, then es and dir. DE: Hallo Ben ist informell, deshalb endet die Frage mit dir: Wie geht es dir? Das Fragewort wie steht zuerst, dann das Verb geht an zweiter Stelle, danach es und dir.",
      "Hello Ben, how are you?",
    ),
    wo(
      "aig11",
      "Übung 11: Könnten Sie mir helfen?",
      "Bauen Sie die höfliche formelle Bitte.",
      ["Guten", "Tag,", "könnten", "Sie", "mir", "bitte", "helfen?"],
      "EN: Guten Tag sets a formal tone, and könnten plus Sie is a polite request in the Konjunktiv II. The infinitive helfen stands at the end. DE: Guten Tag schafft einen formellen Ton, und könnten mit Sie ist eine höfliche Bitte im Konjunktiv II. Der Infinitiv helfen steht am Ende.",
      "Good day, could you please help me?",
    ),
    {
      ...match(
        "aig12",
        "Übung 12: Passende Antworten verbinden",
        "Verbinden Sie jede Frage mit der Antwort, die zum Register passt.",
        [
          ["Wie geht es dir?", "Gut, danke. Und dir?"],
          ["Wie geht es Ihnen?", "Gut, danke. Und Ihnen?"],
          ["Kannst du mir bitte helfen?", "Klar, was brauchst du?"],
          ["Könnten Sie mir bitte helfen?", "Natürlich, was brauchen Sie?"],
        ],
      ),
      explain:
        "EN: Informal questions with dir and kannst du get informal answers with dir and brauchst du. Formal questions with Ihnen and könnten Sie get formal answers with Ihnen and brauchen Sie. DE: Informelle Fragen mit dir und kannst du bekommen informelle Antworten mit dir und brauchst du. Formelle Fragen mit Ihnen und könnten Sie bekommen formelle Antworten mit Ihnen und brauchen Sie.",
    },
    listen(
      "aig13",
      "Übung 13: Hören: Im Gespräch",
      "Hören Sie den Dialog und wählen Sie die passende Beschreibung.",
      "A: Entschuldigung, können Sie mir sagen, wo der Bahnhof ist? B: Ja, natürlich. Gehen Sie geradeaus und dann links.",
      [
        "A stranger asks politely for directions, and the other person answers formally.",
        "A friend asks for directions, and the other person answers informally.",
        "A customer complains about a train, and the employee apologizes.",
      ],
      0,
      "EN: Both speakers use the formal register: können Sie, Gehen Sie. The question asks for directions to the train station, and the answer describes the way. DE: Beide Sprecher benutzen das formelle Register: können Sie, Gehen Sie. Die Frage fragt nach dem Weg zum Bahnhof, und die Antwort beschreibt den Weg.",
    ),
    listen(
      "aig14",
      "Übung 14: Hören: Unter Freunden",
      "Hören Sie den Dialog und wählen Sie die passende Beschreibung.",
      "A: Hey, wie war dein Wochenende? B: Super! Ich war mit Lea im Park. Und wie war dein Wochenende?",
      [
        "Two friends talk informally about their weekends.",
        "A doctor and a patient talk formally about the weekend.",
        "Two colleagues write a formal email about a meeting.",
      ],
      0,
      "EN: The greeting Hey, the pronoun dein, and the question Und wie war dein Wochenende? are informal. The second speaker answers with the same informal du register and asks a return question. DE: Die Begrüßung Hey, das Pronomen dein und die Frage Und wie war dein Wochenende? sind informell. Die zweite Person antwortet im gleichen informellen du-Register und stellt eine Rückfrage.",
    ),
    {
      ...cards(
        "aig15",
        "Übung 15: Karteikarten",
        "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
        [
          { front: "Wie geht es Ihnen?", back: "How are you? (formal, with Ihnen)" },
          { front: "Wie geht es dir?", back: "How are you? (informal, with dir)" },
          { front: "Könnten Sie mir bitte helfen?", back: "Could you please help me? (formal and polite)" },
          { front: "Kannst du mir bitte helfen?", back: "Can you please help me? (informal)" },
        ],
      ),
      explain:
        "EN: The cards pair formal and informal versions of the most common conversation questions. Ihnen and könnten Sie belong to the formal register; dir and kannst du belong to the informal register. DE: Die Karten stellen formelle und informelle Versionen der häufigsten Gesprächsfragen gegenüber. Ihnen und könnten Sie gehören zum formellen Register; dir und kannst du gehören zum informellen Register.",
    },
    {
      ...write(
        "aig16",
        "Übung 16: Im Geschäft",
        "Schreiben Sie ein kurzes Gespräch in sechs Zeilen zwischen einer Kundin und einer Verkäuferin. Benutzen Sie durchgehend das formelle Register mit Sie, Ihnen und Ihr. Die Verkäuferin begrüßt die Kundin, die Kundin fragt nach einem Produkt, die Verkäuferin antwortet und bietet Hilfe an, die Kundin bedankt sich und verabschiedet sich höflich.",
        "Schreiben Sie einen Dialog im Geschäft in sechs Zeilen.",
        [
          "Sechs Zeilen Dialog auf Deutsch.",
          "Durchgehend formelles Register mit Sie, Ihnen und Ihr.",
          "Natürliche Reaktion und Anschlussfrage.",
          "Höfliche Bitte mit könnten oder würden und bitte.",
        ],
        "Verkäuferin: Guten Tag! Was kann ich für Sie tun?\nKundin: Guten Tag, ich hätte gern eine Jacke. Könnten Sie mir bitte helfen?\nVerkäuferin: Natürlich, gern. Welche Größe brauchen Sie?\nKundin: Ich brauche Größe 38. Haben Sie diese Jacke auch in Blau?\nVerkäuferin: Ja, einen Moment, bitte. Ich zeige sie Ihnen gern.\nKundin: Vielen Dank für Ihre Hilfe. Auf Wiedersehen!",
        "circa 60 Wörter",
      ),
      explain:
        "EN: Both speakers stay in the formal register: für Sie, Könnten Sie, brauchen Sie, Haben Sie, Ihnen, Ihre, and Auf Wiedersehen. The seller reacts naturally with Natürlich, gern and asks a follow-up question, while the customer uses a polite request with könnten and bitte. DE: Beide Sprecher bleiben im formellen Register: für Sie, Könnten Sie, brauchen Sie, Haben Sie, Ihnen, Ihre und Auf Wiedersehen. Die Verkäuferin reagiert natürlich mit Natürlich, gern und stellt eine Anschlussfrage, während die Kundin eine höfliche Bitte mit könnten und bitte benutzt.",
    },
  ],
};
