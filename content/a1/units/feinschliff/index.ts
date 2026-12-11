import type { Unit } from "../../../schema";
import { satzanalyse } from "./satzanalyse";
import { adjektiveUndMenschen } from "./adjektive-und-menschen";
import { warUndHatte } from "./war-und-hatte";
import { wissenKennenWerden } from "./wissen-kennen-werden";
import { vergleichenUndMengen } from "./vergleichen-und-mengen";
import { ausspracheUndIntonation } from "./aussprache-und-intonation";
import { schreibenUndGrossschreibung } from "./schreiben-und-grossschreibung";
import { sondernUndBesitz } from "./sondern-und-besitz";

/**
 * The last structures a full novice needs after the main course: the
 * wissen/kennen/werden trio, comparisons and quantities, pronunciation and
 * intonation, writing conventions, and the sondern/denn/von-dative set.
 */
export const feinschliff: Unit = {
  id: "feinschliff",
  title: "A1 Feinschliff",
  theme: "Die letzten Strukturen für Prüfung und Alltag: Verben, Vergleiche, Aussprache, Schreiben und Besitz",
  lessons: [
    satzanalyse,
    adjektiveUndMenschen,
    warUndHatte,
    wissenKennenWerden,
    vergleichenUndMengen,
    ausspracheUndIntonation,
    schreibenUndGrossschreibung,
    sondernUndBesitz,
  ],
};
