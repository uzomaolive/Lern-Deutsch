import type { Unit } from "../../../schema";
import { wechselpraepositionenVertiefung } from "./wechselpraepositionen-vertiefung";
import { adjektivdeklinationMischpraxis } from "./adjektivdeklination-mischpraxis";
import { konjunktivIIVertiefung } from "./konjunktiv-ii-vertiefung";
import { reflexivverbenVertiefung } from "./reflexivverben-vertiefung";
import { verbenMitPraepositionenVertiefung } from "./verben-mit-praepositionen-vertiefung";
import { indirekteFragenVertiefung } from "./indirekte-fragen-vertiefung";
import { nebensaetzeVertiefung } from "./nebensaetze-vertiefung";
import { perfektOderPraeteritum } from "./perfekt-oder-praeteritum";
import { alltagImGespraech } from "./alltag-im-gespraech";
import { schreibenVertiefung } from "./schreiben-vertiefung";

export const a2Vertiefung: Unit = {
  id: "a2-vertiefung",
  title: "A2 Vertiefung",
  theme:
    "Deep practice: prepositions, adjective endings, Konjunktiv II, reflexive verbs, clauses, tense choice, conversations, writing",
  lessons: [
    wechselpraepositionenVertiefung,
    adjektivdeklinationMischpraxis,
    konjunktivIIVertiefung,
    reflexivverbenVertiefung,
    verbenMitPraepositionenVertiefung,
    indirekteFragenVertiefung,
    nebensaetzeVertiefung,
    perfektOderPraeteritum,
    alltagImGespraech,
    schreibenVertiefung,
  ],
};
