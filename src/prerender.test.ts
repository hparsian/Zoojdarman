import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
// Prerender tests need build output. Skip them on a clean checkout before `npm run build`.
const hasDist = fs.existsSync(path.join(distDir, 'index.html'));

describe.skipIf(!hasDist)('prerender output', () => {
  it('home HTML has an H1 and canonical', () => {
    const file = path.join(distDir, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    expect(html).toMatch(/<h1[\s>]/);
    expect(html).toContain('rel="canonical"');
  });

  it('sample article HTML has an H1', () => {
    const file = path.join(distDir, 'articles', 'anger-management-in-marriage', 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    expect(html).toMatch(/<h1[\s>]/);
    expect(html).toContain('/articles/anger-management-in-marriage');
  });
});
