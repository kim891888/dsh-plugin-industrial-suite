import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'client.js');
const target = path.join(root, 'standalone', 'assets', 'suite.client.js');
if (!fs.existsSync(source)) {
  console.error('client.js not found. Run `npm run build` first.');
  process.exit(1);
}
fs.copyFileSync(source, target);
const size = (fs.statSync(target).size / 1024).toFixed(1);
console.log(`Standalone bundle up to date: standalone/assets/suite.client.js (${size} KiB). Open standalone/index.html via a static server, e.g. node standalone/server.mjs --port 8080.`);
