/**
 * 修复内容文件里「任务对象缺少 { } 包裹」的结构错误。
 * 症状：days 数组中某一天以字段名开头而非 {，且以 }, 而非 ], 收尾。
 * 用法: node scripts/fix-plan-blocks.mjs [文件...]
 */
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/content');
const targets = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync(dir).filter((f) => f.endsWith('.ts'));

let grandTotal = 0;

for (const file of targets) {
  const full = path.isAbsolute(file) ? file : path.join(dir, file);
  const lines = fs.readFileSync(full, 'utf8').split('\n');
  const out = [];
  let i = 0;
  let fixed = 0;

  while (i < lines.length) {
    const cur = lines[i];
    const openMatch = cur.match(/^(\s*)\[$/);
    const next = lines[i + 1];

    if (openMatch && next && /^\s*title: /.test(next)) {
      const base = openMatch[1];
      const fieldIndent = `${base}  `;
      const innerIndent = `${base}    `;

      out.push(cur);
      out.push(`${fieldIndent}{`);
      i += 2;

      while (i < lines.length) {
        const line = lines[i];
        const isCloser = line.trim() === '},' || line.trim() === '}';
        const closerIndent = line.match(/^\s*/)?.[0] ?? '';
        if (isCloser && closerIndent.length === base.length) {
          out.push(`${fieldIndent}},`);
          out.push(`${base}],`);
          i += 1;
          fixed += 1;
          break;
        }
        out.push(line.startsWith(fieldIndent) ? innerIndent + line.slice(fieldIndent.length) : line);
        i += 1;
      }
      continue;
    }

    out.push(cur);
    i += 1;
  }

  if (fixed > 0) {
    fs.writeFileSync(full, out.join('\n'));
    console.log(`🔧 ${path.basename(full)}: 修复 ${fixed} 个任务块`);
    grandTotal += fixed;
  } else {
    console.log(`➖ ${path.basename(full)}: 无需修复`);
  }
}

console.log(`\n合计修复：${grandTotal}`);
