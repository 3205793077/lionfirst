/**
 * 内容文件语法体检：用 TypeScript parser 逐个解析，报告语法错误位置
 * 用法: node scripts/check-syntax.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const dir = path.resolve('src/content');
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'index.ts')
  .sort();

let total = 0;

for (const file of files) {
  const full = path.join(dir, file);
  const text = fs.readFileSync(full, 'utf8');
  const sf = ts.createSourceFile(full, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const diags = sf.parseDiagnostics ?? [];

  if (diags.length === 0) {
    console.log(`✅ ${file}: 语法正常`);
    continue;
  }

  total += diags.length;
  console.log(`❌ ${file}: ${diags.length} 处语法错误`);
  for (const d of diags.slice(0, 6)) {
    const { line, character } = sf.getLineAndCharacterOfPosition(d.start);
    const src = text.split('\n')[line];
    console.log(
      `   行 ${line + 1}:${character + 1}  ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`
    );
    console.log(`   > ${src?.trim().slice(0, 90)}`);
  }
  if (diags.length > 6) console.log(`   ... 还有 ${diags.length - 6} 处`);
}

console.log(`\n合计语法错误：${total}`);
