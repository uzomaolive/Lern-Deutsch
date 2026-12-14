import type { Level, Unit } from "../schema";
import { beziehungenUndFeste } from "./units/beziehungen-und-feste";
import { a2Grammatik } from "./units/a2-grammatik";
import { a2ExamPrep } from "./units/exam-prep";
import { a2Vertiefung } from "./units/vertiefung";
import { padLesson } from "./units/lesson-helpers";
import { perfektVertiefung } from "./units/alltagsgeschichten/perfekt-vertiefung";
import { perfektMitSein } from "./units/alltagsgeschichten/perfekt-mit-sein";
import { praeteritumWarHatte } from "./units/alltagsgeschichten/praeteritum-war-hatte";
import { zeitadverbienVergangenheit } from "./units/alltagsgeschichten/zeitadverbien-vergangenheit";
import { nebensaetzeDass } from "./units/alltagsgeschichten/nebensaetze-dass";
import { nebensaetzeWenn } from "./units/alltagsgeschichten/nebensaetze-wenn";
import { geschichtenErzaehlen } from "./units/alltagsgeschichten/geschichten-erzaehlen";
import { telefonieren } from "./units/arbeit-und-kommunikation/telefonieren";
import { termineVerschieben } from "./units/arbeit-und-kommunikation/termine-verschieben";
import { zeitpraepositionen } from "./units/arbeit-und-kommunikation/zeitpraepositionen";
import { modalverbenImPraeteritum } from "./units/arbeit-und-kommunikation/modalverben-im-praeteritum";
import { deshalbUndTrotzdem } from "./units/arbeit-und-kommunikation/deshalb-und-trotzdem";
import { umziehen } from "./units/wohnen-und-nachbarn/umziehen";
import { wohnungsanzeigenVerstehen } from "./units/wohnen-und-nachbarn/wohnungsanzeigen-verstehen";
import { reflexivverbenAlltag } from "./units/wohnen-und-nachbarn/reflexivverben-alltag";
import { wechselpraepositionen } from "./units/wohnen-und-nachbarn/wechselpraepositionen";
import { hausregeln } from "./units/wohnen-und-nachbarn/hausregeln";
import { reklamationen } from "./units/einkaufen-und-service/reklamationen";
import { dienstleistungen } from "./units/einkaufen-und-service/dienstleistungen";
import { komparativUndSuperlativ } from "./units/einkaufen-und-service/komparativ-und-superlativ";
import { adjektivdeklination } from "./units/einkaufen-und-service/adjektivdeklination";
import { infinitivMitZu } from "./units/einkaufen-und-service/infinitiv-mit-zu";
import { beimArztVertieft } from "./units/gesundheit-und-termine/beim-arzt-vertieft";
import { gesundeGewohnheiten } from "./units/gesundheit-und-termine/gesunde-gewohnheiten";
import { unfaelle } from "./units/gesundheit-und-termine/unfaelle";
import { modalverbenWiederholung } from "./units/gesundheit-und-termine/modalverben-wiederholung";
import { reisenPlanen } from "./units/mobilitaet-und-reisen/reisen-planen";
import { amBahnhof } from "./units/mobilitaet-und-reisen/am-bahnhof";
import { imHotel } from "./units/mobilitaet-und-reisen/im-hotel";
import { konjunktivIIWuerde } from "./units/mobilitaet-und-reisen/konjunktiv-ii-wuerde";
import { futurMitWerden } from "./units/mobilitaet-und-reisen/futur-mit-werden";
import { medien } from "./units/freizeit-und-kultur/medien";
import { veranstaltungen } from "./units/freizeit-und-kultur/veranstaltungen";
import { pronomenManUndEs } from "./units/freizeit-und-kultur/pronomen-man-und-es";
import { demonstrativDieser } from "./units/freizeit-und-kultur/demonstrativ-dieser";
import { konjunktivIIBitten } from "./units/freizeit-und-kultur/konjunktiv-ii-bitten";
import { schulfaecher } from "./units/lernen-und-berufswahl/schulfaecher";
import { berufswahl } from "./units/lernen-und-berufswahl/berufswahl";
import { bewerbungBasics } from "./units/lernen-und-berufswahl/bewerbung-basics";
import { wortstellungVertieft } from "./units/lernen-und-berufswahl/wortstellung-vertieft";
import { wettervorhersage } from "./units/wetter-und-natur/wettervorhersage";
import { jahreszeiten } from "./units/wetter-und-natur/jahreszeiten";
import { umweltBasics } from "./units/wetter-und-natur/umwelt-basics";
import { alsUndWie } from "./units/wetter-und-natur/als-und-wie";

