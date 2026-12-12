import type { Unit } from "../../../schema";
import { festeUndFeiern } from "./feste-und-feiern";
import { einladungenPlanen } from "./einladungen-planen";
import { geschenke } from "./geschenke";
import { reflexivverbenEinfuehrung } from "./reflexivverben-einfuehrung";
import { nebensaetzeWeil } from "./nebensaetze-weil";
import { dativverben } from "./dativverben";

export const beziehungenUndFeste: Unit = {
  id: "beziehungen-und-feste",
  title: "Beziehungen und Feste",
  theme: "Relationships and celebrations",
  lessons: [
    festeUndFeiern,
    einladungenPlanen,
    geschenke,
    reflexivverbenEinfuehrung,
    nebensaetzeWeil,
    dativverben,
  ],
};
