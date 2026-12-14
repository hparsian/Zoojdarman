import fs from 'node:fs';
import { JSDOM } from 'jsdom';
const dom = new JSDOM(fs.readFileSync('/workspace/chats/a984081bea08cd1144337045/dist/faq/index.html','utf8'), {url:'https://zoojdarman.ir/faq'});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
const axe = (await import('axe-core')).default;
const r = await axe.run(dom.window.document);
for (const v of r.violations) {
  console.log(v.id, v.impact, v.help);
  for (const n of v.nodes) console.log('  ', n.target, '|', n.html.slice(0,120));
}
