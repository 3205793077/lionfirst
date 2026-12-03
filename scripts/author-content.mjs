#!/usr/bin/env node
/**
 * 内容装配脚本 —— 把「草稿 JSON」编译成 content-src/ 下的 .md 单元。
 *
 * 为什么要有这一层：单元 front-matter 里的 moduleTitle / moduleKind / moduleGoal /
 * moduleOrder 必须和 manifest.json 严格一致，手抄一遍 75 个模块的元数据必然出错。
 * 这里从 manifest 取模块元信息，作者只写 id / module / 正文。
 *
 * 用法：
 *   node scripts/author-content.mjs content-src/_drafts/law.json
 *   node scripts/author-content.mjs content-src/_drafts/law.json --force
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(ROOT, 'content-src');
const DRAFT_DIR = path.join(SRC_DIR, '_drafts');

const argv = process.argv.slice(2);
const FORCE = argv.includes('--force');
const files = argv.filter((a) => !a.startsWith('--'));

const manifest = JSON.parse(fs.readFileSync(path.join(SRC_DIR, 'manifest.json'), 'utf8'));

/** moduleId -> { subjectId, title, kind, goal, order } */
const MODULES = new Map();
for (const subject of manifest.subjects) {
  for (const mod of subject.modules) {
    MODULES.set(mod.id, {
      subjectId: subject.id,
      title: mod.title,
      kind: mod.kind,
      goal: mod.goal,
      order: mod.order,
    });
  }
}

function fmtValue(value) {
  if (Array.isArray(value)) return '[' + value.join(', ') + ']';
  return String(value);
}

function renderBody(unit) {
  const parts = [];
  const body = unit.body ?? [];
  if (body.length) {
    parts.push('## 讲解');
    parts.push('');
    for (const block of body) {
      if (typeof block === 'string') {
        parts.push(block);
      } else if (block && typeof block === 'object') {
        const lang = block.code ?? 'text';
        const fence = '~~~' + lang;
        parts.push(fence);
        parts.push(String(block.text ?? '').trimEnd());
        parts.push(fence);
      }
      parts.push('');
    }
  }

  const sections = [
    ['例子', 'examples'],
    ['名句', 'quotes'],
    ['术语', 'terms'],
    ['资源', 'resources'],
    ['不同观点', 'viewpoints'],
  ];
  for (const [heading, key] of sections) {
    const rows = unit[key];
    if (!rows || rows.length === 0) continue;
    parts.push('## ' + heading);
    for (const row of rows) {
      const cells = Array.isArray(row) ? row : [row];
      parts.push('- ' + cells.map((c) => String(c ?? '')).join(' | '));
    }
    parts.push('');
  }
  return parts.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

function renderUnit(unit, mod) {
  const fm = [
    '---',
    'id: ' + unit.id,
    'kind: ' + unit.kind,
    'subject: ' + mod.subjectId,
    'module: ' + unit.module,
    'moduleTitle: ' + mod.title,
    'moduleKind: ' + mod.kind,
    'moduleGoal: ' + mod.goal,
    'moduleOrder: ' + mod.order,
    'order: ' + unit.order,
    'title: ' + unit.title,
    'summary: ' + unit.summary,
    'difficulty: ' + unit.difficulty,
    'minutes: ' + unit.minutes,
  ];
  if (unit.keywords && unit.keywords.length) {
    fm.push('keywords: ' + fmtValue(unit.keywords));
  }
  fm.push('contentKind: ' + (unit.contentKind ?? 'original'));
  fm.push('gateLevel: ' + (unit.gateLevel ?? 'strict'));
  if (unit.attribution) fm.push('attribution: ' + unit.attribution);
  if (unit.examMeta) fm.push('examMeta: ' + unit.examMeta);
  fm.push('---');
  fm.push('');
  return fm.join('\n') + renderBody(unit);
}

let written = 0;
let skipped = 0;
const problems = [];

for (const rel of files) {
  const abs = path.isAbsolute(rel) ? rel : path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    problems.push('草稿文件不存在：' + rel);
    continue;
  }
  const draft = JSON.parse(fs.readFileSync(abs, 'utf8'));
  const units = draft.units ?? [];
  for (const unit of units) {
    const mod = MODULES.get(unit.module);
    if (!mod) {
      problems.push(unit.id + '：模块 ' + unit.module + ' 不在 manifest 里');
      continue;
    }
    const target = path.join(SRC_DIR, mod.subjectId, unit.id + '.md');
    if (fs.existsSync(target) && !FORCE) {
      skipped += 1;
      continue;
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, renderUnit(unit, mod), 'utf8');
    written += 1;
  }
}

if (problems.length) {
  console.error('❌ 装配遇到问题：');
  for (const p of problems) console.error('  - ' + p);
  process.exitCode = 1;
}
console.log('写入 ' + written + ' 个单元，跳过已存在 ' + skipped + ' 个');
