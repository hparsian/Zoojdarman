import React, { useState, useEffect } from 'react';
import {
  Compass,
  ChevronDown,
  ChevronUp,
  Link2,
  ShieldCheck,
  Scale,
  BrainCircuit,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';
import { toFaDigits } from '../utils/faDigits';

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

interface TableOfContentsProps {
  contentRef: React.RefObject<HTMLDivElement | null>;
  articleTrigger?: unknown;
  className?: string;
  onNavigateInternal?: (path: string) => void;
  defaultOpenOnMobile?: boolean;
  headingTitle?: string;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  contentRef,
  articleTrigger,
  className = '',
  onNavigateInternal,
  defaultOpenOnMobile = false,
  headingTitle = 'فهرست مطالب مقاله',
}) => {
  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [progressPercent, setProgressPercent] = useState<number>(0);

  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    setIsOpen(isMobile ? defaultOpenOnMobile : true);
  }, [defaultOpenOnMobile]);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const headingElements = container.querySelectorAll<HTMLHeadingElement>('h2, h3');
    const items: TocHeading[] = [];

    headingElements.forEach((el, index) => {
      let id = el.id;
      if (!id) {
        const rawText = el.textContent?.trim() || `section-${index + 1}`;
        const slug = rawText
          .replace(/[^\u0600-\u06FFa-zA-Z0-9\s-]/g, '')
          .trim()
          .replace(/\s+/g, '-');
        id = `heading-${slug || 'sec'}-${index + 1}`;
        el.id = id;
      }

      const level = el.tagName.toLowerCase() === 'h2' ? 2 : 3;
      items.push({
        id,
        text: el.textContent?.trim() || '',
        level,
      });
    });

    setHeadings(items);
  }, [contentRef, articleTrigger]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
        setProgressPercent(pct);
      }

      if (headings.length === 0) return;
      const scrollThreshold = window.scrollY + 130;

      for (let i = headings.length - 1; i >= 0; i--) {
        const el = document.getElementById(headings[i].id);
        if (el && el.offsetTop <= scrollThreshold) {
          setActiveId(headings[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  const handleScrollTo = (id: string) => {
    const targetEl = document.getElementById(id);
    if (targetEl) {
      const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - 85;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
      setActiveId(id);
    }
  };

  const vitalInternalLinks = [
    { label: 'مشاوره خیانت زناشویی', path: '/services/infidelity-counseling', icon: ShieldCheck },
    { label: 'مشاوره طلاق آگاهانه', path: '/services/divorce-counseling', icon: Scale },
    { label: 'خودسنجی‌های آنلاین رابطه', path: '/tools', icon: BrainCircuit },
    { label: 'تعرفه و هزینه جلسات', path: '/fees', icon: Sparkles },
    { label: 'رزرو وقت مشاوره', path: '/contact', icon: HeartHandshake },
  ];

  const handleLinkClick = (path: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateInternal) {
      onNavigateInternal(path);
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  if (headings.length === 0) {
    return null;
  }

  return (
    <div
      className={`bg-surface border border-line rounded-2xl p-4 sm:p-5 overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5 border-b border-line">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-surface-sage flex items-center justify-center text-forest shrink-0">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-ink m-0 leading-tight">
              {headingTitle}
            </h3>
            <span className="text-xs text-muted block mt-0.5">
              {toFaDigits(headings.length)} سرفصل
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'بستن فهرست' : 'نمایش فهرست'}
          className="inline-flex items-center gap-1 text-xs font-semibold text-forest bg-canvas hover:bg-surface-warm border border-line px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors"
        >
          <span className="text-xs">{isOpen ? 'بستن' : 'نمایش'}</span>
          {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Reading progress bar */}
      <div className="w-full bg-surface-warm h-1.5 rounded-full mt-3 overflow-hidden">
        <div
          className="bg-forest h-full rounded-full origin-right transition-transform duration-150"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-muted mt-1 mb-2">
        <span>پیشرفت مطالعه</span>
        <span className="font-semibold text-forest tabular-nums">{toFaDigits(progressPercent)}٪</span>
      </div>

      {isOpen && (
        <div className="mt-3">
          <nav
            aria-label="سرفصل‌های مقاله"
            className="max-h-[300px] lg:max-h-[min(420px,calc(100vh-16rem))] overflow-y-auto overscroll-contain pl-1.5 pr-0.5 pb-2 space-y-1 text-right [mask-image:linear-gradient(to_bottom,#000_calc(100%-1.5rem),transparent)]"
          >
            {headings.map((item, idx) => {
              const isActive = activeId === item.id;
              const isH3 = item.level === 3;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleScrollTo(item.id)}
                  title={item.text}
                  className={`w-full text-right transition-colors flex items-start gap-2 py-1.5 px-2.5 rounded-lg cursor-pointer ${
                    isH3
                      ? 'mr-3 text-xs text-ink-soft'
                      : 'text-xs font-semibold text-ink'
                  } ${
                    isActive
                      ? 'bg-surface-sage text-forest font-bold'
                      : 'hover:bg-canvas hover:text-forest'
                  }`}
                >
                  <span
                    className={`shrink-0 mt-1.5 ${
                      isH3
                        ? 'w-1 h-1 rounded-full bg-line-strong'
                        : 'w-1.5 h-1.5 rounded-full bg-sage'
                    }`}
                  />
                  <span className="leading-relaxed line-clamp-1 break-words">{item.text}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-3.5 border-t border-line">
            <div className="flex items-center gap-1.5 mb-2.5">
              <Link2 className="w-3.5 h-3.5 text-sage-ink" />
              <span className="text-xs font-bold text-ink">
                مسیرهای مرتبط
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              {vitalInternalLinks.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <a
                    key={idx}
                    href={link.path}
                    onClick={(e) => handleLinkClick(link.path, e)}
                    className="flex items-center gap-2 text-xs font-medium text-forest bg-canvas hover:bg-surface-sage border border-line px-3 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 text-sage-ink shrink-0" />
                    <span className="truncate">{link.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
