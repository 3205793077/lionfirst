/**
 * 全局搜索 —— 中英文混合分词 + 倒排索引。
 *
 * 中文按 2-gram（外加单字兜底），英文与数字按空白切分。
 * 索引在首次搜索时懒构建，之后复用。
 */

import { searchIndex } from '@/content/generated/search-index';
import type { SearchEntry } from '@/content/types';

/** 把一段文本切成检索词 */
export function tokenize(text: string): string[] {
  const tokens: string[] = [];
  const lower = text.toLowerCase();

  // 英文与数字：按非字母数字切分
  const words = lower.match(/[a-z0-9+#._-]+/g);
  if (words) tokens.push(...words);

  // 中文：连续汉字段 → 2-gram + 单字
  const cjkRuns = text.match(/[\u4e00-\u9fff]+/g);
  if (cjkRuns) {
    for (const run of cjkRuns) {
      if (run.length === 1) {
        tokens.push(run);
        continue;
      }
      for (let i = 0; i < run.length - 1; i++) {
        tokens.push(run.slice(i, i + 2));
      }
      if (run.length <= 4) tokens.push(run);
    }
  }
  return tokens;
}

interface Indexed {
  entry: SearchEntry;
  tokens: Set<string>;
  titleTokens: Set<string>;
  haystack: string;
}

let cache: Indexed[] | null = null;

function build(): Indexed[] {
  if (cache) return cache;
  cache = searchIndex.map((entry) => {
    const keywords = entry.keywords.join(' ');
    const haystack = [
      entry.title,
      entry.summary,
      keywords,
      entry.subjectName,
      entry.moduleTitle,
    ]
      .join(' ')
      .toLowerCase();
    const tokens = new Set(tokenize(haystack));
    const titleTokens = new Set(tokenize(entry.title));
    return { entry, tokens, titleTokens, haystack };
  });
  return cache;
}

export interface SearchHit {
  entry: SearchEntry;
  score: number;
}

/** 搜内容单元，返回按相关度排序的结果 */
export function searchUnits(query: string, limit = 40): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const index = build();
  const qTokens = [...new Set(tokenize(q))];
  const hits: SearchHit[] = [];

  for (const item of index) {
    let score = 0;
    let matched = 0;
    for (const t of qTokens) {
      if (item.titleTokens.has(t)) {
        score += 6;
        matched++;
      } else if (item.tokens.has(t)) {
        score += 2;
        matched++;
      } else if (item.haystack.includes(t)) {
        score += 1;
        matched++;
      }
    }
    if (matched === 0) continue;
    // 覆盖度修正：命中的查询词越多越靠前
    score = (score * matched) / qTokens.length;
    if (item.haystack.includes(q)) score += 20;
    hits.push({ entry: item.entry, score });
  }

  hits.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
  return hits.slice(0, limit);
}

/** 把搜索结果按五类分桶 */
export function bucketUnits(hits: SearchHit[]) {
  return {
    units: hits.filter((h) => h.entry.kind !== 'book' && h.entry.kind !== 'term'),
    books: hits.filter((h) => h.entry.kind === 'book'),
    terms: hits.filter((h) => h.entry.kind === 'term'),
  };
}

/** 纯文本匹配（用于笔记与资源这类本地数据） */
export function matchText(query: string, fields: string[]): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return false;
  const hay = fields.join(' ').toLowerCase();
  if (hay.includes(q)) return true;
  const qTokens = [...new Set(tokenize(q))];
  return qTokens.every((t) => hay.includes(t));
}
