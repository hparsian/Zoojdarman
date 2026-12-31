import React, { useState, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { registerFaqSchema } from '../seo';
import { mainFaqsList, ExtendedFaqItem } from '../data/faqsData';
import { InnerPageTopBar } from './InnerPageTopBar';
import { StandaloneSeoGuide } from './StandaloneSeoGuide';

interface FaqViewProps {
  onBack: () => void;
  onNavigateContact: () => void;
  onNavigateTools: () => void;
}

export const FaqView: React.FC<FaqViewProps> = ({
  onBack,
  onNavigateContact,
  onNavigateTools,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: ExtendedFaqItem[] = mainFaqsList;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return registerFaqSchema(faqs.map((f) => ({ q: f.q, a: f.a })));
  }, [faqs]);

  const categories = [
    { id: 'all', label: 'همه سوالات' },
    { id: 'sessions', label: 'تعداد جلسات و هزینه' },
    { id: 'infidelity', label: 'خیانت و بازسازی اعتماد' },
    { id: 'online', label: 'مشاوره آنلاین' },
    { id: 'divorce', label: 'طلاق و جدایی' },
    { id: 'general', label: 'عمومی و پیش از ازدواج' },
  ];

  const filteredFaqs = faqs.filter((f) => {
    const matchesCat = activeCategory === 'all' || f.category === activeCategory;
    const matchesSearch =
      f.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.a.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-canvas pb-12 sm:pb-16 text-ink">
      <InnerPageTopBar
        onBack={onBack}
        backLabel="صفحه اصلی"
        onNavigateTools={onNavigateTools}
        onNavigateContact={onNavigateContact}
        maxWidthClass="max-w-4xl"
      />

      <div className="container-custom max-w-4xl pt-8 sm:pt-12">
        <nav aria-label="مسیر صفحه" className="breadcrumb mb-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            className="hover:text-forest cursor-pointer"
          >
            صفحه اصلی
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-forest font-semibold">سوالات متداول</span>
        </nav>

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow mb-2">
            پاسخ‌های شفاف به دغدغه‌های مراجعان
          </p>
          <h1 className="text-[length:var(--fs-3xl)] font-extrabold text-ink mb-4">
            پرسش‌های متداول درباره زوج‌درمانی
          </h1>
          <p className="text-xs sm:text-base text-ink-soft leading-relaxed">
            پاسخ به پرتکرارترین پرسش‌ها پیرامون شیوه برگزاری جلسات، طول درمان، خیانت و مشاوره آنلاین توسط مهناز خوینی.
          </p>
        </div>

        {/* Search & Categories */}
        <div className="mb-10 max-w-2xl mx-auto">
          <div className="relative mb-4">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="جستجو در سوالات متداول..."
              aria-label="جستجو در سوالات متداول"
              className="w-full px-5 py-3.5 pr-12 bg-surface border border-line rounded-xl text-xs sm:text-sm font-medium text-ink focus:border-forest focus:outline-none"
            />
            <Search className="w-5 h-5 text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCategory(c.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                  activeCategory === c.id
                    ? 'bg-forest text-surface border-forest'
                    : 'bg-surface text-ink-soft hover:bg-surface-warm border-line'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3 mb-12">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const btnId = `faqv-q-${idx}`;
            const panelId = `faqv-a-${idx}`;
            return (
              <div
                key={idx}
                className={`rounded-xl border overflow-hidden transition-colors duration-[var(--dur-fast)] ${
                  isOpen
                    ? 'bg-surface border-forest'
                    : 'bg-surface border-line hover:border-line-strong'
                }`}
              >
                <button
                  id={btnId}
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full min-h-14 p-5 sm:p-6 text-right flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-ink leading-snug">
                    {faq.q}
                  </span>
                  <div
                    aria-hidden="true"
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-[transform,background-color] duration-[var(--dur-base)] ${
                      isOpen ? 'rotate-180 bg-forest text-surface' : 'bg-canvas text-forest'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <div id={panelId} role="region" aria-labelledby={btnId} inert={!isOpen} className={`zd-collapse ${isOpen ? 'is-open' : ''}`}>
                  <div className="zd-collapse-inner">
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-3 text-sm text-ink-soft leading-[1.9] border-t border-line">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Support Callout */}
        <div className="bg-surface p-6 sm:p-8 rounded-2xl border border-line text-center">
          <h2 className="text-base font-extrabold text-ink mb-2">
            سوال دیگری دارید که در اینجا پاسخ داده نشده؟
          </h2>
          <p className="text-xs text-ink-soft mb-5">
            بخش پذیرش کلینیک پاسخگوی کلیه پرسش‌های شما درباره نوبت‌دهی و شرایط جلسات است.
          </p>
          <button
            type="button"
            onClick={onNavigateContact}
            className="px-6 py-3 bg-forest hover:bg-forest-hover text-surface rounded-lg font-semibold text-xs transition-colors cursor-pointer"
          >
            تماس با بخش پذیرش کلینیک
          </button>
        </div>

        <StandaloneSeoGuide routeKey="faq" skipFaqSchema />
      </div>
    </div>
  );
};
