import type { Unit } from "../../../schema";
import { verbkonjugationMeister } from "./verbkonjugation-meister";
import { artikelUndFaelle } from "./artikel-und-faelle";
import { adjektivendungenMeister } from "./adjektivendungen-meister";
import { praepositionenMeister } from "./praepositionen-meister";
import { satzbauMeister } from "./satzbau-meister";
import { ausspracheUndDatum } from "./aussprache-und-datum";

export const a1Mastery: Unit = {
  id: "a1-meisterklasse",
  title: "A1 Meisterklasse",
  theme:
    "Deep practice: verbs, cases, articles, adjective endings, prepositions, sentence building, pronunciation, and dates",
  lessons: [
    verbkonjugationMeister,
    artikelUndFaelle,
    adjektivendungenMeister,
    praepositionenMeister,
    satzbauMeister,
    ausspracheUndDatum,
  ],
};
