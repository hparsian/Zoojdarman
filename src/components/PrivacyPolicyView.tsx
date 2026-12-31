import React, { useEffect } from 'react';
import { Lock } from 'lucide-react';
import { InnerPageTopBar } from './InnerPageTopBar';
import { StandaloneSeoGuide } from './StandaloneSeoGuide';

interface PrivacyPolicyViewProps {
  onBack: () => void;
  onNavigateContact?: () => void;
}

export const PrivacyPolicyView: React.FC<PrivacyPolicyViewProps> = ({
  onBack,
  onNavigateContact,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-canvas pb-12 sm:pb-16 text-ink">
      <InnerPageTopBar
        onBack={onBack}
        backLabel="صفحه اصلی"
        onNavigateContact={onNavigateContact}
        maxWidthClass="max-w-3xl"
      />

      <div className="container-custom max-w-3xl pt-8 sm:pt-12">
        <p className="text-xs font-semibold text-sage-ink mb-2">
          خط‌مشی اخلاقی و حفاظت از داده‌ها
        </p>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink mb-2">
          حریم خصوصی و محرمانگی بالینی
        </h1>
        <p className="text-xs text-muted mb-8 pb-4 border-b border-line">
          مرکز تخصصی زوج‌درمانی مهناز خوینی · zoojdarman.ir
        </p>

        <article className="bg-surface rounded-2xl p-6 sm:p-10 border border-line text-xs sm:text-sm text-ink leading-[2] flex flex-col gap-6 text-justify">
          <p>
            در وب‌سایت رسمی مرکز زوج‌درمانی مهناز خوینی (zoojdarman.ir)، حفظ حریم خصوصی مراجعان یکی از اصول بنیادین است.
            در این صفحه توضیح داده می‌شود داده‌های ورودی چگونه مدیریت می‌شوند و محرمانگی جلسات مطابق منشور اخلاقی
            سازمان نظام روان‌شناسی و مشاوره ایران چگونه حفظ می‌گردد.
          </p>

          <div className="bg-surface-sage p-5 rounded-xl border border-line-sage flex items-start gap-3">
            <Lock className="w-5 h-5 text-forest shrink-0 mt-0.5" />
            <p className="text-xs font-semibold text-ink leading-relaxed">
              تماس، ارسال پیام یا استفاده از فرم هماهنگی نوبت صرفاً برای تعیین وقت ارزیابی اولیه است و تا پیش از تشکیل پرونده بالینی در کلینیک، رابطه‌ی درمانی رسمی شکل نگرفته است.
            </p>
          </div>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">چه اطلاعاتی در سایت دریافت می‌شود؟</h2>
          <p className="text-ink-soft">
            فرم هماهنگی نوبت به‌گونه‌ای طراحی شده که هیچ اطلاعات حساس عاطفی، شرح مشکل زناشویی یا پاسخ پرسشنامه‌های خودسنجی
            را روی سرورهای وب‌سایت ذخیره نکند. نام اختیاری، نوع جلسه و شماره تماس صرفاً در مرورگر شما به شکل یک خلاصه
            کپی‌شدنی برای هماهنگی پذیرش آماده می‌شود و پاسخ‌های خودسنجی‌ها فقط به‌صورت محلی در مرورگر شما پردازش می‌گردند.
          </p>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">محرمانگی حرفه‌ای جلسات مشاوره</h2>
          <p className="text-ink-soft">
            محتوای جلسات مشاوره و زوج‌درمانی (اعم از حضوری در کلینیک تهران یا جلسات آنلاین تصویری)، تحت منشور اخلاق حرفه‌ای
            سازمان نظام روان‌شناسی و مشاوره ایران محرمانه می‌ماند و جلسات آنلاین ضبط نمی‌شوند. درمانگر اطلاعات فردی یا خانوادگی
            مراجعان را بدون رضایت صریح آن‌ها در اختیار اشخاص ثالث قرار نمی‌دهد (به استثنای موارد الزامی قانونی مربوط به خطر جانی فوری).
          </p>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">داده‌های آماری و کوکی‌ها</h2>
          <p className="text-ink-soft">
            وب‌سایت برای بهبود سرعت بارگذاری و تجربه کاربری از داده‌های فنی استاندارد و تجمعی استفاده می‌کند که هیچ پیوندی با هویت شخصی مراجعان ندارد.
          </p>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">ارسال داوطلبانه به واتساپ یا ایمیل</h2>
          <p className="text-ink-soft">
            پس از آماده‌سازی خلاصه درخواست، هیچ اطلاعاتی به‌صورت خودکار ارسال نمی‌شود. اگر شما خودتان روی «ارسال
            مستقیم در واتساپ» یا «ارسال از طریق ایمیل» کلیک کنید، خلاصه درخواست (نام مستعار اختیاری، موضوع کلی، شیوه
            جلسه، بازه زمانی و راه ارتباطی) به سرویس انتخاب‌شده شما (واتساپ یا برنامه ایمیل) منتقل می‌شود. این انتقال
            داوطلبانه است و برای هماهنگی نوبت انجام می‌گیرد.
          </p>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">سرویس‌های ثالث</h2>
          <p className="text-ink-soft">
            سایت از فونت‌های Google Fonts برای نمایش متن استفاده می‌کند. اگر از لینک‌های واتساپ، ایمیل یا گوگل‌مپ استفاده
            کنید، سیاست حریم خصوصی آن سرویس‌ها نیز اعمال می‌شود. هیچ ابزار تحلیل‌گر یا تبلیغاتی در سایت بارگذاری نمی‌شود.
          </p>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">مدت نگهداری اطلاعات</h2>
          <p className="text-ink-soft">
            سایت ایستا است و پایگاه داده‌ای برای ذخیره پاسخ‌های فرم یا نتایج خودسنجی ندارد. اطلاعات ارسال‌شده از طریق
            واتساپ یا ایمیل تابع سیاست نگهداری هر سرویس و کلینیک است. پس از انصراف از نوبت، می‌توانید درخواست حذف پیام‌های
            هماهنگی را مطرح کنید.
          </p>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">هشدار درباره اطلاعات بسیار حساس</h2>
          <p className="text-ink-soft">
            لطفاً شرح جزئیات مشکلات عاطفی، خیانت، خشونت یا اطلاعات پزشکی را در فرم عمومی یا پیام واتساپ ننویسید. برای
            بیان جزئیات، فقط در جلسه بالینی محرمانه با درمانگر صحبت کنید.
          </p>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">رضایت</h2>
          <p className="text-ink-soft">
            استفاده از فرم و کلیک روی لینک‌های ارسال به معنای آگاهی از این سیاست و رضایت به انتقال داوطلبانه خلاصه درخواست
            برای هماهنگی نوبت است.
          </p>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">عدم اشتراک‌گذاری با اشخاص ثالث</h2>
          <p className="text-ink-soft">
            شماره تماس و مشخصات ارتباطی شما تحت هیچ شرایطی به نهادهای تبلیغاتی، بازاریابی یا اشخاص ثالث منتقل نمی‌شود.
          </p>

          <h2 className="text-base sm:text-lg font-extrabold text-ink">حقوق مراجعان</h2>
          <ul className="flex flex-col gap-2 list-disc list-inside text-ink-soft">
            <li>حق درخواست حذف سوابق پیام‌های هماهنگی پس از انصراف از نوبت</li>
            <li>حق توقف یا تغییر برنامه جلسات در هر مرحله</li>
            <li>حق پرسش مستقیم درباره اصول رازداری بالینی در همان جلسه اول</li>
          </ul>

          <div className="pt-6 border-t border-line">
            <h3 className="text-sm font-bold text-ink mb-2">اطلاعات تماس کلینیک:</h3>
            <p className="text-xs text-ink-soft">
              تلفن هماهنگی: ۰۹۱۹۹۰۸۷۲۶۴ · تلفن ثابت: ۰۲۱۴۴۶۰۰۹۸۰ · ایمیل: Khoini.1988@gmail.com · تهران، پونک (منطقه ۲)
            </p>
          </div>
        </article>

        <StandaloneSeoGuide routeKey="privacy" maxWidthClass="max-w-full" />
      </div>
    </div>
  );
};
