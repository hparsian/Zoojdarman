import React, { useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { InnerPageTopBar } from './InnerPageTopBar';
import { VideosSection } from './VideosSection';
import { SeoCertificationSummaryCard } from './SeoCertificationSummaryCard';
import { ProfessionalCredentialsSummaryCard } from './ProfessionalCredentialsSummaryCard';
import { StandaloneSeoGuide } from './StandaloneSeoGuide';

interface VideosViewProps {
  onNavigateHome: () => void;
  onNavigateContact: () => void;
  onNavigateTools: () => void;
}

export const VideosView: React.FC<VideosViewProps> = ({
  onNavigateHome,
  onNavigateContact,
  onNavigateTools,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-canvas pb-12 sm:pb-16 text-ink">
      <InnerPageTopBar
        onBack={onNavigateHome}
        backLabel="صفحه اصلی"
        onNavigateTools={onNavigateTools}
        onNavigateContact={onNavigateContact}
        maxWidthClass="max-w-5xl"
      />

      <div className="bg-surface py-12 border-b border-line">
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
            <span aria-current="page" className="text-forest font-semibold">ویدیوها و آموزش تصویری</span>
          </nav>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-sage-ink mb-2">
                رسانه آموزشی زوج‌درمانی
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight">
                ویدیوهای آموزشی و کارگاه‌های تصویری مهناز خوینی
              </h1>
              <p className="text-xs sm:text-sm text-ink-soft mt-2 max-w-2xl leading-relaxed">
                مجموعه ویدیوهای آموزشی و تحلیل‌های تخصصی زوج‌درمانی، بازسازی اعتماد، درمان طلاق عاطفی و مهارت‌های گفت‌وگو در آپارات و یوتیوب.
              </p>
            </div>

            <button
              type="button"
              onClick={onNavigateContact}
              className="px-6 py-3 bg-forest hover:bg-forest-hover text-surface font-semibold text-xs rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Calendar className="w-4 h-4" />
              <span>رزرو مشاوره مستقیم</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Videos Interactive Section */}
      <VideosSection onNavigateContact={onNavigateContact} limit={12} />

      {/* Trust & Accreditation Summary Cards */}
      <div className="container-custom max-w-5xl mt-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProfessionalCredentialsSummaryCard />
          <SeoCertificationSummaryCard />
        </div>
      </div>

      <StandaloneSeoGuide routeKey="videos" maxWidthClass="max-w-5xl" />
    </div>
  );
};
