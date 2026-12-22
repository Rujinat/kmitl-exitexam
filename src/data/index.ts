import type { Lesson, Question, SkillType, TheoryTopic, Unit } from "@/types";
import { UNITS } from "./units";
import { QUESTIONS } from "./questions";
import { MOCK_QUESTIONS } from "./mockExam";
import { FLASHCARDS } from "./flashcards";
import { PLACEMENT_QUESTIONS } from "./placementTest";
import { THEORY_TOPICS } from "./theory";

export {
  UNITS,
  QUESTIONS,
  MOCK_QUESTIONS,
  FLASHCARDS,
  PLACEMENT_QUESTIONS,
  THEORY_TOPICS,
};

export function getLessonById(id: string): Lesson | undefined {
  for (const unit of UNITS) {
    const lesson = unit.lessons.find((l) => l.id === id);
    if (lesson) return lesson;
  }
  return undefined;
}

export function getUnitByLessonId(lessonId: string): Unit | undefined {
  return UNITS.find((unit) => unit.lessons.some((l) => l.id === lessonId));
}

export function getQuestionsByLessonId(lessonId: string): Question[] {
  return QUESTIONS.filter((q) => q.lessonId === lessonId);
}

export function getQuestionById(id: string): Question | undefined {
  return (
    QUESTIONS.find((q) => q.id === id) ??
    MOCK_QUESTIONS.find((q) => q.id === id) ??
    PLACEMENT_QUESTIONS.find((q) => q.id === id)
  );
}

export function getLessonsBySkill(
  skill: SkillType,
): { unit: Unit; lesson: Lesson }[] {
  const results: { unit: Unit; lesson: Lesson }[] = [];
  for (const unit of UNITS) {
    for (const lesson of unit.lessons) {
      if (lesson.skill === skill) {
        results.push({ unit, lesson });
      }
    }
  }
  return results;
}

export function getTheoryBySkill(skill: SkillType): TheoryTopic[] {
  return THEORY_TOPICS.filter((topic) => topic.skill === skill);
}
