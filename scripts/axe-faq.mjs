import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const file = path.join(root, 'faq', 'index.html');
if (!fs.existsSync(file)) {
  console.error('dist/faq/index.html پیدا نشد؛ اول `npm run build` اجرا شود.');
  process.exit(1);
}
const dom = new JSDOM(fs.readFileSync(file, 'utf8'), { url: 'https://zoojdarman.ir/faq' });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
const axe = (await import('axe-core')).default;
const r = await axe.run(dom.window.document);
for (const v of r.violations) {
  console.log(v.id, v.impact, v.help);
  for (const n of v.nodes) console.log('  ', n.target, '|', n.html.slice(0, 120));
}
