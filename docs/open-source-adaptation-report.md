# گزارش تطبیق قابلیت‌های متن‌باز برای Zoojdarman

تاریخ: ۲۰۲۶-۱۲-۱۴  
شاخه کاری: `ai-team/open-source-adaptation`  
مخزن: `hparsian/Zoojdarman`  
سایت مرجع: `zoojdarman.ir` (زیرمجموعه `peyvandamn.ir`)

## ۱) تطبیق فرهنگی (ایران)

- زبان پیش‌فرض فارسی و جهت RTL حفظ شد.
- واژگان بالینی به «خودسنجی آموزشی» تعدیل شدند؛ هیچ ادعای تشخیص یا پیش‌بینی قطعی ارائه نمی‌شود.
- متن‌ها بدون نام‌گذاری مقصر یا قضاوت طراحی شدند.
- منابع ایمنی بر اساس خدمات ایران (۱۱۰، ۱۲۳) بیان شدند.
- هیچ اطلاعات هویتی، پروانه یا تماس جدیدی افزوده نشد.

## ۲) تطبیق با Zoojdarman

- معماری React + TypeScript + Vite حفظ شد.
- قابلیت‌ها به صورت ماژول‌های مستقل در `src/utils` و `src/components` افزوده شدند.
- هیچ URL، slug یا صفحه موجود تغییر نکرد.
- هیچ محتوای موجود حذف نشد.
- داده‌ها فقط در مرورگر پردازش می‌شوند؛ ارسال به سرویس ثالث فقط با رضایت صریح.

## ۳) مخازن مرجع و فایل‌های قابل استفاده

| مخزن | فایل‌های کلیدی | استفاده |
|---|---|---|
| urtuba/psytools | `src/types.ts`, `src/assessment.ts`, `src/response.ts`, `src/evaluation.ts`, `schema/assessment-definition.schema.json` | موتور داده‌محور آزمون (سوال/گزینه/امتیازدهی) |
| berkinyilmaz/LoveSync | `src/data/questions.js`, `src/utils/compatibility.js`, `src/components/Quiz.jsx`, `ResultScreen.jsx` | پاسخ دونفره و گزارش مقایسه‌ای |
| gnlaera/CDM | `index.html` (localStorage, safety checklist, quick-hide) | خودارزیابی دو نفره در مرورگر و غربال ایمنی |
| dholbach/my-practice | `docs/`, `SECURITY.md` | اصول حریم خصوصی داده‌های سلامت |
| HudsonDungey/Mediate | `api/chat.js`, `src/config/questions.js`, `src/components/Chat/*` | دستیار گفت‌وگوی هوشمند (اختیاری، مبتنی بر رضایت) |
| qwdfnm09-alt/therapy_tracker | README | الگوی جریان دو شرکت‌کننده (Flutter؛ فقط مفهومی) |

## ۴) معماری پیشنهادی

- `src/utils/assessmentEngine.ts`: موتور داده‌محور (تعریف، اعتبارسنجی، امتیازدهی sum/subscales/count).
- `src/utils/coupleComparison.ts`: مقایسه خنثی دو پاسخ، کدگذاری/رمزگشایی پاسخ‌ها.
- `src/utils/safetyScreening.ts`: غربال ایمنی متن و زمینه.
- `src/components/CoupleTestFlow.tsx`: جریان رضایت، پاسخ A، تحویل، پاسخ B، گزارش، دستیار.
- `src/components/SingleTestView.tsx`: دکمه ورود به حالت دونفره (بدون تغییر URL).

## ۵) فایل‌های جدید و تغییرات

جدید:
- `src/utils/assessmentEngine.ts`
- `src/utils/assessmentEngine.test.ts`
- `src/utils/coupleComparison.ts`
- `src/utils/coupleComparison.test.ts`
- `src/utils/safetyScreening.ts`
- `src/utils/safetyScreening.test.ts`
- `src/components/CoupleTestFlow.tsx`
- `docs/open-source-adaptation-report.md`

تغییر:
- `src/components/SingleTestView.tsx`: افزودن حالت دونفره بدون تغییر مسیر.

## ۶) تست‌ها

- `npm run lint`: موفق.
- `npm test`: ۹ فایل، ۷۵ تست، همه موفق.
- `npm run build`: موفق، ۱۲۰ فایل HTML، ۰ رد.

## ۷) ریسک‌ها

- اعتبار علمی آزمون‌ها نیازمند تأیید متخصص انسانی است.
- غربال ایمنی مبتنی بر کلیدواژه است و ممکن است مواردی را از دست بدهد یا مثبت کاذب داشته باشد.
- عدم وجود بک‌اند: اشتراک پاسخ‌ها بین دستگاه‌ها نیازمند اشتراک دستی کد است.
- دستیار هوشمند فعلاً آموزشی/مبتنی بر قواعد است؛ اتصال به سرویس هوش مصنوعی فقط با رضایت و کلید سمت سرور امکان‌پذیر است.

## ۸) برنامه اجرا

1. تأیید مالک برای ادغام در `main`.
2. افزودن اتصال اختیاری سمت سرور برای دستیار هوشمند (Vercel function) در صورت نیاز.
3. تکمیل مهاجرت آزمون‌های موجود به موتور داده‌محور در فاز بعد.
4. اعتبارسنجی علمی توسط متخصص بالینی.
5. استقرار زنده پس از تأیید جداگانه.
