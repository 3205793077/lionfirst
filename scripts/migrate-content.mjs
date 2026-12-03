#!/usr/bin/env node
/**
 * v1 → v2 内容迁移（一次性引导脚本）
 * ---------------------------------------------------------------------------
 * 把 content-legacy/ 里的 v1 TypeScript 内容，搬进 content-src/ 的 Markdown 流水线。
 * 映射规则见 scripts/migrate-map.json：
 *   - 学科：v1 的 7 门 → v2 的 11 门（计算机原理/工程实践拆分、软考中级/高级拆分）
 *   - 模块：v1 章节 → v2 模块，可整章搬入，也可按 pointMove 改投单个知识点
 *   - 练习包：v1 questions → v2 questionPacks
 *   - 路径与计划：按 D5（每日 120 分钟、工作日 2-3 单元 + 复习 + 练习、周末专题）自动生成
 *
 * 用法：node --experimental-strip-types scripts/migrate-content.mjs
 * 幂等：已存在的 .md 文件不会被覆盖（除非加 --force）。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LEGACY = path.join(ROOT, 'content-legacy');
const SRC = path.join(ROOT, 'content-src');
const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'migrate-map.json'), 'utf8'));

const FORCE = process.argv.includes('--force');

async function loadLegacy() {
  const ids = ['economics', 'computer', 'literature', 'english', 'cpa', 'accounting', 'softExam'];
  const out = {};
  for (const id of ids) {
    const mod = await import(path.join(LEGACY, id + '.ts'));
    out[id] = mod[id];
  }
  return out;
}

function fmValue(v) {
  if (Array.isArray(v)) return '[' + v.map((x) => JSON.stringify(String(x))).join(', ') + ']';
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  return JSON.stringify(String(v));
}

function writeUnit(dir, unit, mod, subjectId, order, force) {
  const file = path.join(dir, unit.id + '.md');
  if (fs.existsSync(file) && !force) return false;
  const fm = [
    '---',
    'id: ' + fmValue(unit.id),
    'kind: ' + fmValue(unit.kind),
    'subject: ' + fmValue(subjectId),
    'module: ' + fmValue(mod.id),
    'moduleTitle: ' + fmValue(mod.title),
    'moduleKind: ' + fmValue(mod.kind),
    'moduleGoal: ' + fmValue(mod.goal),
    'moduleOrder: ' + mod.order,
    'order: ' + order,
    'title: ' + fmValue(unit.title),
    'summary: ' + fmValue(unit.summary),
    'difficulty: ' + unit.difficulty,
    'minutes: ' + unit.minutes,
  ];
  if (unit.keywords && unit.keywords.length) fm.push('keywords: ' + fmValue(unit.keywords));
  fm.push('contentKind: ' + fmValue(unit.contentKind || 'original'));
  fm.push('gateLevel: ' + fmValue(unit.gateLevel || 'core'));
  if (unit.attribution) fm.push('attribution: ' + fmValue(unit.attribution));
  if (unit.examMeta) fm.push('examMeta: ' + fmValue(unit.examMeta));
  fm.push('---');

  const parts = [fm.join('\n'), ''];
  if (unit.body && unit.body.length) {
    parts.push('## 讲解', '');
    for (const p of unit.body) {
      parts.push(p, '');
    }
  }
  if (unit.examples && unit.examples.length) {
    parts.push('## 例子', '');
    for (const e of unit.examples) {
      parts.push('- ' + e.scene + ' || ' + e.note);
    }
    parts.push('');
  }
  if (unit.quotes && unit.quotes.length) {
    parts.push('## 名句', '');
    for (const q of unit.quotes) {
      parts.push('- ' + q.text + ' || ' + (q.source || ''));
    }
    parts.push('');
  }
  if (unit.terms && unit.terms.length) {
    parts.push('## 术语', '');
    for (const t of unit.terms) {
      const kv = Object.entries(t.payload).map(([k, v]) => k + '=' + v).join('; ');
      parts.push('- ' + t.head + ' || ' + kv);
    }
    parts.push('');
  }
  if (unit.resources && unit.resources.length) {
    parts.push('## 资源', '');
    for (const r of unit.resources) {
      parts.push('- ' + r.title + ' || ' + (r.url || '') + ' || ' + (r.note || ''));
    }
    parts.push('');
  }
  if (unit.viewpoints && unit.viewpoints.length) {
    parts.push('## 不同观点', '');
    for (const v of unit.viewpoints) {
      parts.push('- ' + v.school + ' || ' + v.claim);
    }
    parts.push('');
  }

  fs.writeFileSync(file, parts.join('\n').replace(/\n{3,}/g, '\n\n'));
  return true;
}

/** v1 知识点 → v2 单元 */
function pointToUnit(p) {
  const body = String(p.detail || '')
    .split('\n')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  return {
    id: p.id,
    kind: 'concept',
    title: p.title,
    summary: p.summary,
    body,
    keywords: p.keywords || [],
    difficulty: p.difficulty || 1,
    minutes: p.minutes || 10,
    contentKind: 'original',
    gateLevel: 'core',
  };
}

