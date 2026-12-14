/**
 * Neutral comparison of two partners' answers to the same assessment.
 *
 * Design goals (from the Zoojdarman safety requirements):
 *  - No score that implies one partner is "right" or "wrong".
 *  - No blame language; differences are framed as "areas to talk about".
 *  - Output is educational and non-clinical.
 *
 * Inspired by `berkinyilmaz/LoveSync` (dual-person mode) and `gnlaera/CDM`
 * (browser-only, two-partner self-exploration), adapted to Persian/RTL.
 */

export interface CoupleQuestion {
  id: string | number;
  text: string;
  category: string;
  options: Array<{ value: number; label: string }>;
}

export interface ComparisonItem {
  questionId: string | number;
  questionText: string;
  category: string;
  answerA: number;
  answerB: number;
  labelA: string;
  labelB: string;
  difference: number;
  alignment: 'same' | 'close' | 'different';
}

export interface CategoryComparison {
  category: string;
  label: string;
  score: number; // 0-100 alignment within this category
  items: number;
}

export interface CoupleComparisonReport {
  totalItems: number;
  answeredItems: number;
  alignmentScore: number; // 0-100, higher = more aligned (neutral measure of distance)
  items: ComparisonItem[];
  alignments: ComparisonItem[];
  differences: ComparisonItem[];
  categoryScores: CategoryComparison[];
  neutralSummary: string;
}

const CLOSE_THRESHOLD = 1;

function optionLabel(q: CoupleQuestion, value: number): string {
  return q.options.find((o) => o.value === value)?.label ?? String(value);
}

export function compareCoupleAnswers(
  questions: CoupleQuestion[],
  answersA: Record<string | number, number>,
  answersB: Record<string | number, number>,
): CoupleComparisonReport {
  const items: ComparisonItem[] = [];
  let totalDifference = 0;
  let maxDifference = 0;
  const categoryData: Record<string, { diff: number; max: number; count: number }> = {};

  for (const q of questions) {
    const a = answersA[q.id];
    const b = answersB[q.id];
    if (a === undefined || b === undefined) continue;
    const diff = Math.abs(a - b);
    const vals = q.options.map((o) => o.value);
    const maxDiff = vals.length > 1 ? Math.max(...vals) - Math.min(...vals) : 1;
    // use a stable per-question max difference of 3 for 4-point scales, but fall back to actual range
    const perQuestionMax = Math.max(1, maxDiff);
    totalDifference += diff;
    maxDifference += perQuestionMax;

    const alignment: ComparisonItem['alignment'] =
      diff === 0 ? 'same' : diff <= CLOSE_THRESHOLD ? 'close' : 'different';

    const item: ComparisonItem = {
      questionId: q.id,
      questionText: q.text,
      category: q.category,
      answerA: a,
      answerB: b,
      labelA: optionLabel(q, a),
      labelB: optionLabel(q, b),
      difference: diff,
      alignment,
    };
    items.push(item);

    if (!categoryData[q.category]) categoryData[q.category] = { diff: 0, max: 0, count: 0 };
    categoryData[q.category].diff += diff;
    categoryData[q.category].max += perQuestionMax;
    categoryData[q.category].count += 1;
  }

  const answeredItems = items.length;
  const totalItems = questions.length;
  const alignmentScore =
    maxDifference > 0 ? Math.round((1 - totalDifference / maxDifference) * 100) : 100;

  const alignments = items.filter((i) => i.alignment === 'same' || i.alignment === 'close');
  const differences = items.filter((i) => i.alignment === 'different');

  const categoryScores: CategoryComparison[] = Object.entries(categoryData).map(([cat, d]) => ({
    category: cat,
    label: cat,
    score: d.max > 0 ? Math.round((1 - d.diff / d.max) * 100) : 100,
    items: d.count,
  }));

  const neutralSummary =
    answeredItems === 0
      ? 'هنوز پاسخی برای مقایسه ثبت نشده است.'
      : `در ${alignments.length} از ${answeredItems} پرسش، پاسخ‌های دو شریک هم‌راستا یا نزدیک بوده‌اند. ` +
        `${differences.length} پرسش نیازمند گفت‌وگوی بیشتر است. ` +
        'این نتیجه یک تصویر آموزشی از فاصله دیدگاه‌هاست، نه قضاوت درباره هیچ‌یک از شرکا.';

  return {
    totalItems,
    answeredItems,
    alignmentScore,
    items,
    alignments,
    differences,
    categoryScores,
    neutralSummary,
  };
}

export function getEducationalInsights(report: CoupleComparisonReport): string[] {
  const insights: string[] = [];
  if (report.answeredItems === 0) return insights;

  if (report.differences.length === 0) {
    insights.push('پاسخ‌های دو شریک در همه پرسش‌های ثبت‌شده نزدیک بوده است؛ می‌توانید روی غنی‌سازی و حفظ این هم‌راستایی تمرکز کنید.');
  } else {
    insights.push(
      `${report.differences.length} حوزه تفاوت دیدگاه شناسایی شد. تفاوت لزوماً مشکل نیست؛ می‌تواند نقطه شروع گفت‌وگوی کنجکاوانه باشد.`,
    );
  }

  const lowCategories = report.categoryScores.filter((c) => c.score < 60);
  for (const c of lowCategories) {
    insights.push(`در حوزه «${c.label}» فاصله دیدگاه بیشتر است؛ گفت‌وگوی اختصاصی در این حوزه مفید خواهد بود.`);
  }

  insights.push('برای گفت‌وگو از فرمول «من احساس می‌کنم… وقتی…» استفاده کنید و از «تو همیشه…» پرهیز کنید.');
  insights.push('قبل از پاسخ دادن، دیدگاه شریک را با عبارت «پس تو منظورت این است که…» بازتاب دهید.');
  return insights;
}

export function encodeAnswers(slug: string, answers: Record<string | number, number>): string {
  try {
    const payload = JSON.stringify({ slug, answers, ts: new Date().toISOString() });
    return btoa(unescape(encodeURIComponent(payload)));
  } catch {
    return '';
  }
}

export function decodeAnswers(code: string): { slug: string; answers: Record<string | number, number> } | null {
  try {
    const payload = decodeURIComponent(escape(atob(code.trim())));
    const parsed = JSON.parse(payload);
    if (!parsed || typeof parsed !== 'object' || !parsed.answers) return null;
    return { slug: String(parsed.slug ?? ''), answers: parsed.answers as Record<string | number, number> };
  } catch {
    return null;
  }
}
