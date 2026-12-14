import fs from 'node:fs';
import { JSDOM } from 'jsdom';
const dom = new JSDOM(fs.readFileSync('/workspace/chats/a984081bea08cd1144337045/dist/articles/what-is-couples-therapy/index.html','utf8'), {url:'https://zoojdarman.ir/'});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
const axe = (await import('axe-core')).default;
const r = await axe.run(dom.window.document);
const v = r.violations.find(x=>x.id==='heading-order');
for (const n of v.nodes) {
  console.log('TARGET:', n.target);
  console.log('HTML:', n.html);
  console.log('SUMMARY:', n.failureSummary);
  console.log('---');
}
