import type { Level } from "../schema";
import { b1Einstieg } from "./units/b1-einstieg";

export const b1: Level = {
  id: "b1",
  title: "B1",
  subtitle: "Intermediate",
  description:
    "The first B1 unit: review tenses and cases, talk about routines, give opinions, compare options, hold conversations, and build a study plan.",
  units: [b1Einstieg],
};