/** 按 D5 生成学习路径：工作日 2-3 单元 + 5 分钟复习 + 1 组练习；周末半天专题 */
function buildPathAndPlan(subject, modules, packCount) {
  const stages = [];
  const perStage = Math.max(1, Math.ceil(modules.length / 4));
  for (let i = 0; i < modules.length; i += perStage) {
    const slice = modules.slice(i, i + perStage);
    stages.push({
      id: subject.id + '-p' + (stages.length + 1),
      title: '第 ' + (stages.length + 1) + ' 阶段 · ' + slice.map((m) => m.title).join('、'),
      durationWeeks: 1,
      focus: slice.map((m) => m.goal),
      moduleIds: slice.map((m) => m.id),
      milestone: '学完本阶段，能独立讲清「' + slice.map((m) => m.title).join('、') + '」的核心问题。',
      tasks: slice.map((m) => '通读「' + m.title + '」全部单元，并整理一页要点卡片'),
    });
  }

  const plan = [];
  for (let w = 0; w < 4; w++) {
    const stage = stages[Math.min(w, stages.length - 1)];
    const pool = [];
    for (const mid of stage.moduleIds) {
      const mod = modules.find((m) => m.id === mid);
      if (mod) pool.push({ mod, units: mod.units });
    }
    const flat = [];
    for (const p of pool) for (const u of p.units) flat.push({ u, m: p.mod });

    const days = [];
    let cursor = 0;
    const take = (n) => {
      const out = [];
      for (let i = 0; i < n && flat.length; i++) {
        out.push(flat[(cursor + i) % flat.length]);
      }
      cursor = (cursor + n) % Math.max(1, flat.length);
      return out;
    };

    for (let d = 0; d < 7; d++) {
      const tasks = [];
      if (d < 5) {
        // 工作日：2-3 个单元 + 5 分钟复习 + 1 组练习
        const picked = take(d % 2 === 0 ? 3 : 2);
        for (const p of picked) {
          tasks.push({
            title: '读懂「' + p.u.title + '」',
            subjectId: subject.id,
            moduleId: p.m.id,
            minutes: Math.min(25, Math.max(10, p.u.minutes)),
            kind: 'read',
          });
        }
        tasks.push({
          title: '复习今日要点',
          subjectId: subject.id,
          moduleId: picked.length ? picked[0].m.id : stage.moduleIds[0],
          minutes: 5,
          kind: 'review',
        });
        if (packCount > 0 && d === 2) {
          tasks.push({
            title: '练习：本科目练习包',
            subjectId: subject.id,
            minutes: 15,
            kind: 'quiz',
          });
        }
      } else {
        // 周末半天：1 篇长文 + 1 个场景 + 1 组练习 + 复盘
        const long = flat.find((x) => x.u.kind === 'essay') || take(1)[0];
        const scene = flat.find((x) => x.u.kind === 'case') || take(1)[0];
        if (long) {
          tasks.push({
            title: '专题精读：' + long.u.title,
            subjectId: subject.id,
            moduleId: long.m.id,
            minutes: 60,
            kind: 'read',
          });
        }
        if (scene) {
          tasks.push({
            title: '场景研习：' + scene.u.title,
            subjectId: subject.id,
            moduleId: scene.m.id,
            minutes: 40,
            kind: 'practice',
          });
        }
        if (packCount > 0) {
          tasks.push({ title: '真题演练', subjectId: subject.id, minutes: 60, kind: 'exam' });
        }
        tasks.push({
          title: '周末复盘：写下本周三个要点',
          subjectId: subject.id,
          moduleId: stage.moduleIds[0],
          minutes: 25,
          kind: 'review',
        });
      }
      days.push(tasks);
    }
    plan.push({ week: w + 1, theme: stage.title, days });
  }
  return { path: stages, plan };
}

