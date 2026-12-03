import articlesIndexJson from './articlesIndex.json';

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

/**
 * فهرست متای مقالات (بدون bodyHtml) از `articlesIndex.json`؛
 * با `node scripts/build-articles-index.mjs` از فایل‌های تک‌مقاله‌ای ساخته می‌شود.
 */
export const articlesMeta: ArticleMeta[] = articlesIndexJson as ArticleMeta[];

export const getArticleMetaBySlug = (slug: string): ArticleMeta | undefined =>
  articlesMeta.find((a) => a.slug === slug);
