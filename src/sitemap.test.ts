import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { parseCurrentPath } from './App';

function readSitemapPaths(): string[] {
  const file = path.resolve(process.cwd(), 'public', 'sitemap.xml');
  const xml = fs.readFileSync(file, 'utf8');
  const matches = [...xml.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)];
  return matches.map((m) => m[1] || '/');
}

describe('sitemap and routes', () => {
  it('has entries', () => {
    const paths = readSitemapPaths();
    expect(paths.length).toBeGreaterThan(0);
  });

  it('has no duplicate URLs', () => {
    const paths = readSitemapPaths();
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('every sitemap path resolves to a non-404 route', () => {
    const paths = readSitemapPaths();
    for (const p of paths) {
      window.history.pushState({}, '', p);
      const route = parseCurrentPath();
      expect(route.type, p).not.toBe('404');
    }
  });

  it('does not include 404 or noindex-only utility paths', () => {
    const paths = readSitemapPaths();
    expect(paths).not.toContain('/404');
  });
});