import React, { useState, useEffect } from 'react';
import { COUNTRIES_META, CountryMeta } from '../data/countriesMeta';
import { Globe, Search, ChevronLeft, ShieldCheck } from 'lucide-react';
import { InnerPageTopBar } from './InnerPageTopBar';
import { StandaloneSeoGuide } from './StandaloneSeoGuide';

interface CountriesHubViewProps {
  onNavigateHome: () => void;
  onSelectCountry: (slug: string) => void;
  onNavigateContact?: () => void;
}

export const CountriesHubView: React.FC<CountriesHubViewProps> = ({
  onNavigateHome,
  onSelectCountry,
  onNavigateContact,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredCountries = COUNTRIES_META.filter((country) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      q === '' ||
      country.countryNameFa.toLowerCase().includes(q) ||
      country.metaDescription.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-canvas pb-12 sm:pb-16 text-ink">
      <InnerPageTopBar
        onBack={onNavigateHome}
        backLabel="صفحه اصلی"
        onNavigateContact={onNavigateContact}
        maxWidthClass="max-w-5xl"
      />

      {/* Hero Bar */}
      <div className="bg-surface py-12 lg:py-16 border-b border-line">
        <div className="container-custom max-w-5xl">
          <nav aria-label="مسیر صفحه" className="breadcrumb mb-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-forest cursor-pointer"
            >
              صفحه اصلی
            </button>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-forest font-semibold">کشورها و ایرانیان خارج از کشور</span>
          </nav>

          <p className="text-xs font-semibold text-sage-ink mb-2">
            مشاوره آنلاین زوج‌درمانی به زبان فارسی
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight">
            مشاوره آنلاین زوج‌درمانی برای ایرانیان مقیم خارج از کشور
          </h1>
          <p className="text-xs sm:text-sm text-ink-soft mt-3 max-w-2xl leading-relaxed">
            هماهنگی زمان متناسب با منطقه زمانی محل سکونت شما با مهناز خوینی (پروانه نظام روان‌شناسی ۱۴۱۴۰۸۳).
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="container-custom max-w-5xl py-10 space-y-8">
        {/* Search Bar */}
        <div className="bg-surface p-4 sm:p-6 rounded-2xl border border-line flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs font-bold text-ink">
            کشور یا شهر محل سکونت خود را جستجو کنید:
          </span>

          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی کشور (مثلاً کانادا، آلمان، دبی...)"
              aria-label="جستجوی نام کشور"
              className="w-full pl-4 pr-10 py-2.5 bg-canvas border border-line rounded-xl text-xs font-medium text-ink focus:bg-surface focus:border-forest focus:outline-none"
            />
            <Search className="w-4 h-4 text-muted absolute right-3.5 top-3 pointer-events-none" />
          </div>
        </div>

        {/* Countries Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCountries.map((country: CountryMeta) => (
            <a
              key={country.slug}
              href={`/countries/${country.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectCountry(country.slug);
              }}
              className="bg-surface rounded-2xl p-6 border border-line hover:border-forest transition-colors flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-sage-ink flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" />
                    <span>{country.countryNameFa}</span>
                  </span>
                  <ShieldCheck className="w-4 h-4 text-sage-ink" />
                </div>

                <h2 className="text-lg font-extrabold text-ink group-hover:text-forest leading-snug mb-2 transition-colors">
                  زوج‌درمانی آنلاین در {country.countryNameFa}
                </h2>

                <p className="text-xs text-ink-soft line-clamp-3 leading-relaxed mb-4">
                  {country.metaDescription}
                </p>

                <p className="text-xs font-medium text-muted mb-4">
                  {country.timezoneNote}
                </p>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-forest">
                <span>مشاهده راهنمای {country.countryNameFa}</span>
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>

        <StandaloneSeoGuide routeKey="countries" maxWidthClass="max-w-full" />
      </div>
    </div>
  );
};
