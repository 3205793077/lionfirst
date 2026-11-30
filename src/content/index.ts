import { accounting } from './accounting';
import { computer } from './computer';
import { cpa } from './cpa';
import { economics } from './economics';
import { english } from './english';
import { literature } from './literature';
import { softExam } from './softExam';
import type { Chapter, KnowledgePoint, Subject } from './types';

/** 全部学科，顺序即 App 内展示顺序 */
export const subjects: Subject[] = [
  economics,
  computer,
  literature,
  english,
  cpa,
  accounting,
  softExam,
];

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

/** 按学科 id 找知识点，并带回所属章节 */
export function findPoint(
  subjectId: string,
  pointId: string
): { subject: Subject; chapter: Chapter; point: KnowledgePoint } | undefined {
  const subject = getSubject(subjectId);
  if (!subject) return undefined;
  for (const chapter of subject.chapters) {
    const point = chapter.points.find((p) => p.id === pointId);
    if (point) return { subject, chapter, point };
  }
  return undefined;
}

/** 学科下所有知识点总数 */
export function countPoints(subject: Subject): number {
  return subject.chapters.reduce((sum, c) => sum + c.points.length, 0);
}

/** 全站知识点总数 */
export const totalPoints = subjects.reduce((sum, s) => sum + countPoints(s), 0);

/** 全站题目总数 */
export const totalQuestions = subjects.reduce(
  (sum, s) => sum + s.questions.length,
  0
);

export * from './types';
