import React, { useState, useId } from 'react';
import { mainFaqsList } from '../data/faqsData';
import { ChevronDown, ArrowLeft } from 'lucide-react';

interface FaqSectionProps {
  onNavigateFaq?: () => void;
  limit?: number;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  onNavigateFaq,
  limit = 5,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqsToShow = mainFaqsList.slice(0, limit);
  const baseId = useId();

  return (
    <section id="faq" className="py-16 sm:py-24 bg-canvas border-b border-line">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-sage-ink mb-2">
              پاسخ شفاف به دغدغه‌های متداول
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink leading-snug">
              پرسش‌های متداول پیش از شروع جلسات
            </h2>
          </div>

          {onNavigateFaq && (
            <button
              type="button"
              onClick={onNavigateFaq}
              className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-forest hover:text-forest-hover underline decoration-forest/30 underline-offset-8 hover:decoration-forest self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>مشاهده همه پرسش‌ها</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="space-y-3">
          {faqsToShow.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const btnId = `${baseId}-q-${idx}`;
            const panelId = `${baseId}-a-${idx}`;
            return (
              <div
                key={idx}
                className={`bg-surface border rounded-xl overflow-hidden transition-colors duration-[var(--dur-fast)] ${
                  isOpen ? 'border-line-strong' : 'border-line hover:border-line-strong'
                }`}
              >
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full min-h-14 px-5 sm:px-6 py-4 sm:py-5 text-right flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-ink leading-snug">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-forest shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  inert={!isOpen}
                  className={`zd-collapse ${isOpen ? 'is-open' : ''}`}
                >
                  <div className="zd-collapse-inner">
                    <div className="px-5 sm:px-6 pb-5 pt-3 text-sm text-ink-soft leading-[1.9] border-t border-line/70">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
