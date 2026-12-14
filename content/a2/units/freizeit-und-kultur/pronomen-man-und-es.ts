import type { Lesson } from "../../../schema";
import { fill1, listen, match, mc, wo } from "../lesson-helpers";

export const pronomenManUndEs: Lesson = {
  id: "pronomen-man-und-es",
  title: "Man und es",
  summary:
    "Use man for people in general and es for weather, time, situations, and fixed phrases like es gibt.",
  status: "ready",
  sections: [
    {
      heading: "man: eine allgemeine Person",
      blocks: [
        {
          type: "paragraph",
          text: "man means one, you, or people in general. It is used when the person is not important or not known. The verb after man is always in the third person singular: man spricht, man kann, man muss, man darf. In English you often translate man with a general you or with a passive idea.",
        },
        {
          type: "table",
          caption: "man im Satz",
          head: ["Aussage", "Beispiel"],
          rows: [
            ["Allgemeine Regel", "In Deutschland spricht man Deutsch."],
            ["Erlaubnis", "Hier darf man parken."],
            ["Möglichkeit", "Mit dem Bus kommt man schnell in die Stadt."],
            ["Empfehlung", "Man sollte jeden Tag Wasser trinken."],
          ],
        },
        {
          type: "example",
          de: "Wie sagt man das auf Deutsch?",
          en: "How do you say that in German?",
        },
        {
          type: "example",
          de: "Man darf hier nicht rauchen.",
          en: "You are not allowed to smoke here.",
        },
        {
          type: "tip",
          text: "man exists only in the nominative. For other cases use einen (accusative) or einem (dative): Man hilft einem Freund. In everyday German people also say die Leute for a group of people: Die Leute sind hier sehr freundlich.",
        },
      ],
    },
    {
      heading: "es für Wetter und Zeit",
      blocks: [
        {
          type: "paragraph",
          text: "German uses the impersonal es for weather, temperature, and time. The subject es does not refer to a specific thing or person. Learn these phrases as fixed chunks: Es regnet. Es schneit. Es ist kalt. Es ist acht Uhr. Wie spät ist es?",
        },
        {
          type: "table",
          caption: "Wetter und Zeit mit es",
          head: ["Bereich", "Beispiel", "Bedeutung"],
          rows: [
            ["Wetter", "Es regnet.", "It is raining."],
            ["Temperatur", "Im Winter ist es sehr kalt.", "In winter it is very cold."],
            ["Himmel", "Es wird dunkel.", "It is getting dark."],
            ["Uhrzeit", "Es ist halb acht.", "It is half past seven."],
            ["Tageszeit", "Es ist schon spät.", "It is already late."],
          ],
        },
        {
          type: "example",
          de: "Es schneit heute.",
          en: "It is snowing today.",
        },
        {
          type: "example",
          de: "Wie spät ist es? Es ist Viertel nach drei.",
          en: "What time is it? It is a quarter past three.",
        },
        {
          type: "tip",
          text: "Do not use man for weather or time. Say Es ist kalt, not Man ist kalt. In these sentences es cannot be replaced by er or sie.",
        },
      ],
    },
    {
      heading: "es als Platzhalter",
      blocks: [
        {
          type: "paragraph",
          text: "es also works as a placeholder. It can stand for an infinitive phrase or a dass clause: Es ist wichtig, pünktlich zu sein. Ich finde es schön, dass du kommst. Another fixed pattern is es gibt + accusative: In der Stadt gibt es viele Cafés. Here es does not mean a specific thing.",
        },
        {
          type: "table",
          caption: "Typische Wendungen mit es",
          head: ["Wendung", "Beispiel", "Bedeutung"],
          rows: [
            ["es gibt + Akkusativ", "In der Nähe gibt es einen Supermarkt.", "There is a supermarket nearby."],
            ["es ist + Adjektiv", "Es ist wichtig, pünktlich zu sein.", "It is important to be on time."],
            ["finden + es + Adjektiv", "Ich finde es gut, dass du hilfst.", "I think it is good that you help."],
            ["Wie geht es ...?", "Wie geht es dir?", "How are you?"],
            ["es tut mir leid", "Es tut mir leid, ich komme zu spät.", "I am sorry, I am late."],
          ],
        },
        {
          type: "example",
          de: "In meiner Stadt gibt es viele Museen.",
          en: "There are many museums in my city.",
        },
        {
          type: "example",
          de: "Ich finde es toll, dass wir zusammen lernen.",
          en: "I think it is great that we study together.",
        },
        {
          type: "tip",
          text: "After es gibt, the noun is in the accusative: es gibt einen Park, eine Schule, ein Museum, viele Cafés. Masculine einen and feminine eine show the case clearly, while neuter ein looks the same as in the nominative.",
        },
      ],
    },
    {
      heading: "man oder es? Das passt zusammen",
      blocks: [
        {
          type: "paragraph",
          text: "Use man when an unspecified person does something. Use es for weather, time, situations, and with es gibt. Many sentences combine both: Man kann hier gut essen, denn es gibt viele Restaurants.",
        },
        {
          type: "table",
          caption: "man und es vergleichen",
          head: ["Satz", "Worum geht es?", "Bedeutung"],
          rows: [
            ["Man spricht hier Englisch.", "allgemeine Person", "People speak English here."],
            ["Es ist hier sehr laut.", "Situation", "It is very loud here."],
            ["Man braucht eine Fahrkarte.", "allgemeine Regel", "You need a ticket."],
            ["Es gibt noch Fahrkarten.", "Existenz", "There are still tickets left."],
          ],
        },
        {
          type: "example",
          de: "Man kann in der Pause draußen spielen, weil es gerade nicht regnet.",
          en: "During the break you can play outside because it is not raining right now.",
        },
        {
          type: "example",
          de: "Wie sagt man das? Es ist ganz einfach.",
          en: "How do you say that? It is quite easy.",
        },
        {
          type: "tip",
          text: "A quick test: if you can replace the subject with people in general, use man. If the sentence is about a situation, the weather, or existence, use es.",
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
              "Man sind hier sehr freundlich.",
              "Man ist hier sehr freundlich.",
              "man is always singular, so the verb takes the third person singular: ist.",
            ],
            [
              "In der Stadt gibt man viele Cafés.",
              "In der Stadt gibt es viele Cafés.",
              "For existence, use the fixed phrase es gibt + accusative.",
            ],
            [
              "Es regnet. Man ist kalt.",
              "Es regnet. Es ist kalt.",
              "Weather and temperature use the impersonal es: Es ist kalt.",
            ],
            [
              "Ich finde wichtig, dass du kommst.",
              "Ich finde es wichtig, dass du kommst.",
              "Use es as the object placeholder before wichtig, dass ... .",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "man", de: "man", en: "one, you (in general)", part: "pronoun", audio: true },
    { id: "es", de: "es", en: "it, there", part: "pronoun", audio: true },
    { id: "regnen", de: "regnen", en: "to rain", part: "verb", audio: true },
    { id: "schneien", de: "schneien", en: "to snow", part: "verb", audio: true },
    { id: "dunkel", de: "dunkel", en: "dark", part: "adjective", audio: true },
    { id: "spaet", de: "spät", en: "late", part: "adjective", audio: true },
    { id: "die-uhr", de: "die Uhr", en: "the clock, the watch", part: "noun f.", plural: "die Uhren", audio: true },
    { id: "das-wetter", de: "das Wetter", en: "the weather", part: "noun n.", plural: "die Wetter", audio: true },
    { id: "die-leute", de: "die Leute", en: "the people", part: "noun pl.", plural: "die Leute", audio: true },
    { id: "es-gibt", de: "es gibt", en: "there is, there are", part: "phrase", phrase: true, audio: true },
    { id: "wichtig", de: "wichtig", en: "important", part: "adjective", audio: true },
    { id: "puenktlich", de: "pünktlich", en: "on time, punctual", part: "adjective", audio: true },
  ],
  exercises: [
    mc(
      "pm01",
      "Übung 1: Allgemeine Aussage",
      "Wählen Sie das richtige Wort.",
      "In Deutschland spricht ___ Deutsch.",
      ["man", "es", "sie"],
      0,
      "man means people in general: In Deutschland spricht man Deutsch.",
    ),
    mc(
      "pm02",
      "Übung 2: Das Wetter",
      "Wählen Sie das richtige Wort.",
      "___ regnet heute.",
      ["Es", "Man", "Das"],
      0,
      "Weather uses the impersonal es: Es regnet heute.",
    ),
    fill1(
      "pm03",
      "Übung 3: Die Uhrzeit",
      "Ergänzen Sie das Pronomen.",
      "Wie spät ist ___?",
      "es",
      "The fixed question for the time is Wie spät ist es?",
      "Pronomen für die Zeit",
      "What time is it?",
    ),
    fill1(
      "pm04",
      "Übung 4: Es gibt",
      "Ergänzen Sie das Verb.",
      "In der Stadt ___ es viele Cafés.",
      "gibt",
      "The fixed phrase is es gibt + accusative: In der Stadt gibt es viele Cafés.",
      "es geben, dritte Person Singular",
      "There are many cafés in the city.",
    ),
    wo(
      "pm05",
      "Übung 5: Man kann",
      "Bauen Sie den Satz.",
      ["Man", "kann", "hier", "gut", "essen."],
      "man takes the third person singular: man kann. The infinitive essen stands at the end.",
      "You can eat well here.",
    ),
    wo(
      "pm06",
      "Übung 6: Es ist wichtig",
      "Bauen Sie den Satz.",
      ["Es", "ist", "wichtig,", "pünktlich", "zu", "sein."],
      "es is a placeholder for the infinitive phrase pünktlich zu sein. The phrase has zu + infinitive at the end.",
      "It is important to be on time.",
    ),
    {
      ...match(
        "pm07",
        "Übung 7: Wendungen mit es",
        "Verbinden Sie den deutschen Satz mit der englischen Bedeutung.",
        [
          ["Es regnet.", "It is raining."],
          ["Wie geht es dir?", "How are you?"],
          ["Es tut mir leid.", "I am sorry."],
          ["Es gibt noch Karten.", "There are still tickets available."],
        ],
      ),
      explain: "These are fixed expressions with es: es regnet for the weather, Wie geht es dir? for how someone feels, Es tut mir leid for an apology, and es gibt for there is or there are.",
    },
    listen(
      "pm08",
      "Übung 8: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "In meiner Stadt gibt es viele Museen.",
      [
        "There are many museums in my city.",
        "My city gives many museums.",
        "There is only one museum in my city.",
      ],
      0,
      "es gibt means there is or there are: In meiner Stadt gibt es viele Museen.",
    ),
  ],
};