const units: Unit[] = [
  beziehungenUndFeste,
  a2Grammatik,
  {
    id: "alltagsgeschichten",
    title: "Alltagsgeschichten",
    theme: "Everyday stories",
    lessons: [
      perfektVertiefung,
      perfektMitSein,
      praeteritumWarHatte,
      zeitadverbienVergangenheit,
      nebensaetzeDass,
      nebensaetzeWenn,
      geschichtenErzaehlen,
    ],
  },
  {
    id: "arbeit-und-kommunikation",
    title: "Arbeit und Kommunikation",
    theme: "Work and communication",
    lessons: [
      telefonieren,
      termineVerschieben,
      zeitpraepositionen,
      modalverbenImPraeteritum,
      deshalbUndTrotzdem,
    ],
  },
  {
    id: "wohnen-und-nachbarn",
    title: "Wohnen und Nachbarn",
    theme: "Living and neighbors",
    lessons: [
      umziehen,
      wohnungsanzeigenVerstehen,
      reflexivverbenAlltag,
      wechselpraepositionen,
      hausregeln,
    ],
  },
  {
    id: "einkaufen-und-service",
    title: "Einkaufen und Service",
    theme: "Shopping and services",
    lessons: [
      reklamationen,
      dienstleistungen,
      komparativUndSuperlativ,
      adjektivdeklination,
      infinitivMitZu,
    ],
  },
  {
    id: "gesundheit-und-termine",
    title: "Gesundheit und Termine",
    theme: "Health and appointments",
    lessons: [
      beimArztVertieft,
      gesundeGewohnheiten,
      unfaelle,
      modalverbenWiederholung,
    ],
  },
  {
    id: "mobilitaet-und-reisen",
    title: "Mobilität und Reisen",
    theme: "Mobility and travel",
    lessons: [
      reisenPlanen,
      amBahnhof,
      imHotel,
      konjunktivIIWuerde,
      futurMitWerden,
    ],
  },
  {
    id: "freizeit-und-kultur",
    title: "Freizeit und Kultur",
    theme: "Free time and culture",
    lessons: [
      medien,
      veranstaltungen,
      pronomenManUndEs,
      demonstrativDieser,
      konjunktivIIBitten,
    ],
  },
  {
    id: "lernen-und-berufswahl",
    title: "Lernen und Berufswahl",
    theme: "Learning and career choice",
    lessons: [
      schulfaecher,
      berufswahl,
      bewerbungBasics,
      wortstellungVertieft,
    ],
  },
  {
    id: "wetter-und-natur",
    title: "Wetter und Natur",
    theme: "Weather and nature",
    lessons: [wettervorhersage, jahreszeiten, umweltBasics, alsUndWie],
  },
  a2Vertiefung,
  a2ExamPrep,
];

export const a2: Level = {
  id: "a2",
  title: "A2",
  subtitle: "Elementary",
  description:
    "The complete A2 course: past tenses, subordinate clauses, adjectives, prepositions, passive, exam writing, and full exam preparation.",
  units: units.map((unit) => ({
    ...unit,
    lessons: unit.lessons.map((lesson) => padLesson(lesson, 10)),
  })),
};
