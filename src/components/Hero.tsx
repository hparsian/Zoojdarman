import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Compass,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_PROFILE } from '../data/clinicProfile';

interface HeroProps {
  onScrollToAssessment?: () => void;
  onScrollToTools?: () => void;
  onSelectService?: (slug: string) => void;
  onNavigateBestTherapist?: () => void;
  onNavigateContact?: () => void;
}

const CONCERN_PATHS = [
  {
    slug: 'couples-therapy',
    title: 'تعارض و فاصله عاطفی',
    hint: 'وقتی گفت‌وگوها تکراری یا سرد شده',
  },
  {
    slug: 'infidelity-counseling',
    title: 'خیانت و آسیب اعتماد',
    hint: 'مدیریت شوک و تصمیم‌گیری آگاهانه',
  },
  {
    slug: 'premarital-counseling',
    title: 'مشاوره پیش از ازدواج',
    hint: 'شناخت ارزش‌ها و سبک ارتباطی',
  },
  {
    slug: 'divorce-counseling',
    title: 'تردید در طلاق یا ادامه',
    hint: 'رسیدن به وضوح بدون فشار یا قضاوت',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onScrollToTools,
  onSelectService,
  onNavigateBestTherapist,
  onNavigateContact,
}) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative bg-canvas border-b border-line overflow-hidden"
    >
      {/* Architectural calm spatial backdrop behind clinician gallery column on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 left-0 w-[39%] bg-surface-warm/55 border-r border-line/80 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Right Column (7 cols): Empathetic Copy, Primary Action & Direct Pathways */}
          <div className="lg:col-span-7 text-right flex flex-col justify-center">
            <p className="eyebrow sm:text-sm mb-4">
              {CLINIC_PROFILE.educationalRoleFa} · جلسات حضوری در تهران و آنلاین
            </p>

            <h1 className="balance-text text-[length:var(--fs-3xl)] font-extrabold text-ink leading-[1.3] mb-6 max-w-2xl">
              گاهی مشکل، نبودنِ عشق نیست؛
              <span className="block text-forest mt-2">
                ناتوانی در شنیدنِ یکدیگر است.
              </span>
            </h1>

            <p className="text-[length:var(--fs-md)] text-ink-soft leading-[1.9] max-w-xl mb-8">
              اگر میان بحث‌های تکراری، سکوت طولانی یا تردید پس از آسیب اعتماد مانده‌اید،
              اینجا فضایی امن، بی‌طرف و بدون قضاوت برای شنیده‌شدن هر دو نفر است — با هدایت{' '}
              <strong className="font-semibold text-ink">مهناز خوینی</strong>،
              زوج‌درمانگر بالینی و درمانگر رویکرد شناختی-رفتاری (CBT / CBCT).
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mb-4">
              <a
                href={CLINIC_PROFILE.bookingUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2.5 min-h-12 px-7 rounded-lg bg-forest hover:bg-forest-hover text-surface text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>رزرو نوبت</span>
                <span className="sr-only">(در سایت پیوند امن، پنجره جدید)</span>
              </a>
              <a
                href={`tel:${CLINIC_PROFILE.receptionPhoneTel}`}
                className="inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-lg border border-line-strong bg-surface hover:border-forest text-forest text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>پذیرش: <span dir="ltr">{CLINIC_PROFILE.receptionPhoneDisplay}</span></span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo('services')}
                className="btn btn-ghost min-h-12 whitespace-nowrap group"
              >
                <span>آشنایی با خدمات</span>
                <ArrowLeft className="w-4 h-4 shrink-0 transition-transform duration-[var(--dur-fast)] group-hover:-translate-x-0.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onScrollToTools) {
                    onScrollToTools();
                  } else {
                    scrollTo('tools');
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold text-sage-ink hover:text-forest-hover transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>خودسنجی آنلاین رابطه</span>
              </button>
            </div>

            {/* Plain facts next to the CTA: what a session looks like */}
            <p className="text-xs sm:text-sm text-muted leading-relaxed mb-9 tabular-nums">
              جلسه فردی {CLINIC_PROFILE.sessionLengthIndividualFa} · جلسه مشترک {CLINIC_PROFILE.sessionLengthJointFa} · رزرو و پرداخت در سایت پیوند امن
            </p>

            {/* Interactive Concern Pathways (Functional entry points, zero static pills) */}
            <div className="pt-6 border-t border-line">
              <p className="text-xs font-semibold text-ink-soft mb-3">
                مسیر سریع متناسب با دغدغه فعلی شما:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CONCERN_PATHS.map((item) => (
                  <a
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onSelectService) {
                        onSelectService(item.slug);
                      } else {
                        scrollTo('services');
                      }
                    }}
                    className="group flex items-center justify-between gap-3 min-h-14 px-4 py-3 rounded-lg bg-surface border border-line hover:border-forest hover:shadow-[var(--shadow-calm-sm)] text-right transition-[border-color,box-shadow] duration-[var(--dur-fast)] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="block text-xs sm:text-sm font-bold text-ink group-hover:text-forest transition-colors">
                        {item.title}
                      </span>
                      <span className="block text-xs text-muted mt-0.5 truncate">
                        {item.hint}
                      </span>
                    </div>
                    <ArrowLeft className="w-4 h-4 text-sage-ink group-hover:text-forest group-hover:-translate-x-0.5 transition-transform duration-[var(--dur-fast)] shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Left Column (5 cols): Editorial Framed Clinician Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-none flex flex-col">
              {/* Warm architectural sand backing offset */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 rounded-2xl bg-sand/45 -translate-x-2.5 translate-y-2.5 pointer-events-none"
              />

              <div className="relative flex-1 flex flex-col bg-surface border border-line rounded-2xl p-4 sm:p-5">
                <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:flex-1 lg:min-h-[520px] overflow-hidden rounded-xl bg-surface-warm">
                  <img
                    src="/images/mahnaz-khoini-thumb.webp"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/mahnaz-khoini.jpg';
                    }}
                    alt="مهناز خوینی — کارشناس ارشد روان‌شناسی بالینی و زوج‌درمانگر"
                    width={617}
                    height={775}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full lg:absolute lg:inset-0 object-cover object-top"
                  />

                  {/* Measured contrast scrim at bottom edge only */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-forest-deep/85 via-forest-deep/35 to-transparent pointer-events-none"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-right text-surface">
                    <p className="text-base sm:text-lg font-extrabold leading-snug">
                      مهناز خوینی
                    </p>
                    <p className="text-xs sm:text-sm text-line mt-0.5">
                      کارشناس ارشد روان‌شناسی بالینی · زوج‌درمانگر شناختی-رفتاری (CBCT)
                    </p>
                  </div>
                </div>

                {/* Clean hairline credential footer inside gallery frame */}
                <div className="pt-4 mt-1 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-ink-soft">
                    {/* Two-hearts brand connection signature */}
                    <svg
                      viewBox="0 0 54 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-3.5 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M16 29 C16 29 0 18.5 0 8.8 C0 3.5 4 0 8.6 0 C11.8 0 14.4 1.8 16 4.6 C17.6 1.8 20.2 0 23.4 0 C28 0 32 3.5 32 8.8 C32 18.5 16 29 16 29 Z"
                        fill="#2f5c57"
                      />
                      <g transform="translate(22, 0)">
                        <path
                          d="M16 29 C16 29 0 18.5 0 8.8 C0 3.5 4 0 8.6 0 C11.8 0 14.4 1.8 16 4.6 C17.6 1.8 20.2 0 23.4 0 C28 0 32 3.5 32 8.8 C32 18.5 16 29 16 29 Z"
                          fill="#c77b58"
                        />
                      </g>
                    </svg>
                    <span className="font-semibold text-forest tabular-nums">
                      پروانه نظام ۱۴۱۴۰۸۳
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigateBestTherapist) {
                        onNavigateBestTherapist();
                      } else {
                        scrollTo('bio');
                      }
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-sage-ink hover:text-forest-hover transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>سوابق درمانگر</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Unboxed 4-Column Clinical Trust Ledger below Hero Split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-right">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-sage-ink shrink-0 mt-1" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-ink tabular-nums">
                مجوز رسمی نظام روان‌شناسی
              </p>
              <p className="text-xs text-ink-soft mt-1 leading-relaxed tabular-nums">
                شماره پروانه ۱۴۱۴۰۸۳ · مسئول فنی کلینیک پیوند امن
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <BookOpen className="w-4 h-4 text-terracotta shrink-0 mt-1" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-ink">
                رویکرد علمی شناختی-رفتاری (CBCT)
              </p>
              <p className="text-xs text-ink-soft mt-1 leading-relaxed">
                شناسایی خطاهای شناختی، اصلاح الگوهای رفتاری و آموزش گفت‌وگوی سازنده
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-sage-ink shrink-0 mt-1" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-ink">
                محرمانگی حرفه‌ای جلسات
              </p>
              <p className="text-xs text-ink-soft mt-1 leading-relaxed">
                رعایت کامل حریم خصوصی و منشور اخلاقی روان‌شناسی
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-sage-ink shrink-0 mt-1" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-ink">
                حضوری تهران و آنلاین سراسری
              </p>
              <p className="text-xs text-ink-soft mt-1 leading-relaxed">
                تهران، پونک (منطقه ۲) ·{' '}
                <a
                  href="https://maps.app.goo.gl/b9dx9xeA69wJJPzd6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest font-semibold underline underline-offset-4 hover:text-forest-hover"
                >
                  نقشه گوگل
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
