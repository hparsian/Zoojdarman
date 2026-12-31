import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { BrandMark, ZoojdarmanWordmark } from './BrandMark';
import { BookingActions } from './BookingActions';
import { CLINIC_PROFILE } from '../data/clinicProfile';

interface HeaderProps {
  activeRoute?: string;
  onNavigateHome: (section?: string) => void;
  onNavigatePrivacy?: () => void;
  onNavigateAbout?: () => void;
  onNavigateProcess?: () => void;
  onNavigateFaq?: () => void;
  onNavigateContact?: () => void;
  onNavigateTools?: () => void;
  onNavigateArticles?: () => void;
  onNavigateServices?: () => void;
  onNavigateTopics?: () => void;
  onNavigateFees?: () => void;
  onNavigateVideos?: () => void;
  onNavigateCities?: () => void;
  onNavigateCountries?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  onNavigateHome,
  onNavigateAbout,
  onNavigateProcess,
  onNavigateFaq,
  onNavigateContact,
  onNavigateTools,
  onNavigateArticles,
  onNavigateServices,
  onNavigateFees,
  onNavigateVideos,
  onNavigateCities,
  onNavigateCountries,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Subtle elevation once the page scrolls (no layout change → no CLS)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Drawer: focus first control, trap Tab, close on Escape, lock page scroll, restore focus
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const trigger = menuButtonRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [mobileMenuOpen]);

  const handleAction = (e: React.MouseEvent, callback?: () => void, fallbackSection?: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (callback) {
      callback();
    } else {
      onNavigateHome(fallbackSection);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-[var(--z-header)] bg-forest-deep text-on-dark border-b transition-shadow duration-[var(--dur-base)] ${
          scrolled ? 'border-on-dark/10 shadow-[var(--shadow-calm-md)]' : 'border-on-dark/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Brand Icon, Zoojdarman Wordmark, Therapist Name & License */}
          <a
            href="/"
            aria-label="صفحه اصلی Zoojdarman — مهناز خوینی، کد نظام روان‌شناسی ۱۴۱۴۰۸۳"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateHome('top');
            }}
            className="flex items-center gap-1.5 sm:gap-2 min-w-0 sm:shrink-0 group"
          >
            <BrandMark className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col items-start text-right min-w-0">
              <ZoojdarmanWordmark variant="dark" className="text-base sm:text-lg" />
              <span className="text-[11px] min-[360px]:text-xs font-medium text-on-dark-muted leading-tight mt-0.5 whitespace-nowrap max-w-full truncate">
                مهناز خوینی · نظام روان‌شناسی ۱۴۱۴۰۸۳
              </span>
            </div>
          </a>

          {/* Zone 2: Primary Desktop Navigation (5 concise items) */}
          <nav
            aria-label="ناوبری اصلی"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-on-dark-muted"
          >
            {[
              { key: 'services', href: '/services', label: 'خدمات تخصصی', cb: onNavigateServices, fallback: 'services' },
              { key: 'tools', href: '/tools', label: 'خودسنجی رابطه', cb: onNavigateTools, fallback: 'tools' },
              { key: 'articles', href: '/articles', label: 'دانشنامه و مقالات', cb: onNavigateArticles, fallback: 'articles' },
              { key: 'about', href: '/about', label: 'درباره درمانگر', cb: onNavigateAbout, fallback: 'bio' },
              { key: 'fees', href: '/fees', label: 'تعرفه جلسات', cb: onNavigateFees, fallback: 'faq' },
            ].map((item) => {
              const isActive = activeRoute === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleAction(e, item.cb, item.fallback)}
                  className={`relative whitespace-nowrap shrink-0 py-2 transition-colors duration-[var(--dur-fast)] border-b-2 rounded-xs ${
                    isActive
                      ? 'text-on-dark font-bold border-clay'
                      : 'border-transparent hover:text-on-dark hover:border-clay/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Calm Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={CLINIC_PROFILE.bookingUrl}
              target="_blank"
              rel="noopener"
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-11 px-6 rounded-full bg-clay hover:bg-clay-hover text-forest-deep text-sm font-extrabold transition-colors whitespace-nowrap shrink-0"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              رزرو نوبت
              <span className="sr-only">(در سایت پیوند امن)</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'بستن منوی ناوبری' : 'باز کردن منوی ناوبری'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-on-dark-muted/40 text-on-dark hover:border-on-dark hover:bg-forest transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="منوی ناوبری موبایل"
          id="mobile-nav-drawer"
          className="fixed inset-0 z-[var(--z-drawer)] lg:hidden bg-ink/40 backdrop-blur-xs flex justify-end animate-[zd-fade-in_var(--dur-fast)_var(--ease-standard)]"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            ref={drawerRef}
            className="w-full max-w-[20rem] h-full bg-surface border-r border-line shadow-[var(--shadow-calm-lg)] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain flex flex-col justify-between animate-[zd-drawer-in_var(--dur-base)_var(--ease-calm)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-line">
                <div className="flex items-center gap-2">
                  <BrandMark className="w-8 h-8 shrink-0" />
                  <div className="flex flex-col items-start text-right">
                    <ZoojdarmanWordmark className="text-sm" />
                    <span className="text-xs font-medium text-ink-soft leading-tight mt-0.5">
                      مهناز خوینی · نظام روان‌شناسی ۱۴۱۴۰۸۳
                    </span>
                  </div>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="بستن منو"
                  className="w-11 h-11 rounded-lg border border-line flex items-center justify-center text-ink-soft hover:text-forest hover:border-forest transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5 text-sm font-medium text-ink">
                <a
                  href="/services"
                  onClick={(e) => handleAction(e, onNavigateServices, 'services')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  خدمات تخصصی زوج‌درمانی
                </a>
                <a
                  href="/tools"
                  onClick={(e) => handleAction(e, onNavigateTools, 'tools')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  خودسنجی و تست آنلاین
                </a>
                <a
                  href="/articles"
                  onClick={(e) => handleAction(e, onNavigateArticles, 'articles')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  دانشنامه و مقالات علمی
                </a>
                <a
                  href="/about"
                  onClick={(e) => handleAction(e, onNavigateAbout, 'bio')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  درباره مهناز خوینی
                </a>
                <a
                  href="/process"
                  onClick={(e) => handleAction(e, onNavigateProcess, 'process')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  مسیر جلسات CBCT
                </a>
                <a
                  href="/fees"
                  onClick={(e) => handleAction(e, onNavigateFees, 'faq')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  تعرفه و بیمه تکمیلی
                </a>
                <a
                  href="/faq"
                  onClick={(e) => handleAction(e, onNavigateFaq, 'faq')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  پرسش‌های متداول
                </a>
                <a
                  href="/videos"
                  onClick={(e) => handleAction(e, onNavigateVideos, 'videos')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  ویدیوهای آموزشی
                </a>
                <a
                  href="/cities"
                  onClick={(e) => handleAction(e, onNavigateCities, 'regions')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  مراکز شهرهای ایران
                </a>
                <a
                  href="/countries"
                  onClick={(e) => handleAction(e, onNavigateCountries, 'regions')}
                  className="px-3 min-h-11 flex items-center rounded-lg hover:bg-canvas hover:text-forest transition-colors"
                >
                  ایرانیان خارج از کشور
                </a>
              </nav>
            </div>

            <div className="pt-6 mt-6 border-t border-line space-y-3">
              <BookingActions onNavigateContact={(() => { onNavigateContact?.(); setMobileMenuOpen(false); })} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
