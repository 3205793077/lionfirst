/**
 * 静态服务器 + SPA fallback，用于本地预览 expo web 产物
 * 用法: node scripts/serve-dist.mjs [port]
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const port = Number(process.argv[2] ?? 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0]);
  const safe = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  let file = path.join(root, safe);

  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    // 静态导出产物形如 dist/subject/economics/outline.html（cleanUrls 风格）
    const withHtml = `${file}.html`;
    const nested = path.join(root, safe, 'index.html');
    if (fs.existsSync(withHtml)) file = withHtml;
    else if (fs.existsSync(nested)) file = nested;
    else file = path.join(root, 'index.html');
  }

  const type = MIME[path.extname(file)] ?? 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': type });
  fs.createReadStream(file).pipe(res);
});

server.listen(port, () => {
  console.log(`serving ${root} on http://localhost:${port}`);
});
