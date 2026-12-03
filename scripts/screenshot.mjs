/**
 * 用 Playwright 逐路由渲染截图，收集 console / page 错误
 * 用法: node scripts/screenshot.mjs [baseUrl]
 */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// playwright 可能装在工作区上层，逐级向上查找
const here = path.dirname(fileURLToPath(import.meta.url));
let chromium;
for (const root of [here, path.resolve(here, '..'), path.resolve(here, '../..')]) {
  try {
    const req = createRequire(path.join(root, 'noop.js'));
    ({ chromium } = req('playwright'));
    break;
  } catch {
    /* 继续向上找 */
  }
}
if (!chromium) {
  console.error('找不到 playwright，跳过截图');
  process.exit(1);
}

const base = process.argv[2] ?? 'http://localhost:4173';
const outDir = 'shots';
fs.mkdirSync(outDir, { recursive: true });

const routes = [
  ['01-home', '/'],
  ['02-library', '/library'],
  ['03-plan', '/plan'],
  ['04-practice', '/practice'],
  ['05-stats', '/stats'],
  ['06-settings', '/settings'],
  ['07-subject', '/subject/economics'],
  ['08-outline', '/subject/economics/outline'],
  ['09-path', '/subject/economics/path'],
  ['10-unit', '/unit/economics/eco-micro-supply-demand'],
  ['11-quiz', '/quiz/economics'],
  ['12-subject-cpa', '/subject/cpa'],
  ['13-subject-engineering', '/subject/engineering'],
  ['14-subject-philosophy', '/subject/philosophy'],
  ['15-search', '/search'],
  ['16-notes', '/notes'],
  ['17-queue', '/queue'],
  ['18-resources', '/resources'],
];

const problems = [];

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});

page.on('console', (msg) => {
  if (msg.type() === 'error') problems.push(`console.error @ ${page.url()}: ${msg.text()}`);
});
page.on('pageerror', (err) => {
  problems.push(`pageerror @ ${page.url()}: ${err.message}`);
});

for (const [name, route] of routes) {
  try {
    await page.goto(base + route, { waitUntil: 'load', timeout: 30000 });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${outDir}/${name}.png` });
    const text = await page.evaluate(() => document.body.innerText.slice(0, 120).replace(/\n/g, ' | '));
    console.log(`✅ ${name.padEnd(16)} ${route.padEnd(48)} ${text}`);
  } catch (err) {
    problems.push(`goto 失败 ${route}: ${err.message}`);
    console.log(`❌ ${name.padEnd(16)} ${route.padEnd(48)} ${err.message.split('\n')[0]}`);
  }
}

await browser.close();

console.log(`\n===== 控制台问题 (${problems.length}) =====`);
for (const p of [...new Set(problems)].slice(0, 30)) console.log(p);
if (problems.length === 0) console.log('无 console / page 错误 ✅');
