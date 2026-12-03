/**
 * 学习内容数据模型 v2
 * ------------------------------------------------------------------
 * v1 是「学科 → 章节 → 知识点」三层树，装不下教科书、书单、音标、
 * 话术、法条这类形态。v2 改成「学科 → 模块 → 单元」三层，单元用
 * kind 区分 9 种形态，每种有独立的写作模板与渲染方式。
 *
 * 内容源在 content-src/（Markdown + front-matter），构建期由
 * scripts/build-content.mjs 编译成 src/content/generated/ 的 TS 产物。
 * 本文件是产物与 UI 之间的唯一契约。
 */

/** 学科分组 —— 四类 */
export type SubjectCategory =
  /** 通识 */
  | 'general'
  /** 工具与工程 */
  | 'tooling'
  /** 思想与生活 */
  | 'thinking'
  /** 考证 */
  | 'exam';

/** 难度：1 基础 / 2 进阶 / 3 难点 */
export type Difficulty = 1 | 2 | 3;

export type QuestionType = 'single' | 'multi' | 'judge';

/**
 * 单元类型 —— 同时决定渲染形态与写作模板。
 * 详见《重构方案》3.2 的九种骨架。
 */
export type UnitKind =
  /** 概念卡：一句话核心 + 展开 + 例子 + 不同学派观点 */
  | 'concept'
  /** 长文：教科书正文（分小节） */
  | 'essay'
  /** 生活案例：情境 → 诊断 → 建议 */
  | 'case'
  /** 书目卡：作者/国别/摘要/看点/书评/名句出处 */
  | 'book'
  /** 术语卡：音标/词性/释义/例句/搭配/易错 */
  | 'term'
  /** 句子拆解卡：原句/主干/结构/译法 */
  | 'sentence'
  /** 话术卡：场景/原则/原话/反面示范 */
  | 'script'
  /** 公式卡：公式/变量/例题/易错 */
  | 'formula'
  /** 资源卡：书/课/工具/链接 */
  | 'resource';

/** 模块类型 —— 决定学科页里的分组方式与默认渲染 */
export type ModuleKind =
  | 'outline'
  | 'booklist'
  | 'vocab'
  | 'phonetics'
  | 'cases'
  | 'scripts'
  | 'exam';

/** 内容来源形态 —— 决定版权门禁强度 */
export type ContentKind =
  /** 原创 */
  | 'original'
  /** 整理归纳 */
  | 'digest'
  /** 课程笔记（必须署名） */
  | 'course-note'
  /** 原文引用（必须标出处） */
  | 'quote-source'
  /** 真题（必须标年份批次） */
  | 'exam';

/** 门禁级别 —— core 是存量迁移标的，strict 是新内容标准 */
export type GateLevel = 'core' | 'strict';

/** 例子：场景 + 说明 */
export interface UnitExample {
  scene: string;
  note: string;
}

/** 引文：文本 + 出处（出处是版权红线，无出处一律拒收） */
export interface UnitQuote {
  text: string;
  source?: string;
}

/** 术语条目：词条 + 键值载荷（k=v; k2=v2） */
export interface UnitTerm {
  head: string;
  payload: Record<string, string>;
}

/** 延伸资源 */
export interface UnitResource {
  title: string;
  url?: string;
  note?: string;
}

/** 不同观点：立场 + 主张 */
export interface UnitViewpoint {
  school: string;
  claim: string;
}

/** 单元 —— 内容的最小学习单位 */
export interface Unit {
  /** 全局唯一。id 一旦发布不要改，改了会丢用户进度 */
  id: string;
  kind: UnitKind;
  title: string;
  /** L0 一句话核心 */
  summary: string;
  /**
   * L1 正文。数组每个元素是一段文字；
   * 以代码围栏包裹的代码块单独成段，渲染时按代码块处理。
   */
  body?: string[];
  examples?: UnitExample[];
  quotes?: UnitQuote[];
  terms?: UnitTerm[];
  resources?: UnitResource[];
  viewpoints?: UnitViewpoint[];
  keywords?: string[];
  difficulty: Difficulty;
  /** 预计学习分钟 */
  minutes: number;
  contentKind?: ContentKind;
  gateLevel?: GateLevel;
  /** course-note 必填：讲者 + 课程 + 出处 */
  attribution?: string;
  /** 真题相关单元必填：年份 + 批次 */
  examMeta?: string;
}

/** 模块 —— 学科内的组织单位 */
export interface Module {
  id: string;
  title: string;
  kind: ModuleKind;
  /** 本模块要达成的目标 */
  goal: string;
  /** 模块内排序 */
  order: number;
  units: Unit[];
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

/**
 * 练习包 —— v1 的题库挂在学科上必填，v2 降级为可选。
 * 文学、哲学、法律这类学科没有练习包，学科页不显示题库分段。
 */
export interface QuestionPack {
  id: string;
  title: string;
  subjectId: string;
  questions: Question[];
}

/** 跨学科引用 */
export interface CrossLink {
  subjectId: string;
  unitId: string;
  note: string;
}

/** 学习路径的一个阶段 */
export interface PathStage {
  id: string;
  /** 如 "第 1 阶段 · 筑基" */
  title: string;
  durationWeeks: number;
  /** 本阶段重点 */
  focus: string[];
  /** 覆盖的模块 id */
  moduleIds: string[];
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
  /** 关联模块 id（可选） */
  moduleId?: string;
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
  /** 官方教材 / 大纲入口 */
  bookUrl?: string;
  /** 报名入口 */
  signUrl?: string;
}

/** 一个学科 */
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
  /** 内容模块（取代 v1 的 chapters） */
  modules: Module[];
  /** 学习路径 */
  path: PathStage[];
  /** 每日计划（按周） */
  plan: PlanWeek[];
  /** 练习包 —— 可选，没有就不显示题库 */
  questionPacks?: QuestionPack[];
  /** 跨学科引用 */
  crossLinks?: CrossLink[];
}

/** 搜索索引条目 —— 构建期生成 */
export interface SearchEntry {
  /** 单元 id */
  id: string;
  subjectId: string;
  subjectName: string;
  moduleId: string;
  moduleTitle: string;
  title: string;
  summary: string;
  kind: UnitKind;
  keywords: string[];
}
