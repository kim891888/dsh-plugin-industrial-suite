import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const zh = JSON.parse(fs.readFileSync(path.join(src, 'i18n.zh.json'), 'utf8'));
const en = JSON.parse(fs.readFileSync(path.join(src, 'i18n.en.json'), 'utf8'));

const zhKeys = Object.keys(zh).sort();
const enKeys = Object.keys(en).sort();
const missingEn = zhKeys.filter((key) => !(key in en));
const missingZh = enKeys.filter((key) => !(key in zh));
if (missingEn.length || missingZh.length) {
  throw new Error(`Locale key mismatch. Missing in en: ${missingEn.slice(0, 20).join(', ')}; missing in zh: ${missingZh.slice(0, 20).join(', ')}`);
}

const css = fs.readFileSync(path.join(src, 'styles.css'), 'utf8');
const modules = [
  '00-header.js',
  '10-data.js',
  '11-production.js',
  '12-analytics.js',
  '20-ui.js',
  '30-overview.js',
  '31-sales.js',
  '32-production.js',
  '33-purchase.js',
  '34-inventory.js',
  '35-quality.js',
  '36-equipment.js',
  '37-cost.js',
  '38-master.js',
  '40-modals.js',
  '45-drawers.js',
  '50-app.js',
  '99-footer.js',
];
let bundle = modules.map((name) => fs.readFileSync(path.join(src, name), 'utf8')).join('\n');
bundle = bundle.replace("/*__STYLES__*/''", JSON.stringify(css));
bundle = bundle.replace('/*__DICTS__*/{ zh: {}, en: {} }', JSON.stringify({ zh, en }));
if (bundle.includes('__STYLES__') || bundle.includes('__DICTS__')) {
  throw new Error('A build placeholder was not replaced');
}
bundle = `/*! dsh-plugin-industrial-suite client v${pkg.version} — generated from src/. Do not edit directly. */\n${bundle}\n`;
fs.writeFileSync(path.join(root, 'client.js'), bundle);
console.log(`Built client.js (${(Buffer.byteLength(bundle) / 1024).toFixed(1)} KiB) with ${zhKeys.length} localized UI keys.`);
