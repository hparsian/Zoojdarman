/**
 * ساخت داده مقالات برای بارگذاری تک‌مقاله‌ای
 *
 * هر مقاله در فایل مستقل `src/data/articles/<slug>.json` نگهداری می‌شود تا
 * صفحه هر مقاله فقط محتوای همان مقاله را دانلود کند. فهرست سبک متاها در
 * `src/data/articlesIndex.json` قرار می‌گیرد و در لیست‌ها، سئو و صفحات مرتبط
 * استفاده می‌شود (بدون bodyHtml).
 *
 * اجرا:
 *   node scripts/build-articles-index.mjs
 *
 * اگر `src/data/articles.json` وجود داشته باشد، ابتدا به فایل‌های تک‌مقاله‌ای
 * شکسته می‌شود؛ در غیر این صورت فقط ایندکس از روی پوشه بازسازی می‌شود
 * (ترتیب قبلی ایندکس حفظ می‌شود و مقاله‌های جدید به انتها اضافه می‌شوند).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'src', 'data');
const articlesDir = path.join(dataDir, 'articles');
const sourceFile = path.join(dataDir, 'articles.json');
const indexPath = path.join(dataDir, 'articlesIndex.json');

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

const existingIndex = fs.existsSync(indexPath)
  ? JSON.parse(fs.readFileSync(indexPath, 'utf8'))
  : [];
const previousOrder = new Map(existingIndex.map((a, i) => [a.slug, i]));

let articles;
if (fs.existsSync(sourceFile)) {
  articles = JSON.parse(fs.readFileSync(sourceFile, 'utf8'));
} else {
  articles = fs
    .readdirSync(articlesDir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(articlesDir, f), 'utf8')));
}

articles.sort((a, b) => {
  const ai = previousOrder.has(a.slug) ? previousOrder.get(a.slug) : Infinity;
  const bi = previousOrder.has(b.slug) ? previousOrder.get(b.slug) : Infinity;
  return ai - bi;
});

fs.mkdirSync(articlesDir, { recursive: true });
for (const article of articles) {
  fs.writeFileSync(
    path.join(articlesDir, `${article.slug}.json`),
    `${JSON.stringify(article, null, 2)}\n`,
    'utf8'
  );
}
fs.writeFileSync(
  indexPath,
  `${JSON.stringify(articles.map(toMeta), null, 2)}\n`,
  'utf8'
);

console.log(
  `[articles] ${articles.length} مقاله در ${path.relative(root, articlesDir)} و ایندکس متا ساخته شد`
);
