/**
 * 学习内容数据模型
 * ------------------------------------------------------------------
 * 所有学科内容都遵循这套结构，UI 层只认这里的类型。
 * 新增学科 = 新建一个 src/content/<id>.ts 并在 index.ts 注册。
 */

export type SubjectCategory = 'general' | 'exam';

/** 难度：1 基础 / 2 进阶 / 3 难点 */
export type Difficulty = 1 | 2 | 3;

export type QuestionType = 'single' | 'multi' | 'judge';

/** 知识点 —— 大纲的最小单元 */
export interface KnowledgePoint {
  /** 学科内唯一，如 "eco-macro-gdp" */
  id: string;
  title: string;
  /** 一句话核心，点开前就能扫完 */
  summary: string;
  /** 展开讲解，2-4 句，可用 \n 换行分点 */
  detail: string;
  /** 关键术语 */
  keywords?: string[];
  difficulty: Difficulty;
  /** 建议学习时长（分钟） */
  minutes: number;
}

/** 章节 —— 知识大纲的一级结构 */
export interface Chapter {
  id: string;
  title: string;
  /** 本章要达成的目标 */
  goal: string;
  points: KnowledgePoint[];
}

/** 学习路径的一个阶段 */
export interface PathStage {
  id: string;
  /** 如 "第 1 阶段 · 筑基" */
  title: string;
  durationWeeks: number;
  /** 本阶段重点 */
  focus: string[];
  /** 覆盖的章节 id */
  chapterIds: string[];
  /** 阶段里程碑：学完能做什么 */
  milestone: string;
  /** 具体学习任务清单 */
  tasks: string[];
}

/** 每日计划中的一项任务 */
export interface PlanTask {
  title: string;
  /** 关联学科 id */
  subjectId: string;
  /** 关联章节 id（可选） */
  chapterId?: string;
  /** 预计时长（分钟） */
  minutes: number;
  kind: 'read' | 'quiz' | 'review' | 'exam' | 'practice';
}

/** 计划的一周 */
export interface PlanWeek {
  week: number;
  theme: string;
  /** 7 天，index 0 = 周一 */
  days: PlanTask[][];
}

/** 题目 */
export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  /** single / multi 的选项文本，judge 不用 */
  options?: string[];
  /** single: "A"；multi: ["A","C"]；judge: "true" | "false" */
  answer: string | string[];
  /** 解析 */
  analysis: string;
  difficulty: Difficulty;
  /** 来源标注，如 "2023 年真题改编" */
  source?: string;
}

/** 考试信息（仅考证类学科有） */
export interface ExamInfo {
  /** 考试全称 */
  name: string;
  /** 科目列表 */
  subjects: string[];
  /** 考试时长 */
  duration: string;
  /** 及格规则 */
  passRule: string;
  /** 报考 / 备考提示 */
  note: string;
}

/** 一个学科（通识领域或考证方向） */
export interface Subject {
  id: string;
  name: string;
  shortName: string;
  emoji: string;
  category: SubjectCategory;
  /** 主题色 #RRGGBB */
  color: string;
  /** 一句话定位 */
  tagline: string;
  description: string;
  examInfo?: ExamInfo;
  /** 知识大纲 */
  chapters: Chapter[];
  /** 学习路径 */
  path: PathStage[];
  /** 每日计划（按周） */
  plan: PlanWeek[];
  /** 题库 */
  questions: Question[];
}

/** 学科 id 的联合类型，用于强类型路由 */
export type SubjectId =
  | 'economics'
  | 'computer'
  | 'literature'
  | 'english'
  | 'cpa'
  | 'accounting'
  | 'softExam';
