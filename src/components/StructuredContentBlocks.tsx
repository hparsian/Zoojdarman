import React, { useState, useId } from 'react';
import { Lightbulb, BookOpen, Table2, ChevronDown } from 'lucide-react';
import type { ContentTable, FaqItem } from '../types';

interface SeoTakeawaysCardProps {
  title: string;
  items?: string[];
}

export const SeoTakeawaysCard: React.FC<SeoTakeawaysCardProps> = ({ title, items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="bg-surface-sage border border-line-sage rounded-2xl p-6 sm:p-8 mb-8">
      <h2 className="text-base sm:text-lg font-bold text-forest mb-3 flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-sage-ink shrink-0" />
        <span>{title}</span>
      </h2>
      <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-ink leading-relaxed list-disc list-inside">
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

interface StructuredTablesSectionProps {
  tables?: ContentTable[];
}

export const StructuredTablesSection: React.FC<StructuredTablesSectionProps> = ({ tables }) => {
  if (!tables || tables.length === 0) return null;

  return (
    <div className="mt-10 pt-8 border-t border-line space-y-10">
      {tables.map((table, tIdx) => (
        <section key={table.id || `structured-table-${tIdx}`}>
          <h2
            id={table.id || `clinical-table-${tIdx + 1}`}
            className="flex items-center gap-2 text-ink"
          >
            <Table2 className="w-5 h-5 text-sage-ink shrink-0 inline-block" />
            <span>{table.title}</span>
          </h2>
          {table.subtitle && (
            <p className="text-sm text-ink-soft leading-relaxed mb-4">{table.subtitle}</p>
          )}
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  {table.headers.map((header, hIdx) => (
                    <th key={hIdx} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className={cIdx === 0 ? 'font-bold text-ink' : ''}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
};

interface InteractiveFaqSectionProps {
  faqs?: FaqItem[];
  title?: string;
}

export const InteractiveFaqSection: React.FC<InteractiveFaqSectionProps> = ({
  faqs,
  title = 'سوالات متداول مراجعان',
}) => {
  const [collapsedIndices, setCollapsedIndices] = useState<Record<number, boolean>>({});
  const baseId = useId();

  if (!faqs || faqs.length === 0) return null;

  const toggleIndex = (idx: number) => {
    setCollapsedIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      aria-label={title}
      className="bg-surface rounded-2xl p-6 sm:p-9 border border-line mb-10"
    >
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap pb-4 border-b border-line">
        <h2
          id="faq-section"
          className="text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2 m-0"
        >
          <BookOpen className="w-5 h-5 text-forest shrink-0" />
          <span>{title}</span>
        </h2>
        <span className="text-xs font-medium text-muted">
          {faqs.length} پرسش تخصصی
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {faqs.map((faq, idx) => {
          const isCollapsed = Boolean(collapsedIndices[idx]);
          const btnId = `${baseId}-q-${idx}`;
          const panelId = `${baseId}-a-${idx}`;
          return (
            <div
              key={idx}
              className="bg-canvas rounded-xl border border-line overflow-hidden transition-colors duration-[var(--dur-fast)] hover:border-line-strong"
            >
              <button
                id={btnId}
                type="button"
                onClick={() => toggleIndex(idx)}
                aria-expanded={!isCollapsed}
                aria-controls={panelId}
                className="w-full min-h-14 text-right p-5 flex items-center justify-between gap-3 cursor-pointer"
              >
                <h3 className="text-sm sm:text-base font-bold text-ink m-0 leading-snug">
                  {faq.q}
                </h3>
                <ChevronDown
                  className={`w-4 h-4 text-forest shrink-0 transition-transform duration-200 ${
                    isCollapsed ? '' : 'rotate-180'
                  }`}
                />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                inert={isCollapsed}
                className={`zd-collapse ${isCollapsed ? '' : 'is-open'}`}
              >
                <div className="zd-collapse-inner">
                  <p className="px-5 pb-5 pt-0 text-sm text-ink-soft leading-[1.9] m-0">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