async function main() {
  const legacy = await loadLegacy();
  const manifest = { version: 2, generatedFrom: 'v1', subjects: [] };
  let moved = 0;
  let skipped = 0;
  const pendingReroutes = [];
  const allModules = new Map();

  for (const def of MAP.subjects) {
    const dir = path.join(SRC, def.id);
    fs.mkdirSync(dir, { recursive: true });

    const modules = MAP.modules[def.id].map((m, i) => ({ ...m, order: i + 1, units: [] }));
    for (const m of modules) allModules.set(m.id, m);

    const findPoint = (pid) => {
      for (const v1id of Object.keys(legacy)) {
        for (const chap of legacy[v1id].chapters) {
          const p = chap.points.find((x) => x.id === pid);
          if (p) return p;
        }
      }
      return null;
    };

    // 被改投的点（pointMove / pointAssign）不再走整章搬运
    const rerouted = new Set(
      Object.keys(MAP.pointMove || {}).concat(Object.keys(MAP.pointAssign || {}))
    );

    // 整章搬入
    for (const mod of modules) {
      if (!mod.src) continue;
      for (const s of mod.src.split(',')) {
        const [v1sub, v1chap] = s.split(':');
        const subject = legacy[v1sub];
        if (!subject) throw new Error('未知 v1 学科：' + v1sub);
        const chap = subject.chapters.find((c) => c.id === v1chap);
        if (!chap) throw new Error('未知 v1 章节：' + v1sub + ':' + v1chap);
        for (const p of chap.points) {
          if (rerouted.has(p.id)) continue;
          mod.units.push(pointToUnit(p));
        }
      }
    }

    // 改投（pointMove / pointAssign）统一在所有学科建好模块后全局处理
    pendingReroutes.push({ def, modules, findPoint });

    // 写单元
    for (const mod of modules) {
      mod.units.sort((a, b) => a.id.localeCompare(b.id));
      mod.units.forEach((u, i) => {
        const ok = writeUnit(dir, u, mod, def.id, (i + 1) * 10, FORCE);
        if (ok) moved++;
        else skipped++;
      });
    }

    // 练习包
    const packSubject = def.from ? legacy[def.from] : null;
    let questionPacks = [];
    if (packSubject && packSubject.questions && packSubject.questions.length) {
      questionPacks = [
        {
          id: def.id + '-pack',
          title: def.name + ' · 基础练习包',
          subjectId: def.id,
          questions: packSubject.questions,
        },
      ];
    }
    if (questionPacks.length) {
      const qp = path.join(dir, '_questions.json');
      if (!fs.existsSync(qp) || FORCE) {
        fs.writeFileSync(qp, JSON.stringify({ packs: questionPacks }, null, 2) + '\n');
      }
    }

    const { path: stages, plan } = buildPathAndPlan(
      { id: def.id },
      modules.map((m) => ({ ...m, units: m.units })),
      questionPacks.length ? questionPacks[0].questions.length : 0
    );

    manifest.subjects.push({
      id: def.id,
      name: def.name,
      shortName: def.shortName,
      emoji: def.emoji,
      category: def.category,
      color: def.color,
      tagline: def.tagline,
      description: def.description,
      examInfo: def.examInfo,
      modules: modules.map((m) => ({
        id: m.id,
        title: m.title,
        kind: m.kind,
        goal: m.goal,
        order: m.order,
      })),
      path: stages,
      plan,
    });
  }

  // ---- 全局改投：pointMove / pointAssign 可以跨学科 ----
  const reroutePass = (table, label) => {
    for (const [pid, targetId] of Object.entries(table || {})) {
      const target = allModules.get(targetId);
      if (!target) throw new Error(label + ' 指向未知模块：' + targetId);
      let found = null;
      for (const v1id of Object.keys(legacy)) {
        for (const chap of legacy[v1id].chapters) {
          const p = chap.points.find((x) => x.id === pid);
          if (p) { found = p; break; }
        }
        if (found) break;
      }
      if (!found) throw new Error(label + ' 指向未知知识点：' + pid);
      target.units.push(pointToUnit(found));
    }
  };
  reroutePass(MAP.pointMove, 'pointMove');
  reroutePass(MAP.pointAssign, 'pointAssign');

  // 改投完成后才落盘
  for (const { def, modules } of pendingReroutes) {
    const dir = path.join(SRC, def.id);
    for (const mod of modules) {
      mod.units.sort((a, b) => a.id.localeCompare(b.id));
      mod.units.forEach((u, i) => {
        const ok = writeUnit(dir, u, mod, def.id, (i + 1) * 10, FORCE);
        if (ok) moved++;
        else skipped++;
      });
    }
  }

  const manifestPath = path.join(SRC, 'manifest.json');
  if (!fs.existsSync(manifestPath) || FORCE) {
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  }

  console.log('迁移完成：新写 ' + moved + ' 个单元，跳过已存在 ' + skipped + ' 个');
  console.log('manifest: ' + manifestPath);
}

main();
