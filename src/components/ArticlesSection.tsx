import React, { useState, useMemo } from 'react';
import { articlesMeta } from '../data/articlesMeta';
import { Search, ArrowLeft } from 'lucide-react';
import { toFaDigits } from '../utils/faDigits';

interface ArticlesSectionProps {
  onSelectArticle: (slug: string) => void;
  onNavigateArticles?: () => void;
  limit?: number;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({
  onSelectArticle,
  onNavigateArticles,
  limit = 6,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('همه');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(articlesMeta.map((a) => a.category)));
    return ['همه', ...cats.slice(0, 5)];
  }, []);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articlesMeta.filter((article) => {
      const matchCat = selectedCategory === 'همه' || article.category === selectedCategory;
      const matchQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.h1.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const featuredArticle = !searchQuery && selectedCategory === 'همه' ? filteredArticles[0] : null;
  const gridArticles = featuredArticle
    ? filteredArticles.slice(1, limit)
    : filteredArticles.slice(0, limit);

  return (
    <section id="articles" className="section-y bg-surface border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">
              دانشنامه علمی روابط و زوج‌درمانی
            </p>
            <h2 className="text-[length:var(--fs-2xl)] font-extrabold text-ink leading-snug mb-3">
              مقالات و راهنماهای تخصصی رابطه
            </h2>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              مطالب تخصصی برای درک ریشه‌های تعارض، ترمیم اعتماد پس از خیانت و شناخت سبک‌های دلبستگی.
            </p>
          </div>

          {onNavigateArticles && (
            <button
              type="button"
              onClick={onNavigateArticles}
              className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-forest hover:text-forest-hover underline decoration-forest/30 underline-offset-8 hover:decoration-forest self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>آرشیو کامل ({toFaDigits(articlesMeta.length)} مقاله)</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-forest text-surface border-forest'
                      : 'bg-canvas text-ink border-line hover:border-sage'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در موضوعات مقالات..."
              aria-label="جستجو در مقالات"
              className="w-full pr-10 pl-4 py-2.5 rounded-lg bg-canvas border border-line focus:border-forest focus:outline-none text-xs sm:text-sm text-ink placeholder:text-muted"
            />
          </div>
        </div>

        {/* Featured Editorial Lead Story */}
        {featuredArticle && (
          <a
            href={`/articles/${featuredArticle.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectArticle(featuredArticle.slug);
            }}
            className="group block bg-canvas border border-line-strong hover:border-forest rounded-2xl p-6 sm:p-9 mb-8 transition-colors"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sage-ink mb-3">
              <span>مقاله مرجع</span>
              <span>·</span>
              <span>{featuredArticle.category}</span>
              <span>·</span>
              <span>زمان مطالعه: {featuredArticle.readTime}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-ink group-hover:text-forest transition-colors leading-snug mb-3 max-w-3xl">
              {featuredArticle.h1 || featuredArticle.title}
            </h3>

            <p className="text-sm sm:text-base text-ink-soft leading-relaxed max-w-3xl mb-5">
              {featuredArticle.description}
            </p>

            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-forest">
              <span>مطالعه راهنمای کامل</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </span>
          </a>
        )}

        {/* Curated Article Grid */}
        {gridArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridArticles.map((article) => (
              <a
                key={article.slug}
                href={`/articles/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectArticle(article.slug);
                }}
                className="group bg-surface border border-line hover:border-sage rounded-xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-muted mb-3">
                    <span>{article.category}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-ink group-hover:text-forest transition-colors leading-snug mb-2.5">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-soft leading-relaxed mb-5 line-clamp-3">
                    {article.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-semibold text-forest">
                  <span>خواندن مقاله</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="bg-canvas border border-line rounded-xl p-8 text-center text-sm text-ink-soft">
            مقاله‌ای با این عبارت پیدا نشد. لطفاً عبارت دیگری را جستجو کنید.
          </div>
        )}
      </div>
    </section>
  );
};
