import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { ClinicSpaceFigure } from './ClinicSpaceFigure';

interface ProcessSectionProps {
  onNavigateProcess?: () => void;
}

const STEPS = [
  {
    step: '۰۱',
    title: 'ارزیابی و شنیده‌شدن هر دو طرف',
    desc: 'در جلسه اول، تاریخچه رابطه و نگاه هر یک از زوجین با بی‌طرفی کامل شنیده می‌شود تا تصویر دقیقی از چرخه فعلی شکل بگیرد.',
  },
  {
    step: '۰۲',
    title: 'تنش‌زدایی و شناسایی خطاهای شناختی',
    desc: 'الگوهای رفتاری انفجاری و قهرهای طولانی مهار می‌شوند و افکار خودکار، پیش‌فرض‌ها و اسنادهای منفی هر دو طرف شفاف بررسی می‌گردند.',
  },
  {
    step: '۰۳',
    title: 'بازسازی شناختی و آموزش مهارت‌های گفت‌وگو',
    desc: 'درمانگر کمک می‌کند باورهای ناکارآمد درباره رابطه اصلاح شوند و مهارت‌های عملی شنود فعال، بیان خواسته‌ها و حل مسئله جایگزین سرزنش شوند.',
  },
  {
    step: '۰۴',
    title: 'تثبیت رفتارهای مثبت و پیشگیری از بازگشت',
    desc: 'زوجین یاد می‌گیرند نشانه‌های لغزش شناختی و رفتاری را به‌موقع تشخیص دهند و بدون نیاز دائمی به اتاق درمان، تعامل سازنده را حفظ کنند.',
  },
];

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onNavigateProcess }) => {
  return (
    <section id="process" className="section-y bg-surface border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">
              شفافیت پیش از شروع
            </p>
            <h2 className="text-[length:var(--fs-2xl)] font-extrabold text-ink leading-snug mb-3">
              در جلسات زوج‌درمانی چه اتفاقی می‌افتد؟
            </h2>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              هدف جلسات دادگاه‌گرفتن یا قضاوت درباره اینکه چه کسی حق دارد نیست؛ بلکه تغییر الگویی
              است که هر دو نفر را خسته کرده است.
            </p>
          </div>

          {onNavigateProcess && (
            <button
              type="button"
              onClick={onNavigateProcess}
              className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-forest hover:text-forest-hover underline decoration-forest/30 underline-offset-8 hover:decoration-forest self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>توضیح کامل مراحل ۴گانه</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-canvas border border-line rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-xl font-extrabold text-sage-ink block mb-4">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-ink mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Common Reassurance Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          <div className="bg-surface-sage/70 border border-line-sage rounded-xl p-5 sm:p-6">
            <h3 className="text-sm font-bold text-forest mb-2">
              اگر همسرم تمایلی به شرکت در جلسه نداشته باشد چطور؟
            </h3>
            <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
              می‌توانید به‌تنهایی با یک جلسه ارزیابی فردی شروع کنید. در رویکرد سیستمیک، تغییر نحوه
              واکنش یک نفر می‌تواند پویایی کل رابطه را آرام‌تر کند و زمینه حضور طرف مقابل را فراهم سازد.
            </p>
          </div>
          <div className="bg-surface-sage/70 border border-line-sage rounded-xl p-5 sm:p-6">
            <h3 className="text-sm font-bold text-forest mb-2">
              آیا جلسات حضوری و آنلاین از نظر کیفیت تفاوت دارند؟
            </h3>
            <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
              ساختار بالینی جلسات آنلاین کاملاً منطبق بر جلسات حضوری است و بسیاری از زوجین در فضای
              آرام منزل یا در دو مکان مجزا، با تمرکز بیشتری گفت‌وگو را پیش می‌برند.
            </p>
          </div>
        </div>

        {/* Real Session Environments (In-Person Room + Online Controlled-Light Room) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ClinicSpaceFigure
            space="navy-eft-counseling-room"
            aspectRatio="4/5"
          />
          <ClinicSpaceFigure
            space="controlled-light-online-room"
            aspectRatio="4/5"
          />
        </div>
      </div>
    </section>
  );
};
