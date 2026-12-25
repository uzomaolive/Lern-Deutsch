import { describe, expect, it } from "vitest";
import { repository } from "@/content";
import { hasTranslation } from "@/lib/i18n/headings";
import {
  LESSON_PART_DEFINITIONS,
  getLessonParts,
  getLessonReaderParts,
} from "./lesson-parts";

describe("lesson parts", () => {
  it("covers the rebuilt long lessons", () => {
    expect(Object.keys(LESSON_PART_DEFINITIONS).sort()).toEqual([
      "a1/familie-und-freunde/adjektive-grundlagen",
      "a1/grammatik-kompakt-1/artikel-erklaert",
      "a1/grammatik-kompakt-1/faelle-erklaert",
      "a1/grammatik-kompakt-1/nomen-erklaert",
      "a1/grammatik-kompakt-1/pronomen-erklaert",
      "a1/grammatik-kompakt-1/verben-erklaert",
      "a1/grammatik-kompakt-2/akkusativ-erklaert",
      "a1/grammatik-kompakt-2/fragen-bilden-erklaert",
      "a1/grammatik-kompakt-2/negation-erklaert",
      "a1/grammatik-kompakt-2/possessivpronomen-erklaert",
      "a1/kennenlernen/alphabet-und-aussprache",
      "a1/kennenlernen/artikel",
      "a1/kennenlernen/formelle-und-informelle-anrede",
      "a1/kennenlernen/hallo-und-guten-tag",
      "a1/kennenlernen/laender-und-sprachen",
      "a1/kennenlernen/nomen-und-verben",
      "a1/kennenlernen/sein-und-haben",
    ]);
  });

  it("splits each long lesson into ordered, manageable parts", () => {
    for (const [lessonKey, definitions] of Object.entries(LESSON_PART_DEFINITIONS)) {
      const [levelId, unitId, lessonId] = lessonKey.split("/");
      expect(levelId).toBe("a1");
      const lesson = repository.getLesson("a1", unitId, lessonId);
      expect(lesson, lessonKey).toBeDefined();
      if (!lesson) continue;

      expect(definitions.length, lessonKey).toBeGreaterThanOrEqual(5);
      let nextStart = 1;
      for (const definition of definitions) {
        expect(definition.start, `${lessonKey} ${definition.title}`).toBe(nextStart);
        expect(definition.end, `${lessonKey} ${definition.title}`).toBeGreaterThanOrEqual(
          definition.start,
        );
        expect(definition.end - definition.start + 1).toBeLessThanOrEqual(6);
        expect(definition.summary.trim().length).toBeGreaterThan(15);
        expect(hasTranslation(definition.title), definition.title).toBe(true);
        expect(JSON.stringify(definition)).not.toMatch(/[–—]/);
        nextStart = definition.end + 1;
      }
      expect(nextStart - 1, lessonKey).toBe(lesson.sections.length);

      const parts = getLessonParts(lessonKey, lesson.sections);
      expect(parts, lessonKey).not.toBeNull();
      if (!parts) continue;
      expect(parts).toHaveLength(definitions.length);
      const sectionNumbers = parts.flatMap((part) =>
        part.sections.map((section) => section.number),
      );
      expect(sectionNumbers).toEqual(
        lesson.sections.map((_, index) => index + 1),
      );
      for (const part of parts) {
        expect(part.titleEn, part.title).toBeTruthy();
        expect(part.summary.trim().length).toBeGreaterThan(15);
        for (const section of part.sections) {
          expect(section.id).toBe(`section-${section.number}`);
          expect(section.heading.trim().length).toBeGreaterThan(0);
          expect(section.blocks.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("returns null for lessons without explicit parts", () => {
    const lesson = repository.getLesson("a1", "familie-und-freunde", "meine-familie");
    expect(lesson).toBeDefined();
    if (!lesson) return;
    expect(
      getLessonParts("a1/familie-und-freunde/meine-familie", lesson.sections),
    ).toBeNull();
  });

  it("wraps simple lessons in one ungrouped reader part", () => {
    const lesson = repository.getLesson("a1", "familie-und-freunde", "meine-familie");
    expect(lesson).toBeDefined();
    if (!lesson) return;

    const reader = getLessonReaderParts(
      "a1/familie-und-freunde/meine-familie",
      lesson.sections,
    );

    expect(reader.grouped).toBe(false);
    expect(reader.parts).toHaveLength(1);
    expect(reader.parts[0].sections.map((section) => section.number)).toEqual(
      lesson.sections.map((_, index) => index + 1),
    );
    expect(reader.parts[0].sections[0].id).toBe("section-1");
    expect(reader.parts[0].sections[0].heading).toBe(
      lesson.sections[0].heading,
    );
    expect(reader.parts[0].sections[0].blocks).toBe(lesson.sections[0].blocks);
  });

  it("keeps grouped lessons grouped", () => {
    const lesson = repository.getLesson("a1", "kennenlernen", "hallo-und-guten-tag");
    expect(lesson).toBeDefined();
    if (!lesson) return;

    const reader = getLessonReaderParts(
      "a1/kennenlernen/hallo-und-guten-tag",
      lesson.sections,
    );

    expect(reader.grouped).toBe(true);
    expect(reader.parts).toHaveLength(5);
    expect(reader.parts.flatMap((part) => part.sections)).toHaveLength(
      lesson.sections.length,
    );
  });
});
