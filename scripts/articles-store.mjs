/**
 * دسترسی مشترک به داده مقالات در ساختار تک‌فایلی
 *
 * هر مقاله در `src/data/articles/<slug>.json` است و فهرست متاها در
 * `src/data/articlesIndex.json`. اسکریپت‌های محتوا از این ماژول استفاده می‌کنند
 * و در پایان `rebuildIndex()` را صدا می‌زنند.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const ARTICLES_DIR = path.join(root, 'src', 'data', 'articles');
export const INDEX_FILE = path.join(root, 'src', 'data', 'articlesIndex.json');

const countWords = (html = '') =>
  String(html)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[a-zA-Z#0-9]+;/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

const toMeta = (article) => ({
  slug: article.slug,
  title: article.title,
  h1: article.h1,
  description: article.description,
  category: article.category,
  readTime: article.readTime,
  updatedAt: article.updatedAt,
  takeaways: article.takeaways,
  targetKeywords: article.targetKeywords,
  wordCount: countWords(article.bodyHtml),
});

export function readArticle(slug) {
  const file = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return undefined;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function writeArticle(article) {
  if (!article?.slug) throw new Error('مقاله باید slug داشته باشد');
  fs.mkdirSync(ARTICLES_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(ARTICLES_DIR, `${article.slug}.json`),
    `${JSON.stringify(article, null, 2)}\n`,
    'utf8'
  );
}

export function listArticles() {
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), 'utf8')));
}

/** ایندکس متاها را از روی فایل‌های تک‌مقاله‌ای می‌سازد و ترتیب قبلی را حفظ می‌کند. */
export function rebuildIndex() {
  const existingIndex = fs.existsSync(INDEX_FILE)
    ? JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'))
    : [];
  const previousOrder = new Map(existingIndex.map((a, i) => [a.slug, i]));

  const articles = listArticles().sort((a, b) => {
    const ai = previousOrder.has(a.slug) ? previousOrder.get(a.slug) : Infinity;
    const bi = previousOrder.has(b.slug) ? previousOrder.get(b.slug) : Infinity;
    return ai - bi;
  });

  fs.writeFileSync(INDEX_FILE, `${JSON.stringify(articles.map(toMeta), null, 2)}\n`, 'utf8');
  return articles.length;
}
