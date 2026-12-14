import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const perfektOderPraeteritum: Lesson = {
  id: "perfekt-oder-praeteritum",
  title: "Perfekt oder Präteritum?",
  summary:
    "Learn when to use Perfekt and when to use Präteritum: conversation versus narration, sein and haben, modal verbs, and the contrast between war or hatte and the Perfekt.",
  status: "ready",
  sections: [
    {
      heading: "Zwei Vergangenheiten, ein Dialog",
      blocks: [
        {
          type: "paragraph",
          text: "German has two main tenses for finished actions in the past: Perfekt and Präteritum. Both describe something that happened, but they are used in different situations. In everyday conversation, messages, and informal speech, the Perfekt is normal: Ich habe gestern einen Film gesehen. In written stories, reports, newspaper texts, and formal narration, the Präteritum is normal: Er sah einen Film. The choice is mainly about register and medium, not about a different meaning.",
        },
        {
          type: "table",
          caption: "Wann welches Tempus?",
          head: ["Situation", "Tempus", "Beispiel"],
          rows: [
            ["Gespräch, Nachricht, Alltag", "Perfekt", "Hast du schon gegessen? Ich habe gerade gegessen."],
            ["Erzählung, Bericht, Zeitung", "Präteritum", "Er aß um acht Uhr zu Abend."],
            ["Mündlich: sein, haben, Modalverben", "Präteritum", "Ich war müde und hatte Hunger."],
            ["Mündlich: alle anderen Verben", "Perfekt", "Wir sind nach Berlin gefahren."],
          ],
        },
        {
          type: "example",
          de: "Warst du gestern im Kino? Ja, ich habe einen tollen Film gesehen.",
          en: "Were you at the cinema yesterday? Yes, I saw a great film.",
        },
        {
          type: "example",
          de: "Gestern ging sie ins Kino und sah einen tollen Film.",
          en: "Yesterday she went to the cinema and saw a great film.",
        },
        {
          type: "tip",
          text: "In a real conversation you mix both tenses naturally: Perfekt for actions, and Präteritum for war, hatte, and modal verbs. In a written story, stay in the Präteritum so the narration sounds consistent.",
        },
      ],
    },
    {
      heading: "Perfekt in Gesprächen",
      blocks: [
        {
          type: "paragraph",
          text: "The Perfekt consists of a conjugated form of haben or sein in position two and the Partizip II at the end of the sentence. Most verbs use haben. Verbs of movement from one place to another, verbs of change of state, and the verbs bleiben, passieren, and werden use sein. In a subordinate clause, the auxiliary moves to the end after the participle: ..., weil ich den Schlüssel verloren habe.",
        },
        {
          type: "table",
          caption: "Haben oder sein?",
          head: ["Hilfsverb", "Verben", "Beispiele"],
          rows: [
            ["haben", "most verbs, reflexive and transitive verbs", "Ich habe gearbeitet. Wir haben uns getroffen. Sie hat das Buch gelesen."],
            ["sein", "movement from A to B, change of state, bleiben, passieren, werden", "Ich bin nach Hause gegangen. Er ist eingeschlafen. Wir sind zu Hause geblieben. Was ist passiert?"],
          ],
        },
        {
          type: "example",
          de: "Ich habe gestern meine Schwester angerufen.",
          en: "I called my sister yesterday.",
        },
        {
          type: "example",
          de: "Wir sind am Wochenende zu Hause geblieben.",
          en: "We stayed at home at the weekend.",
        },
        {
          type: "tip",
          text: "Check the participle and the auxiliary together. Separable verbs put ge- between the prefix and the stem: aufgestanden, eingekauft, angerufen. Inseparable verbs keep no ge-: besucht, verstanden, erzählt. Then choose haben or sein and put the participle at the end.",
        },
      ],
    },
    {
      heading: "Präteritum in Geschichten und Texten",
      blocks: [
        {
          type: "paragraph",
          text: "The Präteritum is the tense of narration. Regular verbs take -te: machen becomes machte, spielen becomes spielte, kaufen becomes kaufte. Irregular verbs change their stem vowel and often have no extra ending in the first and third person singular: gehen becomes ging, kommen becomes kam, sehen becomes sah, sprechen becomes sprach, schreiben becomes schrieb, lesen becomes las, trinken becomes trank. The verbs sein and haben are war and hatte.",
        },
        {
          type: "table",
          caption: "Präteritum in Beispielen",
          head: ["Infinitiv", "ich", "er/sie/es", "Beispiel"],
          rows: [
            ["machen", "machte", "machte", "Ich machte die Hausaufgaben."],
            ["spielen", "spielte", "spielte", "Wir spielten im Garten."],
            ["gehen", "ging", "ging", "Er ging nach Hause."],
            ["kommen", "kam", "kam", "Sie kam um acht Uhr."],
            ["sehen", "sah", "sah", "Ich sah einen schönen Film."],
            ["sein", "war", "war", "Es war ein langer Tag."],
            ["haben", "hatte", "hatte", "Ich hatte viel zu tun."],
          ],
        },
        {
          type: "example",
          de: "Am Montag stand ich früh auf, fuhr in die Stadt und kaufte ein Buch.",
          en: "On Monday I got up early, went into town, and bought a book.",
        },
        {
          type: "example",
          de: "Danach traf ich meinen Freund, und wir tranken einen Kaffee.",
          en: "After that I met my friend, and we drank a coffee.",
        },
        {
          type: "tip",
          text: "In a story, the Präteritum carries the plot. Dialogue inside a story can still use the Perfekt because the characters are speaking. Keep the narrative tense consistent when you write a report or tell a story in writing.",
        },
      ],
    },
    {
      heading: "war und hatte statt Perfekt im Gespräch",
      blocks: [
        {
          type: "paragraph",
          text: "Even in spoken German, the verbs sein, haben, and modal verbs normally use the Präteritum. People say Ich war krank, Ich hatte keine Zeit, Ich konnte nicht kommen, Ich wollte das Buch lesen, and Ich musste arbeiten. The Perfekt forms exist and are grammatically correct: Ich bin krank gewesen, Ich habe keine Zeit gehabt, Ich habe nicht kommen können. In simple everyday statements, however, the short Präteritum forms sound more natural. Note that modal verbs in the Perfekt use a double infinitive.",
        },
        {
          type: "table",
          caption: "Üblich im Gespräch und auch korrekt",
          head: ["Bedeutung", "Üblich im Gespräch", "Auch korrekt im Perfekt"],
          rows: [
            ["sein", "Ich war in Berlin.", "Ich bin in Berlin gewesen."],
            ["haben", "Ich hatte Hunger.", "Ich habe Hunger gehabt."],
            ["können", "Ich konnte nicht schlafen.", "Ich habe nicht schlafen können."],
            ["wollen", "Sie wollte kommen.", "Sie hat kommen wollen."],
            ["müssen", "Wir mussten warten.", "Wir haben warten müssen."],
          ],
        },
        {
          type: "example",
          de: "Gestern war ich müde, deshalb konnte ich nicht lange bleiben.",
          en: "Yesterday I was tired, so I could not stay long.",
        },
        {
          type: "example",
          de: "Wir hatten Glück, denn wir mussten nicht warten.",
          en: "We were lucky because we did not have to wait.",
        },
        {
          type: "tip",
          text: "A simple rule for spoken German: use war, hatte, konnte, wollte, musste, durfte, and sollte for states, possession, and modals, and use the Perfekt for other actions. For example: Ich war müde, deshalb habe ich zu Hause einen Film gesehen.",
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
              "Ich habe gestern ins Kino gegangen.",
              "Ich bin gestern ins Kino gegangen.",
              "gehen shows movement from one place to another, so the Perfekt auxiliary is sein: bin gegangen.",
            ],
            [
              "Wir haben zu Hause geblieben.",
              "Wir sind zu Hause geblieben.",
              "bleiben takes sein in the Perfekt: sind geblieben.",
            ],
            [
              "Ich habe in Berlin gewesen.",
              "Ich war in Berlin.",
              "sein uses war in the Präteritum, which is normal in speech. If you use the Perfekt, the auxiliary is sein: Ich bin in Berlin gewesen.",
            ],
            [
              "Gestern ich habe einen Film gesehen.",
              "Gestern habe ich einen Film gesehen.",
              "When a time expression starts the sentence, the conjugated auxiliary habe stands in position two before the subject ich.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "das-gespraech", de: "das Gespräch", en: "the conversation", part: "noun n.", plural: "die Gespräche", audio: true },
    { id: "die-geschichte", de: "die Geschichte", en: "the story, the history", part: "noun f.", plural: "die Geschichten", audio: true },
    { id: "der-text", de: "der Text", en: "the text", part: "noun m.", plural: "die Texte", audio: true },
    { id: "die-zeitung", de: "die Zeitung", en: "the newspaper", part: "noun f.", plural: "die Zeitungen", audio: true },
    { id: "der-roman", de: "der Roman", en: "the novel", part: "noun m.", plural: "die Romane", audio: true },
    { id: "das-erlebnis", de: "das Erlebnis", en: "the experience", part: "noun n.", plural: "die Erlebnisse", audio: true },
    { id: "erzaehlen", de: "erzählen", en: "to tell, to narrate", part: "verb", audio: true },
    { id: "berichten", de: "berichten", en: "to report", part: "verb", audio: true },
    { id: "passieren", de: "passieren", en: "to happen", part: "verb", audio: true },
    { id: "gehen", de: "gehen", en: "to go", part: "verb", audio: true },
    { id: "lesen", de: "lesen", en: "to read", part: "verb", audio: true },
    { id: "schreiben", de: "schreiben", en: "to write", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "pop01",
      "Übung 1: Mit dem Fahrrad gefahren",
      "Wählen Sie das richtige Hilfsverb.",
      "Gestern ___ ich mit dem Fahrrad zur Arbeit gefahren.",
      ["bin", "habe", "war"],
      0,
      "EN: fahren describes movement from one place to another, so the Perfekt uses sein: Ich bin gefahren. habe is the wrong auxiliary for this movement, and war is the Präteritum of sein, not an auxiliary for gefahren. DE: fahren beschreibt eine Bewegung von einem Ort zum anderen, deshalb benutzt das Perfekt sein: Ich bin gefahren. habe ist das falsche Hilfsverb für diese Bewegung, und war ist das Präteritum von sein, kein Hilfsverb für gefahren.",
    ),
    mc(
      "pop02",
      "Übung 2: Als Kind",
      "Wählen Sie die richtige Form.",
      "Als Kind ___ ich jeden Sommer bei meinen Großeltern.",
      ["war", "bin", "habe"],
      0,
      "EN: The sentence describes a past state with sein. The Präteritum form for ich is war: Als Kind war ich jeden Sommer bei meinen Großeltern. bin is present tense, and habe is the wrong verb. DE: Der Satz beschreibt einen vergangenen Zustand mit sein. Die Präteritumform für ich ist war: Als Kind war ich jeden Sommer bei meinen Großeltern. bin ist Präsens, und habe ist das falsche Verb.",
    ),
    mc(
      "pop03",
      "Übung 3: Einen Film gesehen",
      "Wählen Sie das richtige Hilfsverb.",
      "Wir ___ gestern Abend einen Film gesehen.",
      ["haben", "sind", "hatten"],
      0,
      "EN: sehen uses haben in the Perfekt, so the correct form is Wir haben gestern Abend einen Film gesehen. sind belongs to movement or change-of-state verbs, and hatten would form a Plusquamperfekt, not the simple spoken past here. DE: sehen bildet das Perfekt mit haben, deshalb lautet die richtige Form Wir haben gestern Abend einen Film gesehen. sind gehört zu Bewegungs- oder Veränderungsverben, und hatten würde ein Plusquamperfekt bilden, nicht die einfache Vergangenheit hier.",
    ),
    mc(
      "pop04",
      "Übung 4: In der Zeitung",
      "Welcher Satz klingt in einer Zeitungsnachricht am natürlichsten?",
      "Wählen Sie den passenden Satz für einen geschriebenen Bericht.",
      [
        "Der Mann verlor gestern seine Tasche.",
        "Der Mann hat gestern seine Tasche verloren.",
        "Der Mann verliert gestern seine Tasche.",
      ],
      0,
      "EN: Newspaper reports and written narration normally use the Präteritum: Der Mann verlor gestern seine Tasche. The Perfekt hat verloren sounds like spoken conversation, and the present verliert does not fit the past time word gestern. DE: Zeitungsberichte und schriftliche Erzählungen benutzen normalerweise das Präteritum: Der Mann verlor gestern seine Tasche. Das Perfekt hat verloren klingt nach gesprochenem Alltag, und das Präsens verliert passt nicht zur Zeitangabe gestern.",
    ),
    mc(
      "pop05",
      "Übung 5: Nicht kommen können",
      "Wählen Sie die richtige Form.",
      "Gestern ___ ich nicht kommen, weil ich krank war.",
      ["konnte", "habe gekonnt", "bin gekonnt"],
      0,
      "EN: In spoken German, modal verbs normally use the Präteritum: Ich konnte nicht kommen. A Perfekt form would need the double infinitive: Ich habe nicht kommen können, not habe gekonnt. DE: Im gesprochenen Deutsch benutzen Modalverben normalerweise das Präteritum: Ich konnte nicht kommen. Eine Perfektform bräuchte den doppelten Infinitiv: Ich habe nicht kommen können, nicht habe gekonnt.",
    ),
    fill1(
      "pop06",
      "Übung 6: Keine Zeit",
      "Ergänzen Sie die Präteritumform.",
      "Ich ___ gestern keine Zeit.",
      "hatte",
      "EN: The sentence describes a past state with haben. In a conversation, the short Präteritum form hatte is normal: Ich hatte gestern keine Zeit. DE: Der Satz beschreibt einen vergangenen Zustand mit haben. Im Gespräch ist die kurze Präteritumform hatte normal: Ich hatte gestern keine Zeit.",
      "haben, Präteritum, ich",
      "I had no time yesterday.",
    ),
    fill1(
      "pop07",
      "Übung 7: Zu Hause geblieben",
      "Ergänzen Sie das Hilfsverb.",
      "Wir ___ am Wochenende zu Hause geblieben.",
      "sind",
      "EN: bleiben takes sein in the Perfekt, and the subject wir needs the form sind: Wir sind zu Hause geblieben. DE: bleiben bildet das Perfekt mit sein, und das Subjekt wir braucht die Form sind: Wir sind zu Hause geblieben.",
      "sein, Perfekt, wir",
      "We stayed at home at the weekend.",
    ),
    fill1(
      "pop08",
      "Übung 8: Ein Buch in einer Erzählung",
      "Ergänzen Sie die Präteritumform.",
      "Er ___ das Buch in zwei Tagen.",
      "las",
      "EN: In a narrative text, lesen uses the irregular Präteritum form las for er: Er las das Buch in zwei Tagen. In conversation you would say Er hat das Buch gelesen. DE: In einem Erzähltext benutzt lesen die unregelmäßige Präteritumform las für er: Er las das Buch in zwei Tagen. Im Gespräch würde man Er hat das Buch gelesen sagen.",
      "lesen, Präteritum, er",
      "He read the book in two days.",
    ),
    fill1(
      "pop09",
      "Übung 9: Was ist passiert?",
      "Ergänzen Sie das Hilfsverb.",
      "Was ___ gestern im Kino passiert?",
      "ist",
      "EN: passieren takes sein in the Perfekt. The subject was is singular, so the auxiliary is ist: Was ist gestern im Kino passiert? The participle passiert stands at the end. DE: passieren bildet das Perfekt mit sein. Das Subjekt was ist singular, deshalb lautet das Hilfsverb ist: Was ist gestern im Kino passiert? Das Partizip passiert steht am Ende.",
      "sein, Perfekt, was",
      "What happened at the cinema yesterday?",
    ),
    wo(
      "pop10",
      "Übung 10: Nach Berlin gefahren",
      "Bauen Sie den Satz.",
      ["Ich", "bin", "gestern", "mit", "dem", "Bus", "nach", "Berlin", "gefahren."],
      "EN: The Perfekt uses the auxiliary bin in position two and the participle gefahren at the end. The time expression gestern and the details mit dem Bus and nach Berlin stand between them. DE: Das Perfekt benutzt das Hilfsverb bin an zweiter Stelle und das Partizip gefahren am Ende. Die Zeitangabe gestern und die Angaben mit dem Bus und nach Berlin stehen dazwischen.",
      "I went to Berlin by bus yesterday.",
    ),
    wo(
      "pop11",
      "Übung 11: Müde und hungrig",
      "Bauen Sie den Satz.",
      ["Gestern", "war", "ich", "sehr", "müde", "und", "hatte", "Hunger."],
      "EN: Gestern is in position one, so the Präteritum verb war comes next, before the subject ich. The second part uses hatte, the Präteritum of haben, which is normal in spoken German for states. DE: Gestern steht an erster Stelle, deshalb folgt das Präteritumverb war vor dem Subjekt ich. Der zweite Teil benutzt hatte, das Präteritum von haben, was im gesprochenen Deutsch für Zustände normal ist.",
      "Yesterday I was very tired and hungry.",
    ),
    {
      ...match(
        "pop12",
        "Übung 12: Tempus verbinden",
        "Verbinden Sie den deutschen Satz mit der passenden englischen Beschreibung.",
        [
          ["Ich war in Berlin.", "I was in Berlin. (Präteritum of sein, common in speech)"],
          ["Ich bin nach Berlin gefahren.", "I went to Berlin. (Perfekt, spoken past)"],
          ["Er ging nach Hause.", "He went home. (Präteritum, narrative past)"],
          ["Wir haben einen Film gesehen.", "We watched a film. (Perfekt, conversation)"],
          ["Sie hatte viel zu tun.", "She had a lot to do. (Präteritum of haben)"],
          ["Der Autor schrieb einen Roman.", "The author wrote a novel. (Präteritum, written text)"],
        ],
      ),
      explain:
        "EN: The matching pairs contrast Perfekt forms with their auxiliary and participle (bin gefahren, haben gesehen) and Präteritum forms used for narration or for common spoken verbs (war, hatte, ging, schrieb). DE: Die Paare stellen Perfektformen mit Hilfsverb und Partizip (bin gefahren, haben gesehen) den Präteritumformen für Erzählungen oder häufige gesprochene Verben (war, hatte, ging, schrieb) gegenüber.",
    },
    {
      ...cards(
        "pop13",
        "Übung 13: Karteikarten",
        "Sagen Sie die Form laut, dann drehen Sie die Karte um.",
        [
          { front: "Ich habe gegessen.", back: "I ate or I have eaten (Perfekt, normal in conversation)." },
          { front: "Ich aß.", back: "I ate (Präteritum, narrative or written)." },
          { front: "Ich war müde.", back: "I was tired (Präteritum of sein, normal even in speech)." },
          { front: "Ich bin gefahren.", back: "I went or I have gone (Perfekt with sein for movement)." },
        ],
      ),
      explain:
        "EN: The cards show the main contrast: Perfekt for spoken actions, Präteritum for written narration, and war as the natural spoken past of sein. The last card reminds you that movement verbs use bin in the Perfekt. DE: Die Karten zeigen den Hauptkontrast: Perfekt für gesprochene Handlungen, Präteritum für schriftliche Erzählungen und war als natürliche gesprochene Vergangenheit von sein. Die letzte Karte erinnert daran, dass Bewegungsverben im Perfekt bin benutzen.",
    },
    listen(
      "pop14",
      "Übung 14: Hören",
      "Hören Sie die Geschichte und wählen Sie die richtige Bedeutung.",
      "Am Samstag ging ich in die Stadt und kaufte ein Geschenk. Danach traf ich meinen Freund.",
      [
        "On Saturday I went into town and bought a gift. Then I met my friend.",
        "On Saturday I am going into town and buying a gift. Then I meet my friend.",
        "On Saturday I went into town and bought a gift. Then I called my friend.",
      ],
      0,
      "EN: The Präteritum forms ging, kaufte, and traf describe a past story. traf is the Präteritum of treffen and means met, not called. The present translation is wrong because the German verbs are in the past. DE: Die Präteritumformen ging, kaufte und traf beschreiben eine vergangene Geschichte. traf ist das Präteritum von treffen und bedeutet met, nicht called. Die Präsensübersetzung ist falsch, weil die deutschen Verben in der Vergangenheit stehen.",
    ),
    {
      ...write(
        "pop15",
        "Übung 15: Ein Erlebnis",
        "Schreiben Sie eine kurze Geschichte über ein Erlebnis in fünf Sätzen im Präteritum. Benutzen Sie mindestens drei verschiedene Verben im Präteritum, darunter war oder hatte.",
        "Schreiben Sie eine Geschichte über ein Erlebnis in fünf Sätzen im Präteritum.",
        [
          "Fünf vollständige Sätze auf Deutsch.",
          "Die Geschichte steht im Präteritum.",
          "Mindestens drei verschiedene Verben im Präteritum.",
          "Mindestens einmal war oder hatte.",
        ],
        "Letzten Sommer war ich mit meiner Familie in Hamburg. Wir besuchten das Miniatur Wunderland und sahen viele schöne Modelle. Danach gingen wir zum Hafen und aßen Fisch. Am Abend hatte ich müde Beine, aber ich war glücklich. Dieser Tag war ein schönes Erlebnis.",
        "circa 50 Wörter",
      ),
      explain:
        "EN: The model story stays in the Präteritum: war, besuchten, sahen, gingen, aßen, hatte. Regular forms take -te (besuchten), while irregular verbs change their stem (sahen, gingen, aßen). The forms war and hatte fit the narrative style for states and possession. DE: Die Mustererzählung bleibt im Präteritum: war, besuchten, sahen, gingen, aßen, hatte. Regelmäßige Formen bekommen -te (besuchten), während unregelmäßige Verben ihren Stamm ändern (sahen, gingen, aßen). Die Formen war und hatte passen für Zustände und Besitz zum Erzählstil.",
    },
    {
      ...write(
        "pop16",
        "Übung 16: Ein Gespräch über gestern",
        "Schreiben Sie einen kurzen Dialog mit einer Freundin in sechs Zeilen. Benutzen Sie im Gespräch das Perfekt für Aktionen und war oder hatte für Zustände. Fragen und antworten Sie informell mit du.",
        "Schreiben Sie einen kurzen Dialog über gestern in sechs Zeilen.",
        [
          "Sechs Zeilen Dialog.",
          "Informelle Anrede mit du.",
          "Perfekt für Aktionen.",
          "war oder hatte für Zustände.",
        ],
        "Lena: Hallo Tom, wo warst du gestern?\nTom: Ich war zu Hause, weil ich krank war.\nLena: Oh, das tut mir leid. Hast du etwas gemacht?\nTom: Ich habe ein Buch gelesen und einen Film gesehen.\nLena: Und hast du gut geschlafen?\nTom: Ja, ich habe lange geschlafen. Jetzt geht es mir besser.",
        "circa 60 Wörter",
      ),
      explain:
        "EN: The dialogue uses the Perfekt for actions (hast du etwas gemacht, habe gelesen, gesehen, hast du geschlafen, habe geschlafen) and the Präteritum for states with sein (warst, war). Both speakers use the informal du form consistently. DE: Der Dialog benutzt das Perfekt für Handlungen (hast du etwas gemacht, habe gelesen, gesehen, hast du geschlafen, habe geschlafen) und das Präteritum für Zustände mit sein (warst, war). Beide Sprecher benutzen durchgehend die informelle du-Form.",
    },
  ],
};
