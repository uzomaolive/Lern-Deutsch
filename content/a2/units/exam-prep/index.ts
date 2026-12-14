import type { Unit } from "../../../schema";
import { a2ExamGuide } from "./a2-exam-guide";
import { a2Exam01 } from "./a2-exam-01";
import { a2Exam02 } from "./a2-exam-02";
import { a2Exam03 } from "./a2-exam-03";
import { a2Exam04 } from "./a2-exam-04";
import { a2Exam05 } from "./a2-exam-05";
import { a2Exam06 } from "./a2-exam-06";
import { a2Exam07 } from "./a2-exam-07";
import { a2Exam08 } from "./a2-exam-08";
import { a2Exam09 } from "./a2-exam-09";
import { a2Exam10 } from "./a2-exam-10";

export const a2ExamPrep: Unit = {
  id: "exam-prep",
  title: "Exam Prep",
  theme: "A2 exam preparation: complete mock papers and focused skill practice",
  lessons: [
    a2ExamGuide,
    a2Exam01,
    a2Exam02,
    a2Exam03,
    a2Exam04,
    a2Exam05,
    a2Exam06,
    a2Exam07,
    a2Exam08,
    a2Exam09,
    a2Exam10,
  ],
};
