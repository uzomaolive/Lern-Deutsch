import type { Unit } from "../../schema";
import { wortstellungIntensiv } from "./wortstellung-intensiv";
import { trennbareVerbenTief } from "./trennbare-verben";
import { akkusativTief } from "./akkusativ-erklaert";
import { fragenTief } from "./fragen-bilden-erklaert";
import { negationTief } from "./negation-erklaert";
import { possessivTief } from "./possessivpronomen-erklaert";

export const grammatikKompakt2: Unit = {
  id: "grammatik-kompakt-2",
  title: "Grammatik Kompakt 2",
  theme: "Grammar deep dives",
  lessons: [akkusativTief, possessivTief, negationTief, fragenTief, wortstellungIntensiv, trennbareVerbenTief],
};