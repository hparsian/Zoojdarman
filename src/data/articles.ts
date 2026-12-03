import type { Article } from '../types';

/**
 * بارگذاری تنبل مقاله: هر مقاله فایل JSON مستقل خودش را دارد
 * (`src/data/articles/<slug>.json`) و فقط هنگام باز شدن همان صفحه
 * دانلود می‌شود. فهرست متاها در `articlesIndex` می‌ماند.
 */
const articleLoaders = import.meta.glob<{ default: Article }>('./articles/*.json');

export const getArticleLoader = (slug: string) => {
  const normalized = slug.replace(/^\/+|\/+$/g, '');
  return articleLoaders[`./articles/${normalized}.json`];
};

export async function loadArticle(slug: string): Promise<Article | undefined> {
  const loader = getArticleLoader(slug);
  if (!loader) return undefined;
  const module = await loader();
  return module.default;
}
