import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Award,
  BadgeCheck,
  CheckCircle2,
  MessageSquare,
  MapPin,
  Video,
  Phone,
  ChevronDown,
  Building2,
  Compass,
} from 'lucide-react';
import { InnerPageTopBar } from './InnerPageTopBar';
import { SeoCertificationSummaryCard } from './SeoCertificationSummaryCard';
import { StandaloneSeoGuide } from './StandaloneSeoGuide';
import { ClinicSpaceFigure } from './ClinicSpaceFigure';
import { CLINIC_PROFILE } from '../data/clinicProfile';

interface BestTherapistViewProps {
  onBack: () => void;
  onNavigateContact: () => void;
  onNavigateTools: () => void;
  onSelectService?: (slug: string) => void;
  onSelectArticle?: (slug: string) => void;
}

export const BestTherapistView: React.FC<BestTherapistViewProps> = ({
  onBack,
  onNavigateContact,
  onNavigateTools,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const [expandedFaqId, setExpandedFaqId] = useState<number | null>(0);

  const criteriaList = [
    {
      title: '۱. پروانه رسمی اشتغال تخصصی از سازمان نظام روان‌شناسی',
      desc: 'یک زوج‌درمانگر معتبر باید دارای پروانه رسمی اشتغال تخصصی قابل استعلام در سازمان نظام روان‌شناسی و مشاوره ایران باشد (شماره پروانه مهناز خوینی: ۱۴۱۴۰۸۳).',
      tag: 'صلاحیت قانونی',
    },
    {
      title: '۲. تسلط بر رویکرد علمی زوج‌درمانی شناختی-رفتاری (CBCT)',
      desc: 'رویکرد شناختی-رفتاری زوجین (Cognitive-Behavioral Couple Therapy) یکی از مستندترین پروتکل‌های پژوهشی جهان برای اصلاح خطاهای شناختی، تغییر الگوهای رفتاری ناکارآمد و آموزش مهارت حل مسئله است.',
      tag: 'پروتکل پژوهشی',
    },
    {
      title: '۳. بی‌طرفی کامل و پرهیز از قضاوت یا جانب‌داری',
      desc: 'درمانگر در جایگاه قاضی نمی‌نشیند و حق را یک‌طرفه به هیچ‌کس نمی‌دهد؛ بلکه چرخه منفی ارتباطی را روشن می‌کند تا هر دو طرف احساس امنیت و انصاف داشته باشند.',
      tag: 'اخلاق بالینی',
    },
    {
      title: '۴. تجربه بالینی متمرکز در بحران‌های رابطه',
      desc: 'مدیریت شوک خیانت، خشم حاد و تردید در طلاق نیازمند تجربه بالینی طولانی و ساختاریافته برای تثبیت بحران در جلسات اولیه است.',
      tag: 'سابقه و مهارت',
    },
    {
      title: '۵. رعایت محرمانگی حرفه‌ای و حریم خصوصی',
      desc: 'تمامی گفت‌وگوها و سوابق درمان مطابق منشور اخلاقی نظام روان‌شناسی محفوظ می‌ماند و در جلسات آنلاین هیچ‌گونه ضبط صدا یا تصویر انجام نمی‌شود.',
      tag: 'تعهد حرفه‌ای',
    },
    {
      title: '۶. امکان برگزاری جلسات حضوری و آنلاین باکیفیت یکسان',
      desc: 'دسترسی به جلسات حضوری در محیط آرام کلینیک یا جلسات تصویری امن برای مراجعان سایر شهرها و ایرانیان خارج از کشور.',
      tag: 'دسترسی آسان',
    },
  ];

  const tehranDistricts = [
    { name: 'غرب تهران (محدوده پونک، منطقه ۲)', desc: 'محل کلینیک تخصصی پیوند امن در پونک با دسترسی آسان از بزرگراه‌های اشرفی اصفهانی، همت و یادگار امام' },
    { name: 'کرج و استان البرز', desc: 'دسترسی سریع از اتوبان تهران-کرج یا جلسات آنلاین هفتگی' },
    { name: 'جنت‌آباد، شهران و شهرک غرب', desc: 'مسیر مستقیم از بزرگراه‌های اشرفی اصفهانی، ستاری و یادگار امام' },
    { name: 'سعادت‌آباد، مرکز و شمال تهران', desc: 'دسترسی از بزرگراه‌های همت، حکیم و چمران یا برگزاری جلسات آنلاین' },
  ];

  const faqs = [
    {
      q: 'چگونه یک زوج‌درمانگر خوب در تهران یا آنلاین انتخاب کنیم؟',
      a: 'متخصص واجد صلاحیت باید علاوه بر تحصیلات تکمیلی روان‌شناسی بالینی، دارای پروانه رسمی اشتغال از سازمان نظام روان‌شناسی (قابل استعلام) باشد، از رویکردهای شواهدنگر مانند شناختی-رفتاری (CBCT) و گاتمن استفاده کند و سوابق بالینی متمرکز در حوزه زوجین داشته باشد. مهناز خوینی با پروانه ۱۴۱۴۰۸۳ و تمرکز تخصصی بر زوج‌درمانی شناختی-رفتاری و درمان خیانت در این حوزه فعالیت می‌کند.',
    },
    {
      q: 'آیا مراجعان سایر شهرها مانند مشهد، اصفهان، شیراز یا کرمان می‌توانند جلسه آنلاین بگیرند؟',
      a: 'بله. مطالعات تخصصی نشان داده‌اند زوج‌درمانی آنلاین تصویری با رویکردهای ساختاریافته مانند CBCT می‌تواند اثربخشی مطلوبی در کاهش تعارضات داشته باشد. مراجعان از شهرهای مختلف ایران و خارج از کشور به‌صورت آنلاین با محرمانگی حرفه‌ای در جلسات شرکت می‌کنند.',
    },
    {
      q: 'تفاوت زوج‌درمانگر بالینی با مشاور عمومی چیست؟',
      a: 'روان‌شناس عمومی بیشتر روی مسائل فردی کار می‌کند؛ در حالی که زوج‌درمانگر بالینی آموزش تخصصی در تحلیل تعامل دونفره، سبک‌های دلبستگی، ترمیم ترومای خیانت و اصلاح چرخه‌های گفت‌وگوی زوجین دارد.',
    },
    {
      q: 'طول دوره جلسات زوج‌درمانی معمولاً چقدر است؟',
      a: 'بسته به عمق تعارض یا وجود بحران‌هایی مانند خیانت، معمولاً بین ۸ تا ۱۶ جلسه هفتگی (۹۰ دقیقه مشترک یا ۴۵ دقیقه فردی) در نظر گرفته می‌شود که شامل ارزیابی اولیه، تثبیت تنش، بازسازی پیوند و تحکیم مهارت‌هاست.',
    },
    {
      q: 'آدرس کلینیک حضوری در تهران کجاست و چگونه وقت بگیریم؟',
      a: 'جلسات حضوری در کلینیک تخصصی پیوند امن واقع در تهران، پونک (منطقه ۲) برگزار می‌شود. هماهنگی وقت حضوری یا آنلاین از طریق فرم پذیرش سایت و شماره‌های ۰۹۱۹۹۰۸۷۲۶۴ یا ۰۲۱۴۴۶۰۰۹۸۰ انجام می‌شود.',
    },
  ];

  return (
    <div className="bg-canvas pb-12 sm:pb-16 text-ink">
      <InnerPageTopBar
        onBack={onBack}
        backLabel="صفحه اصلی"
        onNavigateTools={onNavigateTools}
        onNavigateContact={onNavigateContact}
        maxWidthClass="max-w-5xl"
      />

      <div className="container-custom max-w-5xl pt-8 sm:pt-12">
        <nav aria-label="مسیر صفحه" className="breadcrumb mb-8">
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
          <span aria-current="page" className="text-forest font-semibold">راهنمای انتخاب زوج‌درمانگر خوب در تهران و آنلاین</span>
        </nav>

        {/* Hero Section */}
        <div className="bg-surface rounded-2xl p-6 sm:p-10 border border-line mb-10">
          <p className="text-xs font-semibold text-sage-ink mb-3">
            راهنمای مرجع انتخاب زوج‌درمانگر بالینی
          </p>

          <h1 className="text-[length:var(--fs-3xl)] font-extrabold text-ink leading-tight mb-5">
            انتخاب زوج‌درمانگر خوب در تهران و آنلاین؛ معیارهای علمی و حرفه‌ای
          </h1>

          <p className="text-sm sm:text-base text-ink-soft leading-[1.9] max-w-3xl mb-8 text-justify">
            انتخاب یک <strong className="text-ink">زوج‌درمانگر بالینی واجد صلاحیت</strong> می‌تواند مسیر
            برخورد با تعارض‌های فرسایشی، دلخوری‌های عمیق و بحران اعتماد را تغییر دهد. در این راهنما معیارهای
            رسمی، نحوه استعلام پروانه نظام روان‌شناسی، رویکرد شناختی-رفتاری (CBCT) و شرایط برگزاری جلسات حضوری در منطقه ۲ تهران و آنلاین را مرور می‌کنیم.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-line mb-8">
            <div className="bg-canvas p-3.5 rounded-xl border border-line text-center">
              <ShieldCheck className="w-5 h-5 text-forest mx-auto mb-1.5" />
              <span className="block text-xs font-bold text-ink">پروانه ۱۴۱۴۰۸۳</span>
              <span className="text-xs text-ink-soft">نظام روان‌شناسی ایران</span>
            </div>
            <div className="bg-canvas p-3.5 rounded-xl border border-line text-center">
              <Award className="w-5 h-5 text-sage-ink mx-auto mb-1.5" />
              <span className="block text-xs font-bold text-ink">رویکرد بالینی CBCT</span>
              <span className="text-xs text-ink-soft">زوج‌درمانی شناختی-رفتاری</span>
            </div>
            <div className="bg-canvas p-3.5 rounded-xl border border-line text-center">
              <Building2 className="w-5 h-5 text-forest mx-auto mb-1.5" />
              <span className="block text-xs font-bold text-ink">کلینیک پیوند امن</span>
              <span className="text-xs text-ink-soft">تهران، پونک (منطقه ۲)</span>
            </div>
            <div className="bg-canvas p-3.5 rounded-xl border border-line text-center">
              <Video className="w-5 h-5 text-sage-ink mx-auto mb-1.5" />
              <span className="block text-xs font-bold text-ink">مشاوره آنلاین امن</span>
              <span className="text-xs text-ink-soft">سراسر ایران و خارج کشور</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CLINIC_PROFILE.bookingUrl}
              target="_blank"
              rel="noopener"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-hover text-surface font-semibold text-xs sm:text-sm px-6 min-h-11 py-2 rounded-lg transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>رزرو نوبت حضوری یا آنلاین</span>
            <span className="sr-only">(در سایت پیوند امن)</span>
            </a>

            <button
              type="button"
              onClick={onNavigateTools}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-canvas hover:bg-surface-warm text-forest font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-lg border border-line transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>خودسنجی رایگان سلامت رابطه</span>
            </button>
          </div>
        </div>

        {/* Clinician Profile */}
        <div className="bg-surface rounded-2xl p-6 sm:p-10 border border-line mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 text-center">
              <div className="inline-block mx-auto">
                <img
                  src="/images/mahnaz-khoini-thumb.webp"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/mahnaz-khoini.jpg';
                  }}
                  alt="مهناز خوینی زوج‌درمانگر بالینی"
                  width={617}
                  height={775}
                  loading="lazy"
                  decoding="async"
                  className="w-56 h-64 object-cover object-top rounded-2xl border border-line mx-auto"
                />
                <p className="mt-3 text-xs font-semibold text-sage-ink">
                  مهناز خوینی · پروانه ۱۴۱۴۰۸۳
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-semibold text-sage-ink block">
                معرفی و صلاحیت‌های حرفه‌ای
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink">
                درباره مهناز خوینی؛ مسئول فنی کلینیک پیوند امن تهران
              </h2>
              <p className="text-xs sm:text-sm text-ink-soft leading-[1.9] text-justify">
                مهناز خوینی، کارشناس ارشد روان‌شناسی بالینی با شماره پروانه رسمی اشتغال تخصصی{' '}
                <strong className="text-ink">۱۴۱۴۰۸۳</strong> از سازمان نظام روان‌شناسی و مشاوره ایران است.
                تمرکز حرفه‌ای ایشان بر زوج‌درمانی شناختی-رفتاری (CBCT)، بازسازی پیوند پس از خیانت، مشاوره تصمیم‌گیری طلاق و سکس‌تراپی است.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-ink">
                <li className="flex items-start gap-2">
                  <BadgeCheck className="w-4 h-4 text-sage-ink shrink-0 mt-0.5" />
                  <span>کاربست ساختاریافته زوج‌درمانی شناختی-رفتاری (CBCT) برای اصلاح خطاهای شناختی و مهارت حل مسئله.</span>
                </li>
                <li className="flex items-start gap-2">
                  <BadgeCheck className="w-4 h-4 text-sage-ink shrink-0 mt-0.5" />
                  <span>به‌کارگیری الگوی گاتمن برای شناسایی و توقف چهار رفتار تخریبی گفت‌وگو.</span>
                </li>
                <li className="flex items-start gap-2">
                  <BadgeCheck className="w-4 h-4 text-sage-ink shrink-0 mt-0.5" />
                  <span>طرحواره‌درمانی زوجین برای شناخت الگوهای تکرارشونده دوران رشد در ازدواج.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 6 Criteria */}
        <div className="mb-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-xl sm:text-3xl font-extrabold text-ink mb-2">
              ۶ معیار اساسی برای انتخاب زوج‌درمانگر مناسب
            </h2>
            <p className="text-xs sm:text-sm text-ink-soft">
              پیش از آغاز درمان، این شاخص‌های علمی و قانونی را بررسی کنید:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {criteriaList.map((crit, idx) => (
              <div key={idx} className="bg-surface p-6 rounded-xl border border-line">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-sage-ink">
                    {crit.tag}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-sage-ink" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-ink mb-2">
                  {crit.title}
                </h3>
                <p className="text-xs text-ink-soft leading-relaxed text-justify">
                  {crit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-surface rounded-2xl p-6 sm:p-10 border border-line mb-10">
          <h2 className="text-lg sm:text-2xl font-extrabold text-ink mb-6 text-center">
            تفاوت زوج‌درمانگر بالینی دارای مجوز با مشاوره‌های غیرتخصصی
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-right border-collapse">
              <thead>
                <tr className="border-b border-line bg-canvas">
                  <th className="p-3.5 font-bold text-ink">شاخص</th>
                  <th className="p-3.5 font-bold text-forest">زوج‌درمانگر بالینی (مرکز پیوند امن)</th>
                  <th className="p-3.5 font-bold text-terracotta">مداخله‌های غیرتخصصی و عامیانه</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr>
                  <td className="p-3.5 font-semibold">صلاحیت قانونی</td>
                  <td className="p-3.5 text-forest font-semibold">دارای پروانه رسمی اشتغال تخصصی نظام روان‌شناسی</td>
                  <td className="p-3.5 text-ink-soft">فاقد پروانه بالینی تخصصی</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">رویکرد درمانی</td>
                  <td className="p-3.5 text-forest font-semibold">پروتکل‌های شواهدنگر CBCT، طرحواره‌درمانی و گاتمن</td>
                  <td className="p-3.5 text-ink-soft">توصیه‌های شخصی و کلیشه‌ای</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">موضع در جلسه</td>
                  <td className="p-3.5 text-forest font-semibold">بی‌طرفی کامل و تمرکز بر تغییر چرخه تعامل</td>
                  <td className="p-3.5 text-ink-soft">مقصریابی و جانب‌داری از یک طرف</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">مداخله در خیانت</td>
                  <td className="p-3.5 text-forest font-semibold">پروتکل سه‌مرحله‌ای تثبیت شوک، شفاف‌سازی و ترمیم</td>
                  <td className="p-3.5 text-ink-soft">تجویز شتاب‌زده بخشش یا جدایی</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">محرمانگی جلسات</td>
                  <td className="p-3.5 text-forest font-semibold">محرمانگی حرفه‌ای مطابق منشور نظام روان‌شناسی</td>
                  <td className="p-3.5 text-ink-soft">نبود چارچوب قانونی الزام‌آور</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-10">
          <SeoCertificationSummaryCard />
        </div>

        {/* Physical Clinic Districts */}
        <div className="bg-surface rounded-2xl p-6 sm:p-10 border border-line mb-10">
          <div className="max-w-2xl mb-6">
            <span className="text-xs font-semibold text-sage-ink block mb-1.5">
              کلینیک حضوری غرب تهران
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink mb-2">
              دسترسی به کلینیک پیوند امن در منطقه ۲ تهران
            </h2>
            <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
              کلینیک پیوند امن در تهران، پونک (منطقه ۲) واقع شده و دسترسی مستقیمی به بزرگراه‌ها دارد:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {tehranDistricts.map((d, idx) => (
              <div key={idx} className="bg-canvas p-5 rounded-xl border border-line">
                <div className="flex items-center gap-2 mb-1.5">
                  <MapPin className="w-4 h-4 text-forest" />
                  <h3 className="text-sm font-bold text-ink">{d.name}</h3>
                </div>
                <p className="text-xs text-ink-soft leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-line">
            <ClinicSpaceFigure space="reception-hall-corridor" aspectRatio="4/5" />
            <ClinicSpaceFigure space="tehran-sunlit-mustard-room" aspectRatio="4/5" />
          </div>
        </div>

        {/* Online Callout */}
        <div className="bg-forest rounded-2xl p-6 sm:p-10 text-surface mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-semibold text-on-dark-muted block">
                خدمت سراسری و بین‌المللی
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                مشاوره آنلاین با مهناز خوینی برای سایر شهرهای ایران و خارج از کشور
              </h2>
              <p className="text-xs sm:text-sm text-on-dark-muted leading-[1.9] text-justify">
                ساکنان مشهد، اصفهان، شیراز، تبریز، کرمان و سایر شهرها و همچنین ایرانیان مقیم کانادا، اروپا،
                آمریکا و استرالیا می‌توانند در جلسات تصویری امن بدون ضبط و متناسب با منطقه زمانی خود شرکت کنند.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold pt-2 text-canvas">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sage" />
                  <span>کیفیت درمانی هم‌تراز با جلسات حضوری</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sage" />
                  <span>محرمانگی حرفه‌ای بدون ثبت پرونده محلی</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-forest-hover p-6 rounded-xl text-center space-y-4">
              <Phone className="w-7 h-7 text-sage mx-auto" />
              <h3 className="text-sm font-bold text-surface">هماهنگی نوبت آنلاین</h3>
              <p className="text-xs text-on-dark-muted">
                امکان هماهنگی زمان متناسب با منطقه زمانی شما
              </p>
              <a
              href={CLINIC_PROFILE.bookingUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 w-full min-h-11 py-2 bg-surface hover:bg-canvas text-forest text-xs font-semibold rounded-lg transition-colors"
            >
                رزرو نوبت آنلاین
              <span className="sr-only">(در سایت پیوند امن)</span>
            </a>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink mb-2">
              پرسش‌های متداول درباره انتخاب زوج‌درمانگر
            </h2>
            <p className="text-xs sm:text-sm text-ink-soft">
              پاسخ شفاف به پرسش‌های پرتکرار پیش از شروع جلسه اول:
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = expandedFaqId === idx;
              return (
                <div
                  key={idx}
                  className={`bg-surface rounded-xl border transition-colors ${
                    isOpen ? 'border-forest' : 'border-line'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaqId(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 text-right flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-ink">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-forest shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-ink-soft leading-[1.9] border-t border-line text-justify">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA Bar */}
        <div className="bg-surface p-6 sm:p-8 rounded-2xl border border-line flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-ink mb-1">
              آماده برداشتن قدم اول با آرامش هستید؟
            </h3>
            <p className="text-xs text-ink-soft">
              شما می‌توانید پیش از تماس با ابزارهای خودسنجی رابطه وضعیت فعلی را بررسی کنید یا برای جلسه اول وقت بگیرید.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href={CLINIC_PROFILE.bookingUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 min-h-11 py-2 bg-forest hover:bg-forest-hover text-surface font-semibold text-xs rounded-lg transition-colors"
            >
              رزرو نوبت
            <span className="sr-only">(در سایت پیوند امن)</span>
            </a>
            <button
              type="button"
              onClick={onNavigateTools}
              className="w-full sm:w-auto px-5 py-3 bg-canvas hover:bg-surface-warm text-forest border border-line font-semibold text-xs rounded-lg transition-colors cursor-pointer"
            >
              ابزارهای خودسنجی رابطه
            </button>
          </div>
        </div>

        <StandaloneSeoGuide routeKey="bestTherapist" maxWidthClass="max-w-5xl" />
      </div>
    </div>
  );
};
