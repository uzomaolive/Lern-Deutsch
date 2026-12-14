import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo, write } from "../lesson-helpers";

export const wechselpraepositionenVertiefung: Lesson = {
  id: "wechselpraepositionen-vertiefung",
  title: "Wechselpräpositionen: Vertiefung",
  summary:
    "Deep practice with the nine two-way prepositions: choosing dative for location and accusative for direction, pairing position and movement verbs, and avoiding common traps.",
  status: "ready",
  sections: [
    {
      heading: "Wo oder wohin? Die Grundregel",
      blocks: [
        {
          type: "paragraph",
          text: "Two-way prepositions change their case depending on meaning. They take the dative when they describe a location and answer the question Wo? (where?). They take the accusative when they describe a direction or a change of place and answer the question Wohin? (where to?). The preposition itself stays the same; only the article and sometimes the noun form change.",
        },
        {
          type: "table",
          caption: "Dativ für Position, Akkusativ für Richtung",
          head: ["Frage", "Kasus", "Beispiel", "Bedeutung"],
          rows: [
            ["Wo?", "Dativ", "Das Buch liegt auf dem Tisch.", "The book is lying on the table."],
            ["Wo?", "Dativ", "Ich bin in der Küche.", "I am in the kitchen."],
            ["Wohin?", "Akkusativ", "Ich lege das Buch auf den Tisch.", "I put the book on the table."],
            ["Wohin?", "Akkusativ", "Ich gehe in die Küche.", "I am going into the kitchen."],
          ],
        },
        {
          type: "example",
          de: "Die Katze schläft unter dem Sofa.",
          en: "The cat is sleeping under the sofa.",
        },
        {
          type: "example",
          de: "Die Katze läuft unter das Sofa.",
          en: "The cat runs under the sofa.",
        },
        {
          type: "tip",
          text: "Ask Wo? for a position and Wohin? for a movement toward a destination. If the sentence describes a change of place, use the accusative. If the person or thing stays in one place, use the dative.",
        },
      ],
    },
    {
      heading: "Die neun Wechselpräpositionen",
      blocks: [
        {
          type: "paragraph",
          text: "There are nine two-way prepositions: an, auf, hinter, in, neben, über, unter, vor, and zwischen. Each one can show a position with the dative or a direction with the accusative. Learn typical contexts together with each preposition: an for vertical surfaces and borders, auf for horizontal surfaces and many public places, in for enclosed spaces, and the others for clear spatial relationships.",
        },
        {
          type: "table",
          caption: "Alle neun Wechselpräpositionen",
          head: ["Präposition", "Wo? Dativ", "Wohin? Akkusativ"],
          rows: [
            ["an", "an der Wand", "an die Wand"],
            ["auf", "auf dem Tisch", "auf den Tisch"],
            ["hinter", "hinter dem Haus", "hinter das Haus"],
            ["in", "in der Wohnung", "in die Wohnung"],
            ["neben", "neben dem Sofa", "neben das Sofa"],
            ["über", "über dem Bett", "über das Bett"],
            ["unter", "unter dem Stuhl", "unter den Stuhl"],
            ["vor", "vor dem Kino", "vor das Kino"],
            ["zwischen", "zwischen den Stühlen", "zwischen die Stühle"],
          ],
        },
        {
          type: "paragraph",
          text: "Common contractions are useful in both cases: in dem becomes im, in das becomes ins, an dem becomes am, and an das becomes ans. The case behind the contraction is still clear from the meaning: Ich bin im Kino is a location in the dative, while Ich gehe ins Kino is a direction in the accusative.",
        },
        {
          type: "example",
          de: "Die Lampe hängt über dem Esstisch.",
          en: "The lamp hangs above the dining table.",
        },
        {
          type: "example",
          de: "Der Fahrradständer steht vor dem Haus.",
          en: "The bicycle rack stands in front of the house.",
        },
        {
          type: "tip",
          text: "Use an for contact with a vertical surface (an der Wand, am Fenster) and auf for contact with a horizontal surface (auf dem Tisch, auf dem Boden). In the plural dative, the noun adds -n: zwischen den Stühlen, mit den Kindern.",
        },
      ],
    },
    {
      heading: "Verben der Position und Bewegung",
      blocks: [
        {
          type: "paragraph",
          text: "Many two-way prepositions appear in verb pairs. Intransitive position verbs such as stehen, liegen, sitzen, hängen, and stecken describe where something is and take the dative. Transitive placement verbs such as stellen, legen, setzen, hängen, and stecken describe where someone puts something and take the accusative. The verb tells you which question the sentence answers.",
        },
        {
          type: "table",
          caption: "Paare im Vergleich",
          head: ["Position (Dativ)", "Bewegung (Akkusativ)", "Beispiel"],
          rows: [
            ["stehen", "stellen", "Die Flasche steht auf dem Tisch. Ich stelle die Flasche auf den Tisch."],
            ["liegen", "legen", "Das Buch liegt auf dem Sofa. Ich lege das Buch auf das Sofa."],
            ["sitzen", "sich setzen", "Ich sitze auf dem Stuhl. Ich setze mich auf den Stuhl."],
            ["hängen", "hängen", "Das Bild hängt an der Wand. Ich hänge das Bild an die Wand."],
            ["stecken", "stecken", "Der Schlüssel steckt im Schloss. Ich stecke den Schlüssel in die Tasche."],
          ],
        },
        {
          type: "example",
          de: "Die Kinder stellen ihre Schuhe vor die Tür.",
          en: "The children put their shoes in front of the door.",
        },
        {
          type: "example",
          de: "Die Schuhe stehen jetzt vor der Tür.",
          en: "The shoes are now standing in front of the door.",
        },
        {
          type: "tip",
          text: "Remember the pairs as chunks: stehen and stellen, liegen and legen, sitzen and sich setzen, hängen and hängen, stecken and stecken. The verb bleiben always describes a position that stays the same, so it takes the dative: Ich bleibe im Bett.",
        },
      ],
    },
    {
      heading: "Knifflige Fälle im Alltag",
      blocks: [
        {
          type: "paragraph",
          text: "Some everyday expressions are easy to mix up. Entering a building or an institution uses in with the accusative, while being inside uses in with the dative. Open public places and events often use auf. Fixed expressions such as zu Hause (at home), nach Hause (homeward), beim Arzt (at the doctor's office), and zum Arzt (to the doctor's office) do not follow the two-way pattern at all, so learn them as complete chunks.",
        },
        {
          type: "table",
          caption: "Typische Kontraste",
          head: ["Bedeutung", "Richtig", "Typischer Fehler"],
          rows: [
            ["I am going into the cinema (direction).", "Ich gehe ins Kino.", "Ich gehe im Kino."],
            ["I am in the cinema (location).", "Ich bin im Kino.", "Ich bin ins Kino."],
            ["I am going to bed (direction).", "Ich gehe ins Bett.", "Ich gehe im Bett."],
            ["The picture hangs on the wall (location).", "Das Bild hängt an der Wand.", "Das Bild hängt an die Wand."],
            ["I hang the picture on the wall (direction).", "Ich hänge das Bild an die Wand.", "Ich hänge das Bild an der Wand."],
            ["I stay in bed (location).", "Ich bleibe im Bett.", "Ich bleibe ins Bett."],
          ],
        },
        {
          type: "example",
          de: "Am Morgen gehe ich in die Schule. Jetzt bin ich in der Schule.",
          en: "In the morning I go to school. Now I am at school.",
        },
        {
          type: "example",
          de: "Am Samstag gehen wir auf den Markt. Danach sind wir auf dem Markt.",
          en: "On Saturday we go to the market. After that we are at the market.",
        },
        {
          type: "example",
          de: "Im Sommer fahren wir an den Strand. Im Urlaub sind wir am Strand.",
          en: "In summer we go to the beach. During the holiday we are at the beach.",
        },
        {
          type: "tip",
          text: "Watch the verb before you choose the article. Gehen, fahren, legen, stellen, setzen, hängen (transitive), and stecken (transitive) usually show a direction. Sein, bleiben, stehen, liegen, sitzen, hängen (intransitive), and stecken (intransitive) usually show a location.",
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
              "Ich gehe in dem Kino.",
              "Ich gehe ins Kino.",
              "A direction with wohin needs the accusative: in das Kino becomes ins Kino.",
            ],
            [
              "Das Buch liegt auf den Tisch.",
              "Das Buch liegt auf dem Tisch.",
              "A location with wo needs the dative: auf dem Tisch.",
            ],
            [
              "Ich lege das Buch auf dem Sofa.",
              "Ich lege das Buch auf das Sofa.",
              "legen describes a change of place, so the direction is accusative: auf das Sofa.",
            ],
            [
              "Ich bleibe in die Wohnung.",
              "Ich bleibe in der Wohnung.",
              "bleiben is a position verb and always takes the dative for a location: in der Wohnung.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-wand", de: "die Wand", en: "the wall", part: "noun f.", plural: "die Wände", audio: true },
    { id: "der-tisch", de: "der Tisch", en: "the table", part: "noun m.", plural: "die Tische", audio: true },
    { id: "das-regal", de: "das Regal", en: "the shelf", part: "noun n.", plural: "die Regale", audio: true },
    { id: "der-boden", de: "der Boden", en: "the floor", part: "noun m.", plural: "die Böden", audio: true },
    { id: "die-ecke", de: "die Ecke", en: "the corner", part: "noun f.", plural: "die Ecken", audio: true },
    { id: "die-tasche", de: "die Tasche", en: "the bag", part: "noun f.", plural: "die Taschen", audio: true },
    { id: "das-bett", de: "das Bett", en: "the bed", part: "noun n.", plural: "die Betten", audio: true },
    { id: "stehen", de: "stehen", en: "to stand", part: "verb", audio: true },
    { id: "liegen", de: "liegen", en: "to lie, to be lying", part: "verb", audio: true },
    { id: "legen", de: "legen", en: "to lay, to put", part: "verb", audio: true },
    { id: "stellen", de: "stellen", en: "to put, to place upright", part: "verb", audio: true },
    { id: "sich-setzen", de: "sich setzen", en: "to sit down", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "wpv01",
      "Übung 1: Auf dem Tisch",
      "Wählen Sie die richtige Form.",
      "Das Buch liegt ___ Tisch.",
      ["auf dem", "auf den", "in dem"],
      0,
      "EN: liegen describes a position, so the sentence answers Wo? and needs the dative: auf dem Tisch. The accusative auf den is used for direction with legen, and in dem is wrong because a book lies on a surface, not inside it. DE: liegen beschreibt eine Position, deshalb steht der Dativ: auf dem Tisch. Der Akkusativ auf den gehört zu legen, und in dem passt nicht, weil das Buch auf der Fläche liegt.",
    ),
    mc(
      "wpv02",
      "Übung 2: In den Kühlschrank",
      "Wählen Sie die richtige Form.",
      "Ich stelle die Flasche ___ Kühlschrank.",
      ["in den", "in dem", "an dem"],
      0,
      "EN: stellen describes a change of place, so the sentence answers Wohin? and needs the accusative. Der Kühlschrank is masculine, so in + accusative is in den Kühlschrank. DE: stellen beschreibt eine Bewegung, deshalb steht der Akkusativ. Der Kühlschrank ist maskulin, also heißt es in den Kühlschrank und nicht in dem oder an dem.",
    ),
    mc(
      "wpv03",
      "Übung 3: Die Katze",
      "Wählen Sie die richtige Form.",
      "Die Katze schläft ___ Sofa.",
      ["auf dem", "auf den", "auf die"],
      0,
      "EN: schlafen describes a location, so we ask Wo? and use the dative. Das Sofa is neuter, so the dative article is dem: auf dem Sofa. DE: schlafen beschreibt eine Position, deshalb fragen wir Wo? und benutzen den Dativ. Das Sofa ist neutrum, daher lautet der Artikel dem: auf dem Sofa.",
    ),
    mc(
      "wpv04",
      "Übung 4: In die Schule",
      "Wählen Sie die richtige Form.",
      "Wohin gehst du? Ich gehe ___ Schule.",
      ["in die", "in der", "im"],
      0,
      "EN: gehen expresses a direction, so the sentence needs the accusative. Die Schule is feminine and the accusative article stays die: in die Schule. In der and im are dative forms for a location. DE: gehen drückt eine Richtung aus, deshalb braucht der Satz den Akkusativ. Die Schule ist feminin, und der Akkusativartikel bleibt die: in die Schule. In der und im sind Dativformen für einen Ort.",
    ),
    mc(
      "wpv05",
      "Übung 5: Das Bild",
      "Welcher Satz ist richtig?",
      "Wählen Sie den korrekten Satz über das Bild.",
      [
        "Ich hänge das Bild an die Wand.",
        "Ich hänge das Bild an der Wand.",
        "Das Bild hängt an die Wand.",
      ],
      0,
      "EN: The transitive verb hängen describes putting something somewhere, so it needs the accusative for direction: an die Wand. The dative an der Wand belongs to the intransitive position verb: Das Bild hängt an der Wand. DE: Das transitive Verb hängen beschreibt eine Handlung mit Richtung und braucht den Akkusativ: an die Wand. Der Dativ an der Wand gehört zum intransitiven Verb: Das Bild hängt an der Wand.",
    ),
    fill1(
      "wpv06",
      "Übung 6: An der Decke",
      "Ergänzen Sie die Präposition und den Artikel.",
      "Die Lampe hängt ___ Decke.",
      "an der",
      "EN: hängen here describes a position, so the sentence takes the dative. Die Decke is feminine, so the dative article is der: an der Decke. DE: hängen beschreibt hier eine Position, deshalb steht der Dativ. Die Decke ist feminin, darum heißt es an der Decke.",
      "an + Dativ, die Decke",
      "The lamp hangs on the ceiling.",
    ),
    fill1(
      "wpv07",
      "Übung 7: In die Tasche",
      "Ergänzen Sie die Präposition und den Artikel.",
      "Ich lege den Schlüssel ___ Tasche.",
      "in die",
      "EN: legen describes a change of place, so the direction takes the accusative. Die Tasche is feminine and keeps the article die in the accusative: in die Tasche. DE: legen beschreibt eine Bewegung, deshalb steht der Akkusativ. Die Tasche ist feminin und behält im Akkusativ den Artikel die: in die Tasche.",
      "in + Akkusativ, die Tasche",
      "I put the key into the bag.",
    ),
    fill1(
      "wpv08",
      "Übung 8: Im Garten",
      "Ergänzen Sie die Kurzform.",
      "Die Kinder spielen ___ Garten.",
      "im",
      "EN: spielen here describes a location, so we ask Wo? and use the dative. in dem contracts to im: im Garten. DE: spielen beschreibt hier einen Ort, deshalb fragen wir Wo? und benutzen den Dativ. in dem wird zu im: im Garten.",
      "in + Dativ, der Garten, Kurzform",
      "The children are playing in the garden.",
    ),
    fill1(
      "wpv09",
      "Übung 9: An die Wand",
      "Ergänzen Sie die Präposition.",
      "Wir hängen das Bild ___ die Wand.",
      "an",
      "EN: A picture hangs on a vertical surface, so German uses an. Because the picture is being put there, the phrase is an die Wand in the accusative. DE: Ein Bild hängt an einer senkrechten Fläche, deshalb benutzt man an. Weil das Bild dorthin gebracht wird, steht die Richtung im Akkusativ: an die Wand.",
      "Präposition für eine senkrechte Fläche",
      "We hang the picture on the wall.",
    ),
    wo(
      "wpv10",
      "Übung 10: Im Garten",
      "Bauen Sie den Satz.",
      ["Die", "Kinder", "spielen", "im", "Garten."],
      "EN: The finite verb spielen stands in position two. The location im Garten is dative because it answers Wo? and uses the contraction in dem. DE: Das finite Verb spielen steht an zweiter Stelle. Die Ortsangabe im Garten steht im Dativ, weil sie auf die Frage Wo? antwortet, und ist die Kurzform von in dem.",
      "The children are playing in the garden.",
    ),
    wo(
      "wpv11",
      "Übung 11: Auf den Tisch",
      "Bauen Sie den Satz.",
      ["Ich", "stelle", "die", "Flasche", "auf", "den", "Tisch."],
      "EN: stellen describes a direction, so the phrase is auf den Tisch in the accusative. The finite verb stelle is in position two and the accusative phrase follows it. DE: stellen beschreibt eine Richtung, deshalb steht auf den Tisch im Akkusativ. Das finite Verb stelle steht an zweiter Stelle, danach folgt die Akkusativergänzung.",
      "I put the bottle on the table.",
    ),
    {
      ...match(
        "wpv12",
        "Übung 12: Position und Richtung verbinden",
        "Verbinden Sie den deutschen Ausdruck mit der englischen Bedeutung.",
        [
          ["auf dem Tisch", "on the table (location)"],
          ["auf den Tisch", "onto the table (direction)"],
          ["an der Wand", "on the wall (location)"],
          ["an die Wand", "onto the wall (direction)"],
          ["unter dem Stuhl", "under the chair (location)"],
          ["zwischen den Häusern", "between the houses (location)"],
        ],
      ),
      explain:
        "EN: The dative forms describe a position (wo?) and the accusative forms describe a direction (wohin?). The plural dative zwischen den Häusern also adds -n to the noun. DE: Die Dativformen beschreiben eine Position (wo?), die Akkusativformen eine Richtung (wohin?). Der Dativ Plural zwischen den Häusern bekommt beim Nomen zusätzlich ein -n.",
    },
    {
      ...cards(
        "wpv13",
        "Übung 13: Karteikarten",
        "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
        [
          { front: "Das Buch liegt auf dem Tisch.", back: "The book is lying on the table (location, dative)." },
          { front: "Ich lege das Buch auf den Tisch.", back: "I put the book on the table (direction, accusative)." },
          { front: "Die Katze sitzt unter dem Stuhl.", back: "The cat is sitting under the chair (location, dative)." },
          { front: "Die Katze springt unter den Stuhl.", back: "The cat jumps under the chair (direction, accusative)." },
        ],
      ),
      explain:
        "EN: Each pair contrasts a position verb with dative and a movement verb with accusative. liegen, sitzen, and sein show a location, while legen and springen show a change of place. DE: Jedes Paar stellt ein Positionsverb mit Dativ und ein Bewegungsverb mit Akkusativ gegenüber. liegen, sitzen und sein zeigen einen Ort, legen und springen eine Veränderung des Ortes.",
    },
    listen(
      "wpv14",
      "Übung 14: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Ich hänge die Jacke an die Tür.",
      [
        "I am hanging the coat on the door (direction).",
        "The coat is already hanging on the door (location).",
        "I am taking the coat off the door.",
      ],
      0,
      "EN: an die Tür is accusative, so the sentence describes a direction: someone is putting the coat on the door. A location would be Die Jacke hängt an der Tür with the dative. DE: an die Tür steht im Akkusativ, deshalb beschreibt der Satz eine Richtung: Jemand hängt die Jacke an die Tür. Ein Ort wäre Die Jacke hängt an der Tür mit Dativ.",
    ),
    {
      ...write(
        "wpv15",
        "Übung 15: Mein Zimmer beschreiben",
        "Schreiben Sie fünf Sätze über Ihr Zimmer. Benutzen Sie mindestens drei Wechselpräpositionen, darunter einmal den Dativ für eine Position und einmal den Akkusativ für eine Bewegung oder Handlung.",
        "Beschreiben Sie Ihr Zimmer in fünf vollständigen Sätzen.",
        [
          "Fünf vollständige Sätze auf Deutsch.",
          "Mindestens drei Wechselpräpositionen.",
          "Mindestens eine Positionsangabe im Dativ (Wo?).",
          "Mindestens eine Richtungsangabe im Akkusativ (Wohin?).",
        ],
        "Mein Zimmer ist klein und hell. Das Bett steht an der Wand. Über dem Bett hängt ein Bild. Neben dem Bett steht ein kleiner Tisch. Ich lege meine Tasche auf den Tisch und setze mich auf den Stuhl.",
        "circa 40 Wörter",
      ),
      explain:
        "EN: The model text uses dative locations (an der Wand, über dem Bett, neben dem Bett) for things that stay in place and accusative directions (auf den Tisch, auf den Stuhl) after legen and sich setzen. Check that every positional phrase answers Wo? and every directional phrase answers Wohin?. DE: Der Mustertext benutzt Dativorte (an der Wand, über dem Bett, neben dem Bett) für Dinge, die an ihrem Platz bleiben, und Akkusativrichtungen (auf den Tisch, auf den Stuhl) nach legen und sich setzen. Prüfe, dass jede Ortsangabe auf Wo? und jede Richtungsangabe auf Wohin? antwortet.",
    },
    {
      ...write(
        "wpv16",
        "Übung 16: Eine Wegbeschreibung",
        "Schreiben Sie fünf Sätze über den Weg in Ihren Deutschkurs. Benutzen Sie die Präpositionen in, an, auf, hinter und zwischen.",
        "Beschreiben Sie Ihren Weg zum Deutschkurs in fünf Sätzen.",
        [
          "Fünf Sätze auf Deutsch.",
          "Die Präpositionen in, an, auf, hinter und zwischen.",
          "Richtung und Position klar unterscheiden.",
        ],
        "Ich gehe zuerst aus dem Haus. Dann gehe ich in die Straßenbahn und fahre in die Stadt. Ich steige an der Haltestelle aus. Die Schule liegt hinter dem Supermarkt. Mein Kursraum ist zwischen der Bibliothek und dem Café.",
        "circa 45 Wörter",
      ),
      explain:
        "EN: The model text mixes directions in the accusative (in die Straßenbahn, in die Stadt) with locations in the dative (an der Haltestelle, hinter dem Supermarkt, zwischen der Bibliothek und dem Café). The verb shows whether the place changes or stays the same. DE: Der Mustertext verbindet Richtungen im Akkusativ (in die Straßenbahn, in die Stadt) mit Orten im Dativ (an der Haltestelle, hinter dem Supermarkt, zwischen der Bibliothek und dem Café). Das Verb zeigt, ob sich der Ort verändert oder gleich bleibt.",
    },
  ],
};
