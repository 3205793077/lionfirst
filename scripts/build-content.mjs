#!/usr/bin/env node
/**
 * 内容流水线：content-src/（Markdown + front-matter）→ src/content/generated/（TS 产物）
 * ---------------------------------------------------------------------------
 * 用法：
 *   node scripts/build-content.mjs              # 解析 + 门禁 + 写产物 + 写构建报告
 *   node scripts/build-content.mjs --check      # 只校验不写产物（CI 用）
 *   node scripts/build-content.mjs --strict-all # 全部按 strict 校验（盯存量升级）
 *
 * 门禁规则见《需求规格 v2.0》附录 C.4。核心是三条红线：
 *   1. 引文必须有出处（版权红线）
 *   2. course-note 必须署名，exam 必须标年份批次
 *   3. 单元 id 全局唯一，module / moduleTitle 必须存在
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(ROOT, 'content-src');
const OUT_DIR = path.join(ROOT, 'src', 'content', 'generated');
const REPORT_PATH = path.join(SRC_DIR, '_build-report.md');

const argv = process.argv.slice(2);
const CHECK_ONLY = argv.includes('--check');
const STRICT_ALL = argv.includes('--strict-all');

const FENCE = String.fromCharCode(96).repeat(3);

// ---------------------------------------------------------------------------
// front-matter 解析（YAML 的受限子集，够用且不引依赖）
// ---------------------------------------------------------------------------

function parseScalar(raw) {
  const v = raw.trim();
  if (!v) return '';
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (v.startsWith('[') && v.endsWith(']')) {
    const inner = v.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((x) => parseScalar(x));
  }
  if (v.startsWith('"') && v.endsWith('"') && v.length > 1) {
    try {
      return JSON.parse(v);
    } catch {
      return v.slice(1, -1);
    }
  }
  if (v.startsWith("'") && v.endsWith("'") && v.length > 1) {
    return v.slice(1, -1);
  }
  if (/^-?\d+$/.test(v)) return Number(v);
  if (/^-?\d+\.\d+$/.test(v)) return Number(v);
  return v;
}

function parseFrontMatter(text, file) {
  if (!text.startsWith('---')) {
    throw new Error(file + ' 缺少 front-matter（首行应为 ---）');
  }
  const end = text.indexOf('\n---', 3);
  if (end === -1) throw new Error(file + ' front-matter 未闭合');
  const head = text.slice(text.indexOf('\n') + 1, end);
  const rest = text.slice(end + 4).replace(/^\r?\n/, '');

  const fm = {};
  for (const line of head.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1);
    fm[key] = parseScalar(value);
  }
  return { fm, body: rest };
}

// ---------------------------------------------------------------------------
// 正文解析
// ---------------------------------------------------------------------------

/** 字段分隔：空格 + 竖线（1 或 2 个）+ 空格。只取前 n-1 个分隔符。 */
const SEP_RE = /\s+\|\|?\s+/g;

function splitFields(line, n) {
  const parts = [];
  let rest = line;
  let guard = 0;
  while (parts.length < n - 1 && guard < 50) {
    SEP_RE.lastIndex = 0;
    const m = SEP_RE.exec(rest);
    if (!m) break;
    parts.push(rest.slice(0, m.index).trim());
    rest = rest.slice(m.index + m[0].length);
    guard++;
  }
  parts.push(rest.trim());
  return parts;
}

/** 把一节正文切成段落数组；代码围栏单独成段。 */
function splitBlocks(text) {
  const blocks = [];
  let cur = [];
  let inCode = false;
  for (const line of text.split('\n')) {
    const isFence = new RegExp('^\\s*(' + FENCE + '|~~~)').test(line);
    if (isFence) {
      inCode = !inCode;
      cur.push(line);
      continue;
    }
    if (!inCode && line.trim() === '') {
      if (cur.length) {
        blocks.push(cur.join('\n').trim());
        cur = [];
      }
      continue;
    }
    cur.push(line);
  }
  if (cur.length) blocks.push(cur.join('\n').trim());
  return blocks.filter((b) => b.length > 0);
}

const SECTION_MAP = {
  '讲解': 'body',
  '例子': 'examples',
  '名句': 'quotes',
  '术语': 'terms',
  '资源': 'resources',
  '不同观点': 'viewpoints',
};

