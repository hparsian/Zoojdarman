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
    <section id="services" className="pt-20 pb-20 sm:pt-28 sm:pb-28 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">حوزه‌های مداخله بالینی</p>
            <h2 className="section-title mb-4">
              خدمات تخصصی کلینیک زوج‌درمان
            </h2>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
              هر خدمت بر پایه پروتکل‌های معتبر علمی (CBCT، طرحواره‌درمانی و گاتمن) و متناسب با وضعیت واقعی شما طراحی می‌شود.
            </p>
          </div>

          {onNavigateServices && (
            <button
              type="button"
              onClick={onNavigateServices}
              className="inline-flex items-center gap-2 min-h-12 px-5 rounded-full border border-line-strong bg-surface text-sm font-bold text-forest hover:border-forest self-start md:self-auto cursor-pointer whitespace-nowrap transition-colors"
            >
              <span>مشاهده همه خدمات</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {servicesMeta.map((srv, idx) => {
            const featured = idx === 0;
            return (
              <a
                key={srv.slug}
                href={`/services/${srv.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectService(srv.slug);
                }}
                className={`group card-interactive relative rounded-[1.75rem] p-7 sm:p-8 flex flex-col justify-between border ${
                  featured
                    ? 'bg-forest-deep border-forest-deep text-on-dark'
                    : 'bg-surface border-line hover:border-terracotta/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span
                      className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                        featured ? 'bg-clay [&_svg]:text-forest-deep' : 'bg-surface-sage'
                      }`}
                    >
                      {SERVICE_ICONS[srv.slug] || <HeartHandshake className="w-5 h-5 text-forest" />}
                    </span>
                    <span
                      className={`font-display text-3xl font-extrabold tabular-nums ${
                        featured ? 'text-clay' : 'text-terracotta'
                      } transition-colors`}
                      aria-hidden="true"
                    >
                      {(idx + 1).toLocaleString('fa-IR', { minimumIntegerDigits: 2 })}
                    </span>
                  </div>

                  <span className={`text-xs font-semibold ${featured ? 'text-on-dark-muted' : 'text-muted'}`}>
                    {srv.category}
                  </span>
                  <h3
                    className={`mt-1.5 font-display font-extrabold leading-snug mb-3 transition-colors ${
                      featured ? 'text-xl sm:text-2xl text-on-dark' : 'text-xl text-ink group-hover:text-forest'
                    }`}
                  >
                    {srv.h1}
                  </h3>

                  <p className={`leading-relaxed mb-7 ${featured ? 'text-base text-on-dark-muted' : 'text-sm text-ink-soft'}`}>
                    {srv.shortSummary}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t flex items-center justify-between text-sm font-bold ${
                    featured ? 'border-on-dark/15 text-clay' : 'border-line text-terracotta'
                  }`}
                >
                  <span>بررسی جزئیات و روش اجرا</span>
                  <ArrowLeft className="w-4 h-4 transition-transform duration-[var(--dur-fast)] group-hover:-translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
