import type { Level, Lesson, Unit } from "../schema";
import { beziehungenUndFeste } from "./units/beziehungen-und-feste";
import { a2Grammatik } from "./units/a2-grammatik";
import { nebensaetzeDass } from "./units/alltagsgeschichten/nebensaetze-dass";
import { nebensaetzeWenn } from "./units/alltagsgeschichten/nebensaetze-wenn";
import { modalverbenImPraeteritum } from "./units/arbeit-und-kommunikation/modalverben-im-praeteritum";
import { deshalbUndTrotzdem } from "./units/arbeit-und-kommunikation/deshalb-und-trotzdem";
import { wechselpraepositionen } from "./units/wohnen-und-nachbarn/wechselpraepositionen";
import { komparativUndSuperlativ } from "./units/einkaufen-und-service/komparativ-und-superlativ";
import { infinitivMitZu } from "./units/einkaufen-und-service/infinitiv-mit-zu";
import { konjunktivIIBitten } from "./units/freizeit-und-kultur/konjunktiv-ii-bitten";
import { berufswahl } from "./units/lernen-und-berufswahl/berufswahl";
import { wettervorhersage } from "./units/wetter-und-natur/wettervorhersage";
import { alsUndWie } from "./units/wetter-und-natur/als-und-wie";
import { padLesson } from "./units/lesson-helpers";

function planned(id: string, title: string, summary: string): Lesson {
  return { id, title, summary, status: "planned", sections: [], vocab: [], exercises: [] };
}

