import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Compass,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_PROFILE } from '../data/clinicProfile';
import { BookingActions } from './BookingActions';

interface HeroProps {
  onScrollToAssessment?: () => void;
  onScrollToTools?: () => void;
  onSelectService?: (slug: string) => void;
  onNavigateBestTherapist?: () => void;
  onNavigateContact?: () => void;
}

const HEART_PATH =
  'M16 29 C16 29 0 18.5 0 8.8 C0 3.5 4 0 8.6 0 C11.8 0 14.4 1.8 16 4.6 C17.6 1.8 20.2 0 23.4 0 C28 0 32 3.5 32 8.8 C32 18.5 16 29 16 29 Z';

/**
 * Bold home hero (2027): dark forest stage, oversized display headline,
 * one striking clay CTA (booking on peyvandamn.ir) + reception phone,
 * and the real therapist portrait in an arched frame.
 */
export const Hero: React.FC<HeroProps> = ({
  onScrollToTools,
  onNavigateBestTherapist,
}) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="top" className="relative">
      {/* ---------- Dark stage ---------- */}
      <div className="relative bg-forest-deep text-on-dark overflow-hidden">
        {/* Decorative two-hearts signature, oversized and faint */}
        <svg
          viewBox="0 0 54 30"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-28 w-[34rem] max-w-none opacity-[0.07] sm:-right-16"
        >
          <path d={HEART_PATH} fill="#8FAE9B" />
          <g transform="translate(22, 0)">
            <path d={HEART_PATH} fill="#DF9270" />
          </g>
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-28 sm:pt-14 sm:pb-32 lg:pt-14 lg:pb-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Copy + booking (7 cols) */}
            <div className="lg:col-span-7 text-right">
              <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-on-dark-muted/25 bg-forest/60 px-4 py-1.5 text-xs sm:text-sm font-semibold text-on-dark-muted mb-7">
                <span className="inline-block w-2 h-2 rounded-full bg-clay shrink-0" aria-hidden="true" />
                <span>{CLINIC_PROFILE.educationalRoleFa}</span>
                <span aria-hidden="true">·</span>
                <span>حضوری در تهران و آنلاین</span>
              </p>

              <h1 className="font-display font-extrabold text-[length:var(--fs-display)] leading-[1.25] text-on-dark mb-6">
                گاهی مشکل، نبودنِ عشق نیست؛
                <span className="block text-clay mt-2">
                  ناتوانی در شنیدنِ یکدیگر است.
                </span>
              </h1>

              <p className="text-[length:var(--fs-md)] text-on-dark-muted leading-[1.95] max-w-xl mb-9">
                اگر میان بحث‌های تکراری، سکوت طولانی یا تردید پس از آسیب اعتماد مانده‌اید،
                اینجا فضایی امن، بی‌طرف و بدون قضاوت برای شنیده‌شدن هر دو نفر است — با هدایت{' '}
                <strong className="font-bold text-on-dark">مهناز خوینی</strong>،
                زوج‌درمانگر بالینی و درمانگر رویکرد شناختی-رفتاری (<span dir="ltr">CBT / CBCT</span>).
              </p>

              <BookingActions
                tone="dark"
                size="lg"
                hideWhatsapp
                primaryLabel="رزرو نوبت مشاوره"
              />

              {/* Plain facts next to the CTA */}
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 max-w-xl text-sm text-on-dark-muted tabular-nums">
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-clay shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="sr-only">مدت جلسه: </span>
                    <span>
                      جلسه فردی {CLINIC_PROFILE.sessionLengthIndividualFa} · مشترک {CLINIC_PROFILE.sessionLengthJointFa}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-clay shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="sr-only">ساعات پذیرش: </span>
                    <span>{CLINIC_PROFILE.hoursSummary}</span>
                  </div>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => {
                  if (onScrollToTools) onScrollToTools();
                  else scrollTo('tools');
                }}
                className="mt-7 inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-on-dark underline decoration-clay/60 underline-offset-8 hover:decoration-clay cursor-pointer"
              >
                <Compass className="w-4 h-4 shrink-0 text-clay" aria-hidden="true" />
                <span>هنوز مطمئن نیستید؟ با خودسنجی آنلاین رابطه شروع کنید</span>
              </button>
            </div>

            {/* Arched portrait (5 cols) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <figure className="relative w-full max-w-[19rem] sm:max-w-sm lg:max-w-md">
                <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-t-[999px] rounded-b-[2rem] bg-clay translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-forest ring-1 ring-on-dark/10">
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
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                </div>

                {/* Credential card overlapping the frame */}
                <figcaption className="relative -mt-16 mx-3 sm:mx-6 rounded-2xl bg-surface text-right p-4 sm:p-5 shadow-[var(--shadow-calm-lg)]">
                  <p className="text-lg font-extrabold text-ink leading-snug">مهناز خوینی</p>
                  <p className="text-sm text-ink-soft mt-0.5 leading-relaxed">
                    {CLINIC_PROFILE.academicDegree} · زوج‌درمانگر شناختی-رفتاری (CBCT)
                  </p>
                  <div className="mt-3 pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="inline-flex items-center gap-1.5 font-bold text-forest tabular-nums">
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      پروانه نظام {CLINIC_PROFILE.licenseNumberFa}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (onNavigateBestTherapist) onNavigateBestTherapist();
                        else scrollTo('bio');
                      }}
                      className="inline-flex items-center gap-1 min-h-11 font-semibold text-terracotta hover:text-terracotta-ink cursor-pointer whitespace-nowrap"
                    >
                      <span>سوابق درمانگر</span>
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Trust ledger card, overlapping the stage ---------- */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[1.75rem] bg-line shadow-[var(--shadow-calm-lg)] text-right">
          <li className="bg-surface p-5 sm:p-6 flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-full bg-surface-sage flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-sage-ink" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink tabular-nums">مجوز رسمی نظام روان‌شناسی</p>
              <p className="text-xs sm:text-sm text-ink-soft mt-1 leading-relaxed tabular-nums">
                شماره پروانه ۱۴۱۴۰۸۳ · مسئول فنی کلینیک پیوند امن
              </p>
            </div>
          </li>
          <li className="bg-surface p-5 sm:p-6 flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-full bg-clay-soft flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-terracotta" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">رویکرد علمی شناختی-رفتاری (CBCT)</p>
              <p className="text-xs sm:text-sm text-ink-soft mt-1 leading-relaxed">
                شناسایی خطاهای شناختی، اصلاح الگوهای رفتاری و آموزش گفت‌وگوی سازنده
              </p>
            </div>
          </li>
          <li className="bg-surface p-5 sm:p-6 flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-full bg-surface-sage flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-sage-ink" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">محرمانگی حرفه‌ای جلسات</p>
              <p className="text-xs sm:text-sm text-ink-soft mt-1 leading-relaxed">
                رعایت کامل حریم خصوصی و منشور اخلاقی روان‌شناسی
              </p>
            </div>
          </li>
          <li className="bg-surface p-5 sm:p-6 flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-full bg-clay-soft flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-terracotta" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">حضوری تهران و آنلاین سراسری</p>
              <p className="text-xs sm:text-sm text-ink-soft mt-1 leading-relaxed">
                تهران، پونک (منطقه ۲) ·{' '}
                <a
                  href={CLINIC_PROFILE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest font-semibold underline underline-offset-4 hover:text-forest-hover"
                >
                  نقشه گوگل
                </a>
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
