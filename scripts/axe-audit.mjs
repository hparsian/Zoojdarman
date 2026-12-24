import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (!fs.existsSync(root)) {
  console.error('dist پیدا نشد؛ اول `npm run build` اجرا شود.');
  process.exit(1);
}
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name === 'index.html') files.push(p);
  }
}
walk(root);

const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', { url: 'https://zoojdarman.ir/' });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
const axe = (await import('axe-core')).default;

const summary = new Map();
let totalViolations = 0;
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  dom.window.document.open();
  dom.window.document.write(html);
  dom.window.document.close();
  const results = await axe.run(dom.window.document);
  if (results.violations.length) {
    totalViolations += results.violations.length;
    for (const v of results.violations) {
      const key = v.id;
      if (!summary.has(key)) summary.set(key, { help: v.help, impact: v.impact, count: 0, examples: [] });
      const s = summary.get(key);
      s.count += v.nodes.length;
      if (s.examples.length < 3) s.examples.push({ file: path.relative(root, file), target: v.nodes[0].target });
    }
  }
}
console.log('files:', files.length);
console.log('total violation instances:', totalViolations);
console.log('unique rules:', summary.size);
for (const [id, s] of summary) {
  console.log(`\n${id} (${s.impact}) ${s.help} instances=${s.count}`);
  for (const e of s.examples) console.log('  ', e.file, e.target);
}
