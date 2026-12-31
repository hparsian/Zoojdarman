import React, { useEffect } from 'react';
import { getCountryBySlug } from '../data/countriesData';
import { COUNTRIES_META } from '../data/countriesMeta';
import { getArticleMetaBySlug } from '../data/articlesMeta';
import { registerFaqSchema } from '../seo';
import { sanitizeHtml } from '../utils/sanitizeHtml';
import { InnerPageTopBar } from './InnerPageTopBar';
import { CountriesHubView } from './CountriesHubView';
import { ParentClinicBridge } from './ParentClinicBridge';
import { ClinicSpaceFigure } from './ClinicSpaceFigure';
import {
  Globe,
  Phone,
  MessageSquare,
  CheckCircle2,
  HelpCircle,
  BookOpen,
  Clock,
  ArrowLeft,
  CreditCard,
} from 'lucide-react';

interface CountryLandingViewProps {
  countrySlug: string;
  onNavigateHome: () => void;
  onNavigateContact: () => void;
  onNavigateTools: () => void;
  onSelectArticle: (slug: string) => void;
  onSelectCountry: (slug: string) => void;
}

export const CountryLandingView: React.FC<CountryLandingViewProps> = ({
  countrySlug,
  onNavigateHome,
  onNavigateContact,
  onNavigateTools,
  onSelectArticle,
  onSelectCountry,
}) => {
  const countryData = getCountryBySlug(countrySlug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [countrySlug]);

  useEffect(() => {
    if (countryData?.faqs && countryData.faqs.length > 0) {
      return registerFaqSchema(countryData.faqs.map((f) => ({ q: f.q, a: f.a })));
    }
  }, [countryData]);

  if (!countryData) {
    return (
      <CountriesHubView
        onNavigateHome={onNavigateHome}
        onSelectCountry={onSelectCountry}
        onNavigateContact={onNavigateContact}
      />
    );
  }

  const relatedArticles = countryData.relatedArticleSlugs
    .map((slug) => getArticleMetaBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="bg-canvas pb-12 sm:pb-16 text-ink">
      <InnerPageTopBar
        onBack={() => onSelectCountry('hub')}
        backLabel="کشورها"
        onNavigateTools={onNavigateTools}
        onNavigateContact={onNavigateContact}
        maxWidthClass="max-w-5xl"
      />

      {/* Top Hero Banner */}
      <div className="bg-surface py-12 lg:py-16 border-b border-line">
        <div className="container-custom max-w-5xl">
          <nav aria-label="مسیر صفحه" className="breadcrumb mb-6">
            <button type="button" onClick={onNavigateHome} className="hover:text-forest cursor-pointer">
              صفحه اصلی
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onSelectCountry('hub')}
              className="hover:text-forest cursor-pointer"
            >
              کشورها و ایرانیان خارج از کشور
            </button>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-forest font-semibold">زوج‌درمانی در {countryData.countryNameFa}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-sage-ink mb-3 flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                <span>مشاوره آنلاین زوج‌درمانی برای ایرانیان مقیم {countryData.countryNameFa}</span>
              </p>

              <h1 className="text-[length:var(--fs-3xl)] font-extrabold text-ink leading-tight mb-4">
                {countryData.h1}
              </h1>

              <p className="text-xs sm:text-base text-ink-soft leading-relaxed mb-6">
                {countryData.metaDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-forest">
                <div className="flex items-center gap-1.5 bg-surface-sage px-3.5 py-2 rounded-lg border border-line-sage">
                  <Clock className="w-4 h-4" />
                  <span>{countryData.timezoneNote}</span>
                </div>

                <div className="flex items-center gap-1.5 bg-canvas px-3.5 py-2 rounded-lg border border-line">
                  <CreditCard className="w-4 h-4 text-sage-ink" />
                  <span>{countryData.paymentNote}</span>
                </div>
              </div>
            </div>

            {/* Direct Booking Box */}
            <div className="lg:col-span-4 bg-forest text-surface p-6 rounded-2xl space-y-4">
              <div className="border-b border-sage/20 pb-3">
                <span className="text-xs text-on-dark-muted font-semibold block mb-1">
                  پذیرش بین‌المللی · {countryData.countryNameFa}
                </span>
                <h2 className="text-base font-extrabold">رزرو آنلاین جلسه مشاوره</h2>
              </div>

              <button
                type="button"
                onClick={onNavigateContact}
                className="w-full py-3 bg-surface hover:bg-canvas text-forest rounded-lg font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>هماهنگی نوبت و ساعت محلی</span>
              </button>

              <a
                href="tel:09199087264"
                className="w-full py-3 bg-forest-hover hover:bg-forest-deep text-surface rounded-lg font-semibold text-xs flex items-center justify-center gap-2 transition-colors border border-sage/25"
                dir="ltr"
              >
                <Phone className="w-4 h-4" />
                <span>+98 919 908 7264</span>
              </a>

              <p className="text-xs text-on-dark-muted leading-relaxed">
                برگزاری جلسات تصویری امن بدون ضبط روی Google Meet یا WhatsApp با تایید وقت قبلی
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom max-w-5xl py-10 space-y-10">
        <div className="bg-surface p-6 sm:p-10 rounded-2xl border border-line space-y-6">
          <span className="text-xs font-semibold text-sage-ink block">
            ویژگی‌های مشاوره آنلاین برای مقیمان {countryData.countryNameFa}
          </span>

          <p className="text-sm sm:text-base text-ink leading-[1.9] text-justify">
            {countryData.introText}
          </p>

          <div className="pt-6 border-t border-line">
            <h2 className="text-base font-extrabold text-ink mb-4">
              مزایای جلسات آنلاین زوج‌درمانی با مهناز خوینی:
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {countryData.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-canvas p-4 rounded-xl border border-line">
                  <CheckCircle2 className="w-5 h-5 text-sage-ink shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-ink font-medium leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-line">
            <span className="text-xs font-bold text-ink block mb-2">
              شهرهای تحت پوشش در {countryData.countryNameFa}:
            </span>
            <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
              {countryData.majorCities.join(' · ')}
            </p>
          </div>
        </div>

        <div className="bg-surface p-6 sm:p-8 rounded-2xl border border-line">
          <h2 className="text-base sm:text-lg font-extrabold text-ink mb-4">
            فضای خصوصی و عایق صوت برگزاری جلسات آنلاین از کلینیک پیوند امن تهران
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ClinicSpaceFigure space="controlled-light-online-room" aspectRatio="4/5" />
            <ClinicSpaceFigure space="acoustic-leather-private-room" aspectRatio="4/5" />
          </div>
        </div>

        {countryData.detailedGuideHtml && (
          <article className="bg-surface p-6 sm:p-10 rounded-2xl border border-line">
            <div
              className="article-rendered-content"
              dangerouslySetInnerHTML={{ __html: sanitizeHtml(countryData.detailedGuideHtml) }}
            />
          </article>
        )}

        {countryData.faqs && countryData.faqs.length > 0 && (
          <div className="bg-surface p-6 sm:p-10 rounded-2xl border border-line space-y-6">
            <div className="flex items-center gap-2 text-xs font-bold text-sage-ink">
              <HelpCircle className="w-4 h-4" />
              <span>پرسش‌های متداول مراجعین مقیم {countryData.countryNameFa}</span>
            </div>

            <div className="space-y-4">
              {countryData.faqs.map((faq, idx) => (
                <div key={idx} className="bg-canvas p-5 rounded-xl border border-line space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-ink">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-soft leading-[1.9]">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {relatedArticles.length > 0 && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-ink">
              <BookOpen className="w-5 h-5 text-forest" />
              <span>مقالات پیشنهادی برای ایرانیان خارج از کشور:</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((art) => (
                <a
                  key={art.slug}
                  href={`/articles/${art.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectArticle(art.slug);
                  }}
                  className="bg-surface p-6 rounded-2xl border border-line hover:border-forest transition-colors cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-xs font-semibold text-sage-ink block mb-2">
                      {art.category}
                    </span>
                    <h4 className="text-base font-bold text-ink group-hover:text-forest transition-colors leading-snug mb-2">
                      {art.h1 || art.title}
                    </h4>
                    <p className="text-xs text-ink-soft line-clamp-2 leading-relaxed mb-4">
                      {art.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-semibold text-forest">
                    <span>مطالعه مقاله</span>
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Global Countries Directory */}
        <ParentClinicBridge topic="abroad" />

        <div className="bg-forest text-surface p-6 sm:p-8 rounded-2xl space-y-5">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-on-dark-muted border-b border-sage/20 pb-3">
            <Globe className="w-4 h-4" />
            <span>سایر کشورهای تحت پوشش مشاوره آنلاین:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {COUNTRIES_META.map((country) => (
              <a
                key={country.slug}
                href={`/countries/${country.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCountry(country.slug);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  country.slug === countryData.slug
                    ? 'bg-surface text-forest'
                    : 'bg-forest-hover hover:bg-forest-deep text-surface border border-sage/20'
                }`}
              >
                <Globe className="w-3 h-3" />
                <span>زوج‌درمانی در {country.countryNameFa}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
