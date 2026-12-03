import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';

const here = path.dirname(new URL(import.meta.url).pathname);
let chromium;
for (const root of [here, path.resolve(here, '..'), path.resolve(here, '../..')]) {
  try {
    const req = createRequire(path.join(root, 'noop.js'));
    ({ chromium } = req('playwright'));
    break;
  } catch { /* 继续向上找 */ }
}

const base = 'http://localhost:4173';
const outDir = 'shots-v2';
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 420, height: 900 } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));

// 1. 计划页 -> 我的队列
await page.goto(base + '/plan', { waitUntil: 'load' });
await page.waitForTimeout(2500);
await page.getByText('我的队列', { exact: true }).first().click();
await page.waitForTimeout(1200);
await page.screenshot({ path: outDir + '/plan-queue.png', fullPage: true });
const queueText = await page.evaluate(() => document.body.innerText);

// 2. 设置页 -> 滚到 AI 配置
await page.goto(base + '/settings', { waitUntil: 'load' });
await page.waitForTimeout(2000);
await page.evaluate(() => {
  const el = Array.from(document.querySelectorAll('*')).find((n) => n.textContent === 'AI 辅助（可选）');
  if (el) el.scrollIntoView({ block: 'start' });
});
await page.waitForTimeout(900);
await page.screenshot({ path: outDir + '/settings-ai.png', fullPage: true });

// 3. 统计页 -> 四类分组
await page.goto(base + '/stats', { waitUntil: 'load' });
await page.waitForTimeout(2000);
await page.screenshot({ path: outDir + '/stats-categories.png', fullPage: true });

// 4. 单元页（法律，term 类型）
await page.goto(base + '/unit/law/law-contract-quickref', { waitUntil: 'load' });
await page.waitForTimeout(2000);
await page.screenshot({ path: outDir + '/unit-term.png', fullPage: true });

// 5. 文学书单单元（book 类型）
await page.goto(base + '/unit/literature/lit-book-book-hongloumeng', { waitUntil: 'load' });
await page.waitForTimeout(2000);
await page.screenshot({ path: outDir + '/unit-book.png', fullPage: true });

// 6. 哲学话术单元（script 类型）
await page.goto(base + '/unit/philosophy/phi-conduct-refuse', { waitUntil: 'load' });
await page.waitForTimeout(2000);
await page.screenshot({ path: outDir + '/unit-script.png', fullPage: true });

await browser.close();

console.log('--- queue 面板文本片段 ---');
console.log(queueText.split('\n').filter(Boolean).slice(0, 14).join(' | '));
console.log('--- 控制台错误 ---');
console.log(errors.length === 0 ? '无' : errors.join('\n'));
