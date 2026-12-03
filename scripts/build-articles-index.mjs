/**
 * بازسازی ایندکس متای مقالات (`src/data/articlesIndex.json`) از فایل‌های
 * تک‌مقاله‌ای `src/data/articles/*.json`.
 *
 * اجرا: npm run articles:index
 */
import { rebuildIndex } from './articles-store.mjs';

const count = rebuildIndex();
console.log(`[articles] ایندکس متای ${count} مقاله بازسازی شد`);
