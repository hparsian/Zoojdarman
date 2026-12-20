import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { getRelatedArticleMeta } from './data/relatedArticles';

describe('prerender output', () => {

  it('ships the public crawl policy and sitemap in the build output', () => {
    const publicRobots = fs.readFileSync(path.resolve(process.cwd(), 'public', 'robots.txt'), 'utf8');
    const robots = fs.readFileSync(path.resolve(process.cwd(), 'dist', 'robots.txt'), 'utf8');
    expect(robots).toBe(publicRobots);
    expect(robots).toMatch(/^Sitemap:\s*https:\/\/zoojdarman\.ir\/sitemap\.xml\s*$/im);
    expect(robots).not.toMatch(/^Disallow:[ \t]*\/[ \t]*(?:#.*)?$/im);
    expect(fs.readFileSync(path.resolve(process.cwd(), 'dist', 'sitemap.xml'), 'utf8'))
      .toBe(fs.readFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), 'utf8'));
  });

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

  it('includes matching canonicals and indexable HTML for every sitemap URL', () => {
    const sitemap = fs.readFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), 'utf8');
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      const pathname = new URL(url).pathname;
      const file = path.join(process.cwd(), 'dist', pathname.replace(/^\//, ''), 'index.html');
      const html = fs.readFileSync(file, 'utf8');
      expect(html, url).toContain(`rel="canonical" href="${url}"`);
      expect(html, url).toMatch(/<h1[\s>]/);
      expect(html, url).not.toMatch(/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i);
      if (pathname.startsWith('/articles/')) {
        const slug = pathname.slice('/articles/'.length);
        const related = getRelatedArticleMeta(slug);
        expect(related.length, url).toBeGreaterThan(0);
        const relatedSection = html.match(/<section aria-label="مقالات مرتبط پیشنهادی">[\s\S]*?<\/section>/)?.[0];
        expect(relatedSection, url).toBeDefined();
        for (const article of related) {
          expect(relatedSection, url).toContain(`href="/articles/${article.slug}"`);
          expect(urls, url).toContain(`https://zoojdarman.ir/articles/${article.slug}`);
        }
      }
    }
  }, 30000);
});