const units: Unit[] = [
  beziehungenUndFeste,
  a2Grammatik,
    {
      id: "alltagsgeschichten",
      title: "Alltagsgeschichten",
      theme: "Everyday stories",
      lessons: [
        planned(
          "perfekt-vertiefung",
          "Das Perfekt (Vertiefung)",
          "The complete participle system: irregular and mixed verbs.",
        ),
        planned(
          "perfekt-mit-sein",
          "Perfekt mit sein",
          "Movement and change of state: Ich bin gefahren, sie ist geblieben.",
        ),
        planned(
          "praeteritum-war-hatte",
          "Präteritum: war und hatte",
          "The simple past of sein and haben; erzählen wie früher.",
        ),
        planned(
          "zeitadverbien-vergangenheit",
          "Gestern, letzte Woche, vor zwei Tagen",
          "Past time markers and where they sit in the sentence.",
        ),
        nebensaetzeDass,
        nebensaetzeWenn,
        planned(
          "geschichten-erzaehlen",
          "Geschichten erzählen",
          "Narrating the past: sequencing events in a story.",
        ),
      ],
    },
    {
      id: "arbeit-und-kommunikation",
      title: "Arbeit und Kommunikation",
      theme: "Work and communication",
      lessons: [
        planned(
          "telefonieren",
          "Telefonieren",
          "Phone calls: answering, asking to repeat, leaving messages.",
        ),
        planned(
          "termine-verschieben",
          "Termine verschieben",
          "Arranging and changing appointments politely.",
        ),
        planned(
          "zeitpraepositionen",
          "Zeitpräpositionen: für, seit, vor, nach, bis",
          "Temporal prepositions and their cases.",
        ),
        modalverbenImPraeteritum,
        deshalbUndTrotzdem,
      ],
    },
    {
      id: "wohnen-und-nachbarn",
      title: "Wohnen und Nachbarn",
      theme: "Living and neighbors",
      lessons: [
        planned(
          "umziehen",
          "Umziehen",
          "Moving house: boxes, transport, and new beginnings.",
        ),
        planned(
          "wohnungsanzeigen-verstehen",
          "Wohnungsanzeigen verstehen",
          "Decoding ads: Kaltmiete, Nebenkosten, provisionsfrei.",
        ),
        planned(
          "reflexivverben-alltag",
          "Reflexivverben im Alltag",
          "sich anziehen, sich waschen; dative reflexive with body parts.",
        ),
        wechselpraepositionen,
        planned(
          "hausregeln",
          "Hausregeln",
          "House rules and neighborly small talk.",
        ),
      ],
    },
    {
      id: "einkaufen-und-service",
      title: "Einkaufen und Service",
      theme: "Shopping and services",
      lessons: [
        planned(
          "reklamationen",
          "Reklamationen",
          "Complaints and returns: Ich möchte das zurückgeben.",
        ),
        planned(
          "dienstleistungen",
          "Post, Bank, Friseur",
          "Services: parcels, bank errands, appointments.",
        ),
        komparativUndSuperlativ,
        planned(
          "adjektivdeklination",
          "Adjektivdeklination",
          "Adjective endings after der and ein words in three cases.",
        ),
        infinitivMitZu,
      ],
    },
    {
      id: "gesundheit-und-termine",
      title: "Gesundheit und Termine",
      theme: "Health and appointments",
      lessons: [
        planned(
          "beim-arzt-vertieft",
          "Beim Arzt (Vertiefung)",
          "Symptoms, advice, and prescriptions in detail.",
        ),
        planned(
          "gesunde-gewohnheiten",
          "Gesunde Gewohnheiten",
          "Fitness, food, and daily habits; soll and muss.",
        ),
        planned(
          "unfaelle",
          "Unfälle",
          "Accidents and emergencies: Ich habe mir den Arm gebrochen.",
        ),
        planned(
          "modalverben-wiederholung",
          "Modalverben wiederholen",
          "All modals across tenses; double infinitive in Perfekt.",
        ),
      ],
    },
    {
      id: "mobilitaet-und-reisen",
      title: "Mobilität und Reisen",
      theme: "Mobility and travel",
      lessons: [
        planned(
          "reisen-planen",
          "Reisen planen",
          "Planning trips: tickets, times, and connections.",
        ),
        planned(
          "am-bahnhof",
          "Am Bahnhof",
          "At the station: announcements and asking for help.",
        ),
        planned(
          "im-hotel",
          "Im Hotel",
          "Check-in, room requests, and complaints at the hotel.",
        ),
        planned(
          "konjunktiv-ii-wuerde",
          "Höflich mit würde",
          "Ich würde gern ... : polite wishes and requests.",
        ),
        planned(
          "futur-mit-werden",
          "Das Futur: werden + Infinitiv",
          "Plans and predictions: Ich werde morgen fliegen.",
        ),
      ],
    },
    {
      id: "freizeit-und-kultur",
      title: "Freizeit und Kultur",
      theme: "Free time and culture",
      lessons: [
        planned(
          "medien",
          "Medien: Radio, Fernsehen, Internet",
          "Media vocabulary and opinions: Ich finde, dass ...",
        ),
        planned(
          "veranstaltungen",
          "Veranstaltungen",
          "Concerts, cinema, museums: tickets and small talk.",
        ),
        planned(
          "pronomen-man-und-es",
          "Man und es",
          "Impersonal subjects: Man spricht Deutsch. Es regnet.",
        ),
        planned(
          "demonstrativ-dieser",
          "Dieser, diese, dieses",
          "Pointing things out: dieser instead of der.",
        ),
        konjunktivIIBitten,
      ],
    },
    {
      id: "lernen-und-berufswahl",
      title: "Lernen und Berufswahl",
      theme: "Learning and career choice",
      lessons: [
        planned(
          "schulfaecher",
          "Schulfächer",
          "School subjects and talking about learning.",
        ),
        berufswahl,
        planned(
          "bewerbung-basics",
          "Bewerbung: Lebenslauf",
          "Resume basics and job applications.",
        ),
        planned(
          "wortstellung-vertieft",
          "Wortstellung vertieft",
          "Time, manner, place: where adverbs belong.",
        ),
      ],
    },
    {
      id: "wetter-und-natur",
      title: "Wetter und Natur",
      theme: "Weather and nature",
      lessons: [
        wettervorhersage,
        planned(
          "jahreszeiten",
          "Jahreszeiten",
          "Seasons and seasonal activities in detail.",
        ),
        planned(
          "umwelt-basics",
          "Umwelt im Alltag",
          "Environment basics: recycling, saving energy, nature.",
        ),
        alsUndWie,
      ],
    },
];

export const a2: Level = {
  id: "a2",
  title: "A2",
  subtitle: "Elementary",
  description:
    "The past tense, subordinate clauses, dative verbs, and the prepositions and connectors that make German flow.",
  units: units.map((unit) => ({
    ...unit,
    lessons: unit.lessons.map((lesson) => padLesson(lesson, 10)),
  })),
};