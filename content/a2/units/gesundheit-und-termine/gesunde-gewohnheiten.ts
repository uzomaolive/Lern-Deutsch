import type { Lesson } from "../../../schema";
import { fill1, match, mc, wo, write } from "../lesson-helpers";

export const gesundeGewohnheiten: Lesson = {
  id: "gesunde-gewohnheiten",
  title: "Gesunde Gewohnheiten",
  summary:
    "Talk about fitness, food, sleep, and daily habits, give advice with sollte, muss, and darf nicht, and set realistic goals.",
  status: "ready",
  sections: [
    {
      heading: "Gesund leben: Bewegung, Essen und Schlaf",
      blocks: [
        {
          type: "paragraph",
          text: "Healthy habits start with small, regular actions. Talk about your routines with the present tense and frequency words: jeden Tag, zweimal pro Woche, oft, selten. Use Sport treiben for doing sport and zu Fuß gehen for walking. For food and sleep, simple sentences with essen, trinken, and schlafen are enough.",
        },
        {
          type: "table",
          caption: "Gewohnheiten und Beispiele",
          head: ["Bereich", "Gesunde Gewohnheit", "Beispiel"],
          rows: [
            ["Bewegung", "Sport machen, zu Fuß gehen", "Ich gehe jeden Morgen zwanzig Minuten zu Fuß."],
            ["Ernährung", "Obst und Gemüse essen", "Ich esse jeden Tag einen Apfel."],
            ["Trinken", "viel Wasser trinken", "Ich trinke zwei Liter Wasser am Tag."],
            ["Schlaf", "früh ins Bett gehen", "Ich gehe um zehn Uhr ins Bett und schlafe acht Stunden."],
            ["Stress", "Pausen machen", "Ich mache nach der Arbeit eine Pause."],
          ],
        },
        {
          type: "example",
          de: "Ich mache dreimal pro Woche Sport und gehe oft zu Fuß.",
          en: "I do sport three times a week and often walk.",
        },
        {
          type: "example",
          de: "Ich esse viel Gemüse und trinke wenig Cola.",
          en: "I eat a lot of vegetables and drink little cola.",
        },
        {
          type: "tip",
          text: "Use pro Woche or pro Tag for frequency: zweimal pro Woche, dreimal pro Tag. Sport treiben is a fixed phrase: Ich treibe Sport.",
        },
      ],
    },
    {
      heading: "Ratschläge mit sollte, muss und darf nicht",
      blocks: [
        {
          type: "paragraph",
          text: "Use sollte (should) for friendly advice, müssen (must) for a strong necessity, and dürfen nicht (must not) for a prohibition. The modal verb is in position 2 and the main verb stays in the infinitive at the end: Du solltest mehr Wasser trinken. Nicht müssen means it is not necessary: Du musst nicht jeden Tag joggen.",
        },
        {
          type: "table",
          caption: "Gesundheitsratschläge",
          head: ["Struktur", "Beispiel", "Bedeutung"],
          rows: [
            ["sollte + Infinitiv", "Du solltest mehr Obst essen.", "friendly advice"],
            ["musst + Infinitiv", "Du musst früher schlafen.", "strong necessity"],
            ["darfst nicht + Infinitiv", "Du darfst nicht so viel Zucker essen.", "prohibition"],
            ["nicht müssen", "Du musst nicht jeden Tag joggen.", "it is not necessary"],
          ],
        },
        {
          type: "example",
          de: "Du solltest weniger Süßigkeiten essen und mehr Wasser trinken.",
          en: "You should eat fewer sweets and drink more water.",
        },
        {
          type: "example",
          de: "Du musst nicht perfekt sein. Kleine Schritte sind besser.",
          en: "You do not have to be perfect. Small steps are better.",
        },
        {
          type: "tip",
          text: "Do not conjugate the main verb after a modal verb. Say Du solltest mehr schlafen, not Du solltest mehr schläfst.",
        },
      ],
    },
    {
      heading: "Ziele setzen und Gewohnheiten planen",
      blocks: [
        {
          type: "paragraph",
          text: "A good goal is clear and realistic. Say what you want: Ich möchte fitter werden. Ich möchte besser schlafen. Then make a simple plan: Ich laufe dreimal pro Woche eine halbe Stunde. Ich plane, jeden Tag einen kurzen Spaziergang zu machen. Involve other people: Ich frage einen Freund, ob er mitkommt.",
        },
        {
          type: "table",
          caption: "Ein Ziel planen",
          head: ["Schritt", "Beispielsatz"],
          rows: [
            ["Ziel nennen", "Ich möchte fitter und gesünder werden."],
            ["Grund nennen", "Ich möchte besser schlafen und mehr Energie haben."],
            ["Plan machen", "Ich laufe dreimal pro Woche eine halbe Stunde."],
            ["Hilfe suchen", "Ich frage einen Freund, ob er mitkommt."],
            ["Erfolg prüfen", "Nach einem Monat prüfe ich: Schlafe ich besser?"],
          ],
        },
        {
          type: "example",
          de: "Mein Ziel ist es, mehr Wasser zu trinken. Deshalb kaufe ich immer eine Flasche Wasser.",
          en: "My goal is to drink more water. That is why I always buy a bottle of water.",
        },
        {
          type: "example",
          de: "Ich plane, jeden Tag einen kurzen Spaziergang zu machen.",
          en: "I plan to take a short walk every day.",
        },
        {
          type: "tip",
          text: "Make goals small and concrete. Ich möchte jeden Tag einen Apfel essen is easier to check than Ich möchte gesünder leben.",
        },
      ],
    },
    {
      heading: "Im Alltag umsetzen",
      blocks: [
        {
          type: "paragraph",
          text: "It is often hard to change old habits. Start with one small change and repeat it every day. Connect the new habit to something you already do: Ich trinke ein Glas Wasser nach dem Aufstehen. When a day does not go well, do not give up. Use wenn sentences for routines: Wenn ich müde bin, mache ich einen kurzen Spaziergang.",
        },
        {
          type: "table",
          caption: "Alte und neue Gewohnheiten",
          head: ["Alt", "Neu", "Tipp"],
          rows: [
            ["Ich fahre mit dem Aufzug.", "Ich nehme die Treppe.", "Eine Treppe ist ein kleines Training."],
            ["Ich trinke Cola.", "Ich trinke Wasser oder Tee.", "Wasser ist gesund und hat keinen Zucker."],
            ["Ich schaue abends lange auf das Handy.", "Ich lese zehn Minuten.", "Kein Handy im Schlafzimmer."],
            ["Ich esse schnell eine Pizza.", "Ich koche mit Gemüse.", "Selbst kochen ist oft günstiger."],
          ],
        },
        {
          type: "example",
          de: "Am Anfang ist es schwer, aber nach zwei Wochen wird es leichter.",
          en: "At the beginning it is hard, but after two weeks it gets easier.",
        },
        {
          type: "example",
          de: "Wenn ich müde bin, mache ich einen kurzen Spaziergang.",
          en: "When I am tired, I take a short walk.",
        },
        {
          type: "tip",
          text: "In a wenn clause the conjugated verb goes to the end. When the wenn clause comes first, the main clause starts with its verb: Wenn ich früh ins Bett gehe, bin ich am nächsten Tag fitter.",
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
            ["Du solltest mehr schläfst.", "Du solltest mehr schlafen.", "After a modal verb, the main verb stays in the infinitive at the end."],
            ["Ich habe vor, jeden Tag Sport machen.", "Ich habe vor, jeden Tag Sport zu machen.", "The construction vorhaben + zu takes the infinitive with zu at the end."],
            ["Ich mache Sport dreimal in Woche.", "Ich mache dreimal pro Woche Sport.", "Use pro Woche or pro Tag for frequency."],
            ["Wenn ich müde bin, ich mache eine Pause.", "Wenn ich müde bin, mache ich eine Pause.", "In a wenn clause the verb goes to the end, and the main clause starts with its verb."],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "die-gewohnheit", de: "die Gewohnheit", en: "the habit", part: "noun f.", plural: "die Gewohnheiten", audio: true },
    { id: "die-bewegung", de: "die Bewegung", en: "the movement, the exercise", part: "noun f.", plural: "die Bewegungen", audio: true },
    { id: "das-gemuese", de: "das Gemüse", en: "the vegetables", part: "noun n.", plural: "die Gemüse", audio: true },
    { id: "der-apfel", de: "der Apfel", en: "the apple", part: "noun m.", plural: "die Äpfel", audio: true },
    { id: "die-mahlzeit", de: "die Mahlzeit", en: "the meal", part: "noun f.", plural: "die Mahlzeiten", audio: true },
    { id: "die-pause", de: "die Pause", en: "the break", part: "noun f.", plural: "die Pausen", audio: true },
    { id: "das-ziel", de: "das Ziel", en: "the goal", part: "noun n.", plural: "die Ziele", audio: true },
    { id: "die-treppe", de: "die Treppe", en: "the stairs", part: "noun f.", plural: "die Treppen", audio: true },
    { id: "der-spaziergang", de: "der Spaziergang", en: "the walk", part: "noun m.", plural: "die Spaziergänge", audio: true },
    { id: "versuchen", de: "versuchen", en: "to try", part: "verb", audio: true },
    { id: "schaffen", de: "schaffen", en: "to manage, to achieve", part: "verb", audio: true },
    { id: "sich-bewegen", de: "sich bewegen", en: "to move, to get exercise", part: "verb", audio: true },
  ],
  exercises: [
    mc(
      "gg01",
      "Übung 1: Ratschlag",
      "Wählen Sie das richtige Modalverb.",
      "Du ___ mehr Wasser trinken.",
      ["solltest", "musst", "darfst"],
      0,
      "solltest gives friendly advice: Du solltest mehr Wasser trinken. musst is stronger, and darfst nicht is a prohibition.",
    ),
    mc(
      "gg02",
      "Übung 2: Verbot",
      "Welches Wort passt?",
      "Du ___ nicht so viele Süßigkeiten essen.",
      ["musst", "darfst", "sollst"],
      1,
      "dürfen nicht expresses a prohibition: Du darfst nicht so viele Süßigkeiten essen.",
    ),
    fill1(
      "gg03",
      "Übung 3: Infinitiv am Ende",
      "Ergänzen Sie das Verb.",
      "Du solltest früher ___.",
      "schlafen",
      "After a modal verb, the infinitive stands at the end: Du solltest früher schlafen.",
      "schlafen",
      "You should go to bed earlier.",
    ),
    fill1(
      "gg04",
      "Übung 4: Häufigkeit",
      "Ergänzen Sie die Präposition.",
      "Ich mache dreimal ___ Woche Sport.",
      "pro",
      "Use pro Woche for a frequency: dreimal pro Woche.",
      "___ Woche",
      "I do sport three times a week.",
    ),
    wo(
      "gg05",
      "Übung 5: Das Ziel",
      "Bauen Sie den Satz.",
      ["Mein", "Ziel", "ist", "es,", "jeden", "Tag", "mehr", "Wasser", "zu", "trinken."],
      "Mein Ziel ist es, ... introduces a clause with zu + infinitive at the end: ... mehr Wasser zu trinken.",
      "My goal is to drink more water every day.",
    ),
    wo(
      "gg06",
      "Übung 6: Die Gewohnheit",
      "Bauen Sie den Satz.",
      ["Ich", "gehe", "jeden", "Morgen", "zwanzig", "Minuten", "zu", "Fuß."],
      "The finite verb gehe is in position 2. The time expression jeden Morgen follows the subject, and zu Fuß is a fixed phrase.",
      "I walk for twenty minutes every morning.",
    ),
    {
      ...match(
        "gg07",
        "Übung 7: Gesundheit",
        "Verbinden Sie Deutsch und Englisch.",
        [
          ["die Gewohnheit", "the habit"],
          ["die Bewegung", "the movement, exercise"],
          ["das Gemüse", "the vegetables"],
          ["das Ziel", "the goal"],
        ],
      ),
      explain:
        "These four nouns are central to the lesson: die Gewohnheit is the habit, die Bewegung the movement or exercise, das Gemüse the vegetables, and das Ziel the goal.",
    },
    {
      ...write(
        "gg08",
        "Übung 8: Schreiben",
        "Schreiben Sie einen kurzen Plan für eine gesunde Woche.",
        "Beschreiben Sie drei gesunde Gewohnheiten und ein Ziel für die nächste Woche.",
        [
          "Drei Gewohnheiten (Essen, Bewegung, Schlaf)",
          "Ein konkretes Ziel",
          "Ein Ratschlag mit sollte oder darf nicht",
        ],
        "In der nächsten Woche möchte ich gesünder leben. Ich trinke jeden Tag zwei Liter Wasser und esse mehr Gemüse. Ich gehe dreimal pro Woche zu Fuß zur Arbeit. Mein Ziel ist es, acht Stunden zu schlafen. Ich darf nicht so viel Cola trinken und ich sollte jeden Abend eine Pause machen.",
        "circa 50 Wörter",
      ),
      explain:
        "A clear plan names three concrete habits, states one goal with Ich möchte or Mein Ziel ist es, and gives advice with sollte or darf nicht. The infinitive stays at the end after modal verbs.",
    },
  ],
};
