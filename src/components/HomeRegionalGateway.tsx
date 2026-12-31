import React from 'react';
import { CITIES_META } from '../data/citiesMeta';
import { COUNTRIES_META } from '../data/countriesMeta';
import { MapPin, Globe, ArrowLeft } from 'lucide-react';

interface HomeRegionalGatewayProps {
  onSelectCity: (citySlug: string) => void;
  onSelectCountry: (countrySlug: string) => void;
  onNavigateCities: () => void;
  onNavigateCountries: () => void;
  onNavigateBestTherapist: () => void;
  onSelectService?: (slug: string) => void;
}

export const HomeRegionalGateway: React.FC<HomeRegionalGatewayProps> = ({
  onSelectCity,
  onSelectCountry,
  onNavigateCities,
  onNavigateCountries,
  onNavigateBestTherapist,
  onSelectService,
}) => {
  return (
    <section id="regions" className="section-y bg-canvas border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">
              دسترسی حضوری و بین‌المللی
            </p>
            <h2 className="text-[length:var(--fs-2xl)] font-extrabold text-ink leading-snug mb-3">
              جلسات حضوری در تهران و مشاوره آنلاین برای سراسر ایران و جهان
            </h2>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              علاوه بر کلینیک حضوری پیوند امن در منطقه ۲ تهران، امکان برگزاری جلسات آنلاین فارسی
              متناسب با افق زمانی شهرهای ایران و کشورهای مختلف فراهم است.
            </p>
          </div>

          <button
            type="button"
            onClick={onNavigateBestTherapist}
            className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-forest hover:text-forest-hover underline decoration-forest/30 underline-offset-8 hover:decoration-forest self-start md:self-auto cursor-pointer whitespace-nowrap"
          >
            <span>معیارهای انتخاب زوج‌درمانگر خوب</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Iran Cities */}
          <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-line">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-5 h-5 text-forest" />
                  <h3 className="text-base sm:text-lg font-bold text-ink">
                    مراکز حضوری تهران و کلان‌شهرهای ایران
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onNavigateCities}
                  className="text-xs font-semibold text-forest hover:underline cursor-pointer"
                >
                  فهرست شهرها
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CITIES_META.slice(0, 9).map((city) => (
                  <a
                    key={city.slug}
                    href={`/cities/${city.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCity(city.slug);
                    }}
                    className="px-3.5 py-2.5 rounded-lg bg-canvas hover:bg-surface-sage border border-line hover:border-sage text-xs sm:text-sm font-semibold text-ink transition-colors text-right"
                  >
                    {city.cityName}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* International Diaspora */}
          <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-line">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-5 h-5 text-sage-ink" />
                  <h3 className="text-base sm:text-lg font-bold text-ink">
                    ایرانیان مقیم خارج از کشور
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onNavigateCountries}
                  className="text-xs font-semibold text-forest hover:underline cursor-pointer"
                >
                  همه کشورها
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
                {COUNTRIES_META.map((country) => (
                  <a
                    key={country.slug}
                    href={`/countries/${country.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCountry(country.slug);
                    }}
                    className="px-3 py-2.5 rounded-lg bg-canvas hover:bg-surface-sage border border-line hover:border-sage text-xs sm:text-sm font-semibold text-ink transition-colors text-right"
                  >
                    {country.countryNameFa}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-ink-soft">
                تطبیق کامل با مناطق زمانی آمریکا، اروپا، کانادا و استرالیا
              </span>
              <a
                href="/services/online-counseling"
                onClick={(e) => {
                  e.preventDefault();
                  if (onSelectService) {
                    onSelectService('online-counseling');
                  } else {
                    onNavigateCountries();
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"
              >
                <span>شرایط جلسات بین‌المللی</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
