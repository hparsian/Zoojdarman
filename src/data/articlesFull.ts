import type { Article } from '../types';
import articlesIndex from './articlesIndex.json';

/**
 * نسخه کامل داده مقالات برای بیلد و پرندرندر (فقط سمت Node استفاده می‌شود).
 * در باندل مرورگر قرار نمی‌گیرد؛ کامپوننت‌ها باید از `loadArticle` استفاده کنند.
 */
const order = new Map(articlesIndex.map((a, index) => [a.slug, index]));

const modules = import.meta.glob<{ default: Article }>('./articles/*.json', { eager: true });

export const articles: Article[] = Object.values(modules)
  .map((module) => module.default)
  .sort((a, b) => (order.get(a.slug) ?? 0) - (order.get(b.slug) ?? 0));

export function getArticleBySlug(slug: string): Article | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, '');
  return articles.find((a) => a.slug === normalized);
}

export function getRelatedArticles(currentSlug: string, count = 3): Article[] {
  const normalized = currentSlug.replace(/^\/+|\/+$/g, '');
  const current = getArticleBySlug(normalized);
  if (!current) return articles.slice(0, count);
  return articles
    .filter((a) => a.slug !== normalized)
    .sort((a, b) => (a.category === current.category ? -1 : 1))
    .slice(0, count);
}
