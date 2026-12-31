import React, { useState, useEffect } from 'react';
import { CITIES_META, CityMeta } from '../data/citiesMeta';
import { MapPin, Search, ChevronLeft, ShieldCheck } from 'lucide-react';
import { InnerPageTopBar } from './InnerPageTopBar';
import { StandaloneSeoGuide } from './StandaloneSeoGuide';

interface CitiesHubViewProps {
  onNavigateHome: () => void;
  onSelectCity: (slug: string) => void;
  onNavigateContact?: () => void;
}

export const CitiesHubView: React.FC<CitiesHubViewProps> = ({
  onNavigateHome,
  onSelectCity,
  onNavigateContact,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredCities = CITIES_META.filter((city) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      q === '' ||
      city.cityName.toLowerCase().includes(q) ||
      city.province.toLowerCase().includes(q) ||
      city.metaDescription.toLowerCase().includes(q)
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
            <span aria-current="page" className="text-forest font-semibold">مراکز و شهرهای ایران</span>
          </nav>

          <p className="text-xs font-semibold text-sage-ink mb-2">
            پوشش سراسری خدمات زوج‌درمانی در ایران
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight">
            مرکز زوج‌درمانی حضوری تهران و آنلاین در شهرهای ایران
          </h1>
          <p className="text-xs sm:text-sm text-ink-soft mt-3 max-w-2xl leading-relaxed">
            انتخاب شهر محل سکونت جهت آشنایی با شرایط جلسات حضوری یا مشاوره تصویری آنلاین با مهناز خوینی (پروانه نظام ۱۴۱۴۰۸۳).
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="container-custom max-w-5xl py-10 space-y-8">
        {/* Search Bar */}
        <div className="bg-surface p-4 sm:p-6 rounded-2xl border border-line flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs font-bold text-ink">
            شهر یا استان مورد نظر خود را جستجو کنید:
          </span>

          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی نام شهر (مثلاً مشهد، کرج، شیراز...)"
              aria-label="جستجوی نام شهر"
              className="w-full pl-4 pr-10 py-2.5 bg-canvas border border-line rounded-xl text-xs font-medium text-ink focus:bg-surface focus:border-forest focus:outline-none"
            />
            <Search className="w-4 h-4 text-muted absolute right-3.5 top-3 pointer-events-none" />
          </div>
        </div>

        {/* Cities Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCities.map((city: CityMeta) => (
            <a
              key={city.slug}
              href={`/cities/${city.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectCity(city.slug);
              }}
              className="bg-surface rounded-2xl p-6 border border-line hover:border-forest transition-colors flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-sage-ink flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>استان {city.province}</span>
                  </span>
                  <ShieldCheck className="w-4 h-4 text-sage-ink" />
                </div>

                <h2 className="text-lg font-extrabold text-ink group-hover:text-forest leading-snug mb-2 transition-colors">
                  زوج‌درمانی در {city.cityName}
                </h2>

                <p className="text-xs text-ink-soft line-clamp-3 leading-relaxed mb-4">
                  {city.metaDescription}
                </p>

                <p className="text-xs font-medium text-muted mb-4">
                  {city.modeLabel}
                </p>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-forest">
                <span>مشاهده راهنمای {city.cityName}</span>
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>

        <StandaloneSeoGuide routeKey="cities" maxWidthClass="max-w-full" />
      </div>
    </div>
  );
};