function parseSections(body) {
  const out = { body: [], examples: [], quotes: [], terms: [], resources: [], viewpoints: [] };
  let current = null;
  let buf = [];

  const flush = () => {
    if (!current) return;
    const text = buf.join('\n');
    const lines = text.split('\n').filter((l) => l.trim().length > 0);

    if (current === 'body') {
      out.body.push(...splitBlocks(text));
      return;
    }
    for (const line of lines) {
      const raw = line.replace(/^\s*[-*]\s+/, '');
      if (!raw.trim()) continue;
      if (current === 'examples') {
        const [scene, note] = splitFields(raw, 2);
        out.examples.push({ scene, note: note || '' });
      } else if (current === 'quotes') {
        const [t, source] = splitFields(raw, 2);
        out.quotes.push({ text: t, source: source || undefined });
      } else if (current === 'terms') {
        const [head, payload] = splitFields(raw, 2);
        const kv = {};
        for (const pair of (payload || '').split(';')) {
          const p = pair.trim();
          if (!p) continue;
          const eq = p.indexOf('=');
          if (eq === -1) {
            kv[p] = '';
          } else {
            kv[p.slice(0, eq).trim()] = p.slice(eq + 1).trim();
          }
        }
        out.terms.push({ head, payload: kv });
      } else if (current === 'resources') {
        const [title, url, note] = splitFields(raw, 3);
        out.resources.push({ title, url: url || undefined, note: note || undefined });
      } else if (current === 'viewpoints') {
        const [school, claim] = splitFields(raw, 2);
        out.viewpoints.push({ school, claim: claim || '' });
      }
    }
  };

  for (const line of body.split('\n')) {
    const m = /^##\s+(.+?)\s*$/.exec(line);
    if (m) {
      flush();
      const name = m[1].trim();
      current = SECTION_MAP[name] || null;
      buf = [];
      continue;
    }
    if (current) buf.push(line);
  }
  flush();
  return out;
}

// ---------------------------------------------------------------------------
// 门禁
// ---------------------------------------------------------------------------

/** 各单元类型在 strict 级别下的结构要求 */
const STRICT_RULES = {
  concept: { body: 3, examples: 1, viewpoints: 1, resources: 1 },
  essay: { body: 5, examples: 1, resources: 1, subheading: true },
  case: { body: 2, examples: 1, viewpoints: 1 },
  book: { body: 3, quotes: 1, resources: 1 },
  term: { body: 1, terms: 1 },
  sentence: { body: 2, terms: 1 },
  script: { body: 3, examples: 1 },
  formula: { body: 3, examples: 1 },
  resource: { body: 1, resources: 1 },
};

const REQUIRED_FM = [
  'id', 'kind', 'subject', 'module', 'moduleTitle', 'moduleKind', 'moduleGoal',
  'moduleOrder', 'order', 'title', 'summary', 'difficulty', 'minutes',
  'contentKind', 'gateLevel',
];

const UNIT_KINDS = Object.keys(STRICT_RULES);
const MODULE_KINDS = ['outline', 'booklist', 'vocab', 'phonetics', 'cases', 'scripts', 'exam'];
const CONTENT_KINDS = ['original', 'digest', 'course-note', 'quote-source', 'exam'];

function countSentences(text) {
  const m = String(text).match(/[。！？!?]/g);
  return m ? m.length : 0;
}

function hasSubheading(body) {
  return body.some((b) => /^\*\*[^*]+\*\*/.test(b.trim()));
}

function validateUnit(unit, file, errors) {
  const at = (msg) => errors.push(file + ' :: ' + unit.id + ' :: ' + msg);

  for (const key of REQUIRED_FM) {
    const v = unit.fm[key];
    if (v === undefined || v === '' || (Array.isArray(v) && v.length === 0)) {
      at('缺少必填字段 ' + key);
    }
  }
  if (!UNIT_KINDS.includes(unit.kind)) at('未知 kind：' + unit.kind);
  if (!MODULE_KINDS.includes(unit.fm.moduleKind)) at('未知 moduleKind：' + unit.fm.moduleKind);
  if (!CONTENT_KINDS.includes(unit.contentKind)) at('未知 contentKind：' + unit.contentKind);
  if (![1, 2, 3].includes(unit.difficulty)) at('difficulty 必须是 1/2/3');
  if (!(unit.minutes > 0)) at('minutes 必须为正数');

  if (unit.summary && unit.summary.length < 8) at('summary 不足 8 字：' + unit.summary);

  for (const ex of unit.examples) {
    if (!ex.scene || !ex.note) at('例子缺少场景或说明');
  }

  for (const q of unit.quotes) {
    if (!q.source || !q.source.trim()) at('引文缺出处（版权红线）：' + q.text.slice(0, 20));
    if (countSentences(q.text) > 2) at('引文超过 2 句，须拆条或改写：' + q.text.slice(0, 20));
  }

  if (unit.contentKind === 'course-note' && !(unit.attribution && unit.attribution.trim())) {
    at('course-note 必须署名（讲者 + 课程 + 出处）');
  }
  if (unit.contentKind === 'exam') {
    const meta = unit.examMeta || '';
    if (!/20\d\d/.test(meta) || !/批次|期|上半年|下半年/.test(meta)) {
      at('exam 必须标注年份与批次：' + meta);
    }
  }

  const level = STRICT_ALL ? 'strict' : unit.gateLevel;
  const rule = STRICT_RULES[unit.kind];
  if (level === 'strict' && rule) {
    for (const [field, min] of Object.entries(rule)) {
      if (field === 'subheading') continue;
      const arr = unit[field] || [];
      if (arr.length < min) {
        at(unit.kind + ' 的 ' + field + ' 不足 ' + min + '（实际 ' + arr.length + '）');
      }
    }
    if (rule.subheading && !hasSubheading(unit.body)) {
      at('essay 正文需要带小标题（形如 **小标题** 开头）');
    }
  } else if (unit.body.length < 1) {
    at('core 级别要求正文至少 1 段');
  }
}

