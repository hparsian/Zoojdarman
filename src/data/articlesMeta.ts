import { articles } from './articles';

export interface ArticleMeta {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  readTime: string;
  updatedAt: string;
  takeaways: string[];
  targetKeywords?: string[];
  wordCount: number;
}

/** شمارش تقریبی واژه‌های متن مقاله پس از حذف تگ‌های HTML */
function countWords(html: string): number {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[a-zA-Z#0-9]+;/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

/**
 * تمام فیلدهای سئو از articles.json مشتق می‌شوند تا داده مقالات
 * تنها یک منبع حقیقت داشته باشد.
 */
export const articlesMeta: ArticleMeta[] = articles.map((article) => ({
  slug: article.slug,
  title: article.title,
  h1: article.h1,
  description: article.description,
  category: article.category,
  readTime: article.readTime,
  updatedAt: article.updatedAt,
  takeaways: article.takeaways,
  targetKeywords: article.targetKeywords,
  wordCount: countWords(article.bodyHtml ?? ''),
}));

export const getArticleMetaBySlug = (slug: string): ArticleMeta | undefined =>
  articlesMeta.find((a) => a.slug === slug);
