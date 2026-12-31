import React from 'react';
import { Calendar, Phone, MessageSquare, FileText } from 'lucide-react';
import { CLINIC_PROFILE } from '../data/clinicProfile';

/**
 * Single source for every booking call-to-action.
 * Booking & payment happen on the parent clinic site (peyvandamn.ir/checkout);
 * zoojdarman.ir is its educational subsidiary, so the note says so plainly.
 * Channels come only from clinicProfile.ts: checkout, reception phone, WhatsApp, form.
 */
interface BookingActionsProps {
  /** light = on light surfaces, dark = on forest sections */
  tone?: 'light' | 'dark';
  /** Show the in-site request form as a quiet text link. */
  onNavigateContact?: () => void;
  /** Hide the WhatsApp button (e.g. very tight spaces). */
  hideWhatsapp?: boolean;
  /** Show the "booking happens on peyvandamn.ir" note. */
  showNote?: boolean;
  /** Stretch buttons full-width on mobile. */
  stackOnMobile?: boolean;
  primaryLabel?: string;
  /** lg = hero / booking band scale */
  size?: 'md' | 'lg';
  className?: string;
}

export const BookingActions: React.FC<BookingActionsProps> = ({
  tone = 'light',
  onNavigateContact,
  hideWhatsapp = false,
  showNote = true,
  stackOnMobile = true,
  primaryLabel = 'رزرو نوبت',
  size = 'md',
  className = '',
}) => {
  const dark = tone === 'dark';
  const lg = size === 'lg';
  const base = `inline-flex items-center justify-center gap-2 rounded-full transition-[background-color,border-color,color,transform,box-shadow] duration-[var(--dur-fast)] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 ${
    lg ? 'min-h-14 px-7 text-base' : 'min-h-11 px-5 text-sm'
  }`;
  const primary = dark
    ? `${base} bg-clay text-forest-deep font-extrabold hover:bg-clay-hover shadow-[0_14px_34px_-14px_rgba(223,146,112,0.75)] focus-visible:outline-on-dark`
    : `${base} bg-terracotta text-on-dark font-bold hover:bg-terracotta-ink shadow-[0_12px_28px_-14px_rgba(142,76,54,0.7)] focus-visible:outline-forest`;
  const secondary = dark
    ? `${base} font-semibold border border-on-dark-muted/50 text-on-dark hover:bg-forest hover:border-on-dark focus-visible:outline-on-dark`
    : `${base} font-semibold border border-line-strong bg-surface text-forest hover:border-forest hover:bg-canvas focus-visible:outline-forest`;
  const width = stackOnMobile ? 'w-full sm:w-auto' : '';

  return (
    <div className={className}>
      <div className={`flex ${stackOnMobile ? 'flex-col sm:flex-row' : 'flex-row'} flex-wrap items-stretch sm:items-center ${lg ? 'gap-3' : 'gap-2.5'}`}>
        <a href={CLINIC_PROFILE.bookingUrl} target="_blank" rel="noopener" className={`${primary} ${width}`}>
          <Calendar className={`${lg ? 'w-5 h-5' : 'w-4 h-4'} shrink-0`} aria-hidden="true" />
          <span>{primaryLabel}</span>
          <span className="sr-only">(در سایت پیوند امن، در پنجره جدید)</span>
        </a>
        <a href={`tel:${CLINIC_PROFILE.receptionPhoneTel}`} className={`${secondary} ${width} tabular-nums`}>
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            پذیرش: <span dir="ltr">{CLINIC_PROFILE.receptionPhoneDisplay}</span>
          </span>
        </a>
        {!hideWhatsapp && (
          <a
            href={CLINIC_PROFILE.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            className={`${secondary} ${width}`}
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>واتساپ</span>
          </a>
        )}
        {onNavigateContact && (
          <button
            type="button"
            onClick={onNavigateContact}
            className={`inline-flex items-center justify-center gap-1.5 min-h-11 px-3 text-sm font-semibold underline underline-offset-4 cursor-pointer ${
              dark ? 'text-on-dark-muted hover:text-on-dark' : 'text-sage-ink hover:text-forest'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>فرم درخواست تماس</span>
          </button>
        )}
      </div>
      {showNote && (
        <p className={`mt-3 text-xs leading-relaxed ${dark ? 'text-on-dark-muted' : 'text-muted'}`}>
          رزرو و پرداخت در سایت{' '}
          <a
            href={CLINIC_PROFILE.parentSiteUrl}
            target="_blank"
            rel="noopener"
            className={`underline underline-offset-2 ${dark ? 'text-on-dark' : 'text-forest'}`}
          >
            پیوند امن
          </a>{' '}
          انجام می‌شود؛ {CLINIC_PROFILE.educationalRoleFa} است.
        </p>
      )}
    </div>
  );
};
