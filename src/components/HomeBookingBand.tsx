import React from 'react';
import { Clock, CreditCard, Receipt } from 'lucide-react';
import { CLINIC_PROFILE } from '../data/clinicProfile';
import { BookingActions } from './BookingActions';

interface HomeBookingBandProps {
  onNavigateContact?: () => void;
  onNavigateFees?: () => void;
}

/**
 * Home money-path closer: services → why/approach → this band.
 * Every fact comes from clinicProfile.ts (no invented claims).
 */
export const HomeBookingBand: React.FC<HomeBookingBandProps> = ({ onNavigateContact, onNavigateFees }) => {
  return (
    <section id="booking" aria-labelledby="booking-title" className="py-16 sm:py-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-clay-soft border border-line-rose p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">رزرو نوبت</p>
            <h2 id="booking-title" className="section-title mb-4">
              آماده‌اید گفت‌وگو را از نو شروع کنید؟
            </h2>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed mb-8 max-w-xl">
              نوبت جلسه حضوری در تهران یا جلسه آنلاین را مستقیم در سایت پیوند امن رزرو کنید، یا با
              پذیرش تماس بگیرید تا درباره شروع مسیر راهنمایی‌تان کنند.
            </p>
            <BookingActions size="lg" onNavigateContact={onNavigateContact} />
          </div>

          <ul className="lg:col-span-5 space-y-4 text-sm sm:text-base text-ink tabular-nums">
            <li className="flex items-start gap-3 rounded-2xl bg-surface/80 p-4 sm:p-5">
              <Clock className="w-5 h-5 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">ساعات پذیرش</p>
                <p className="text-ink-soft mt-0.5">{CLINIC_PROFILE.hoursSummary}</p>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-2xl bg-surface/80 p-4 sm:p-5">
              <Clock className="w-5 h-5 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">مدت جلسات</p>
                <p className="text-ink-soft mt-0.5">
                  جلسه فردی {CLINIC_PROFILE.sessionLengthIndividualFa} · جلسه مشترک {CLINIC_PROFILE.sessionLengthJointFa}
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-2xl bg-surface/80 p-4 sm:p-5">
              <CreditCard className="w-5 h-5 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">شیوه پرداخت</p>
                <p className="text-ink-soft mt-0.5">{CLINIC_PROFILE.paymentMethodsFa}</p>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-2xl bg-surface/80 p-4 sm:p-5">
              <Receipt className="w-5 h-5 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">تعرفه و بیمه تکمیلی</p>
                <a
                  href="/fees"
                  onClick={(e) => {
                    if (onNavigateFees) {
                      e.preventDefault();
                      onNavigateFees();
                    }
                  }}
                  className="inline-flex items-center min-h-11 text-forest font-semibold underline underline-offset-4 hover:text-forest-hover"
                >
                  مشاهده تعرفه جلسات و شرایط بیمه تکمیلی
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
