import React from 'react';
import { Award, BookOpen, ShieldCheck, ArrowLeft } from 'lucide-react';
import { ClinicSpaceFigure } from './ClinicSpaceFigure';
import { PARENT_CLINIC_LINKS } from '../utils/parentClinicLinks';

interface BioSectionProps {
  onNavigateAbout?: () => void;
  onNavigateProcess?: () => void;
}

export const BioSection: React.FC<BioSectionProps> = ({
  onNavigateAbout,
  onNavigateProcess,
}) => {
  return (
    <section id="bio" className="py-20 sm:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Biography & Ethos (7 cols - no duplicate photo) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="eyebrow mb-4">
                آشنایی با رویکرد و سوابق درمانگر
              </p>
              <h2 className="section-title mb-4">
                مهناز خوینی؛ زوج‌درمانگر بالینی و مسئول فنی کلینیک پیوند امن
              </h2>
            </div>

            <p className="text-base sm:text-lg text-ink-soft leading-[1.95]">
              جلسات درمانی تنها زمانی اثر واقعی دارند که هر دو طرف احساس کنند بدون قضاوت و برچسب‌زدن
              شنیده می‌شوند. تمرکز اصلی من در کار بالینی با زوجین، کمک به شناسایی خطاهای شناختی و
              الگوهای رفتاری عامل تعارض و آموزش گفت‌وگوی سازنده بوده است — نه یافتن مقصر یا ارائه نصیحت‌های کلیشه‌ای.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-canvas border border-line rounded-[1.5rem] p-6 border-t-4 border-t-terracotta">
                <h3 className="text-sm font-bold text-forest mb-2">
                  زوج‌درمانی شناختی-رفتاری (CBCT)
                </h3>
                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                  شناسایی افکار خودکار ناکارآمد، اسنادهای منفی و اصلاح چرخه‌های رفتاری برای حل مسئله و بهبود تعامل.
                </p>
              </div>
              <div className="bg-canvas border border-line rounded-[1.5rem] p-6 border-t-4 border-t-terracotta">
                <h3 className="text-sm font-bold text-forest mb-2">
                  طرحواره‌درمانی و مهارت‌های ارتباطی
                </h3>
                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                  شناسایی طرحواره‌های فردی تکرارشونده و جایگزینی الگوهای تخریبی با گفت‌وگوی شفاف و همدلانه.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {onNavigateAbout && (
                <button
                  type="button"
                  onClick={onNavigateAbout}
                  className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full bg-forest hover:bg-forest-hover text-on-dark text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>سوابق علمی و مدارک کامل</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
              {onNavigateProcess && (
                <button
                  type="button"
                  onClick={onNavigateProcess}
                  className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full border border-line-strong bg-surface hover:border-forest text-ink text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>مشاهده مسیر جلسات درمانی</span>
                </button>
              )}
            </div>
          </div>

          {/* Consultation Setting + Verified Credentials Ledger (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <ClinicSpaceFigure
              space="tehran-sunlit-mustard-room"
              aspectRatio="4/5"
            />

            <div className="bg-forest-deep text-on-dark rounded-[1.75rem] p-6 sm:p-8 space-y-6">
              <h3 className="text-lg font-extrabold text-on-dark pb-4 border-b border-on-dark/15">
                مشخصات حرفه‌ای و مجوزهای رسمی
              </h3>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <ShieldCheck className="w-5 h-5 text-clay shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-on-dark block tabular-nums">
                      پروانه اشتغال تخصصی شماره ۱۴۱۴۰۸۳
                    </span>
                    <span className="text-xs sm:text-sm text-on-dark-muted leading-relaxed block mt-1">
                      ثبت‌شده در سامانه سازمان نظام روان‌شناسی و مشاوره ایران
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <BookOpen className="w-5 h-5 text-clay shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-on-dark block">کارشناس ارشد روان‌شناسی بالینی و زوج‌درمانگر</span>
                    <span className="text-xs sm:text-sm text-on-dark-muted leading-relaxed block mt-1">
                      متمرکز بر زوج‌درمانی شناختی-رفتاری (CBCT)، طرحواره‌درمانی و مهارت‌های ارتباطی گاتمن
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Award className="w-5 h-5 text-clay shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-on-dark block">
                      مسئول فنی{' '}
                      <a
                        href={PARENT_CLINIC_LINKS.aboutClinic}
                        target="_blank"
                        rel="noopener"
                        className="text-clay underline underline-offset-4 hover:text-clay-hover transition-colors"
                      >
                        کلینیک تخصصی پیوند امن
                      </a>
                    </span>
                    <span className="text-xs sm:text-sm text-on-dark-muted leading-relaxed block mt-1">
                      تهران، پونک (منطقه ۲) و جلسات آنلاین سراسری
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
