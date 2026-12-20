import { describe, expect, it } from 'vitest';
import { articlesMeta } from './articlesMeta';
import { getRelatedArticleMeta } from './relatedArticles';

describe('editorial internal links', () => {
  it('links each current article to known, distinct, non-self articles', () => {
    const known = new Set(articlesMeta.map((article) => article.slug));
    for (const article of articlesMeta) {
      const related = getRelatedArticleMeta(article.slug).map((item) => item.slug);
      expect(related.length, article.slug).toBeGreaterThan(0);
      expect(related.length, article.slug).toBeLessThanOrEqual(3);
      expect(new Set(related).size, article.slug).toBe(related.length);
      expect(related, article.slug).not.toContain(article.slug);
      expect(related.every((slug) => known.has(slug)), article.slug).toBe(true);
    }
  });

  it('uses topic-specific recommendations instead of unrelated first articles', () => {
    const anger = getRelatedArticleMeta('anger-management-in-marriage').map((item) => item.slug);
    expect(anger).toContain('managing-spouse-anger-arguments');
    expect(anger).toContain('safe-communication-in-relationships');
    expect(anger).not.toContain('marital-infidelity-causes-signs-recovery');
  });

  it('keeps relationship-safety articles within their topic', () => {
    expect(getRelatedArticleMeta('gaslighting-in-relationships').map((item) => item.slug))
      .toContain('how-to-leave-toxic-relationship');
  });

  it('offers useful general guides on regional articles rather than different cities', () => {
    expect(getRelatedArticleMeta('couples-therapy-shiraz').map((item) => item.slug))
      .toEqual(['online-couples-therapist', 'what-is-couples-therapy', 'how-many-sessions-couples-therapy']);
    expect(getRelatedArticleMeta('not-an-article')).toEqual([]);
  });
});
