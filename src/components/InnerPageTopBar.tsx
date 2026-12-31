import React from 'react';
import { ArrowRight, Calendar, Compass } from 'lucide-react';
import { BrandMark, ZoojdarmanWordmark } from './BrandMark';
import { CLINIC_PROFILE } from '../data/clinicProfile';

interface InnerPageTopBarProps {
  onBack: () => void;
  backLabel?: string;
  onNavigateContact?: () => void;
  onNavigateTools?: () => void;
  maxWidthClass?: string;
}

export const InnerPageTopBar: React.FC<InnerPageTopBarProps> = ({
  onBack,
  backLabel = 'بازگشت',
  onNavigateContact,
  onNavigateTools,
  maxWidthClass = 'max-w-5xl',
}) => {
  return (
    <>
      <div className="sticky top-0 z-[var(--z-header)] bg-forest-deep text-on-dark border-b border-on-dark/10">
        <nav
          aria-label="ناوبری بالای صفحه"
          className={`${maxWidthClass} mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-4`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 sm:gap-2 min-h-11 px-1 text-sm font-semibold text-on-dark-muted hover:text-on-dark transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">{backLabel}</span>
            </button>
          </div>

          <a
            href="/"
            aria-label="صفحه اصلی Zoojdarman — مهناز خوینی، کد نظام روان‌شناسی ۱۴۱۴۰۸۳"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            className="flex items-center gap-2 hover:opacity-85 transition-opacity whitespace-nowrap"
          >
            <BrandMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <div className="flex flex-col items-start text-right">
              <ZoojdarmanWordmark variant="dark" className="text-xs sm:text-sm" />
              <span className="hidden md:block text-xs font-medium text-on-dark-muted leading-tight mt-0.5 tabular-nums">
                مهناز خوینی · نظام روان‌شناسی ۱۴۱۴۰۸۳
              </span>
            </div>
          </a>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {onNavigateTools && (
              <button
                type="button"
                onClick={onNavigateTools}
                className="hidden md:inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-full text-sm font-semibold text-on-dark-muted hover:text-on-dark hover:bg-forest transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>خودسنجی رابطه</span>
              </button>
            )}
            <a
              href={CLINIC_PROFILE.bookingUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 min-h-11 px-4 sm:px-5 rounded-full bg-clay hover:bg-clay-hover text-forest-deep text-sm font-extrabold transition-colors whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>رزرو نوبت</span>
              <span className="sr-only">(در سایت پیوند امن)</span>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};
