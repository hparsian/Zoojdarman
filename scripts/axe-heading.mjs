import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const file = path.join(root, 'articles', 'what-is-couples-therapy', 'index.html');
if (!fs.existsSync(file)) {
  console.error('dist/articles/what-is-couples-therapy/index.html پیدا نشد؛ اول `npm run build` اجرا شود.');
  process.exit(1);
}
const dom = new JSDOM(fs.readFileSync(file, 'utf8'), { url: 'https://zoojdarman.ir/' });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
const axe = (await import('axe-core')).default;
const r = await axe.run(dom.window.document);
const v = r.violations.find((x) => x.id === 'heading-order');
if (!v) {
  console.log('heading-order: no violations');
} else {
  for (const n of v.nodes) {
    console.log('TARGET:', n.target);
    console.log('HTML:', n.html);
    console.log('SUMMARY:', n.failureSummary);
  }
}
