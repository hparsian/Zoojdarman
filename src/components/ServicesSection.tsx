import React from 'react';
import { servicesMeta } from '../data/servicesMeta';
import { ArrowLeft, Compass, ShieldAlert, Scale, HeartHandshake, Globe, Layers } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (slug: string) => void;
  onNavigateServices?: () => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'couples-therapy': <HeartHandshake className="w-5 h-5 text-forest" />,
  'infidelity-counseling': <ShieldAlert className="w-5 h-5 text-terracotta" />,
  'divorce-counseling': <Scale className="w-5 h-5 text-forest" />,
  'premarital-counseling': <Compass className="w-5 h-5 text-sage-ink" />,
  'online-counseling': <Globe className="w-5 h-5 text-forest" />,
  'relationship-patterns-therapy': <Layers className="w-5 h-5 text-sage-ink" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onNavigateServices,
}) => {
  return (
    <section id="services" className="section-y bg-canvas border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">
              حوزه‌های مداخله بالینی
            </p>
            <h2 className="text-[length:var(--fs-2xl)] font-extrabold text-ink leading-snug mb-3">
              خدمات تخصصی کلینیک زوج‌درمان
            </h2>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              هر خدمت بر پایه پروتکل‌های معتبر علمی (CBCT، طرحواره‌درمانی و گاتمن) و متناسب با وضعیت واقعی شما طراحی می‌شود.
            </p>
          </div>

          {onNavigateServices && (
            <button
              type="button"
              onClick={onNavigateServices}
              className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-forest hover:text-forest-hover underline decoration-forest/30 underline-offset-8 hover:decoration-forest self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>مشاهده همه خدمات</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Asymmetric 6-card editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesMeta.map((srv, idx) => {
            const isPrimaryFocus = idx < 2;
            return (
              <a
                key={srv.slug}
                href={`/services/${srv.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectService(srv.slug);
                }}
                className={`group card-interactive rounded-2xl p-6 sm:p-7 border flex flex-col justify-between ${
                  isPrimaryFocus
                    ? 'bg-surface border-line-strong hover:border-forest'
                    : 'bg-surface/80 border-line hover:border-sage'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-surface-sage flex items-center justify-center shrink-0">
                      {SERVICE_ICONS[srv.slug] || <HeartHandshake className="w-5 h-5 text-forest" />}
                    </div>
                    <span className="text-xs font-medium text-muted">
                      {srv.category}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-ink group-hover:text-forest transition-colors leading-snug mb-3">
                    {srv.h1}
                  </h3>

                  <p className="text-sm text-ink-soft leading-relaxed mb-6">
                    {srv.shortSummary}
                  </p>
                </div>

                <div className="pt-4 border-t border-line flex items-center justify-between text-xs sm:text-sm font-semibold text-forest">
                  <span>بررسی جزئیات و روش اجرا</span>
                  <ArrowLeft className="w-4 h-4 transition-transform duration-[var(--dur-fast)] group-hover:-translate-x-1" aria-hidden="true" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
