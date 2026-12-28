#!/usr/bin/env node
/**
 * Minimal dependency-free static server for the standalone edition.
 *
 *   node standalone/server.mjs --port 8080 --host 127.0.0.1
 *
 * Use --host 0.0.0.0 to publish on the LAN. Every visitor's data stays in that
 * visitor's own browser localStorage; this server has no database.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
function arg(name, fallback) {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
}
const port = Number(arg('--port', process.env.PORT || 8080));
const host = arg('--host', '127.0.0.1');
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8',
};
const server = http.createServer((request, response) => {
  try {
    const urlPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let target = path.resolve(root, '.' + (urlPath === '/' ? '/index.html' : urlPath));
    if (target !== root && !target.startsWith(root + path.sep)) {
      response.writeHead(403); response.end('Forbidden'); return;
    }
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
    if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); response.end('Not found'); return;
    }
    response.writeHead(200, {
      'Content-Type': mime[path.extname(target).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    fs.createReadStream(target).pipe(response);
  } catch (error) {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }); response.end('Server error');
  }
});
server.listen(port, host, () => {
  console.log(`Standalone suite: http://${host === '0.0.0.0' ? 'localhost' : host}:${port}/  (lang=en to switch language)`);
});
