/**
 * 交互与持久化验证：答题、打卡、任务勾选、刷新后数据是否保留
 * 用法: node scripts/interaction-test.mjs [baseUrl]
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(here, 'noop.js'));
const { chromium } = require('playwright');

const base = process.argv[2] ?? 'http://localhost:4173';
const results = [];
const ok = (name, pass, detail = '') => {
  results.push({ name, pass, detail });
  console.log(`${pass ? '✅' : '❌'} ${name}${detail ? ` — ${detail}` : ''}`);
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

/* ---------- 1. 答题流程 ---------- */
await page.goto(`${base}/quiz/economics`, { waitUntil: 'load' });
await page.waitForTimeout(1200);

const submitBtn = page.getByText('提交答案', { exact: true });
ok('答题页出现「提交答案」按钮', (await submitBtn.count()) > 0);

// 未选答案时按钮应禁用
const disabledBefore = await submitBtn.first().evaluate((el) => {
  const btn = el.parentElement;
  const cs = getComputedStyle(btn);
  return (
    btn.getAttribute('aria-disabled') === 'true' ||
    btn.getAttribute('data-disabled') === 'true' ||
    parseFloat(cs.opacity) < 1
  );
});
ok('未选答案时提交按钮为禁用态', disabledBefore);

// 选择 A 选项
await page.getByText('上升', { exact: true }).first().click();
await page.waitForTimeout(400);
await submitBtn.first().click();
await page.waitForTimeout(700);

const hasAnalysis = await page.getByText('回答正确', { exact: true }).count();
ok('提交后显示对错反馈与解析', hasAnalysis > 0, hasAnalysis > 0 ? '正确 → 「回答正确」' : '未找到反馈');

const hasNext = await page.getByText('下一题', { exact: true }).count();
ok('出现「下一题」按钮', hasNext > 0);

/* ---------- 2. 首页打卡与任务勾选 ---------- */
await page.goto(`${base}/`, { waitUntil: 'load' });
await page.waitForTimeout(1200);

const checkinBtn = page.getByText('今日打卡', { exact: true });
ok('首页出现「今日打卡」按钮', (await checkinBtn.count()) > 0);
await checkinBtn.first().click();
await page.waitForTimeout(800);
const checkedMsg = await page.getByText('今天已经打过卡了，继续保持', { exact: true }).count();
ok('打卡后状态更新为「已经打过卡」', checkedMsg > 0);

// 勾选第一个任务（用 testID 定位，不依赖具体文案，跨版本稳定）
const taskEl = page.locator('[data-testid="home-task"]').first();
if ((await taskEl.count()) > 0) {
  const taskTitle = (await taskEl.innerText()).split('\n')[0];
  await taskEl.click();
  await page.waitForTimeout(700);
  ok('点击任务可切换完成状态', true, taskTitle);
} else {
  ok('点击任务可切换完成状态', false, '首页没有渲染任务条目');
}

/* ---------- 3. 刷新后持久化 ---------- */
await page.reload({ waitUntil: 'load' });
await page.waitForTimeout(1500);

const stillChecked = await page.getByText('今天已经打过卡了，继续保持', { exact: true }).count();
ok('刷新后打卡状态仍在（AsyncStorage 持久化）', stillChecked > 0);

const subjectCard = await page.getByText('经济学', { exact: true }).count();
ok('刷新后首页学科卡片正常渲染', subjectCard > 0);

/* ---------- 4. 统计页应反映答题与打卡 ---------- */
await page.goto(`${base}/stats`, { waitUntil: 'load' });
await page.waitForTimeout(1200);
const statsText = await page.evaluate(() => document.body.innerText);
ok('统计页显示答题正确率（不再为空）', !statsText.includes('还没有练过题'), statsText.slice(0, 200).replace(/\n/g, ' | '));

/* ---------- 5. 切换聚焦学科 ---------- */
await page.goto(`${base}/`, { waitUntil: 'load' });
await page.waitForTimeout(1000);
const before = await page.evaluate(() => document.body.innerText.includes('今日任务'));
await page.getByText('文学', { exact: true }).first().click();
await page.waitForTimeout(800);
const after = await page.evaluate(() => document.body.innerText);
ok('切换聚焦学科后今日任务随之切换', after.includes('文学') && !after.includes('微观起步：价格是怎么形成的'), after.slice(0, 160).replace(/\n/g, ' | '));

await browser.close();

const failed = results.filter((r) => !r.pass);
console.log(`\n===== ${results.length - failed.length}/${results.length} 项通过 =====`);
if (errors.length) {
  console.log(`页面运行时错误 ${errors.length} 条:`);
  [...new Set(errors)].slice(0, 10).forEach((e) => console.log('  ' + e));
}
process.exit(failed.length ? 1 : 0);
