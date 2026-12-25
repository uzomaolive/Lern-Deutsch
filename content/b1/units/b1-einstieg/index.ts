import type { Unit } from "../../../schema";
import { wiederholungZeitenUndStrukturen } from "./wiederholung-zeiten-und-strukturen";
import { alltagUndGewohnheiten } from "./alltag-und-gewohnheiten";
import { meinungenAeussern } from "./meinungen-aeussern";
import { vergleichenUndBewerten } from "./vergleichen-und-bewerten";
import { gespraecheFuehren } from "./gespraeche-fuehren";
import { lernzieleUndPlan } from "./lernziele-und-plan";

export const b1Einstieg: Unit = {
  id: "b1-einstieg",
  title: "B1 Einstieg: Alltag und Kommunikation",
  theme: "Bridge from A2 to B1: everyday topics, opinions, and conversations",
  lessons: [
    wiederholungZeitenUndStrukturen,
    alltagUndGewohnheiten,
    meinungenAeussern,
    vergleichenUndBewerten,
    gespraecheFuehren,
    lernzieleUndPlan,
  ],
};
