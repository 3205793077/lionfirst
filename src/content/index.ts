/**
 * 内容门面 —— UI 只从这里取数据。
 *
 * 实际内容由 scripts/build-content.mjs 从 content-src/ 编译到
 * src/content/generated/，不在仓库里（内容源才是可 diff、可审校的本体）。
 */

export * from './generated';
export * from './types';

import { subjects } from './generated';
import type { Subject } from './types';

/** 四类分组的展示元信息 —— FR-22 */
export const CATEGORY_META: Record<
  Subject['category'],
  { label: string; desc: string; icon: string }
> = {
  general: {
    label: '通识',
    desc: '打共同基础：经济、语言、法律这些一辈子都要用的东西',
    icon: '🌍',
  },
  tooling: {
    label: '工具与工程',
    desc: '读完就能动手，把活真正干完',
    icon: '🛠️',
  },
  thinking: {
    label: '思想与生活',
    desc: '积累型学科，慢慢读，慢慢变',
    icon: '🌿',
  },
  exam: {
    label: '考证',
    desc: '按官方口径组织，冲证书',
    icon: '🎓',
  },
};

export const CATEGORY_ORDER: Subject['category'][] = [
  'general',
  'tooling',
  'thinking',
  'exam',
];

/** 单元类型的中文名与图标 —— 渲染分发与统计都用它 */
export const UNIT_KIND_META: Record<
  import('./types').UnitKind,
  { label: string; icon: string }
> = {
  concept: { label: '概念', icon: '💡' },
  essay: { label: '长文', icon: '📜' },
  case: { label: '案例', icon: '🧩' },
  book: { label: '书目', icon: '📕' },
  term: { label: '词条', icon: '🔤' },
  sentence: { label: '句子拆解', icon: '🧷' },
  script: { label: '话术', icon: '💬' },
  formula: { label: '公式', icon: '🧮' },
  resource: { label: '资源', icon: '🔗' },
};

/** 学科下的全部题目（合并所有练习包）—— 没有练习包的学科返回空数组 */
export function questionsOf(subject: Subject): import('./types').Question[] {
  if (!subject.questionPacks) return [];
  return subject.questionPacks.flatMap((p) => p.questions);
}
