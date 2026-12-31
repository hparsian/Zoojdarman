import React, { useEffect } from 'react';
import { Phone, MessageSquare, MapPin, Clock, Video, ExternalLink } from 'lucide-react';
import { InnerPageTopBar } from './InnerPageTopBar';
import { ConsultationForm } from './ConsultationForm';
import { StandaloneSeoGuide } from './StandaloneSeoGuide';
import { ClinicSpaceFigure } from './ClinicSpaceFigure';
import { PARENT_CLINIC_LINKS } from '../utils/parentClinicLinks';
import { BookingActions } from './BookingActions';
import { CLINIC_PROFILE } from '../data/clinicProfile';

interface ContactViewProps {
  onBack: () => void;
  onNavigateTools: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onBack, onNavigateTools }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-canvas pb-12 sm:pb-16 text-ink">
      <InnerPageTopBar
        onBack={onBack}
        backLabel="صفحه اصلی"
        onNavigateTools={onNavigateTools}
        maxWidthClass="max-w-4xl"
      />

      <div className="container-custom max-w-4xl pt-8 sm:pt-12">
        <nav aria-label="مسیر صفحه" className="breadcrumb mb-6">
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
          <span aria-current="page" className="text-forest font-semibold">تماس و نوبت‌دهی</span>
        </nav>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold text-sage-ink mb-2">
            پذیرش مراجعان جدید · حضوری تهران و آنلاین
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-ink mb-3">
            هماهنگی جلسه مشاوره با مهناز خوینی
          </h1>
          <p className="text-xs sm:text-base text-ink-soft leading-relaxed">
            جلسات حضوری در کلینیک پیوند امن (منطقه ۲ تهران) و جلسات آنلاین برای مراجعان سراسر ایران و خارج از کشور با هماهنگی قبلی برگزار می‌شود.
          </p>
        </div>

        {/* Primary booking path: checkout on the parent clinic site */}
        <section aria-labelledby="booking-heading" className="max-w-2xl mx-auto mb-10 bg-surface-sage border border-line-sage rounded-2xl p-5 sm:p-6">
          <h2 id="booking-heading" className="text-base sm:text-lg font-extrabold text-ink mb-1">رزرو نوبت</h2>
          <p className="text-sm text-ink-soft leading-relaxed mb-4">
            مدت جلسه: {CLINIC_PROFILE.sessionLengthIndividualFa} فردی، {CLINIC_PROFILE.sessionLengthJointFa} مشترک (حضوری، آنلاین و تلفنی یکسان) · پرداخت: {CLINIC_PROFILE.paymentMethodsFa}
          </p>
          <BookingActions />
        </section>

        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <a
            href="https://wa.me/989199087264?text=%D8%B3%D9%84%D8%A7%D9%85%D8%8C%20%D8%A8%D8%B1%D8%A7%DB%8C%20%D9%87%D9%85%D8%A7%D9%87%D9%86%DA%AF%DB%8C%20%D9%86%D9%88%D8%A8%D8%AA%20%D9%85%D8%B4%D8%A7%D9%88%D8%B1%D9%87%20%D9%BE%DB%8C%D8%A7%D9%85%20%D9%85%DB%8C%E2%80%8C%D8%AF%D9%87%D9%85."
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-xl bg-surface border border-line hover:border-forest flex flex-col items-center text-center transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-surface-sage text-forest flex items-center justify-center mb-3">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="text-xs text-muted font-medium mb-1">ارتباط در پیام‌رسان</span>
            <span className="text-sm font-bold text-ink">واتساپ پذیرش</span>
            <span className="text-xs text-sage-ink mt-1 font-semibold">هماهنگی غیرحضوری و آنلاین</span>
          </a>

          <a
            href="tel:09199087264"
            className="p-5 rounded-xl bg-surface border border-line hover:border-forest flex flex-col items-center text-center transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-surface-sage text-forest flex items-center justify-center mb-3">
              <Phone className="w-5 h-5" />
            </div>
            <span className="text-xs text-muted font-medium mb-1">تماس تلفنی مستقیم</span>
            <span className="text-sm font-bold text-ink" dir="ltr">۰۹۱۹ ۹۰۸ ۷۲۶۴</span>
            <span className="text-xs text-muted mt-1">شنبه تا چهارشنبه ۱۱ تا ۱۹ · پنج‌شنبه ۱۱ تا ۱۵ · جمعه تعطیل</span>
          </a>

          <a
            href="tel:02144600980"
            className="p-5 rounded-xl bg-surface border border-line hover:border-forest flex flex-col items-center text-center transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-canvas text-forest flex items-center justify-center mb-3">
              <Phone className="w-5 h-5" />
            </div>
            <span className="text-xs text-muted font-medium mb-1">تلفن ثابت کلینیک</span>
            <span className="text-sm font-bold text-ink" dir="ltr">۰۲۱ ۴۴۶۰۰۹۸۰</span>
            <span className="text-xs text-muted mt-1">پذیرش و هماهنگی وقت</span>
          </a>

          <div className="p-5 rounded-xl bg-surface border border-line flex flex-col items-center text-center">
            <div className="w-11 h-11 rounded-xl bg-canvas text-terracotta flex items-center justify-center mb-3">
              <Video className="w-5 h-5" />
            </div>
            <span className="text-xs text-muted font-medium mb-1">مشاوره خارج از کشور</span>
            <span className="text-sm font-bold text-ink">آنلاین تصویری</span>
            <span className="text-xs text-muted mt-1">Google Meet / WhatsApp</span>
          </div>
        </div>

        {/* Location & Clinic Info */}
        <div className="bg-surface p-6 sm:p-8 rounded-2xl border border-line mb-10">
          <h2 className="text-base sm:text-lg font-extrabold text-ink mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-forest" />
            <span>نشانی کلینیک تخصصی و ساعات کاری</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            <ClinicSpaceFigure space="reception-desk-lounge" />
            <ClinicSpaceFigure space="waiting-lounge-doors" />
            <ClinicSpaceFigure space="sunlit-blue-couples-room" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-ink-soft">
            <div className="space-y-3 leading-relaxed">
              <p>
                <strong className="text-ink">آدرس جلسات حضوری:</strong> تهران، پونک، بلوار عدل شمالی، کوچه کربلایی، کلینیک تخصصی روان‌شناسی{' '}
                <a
                  href={PARENT_CLINIC_LINKS.aboutClinic}
                  target="_blank"
                  rel="noopener"
                  className="text-forest font-semibold underline underline-offset-4"
                >
                  پیوند امن
                </a>
              </p>
              <p>
                <strong className="text-ink">تلفن کلینیک:</strong>{' '}
                <a href="tel:02144600980" className="text-forest font-semibold underline" dir="ltr">
                  ۰۲۱ ۴۴۶۰۰۹۸۰
                </a>{' '}
                (شنبه تا پنج‌شنبه)
              </p>
              <p>
                <strong className="text-ink">دسترسی حمل‌ونقل:</strong> دسترسی آسان از طریق بزرگراه‌های یادگار امام، اشرفی اصفهانی، چمران و ایستگاه‌های مترو منطقه ۲.
              </p>
              <p className="tabular-nums">
                <strong className="text-ink">پروانه رسمی نظام:</strong> پروانه اشتغال تخصصی ۱۴۱۴۰۸۳ سازمان نظام روان‌شناسی و مشاوره ایران
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://maps.app.goo.gl/b9dx9xeA69wJJPzd6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-forest hover:bg-forest-hover text-surface text-xs font-semibold rounded-lg transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>مسیریابی و نظرات مراجعین در گوگل‌مپ</span>
                </a>
                <a
                  href={PARENT_CLINIC_LINKS.portal}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-forest bg-surface hover:bg-surface-sage text-forest text-xs font-semibold rounded-lg transition-colors"
                >
                  <span>پورتال مراجعان پیوند امن</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="space-y-3 bg-canvas p-5 rounded-xl border border-line">
              <p className="flex items-center gap-2 text-ink font-bold">
                <Clock className="w-4 h-4 text-forest" />
                <span>ساعات کاری پذیرش کلینیک:</span>
              </p>
              <ul className="space-y-1.5 text-xs">
                <li>شنبه تا چهارشنبه: ۱۱:۰۰ صبح الی ۱۹:۰۰</li>
                <li>پنج‌شنبه‌ها: ۱۱:۰۰ صبح الی ۱۵:۰۰</li>
                <li>جمعه‌ها: تعطیل</li>
                <li>جمعه‌ها و ایام تعطیل رسمی: پذیرش آنلاین با هماهنگی قبلی</li>
              </ul>
              <div className="pt-3 border-t border-line text-xs text-muted">
                آدرس دقیق و دستورالعمل ورود پس از هماهنگی نوبت در اختیار مراجع قرار می‌گیرد.
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Privacy-First Consultation Form */}
        <ConsultationForm />

        <StandaloneSeoGuide routeKey="contact" />
      </div>
    </div>
  );
};
