import type { Unit } from "../../../schema";
import { quizBegruessungen } from "./quiz-begruessungen";
import { quizUhrzeit } from "./quiz-uhrzeit";
import { quizSatzbau } from "./quiz-satzbau";
import { quizLesen } from "./quiz-lesen";
import { quizHoeren } from "./quiz-hoeren";
import { quizSchreiben } from "./quiz-schreiben";
import { quizSprechen } from "./quiz-sprechen";

/**
 * A quiz bank on top of the exam papers: seven short lessons that drill the
 * exact A1 topics learners ask for most, plus one quiz per exam skill.
 */
export const quizArena: Unit = {
  id: "quiz-arena",
  title: "A1 Quiz Arena",
  theme: "Kurze Prüfungsdrills: Begrüßungen, Uhrzeit, Satzbau, Lesen, Hören, Schreiben, Sprechen",
  lessons: [
    quizBegruessungen,
    quizUhrzeit,
    quizSatzbau,
    quizLesen,
    quizHoeren,
    quizSchreiben,
    quizSprechen,
  ],
};
