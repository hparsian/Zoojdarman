import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('prerender output', () => {
  it('home HTML has an H1 and canonical', () => {
    const file = path.resolve(process.cwd(), 'dist', 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    expect(html).toMatch(/<h1[\s>]/);
    expect(html).toContain('rel="canonical"');
  });

  it('sample article HTML has an H1', () => {
    const file = path.resolve(process.cwd(), 'dist', 'articles', 'anger-management-in-marriage', 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    expect(html).toMatch(/<h1[\s>]/);
    expect(html).toContain('/articles/anger-management-in-marriage');
  });
});