/**
 * 定位 hydration 差异：提取「标签 + 文本」序列做对比，忽略 class/style 等属性
 * 用法: node scripts/diff-hydration.mjs <route>
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(here, 'noop.js'));
const { chromium } = require('playwright');

const route = process.argv[2] ?? '/';
const base = 'http://localhost:4173';

const ssrHtml = await (await fetch(base + route)).text();
const ssrBody = ssrHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(base + route, { waitUntil: 'load' });
await page.waitForTimeout(1200);
const clientHtml = await page.evaluate(() => document.body.innerHTML);
await browser.close();

/** 只保留标签名，忽略所有属性与文本内容 */
function tags(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/>[^<]+</g, '><') // 先剥掉标签之间的文本
    .replace(/<\/?([a-zA-Z][\w-]*)[^>]*>/g, (m, name) => `\n${name}`)
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

const ssr = tags(ssrBody);
const client = tags(clientHtml);

console.log(`路由: ${route}`);
console.log(`SSR 标签数: ${ssr.length}   客户端标签数: ${client.length}\n`);

let i = 0;
while (i < Math.min(ssr.length, client.length) && ssr[i] === client[i]) i++;

if (i >= ssr.length && i >= client.length) {
  console.log('✅ 标签结构完全一致');
} else {
  console.log(`首个标签差异在第 ${i} 个（SSR=${ssr[i]} / 客户端=${client[i]}）:\n`);
  console.log('--- SSR 上下文 ---');
  console.log(ssr.slice(Math.max(0, i - 10), i + 14).map((s) => `  ${s}`).join('\n'));
  console.log('\n--- 客户端上下文 ---');
  console.log(client.slice(Math.max(0, i - 10), i + 14).map((s) => `  ${s}`).join('\n'));
}

// 文本内容比对
const textOf = (h) =>
  h
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, '\n')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
const ssrText = textOf(ssrBody).join('|');
const clientText = textOf(clientHtml).join('|');
console.log(`\n文本序列一致: ${ssrText === clientText ? '✅' : '❌'}`);
if (ssrText !== clientText) {
  const a = ssrText.split('|');
  const b = clientText.split('|');
  let k = 0;
  while (k < Math.min(a.length, b.length) && a[k] === b[k]) k++;
  console.log(`  首个文本差异 @${k}: SSR="${a[k]}" vs 客户端="${b[k]}"`);
}