// ---------------------------------------------------------------------------
// 组装
// ---------------------------------------------------------------------------

function readDirSafe(dir) {
  try {
    return fs.readdirSync(dir);
  } catch {
    return [];
  }
}

function build() {
  const errors = [];
  const warnings = [];

  const manifestPath = path.join(SRC_DIR, 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    console.error('找不到 content-src/manifest.json');
    process.exit(1);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const subjectDefs = manifest.subjects || [];

  const seenIds = new Map();
  const subjects = [];
  let unitTotal = 0;
  const kindCount = {};
  const charCount = {};

  for (const def of subjectDefs) {
    const subjectDir = path.join(SRC_DIR, def.id);
    const files = readDirSafe(subjectDir)
      .filter((f) => f.endsWith('.md'))
      .sort();

    const moduleMap = new Map();
    const units = [];

    // manifest 声明的模块是骨架的权威来源：即使暂时没有单元也要存在
    for (const md of def.modules || []) {
      moduleMap.set(md.id, {
        id: md.id,
        title: md.title,
        kind: md.kind || 'outline',
        goal: md.goal || '',
        order: md.order || 99,
        units: [],
      });
    }

    for (const file of files) {
      const full = path.join(subjectDir, file);
      const rel = def.id + '/' + file;
      const raw = fs.readFileSync(full, 'utf8');

      let parsed;
      try {
        parsed = parseFrontMatter(raw, rel);
      } catch (e) {
        errors.push(String(e.message));
        continue;
      }

      const fm = parsed.fm;
      const sections = parseSections(parsed.body);

      const unit = {
        id: String(fm.id || ''),
        kind: String(fm.kind || ''),
        title: String(fm.title || ''),
        summary: String(fm.summary || ''),
        body: sections.body,
        examples: sections.examples,
        quotes: sections.quotes,
        terms: sections.terms,
        resources: sections.resources,
        viewpoints: sections.viewpoints,
        keywords: Array.isArray(fm.keywords)
          ? fm.keywords.map(String)
          : fm.keywords
            ? [String(fm.keywords)]
            : [],
        difficulty: Number(fm.difficulty) || 1,
        minutes: Number(fm.minutes) || 10,
        contentKind: String(fm.contentKind || 'original'),
        gateLevel: String(fm.gateLevel || 'core'),
        attribution: fm.attribution ? String(fm.attribution) : undefined,
        examMeta: fm.examMeta ? String(fm.examMeta) : undefined,
        fm,
      };

      validateUnit(unit, rel, errors);

      if (unit.id) {
        if (seenIds.has(unit.id)) {
          errors.push(rel + ' :: id 与 ' + seenIds.get(unit.id) + ' 重复：' + unit.id);
        } else {
          seenIds.set(unit.id, rel);
        }
      }
      if (unit.fm.subject !== def.id) {
        errors.push(rel + ' :: subject 与目录名不一致（' + unit.fm.subject + ' vs ' + def.id + '）');
      }
      if (!file.startsWith(unit.id)) {
        warnings.push(rel + ' :: 文件名与 id 不一致（约定：文件名 = 单元 id）');
      }

      const mid = String(unit.fm.module || '');
      const declared = def.modules && def.modules.find((m) => m.id === mid);
      if (!declared) {
        errors.push(rel + ' :: 模块 ' + mid + ' 未在 manifest 中声明');
        continue;
      }
      const mod = moduleMap.get(mid);
      if (mod.title !== String(unit.fm.moduleTitle || '')) {
        errors.push(rel + ' :: 模块 ' + mid + ' 的 moduleTitle 与同模块其它单元不一致');
      }
      if (mod.kind !== String(unit.fm.moduleKind || 'outline')) {
        errors.push(rel + ' :: 模块 ' + mid + ' 的 moduleKind 与同模块其它单元不一致');
      }
      if (mod.goal !== String(unit.fm.moduleGoal || '')) {
        errors.push(rel + ' :: 模块 ' + mid + ' 的 moduleGoal 与 manifest 声明不一致');
      }
      if (mod.order !== (Number(unit.fm.moduleOrder) || 99)) {
        errors.push(rel + ' :: 模块 ' + mid + ' 的 moduleOrder 与 manifest 声明不一致');
      }
      mod.units.push(unit);
      units.push(unit);
    }

    for (const mod of moduleMap.values()) {
      mod.units.sort((a, b) => (Number(a.fm.order) || 0) - (Number(b.fm.order) || 0));
    }
    const modules = [...moduleMap.values()].sort(
      (a, b) => a.order - b.order || a.id.localeCompare(b.id)
    );

    const qPath = path.join(subjectDir, '_questions.json');
    let questionPacks = [];
    if (fs.existsSync(qPath)) {
      const qRaw = JSON.parse(fs.readFileSync(qPath, 'utf8'));
      questionPacks = (qRaw.packs || []).map((p) => ({
        id: p.id,
        title: p.title,
        subjectId: def.id,
        questions: p.questions || [],
      }));
    }

    const subject = {
      id: def.id,
      name: def.name,
      shortName: def.shortName,
      emoji: def.emoji,
      category: def.category,
      color: def.color,
      tagline: def.tagline,
      description: def.description,
      examInfo: def.examInfo,
      modules,
      path: (def.path || []).map((s) => ({
        id: s.id,
        title: s.title,
        durationWeeks: s.durationWeeks,
        focus: s.focus || [],
        moduleIds: s.moduleIds || [],
        milestone: s.milestone || '',
        tasks: s.tasks || [],
      })),
      plan: def.plan || [],
      questionPacks: questionPacks.length ? questionPacks : undefined,
      crossLinks: def.crossLinks || undefined,
    };

    subjects.push(subject);
    unitTotal += units.length;

    for (const u of units) {
      kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
      const text = [
        u.summary,
        ...(u.body || []),
        ...(u.examples || []).map((e) => e.scene + e.note),
      ].join('');
      charCount[u.kind] = (charCount[u.kind] || 0) + text.length;
    }
  }

  const report = [];
  report.push('# 内容构建报告');
  report.push('');
  report.push('> 本文件由 scripts/build-content.mjs 自动生成，请勿手改。');
  report.push('');
  report.push('生成时间：' + new Date().toISOString());
  report.push('');
  report.push('| 学科 | 模块 | 单元 | 练习包题目 |');
  report.push('| --- | --- | --- | --- |');
  for (const s of subjects) {
    const q = s.questionPacks
      ? s.questionPacks.reduce((n, p) => n + p.questions.length, 0)
      : 0;
    report.push(
      '| ' + s.name + ' | ' + s.modules.length + ' | ' +
        s.modules.reduce((n, m) => n + m.units.length, 0) + ' | ' + q + ' |'
    );
  }
  report.push(
    '| **合计** | **' +
      subjects.reduce((n, s) => n + s.modules.length, 0) + '** | **' +
      unitTotal + '** | **' +
      subjects.reduce(
        (n, s) =>
          n +
          (s.questionPacks
            ? s.questionPacks.reduce((x, p) => x + p.questions.length, 0)
            : 0),
        0
      ) +
      '** |'
  );
  report.push('');
  report.push('## 按单元类型');
  report.push('');
  report.push('| kind | 数量 | 字数 |');
  report.push('| --- | --- | --- |');
  for (const k of UNIT_KINDS) {
    if (!kindCount[k]) continue;
    report.push('| ' + k + ' | ' + kindCount[k] + ' | ' + charCount[k] + ' |');
  }
  report.push('');
  if (warnings.length) {
    report.push('## 警告（' + warnings.length + '）');
    report.push('');
    for (const w of warnings) report.push('- ' + w);
    report.push('');
  }

  if (!CHECK_ONLY) {
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
    fs.mkdirSync(OUT_DIR, { recursive: true });

    const searchEntries = [];
    for (const s of subjects) {
      for (const m of s.modules) {
        for (const u of m.units) {
          searchEntries.push({
            id: u.id,
            subjectId: s.id,
            subjectName: s.name,
            moduleId: m.id,
            moduleTitle: m.title,
            title: u.title,
            summary: u.summary,
            kind: u.kind,
            keywords: u.keywords || [],
          });
        }
      }
      // 原始 front-matter 不进产物
      for (const m of s.modules) {
        for (const u of m.units) delete u.fm;
      }
      const js = JSON.stringify(s, null, 2);
      fs.writeFileSync(
        path.join(OUT_DIR, s.id + '.ts'),
        "import type { Subject } from '../types';\n\n" +
          'export const ' + s.id + 'Subject: Subject = ' + js + ';\n'
      );
    }

    const idx = [];
    idx.push('// 本文件由 scripts/build-content.mjs 自动生成，请勿手改。');
    idx.push("import type { Subject } from '../types';");
    for (const s of subjects) {
      idx.push("import { " + s.id + "Subject } from './" + s.id + "';");
    }
    idx.push('');
    idx.push('/** 全部学科，顺序即 App 内展示顺序 */');
    idx.push('export const subjects: Subject[] = [');
    idx.push(subjects.map((s) => '  ' + s.id + 'Subject,').join('\n'));
    idx.push('];');
    idx.push('');
    idx.push('export function getSubject(id: string): Subject | undefined {');
    idx.push('  return subjects.find((s) => s.id === id);');
    idx.push('}');
    idx.push('');
    idx.push('/** 按学科 id 找单元，并带回所属模块 */');
    idx.push('export function findUnit(');
    idx.push('  subjectId: string,');
    idx.push('  unitId: string');
    idx.push('): { subject: Subject; module: Subject[\'modules\'][number]; unit: Subject[\'modules\'][number][\'units\'][number] } | undefined {');
    idx.push('  const subject = getSubject(subjectId);');
    idx.push('  if (!subject) return undefined;');
    idx.push('  for (const mod of subject.modules) {');
    idx.push('    const unit = mod.units.find((u) => u.id === unitId);');
    idx.push('    if (unit) return { subject, module: mod, unit };');
    idx.push('  }');
    idx.push('  return undefined;');
    idx.push('}');
    idx.push('');
    idx.push('/** 学科下所有单元总数 */');
    idx.push('export function countUnits(subject: Subject): number {');
    idx.push('  return subject.modules.reduce((sum, m) => sum + m.units.length, 0);');
    idx.push('}');
    idx.push('');
    idx.push('/** 全站单元总数 */');
    idx.push('export const totalUnits = subjects.reduce((sum, s) => sum + countUnits(s), 0);');
    idx.push('');
    idx.push('/** 全站题目总数 */');
    idx.push('export const totalQuestions = subjects.reduce(');
    idx.push('  (sum, s) =>');
    idx.push('    sum +');
    idx.push('    (s.questionPacks');
    idx.push('      ? s.questionPacks.reduce((n, p) => n + p.questions.length, 0)');
    idx.push('      : 0),');
    idx.push('  0');
    idx.push(');');
    idx.push('');
    idx.push('/** 有练习包的学科 —— 没有练习包的学科不显示题库分段 */');
    idx.push('export const subjectsWithPacks = subjects.filter((s) => (s.questionPacks?.length ?? 0) > 0);');
    idx.push('');
    idx.push("export * from '../types';");
    fs.writeFileSync(path.join(OUT_DIR, 'index.ts'), idx.join('\n') + '\n');

    const si = [];
    si.push('// 本文件由 scripts/build-content.mjs 自动生成，请勿手改。');
    si.push("import type { SearchEntry } from '../types';");
    si.push('');
    si.push(
      'export const searchIndex: SearchEntry[] = ' + JSON.stringify(searchEntries, null, 2) + ';'
    );
    fs.writeFileSync(path.join(OUT_DIR, 'search-index.ts'), si.join('\n') + '\n');

    fs.writeFileSync(REPORT_PATH, report.join('\n') + '\n');
  }

  console.log(
    '学科 ' + subjects.length + ' 个，模块 ' +
      subjects.reduce((n, s) => n + s.modules.length, 0) + ' 个，单元 ' + unitTotal + ' 个'
  );
  if (warnings.length) {
    console.log('警告 ' + warnings.length + ' 条：');
    for (const w of warnings.slice(0, 20)) console.log('  ⚠️  ' + w);
  }
  if (errors.length) {
    console.log('\n门禁未通过 ' + errors.length + ' 条：');
    for (const e of errors.slice(0, 60)) console.log('  ❌  ' + e);
    if (errors.length > 60) console.log('  ... 还有 ' + (errors.length - 60) + ' 条');
    process.exit(1);
  }
  console.log(
    '✅ 门禁全部通过' + (CHECK_ONLY ? '（--check，未写产物）' : '，产物已写入 src/content/generated/')
  );
}

build();
