export interface ServiceMeta {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  shortSummary: string;
  relatedArticleSlugs: string[];
}

export const servicesMeta: ServiceMeta[] = [
  {
    slug: 'couples-therapy',
    title: 'مشاوره زوج درمانی در تهران و آنلاین | مهناز خوینی',
    h1: 'مشاوره زوج‌درمانی؛ جلسه حضوری در تهران (پونک) و آنلاین',
    description:
      'مشاوره زوج‌درمانی با مهناز خوینی (پروانه نظام روان‌شناسی ۱۴۱۴۰۸۳)؛ حضوری در پونک تهران و آنلاین. چه زمانی مراجعه کنیم، جلسات چطور پیش می‌رود و راه‌های رزرو نوبت.',
    category: 'زوج‌درمانی شناختی-رفتاری (CBCT و گاتمن)',
    shortSummary: 'توقف چرخه‌های تکرارشونده بحث، اصلاح خطاهای شناختی، کاهش قهر و بازگرداندن گفت‌وگوی سازنده به خانه.',
    relatedArticleSlugs: ['what-is-couples-therapy', 'how-many-sessions-couples-therapy', 'gottman-couples-therapy'],
  },
  {
    slug: 'infidelity-counseling',
    title: 'مشاوره خیانت همسر؛ حضوری در تهران و آنلاین | مهناز خوینی',
    h1: 'مشاوره خیانت همسر؛ مدیریت شوک، تصمیم آگاهانه و بازسازی اعتماد',
    description:
      'مشاوره خیانت همسر با مهناز خوینی (پروانه ۱۴۱۴۰۸۳): همراهی در روزهای اول پس از کشف خیانت، تصمیم‌گیری بدون شتاب و مسیر بازسازی اعتماد؛ حضوری در پونک تهران و آنلاین.',
    category: 'مدیریت بحران و درمان ترومای خیانت',
    shortSummary: 'مدیریت شوک اولیه، جلوگیری از تصمیم‌های شتاب‌زده و بررسی دقیق امکان ترمیم یا جدایی.',
    relatedArticleSlugs: ['marital-infidelity-causes-signs-recovery', 'rebuilding-trust-after-infidelity', 'dealing-with-infidelity-shock'],
  },
  {
    slug: 'divorce-counseling',
    title: 'مشاوره طلاق؛ تصمیم درباره ماندن یا جدایی | مهناز خوینی',
    h1: 'مشاوره طلاق؛ تصمیم آگاهانه درباره ماندن یا جدایی و جدایی کم‌آسیب',
    description:
      'مشاوره طلاق با مهناز خوینی (پروانه ۱۴۱۴۰۸۳) برای زوج‌های مردد، جدایی کم‌آسیب و مراقبت از فرزندان؛ همراه با توضیح تفاوت آن با مشاوره قانونی طلاق توافقی. حضوری در تهران و آنلاین.',
    category: 'مشاوره تصمیم‌گیری و طلاق آگاهانه',
    shortSummary: 'رسیدن به قطعیت بدون پشیمانی؛ تفکیک ماندنِ آگاهانه از جداییِ محترمانه و مراقبت از فرزندان.',
    relatedArticleSlugs: ['deciding-about-divorce', 'consensual-divorce-counseling', 'emotional-divorce'],
  },
  {
    slug: 'premarital-counseling',
    title: 'مشاوره قبل از ازدواج در تهران و آنلاین | مهناز خوینی',
    h1: 'مشاوره قبل از ازدواج (پیش از عقد)؛ حضوری در تهران و آنلاین',
    description:
      'مشاوره قبل از ازدواج و بررسی تناسب پیش از عقد با مهناز خوینی (پروانه ۱۴۱۴۰۸۳): محورهای ارزیابی، تست‌های رایج، روند جلسات و رزرو نوبت حضوری در پونک یا آنلاین.',
    category: 'مشاوره پیش از ازدواج و ارزیابی علمی',
    shortSummary: 'شناخت دقیق نقاط اشتراک، خطوط قرمز و سبک تعارض پیش از عقد؛ دور از هیجان‌زدگی اولیه.',
    relatedArticleSlugs: ['premarital-counseling-questions', 'premarital-psychological-tests', 'engagement-period-conflicts'],
  },
  {
    slug: 'online-counseling',
    title: 'زوج درمانی آنلاین؛ مشاوره آنلاین زوجین | مهناز خوینی',
    h1: 'زوج‌درمانی آنلاین؛ جلسه تصویری برای زوج‌های داخل و خارج از ایران',
    description:
      'زوج‌درمانی و مشاوره آنلاین زوجین با مهناز خوینی (پروانه ۱۴۱۴۰۸۳) برای زوج‌های شهرهای ایران و ایرانیان خارج از کشور: روند جلسه تصویری، هماهنگی ساعت و رزرو نوبت.',
    category: 'مشاوره آنلاین سراسری و بین‌المللی',
    shortSummary: 'گفت‌وگو با درمانگر هم‌زبان و آشنا به فرهنگ ایرانی، منطبق با منطقه زمانی و نیازهای مهاجرت.',
    relatedArticleSlugs: ['online-couples-therapist', 'online-psychological-counseling', 'online-psychologist-selection-guide'],
  },
  {
    slug: 'relationship-patterns-therapy',
    title: 'راهنمای آموزشی گروه‌درمانی و الگوهای تکراری روابط | مهناز خوینی',
    h1: 'الگوهای تکراری روابط چیست؟ راهنمای آموزشی گروه‌درمانی و طرحواره‌درمانی',
    description:
      'راهنمای آموزشی الگوهای تکراری در انتخاب شریک عاطفی و مرزبندی سالم؛ برای گروه‌درمانی به کلینیک پیوند امن مراجعه کنید.',
    category: 'طرحواره‌درمانی و اصلاح الگوهای تکراری',
    shortSummary: 'کشف چرایی تکرار انتخاب‌های آسیب‌زا و تمرین مرزبندی سالم در روابط عاطفی.',
    relatedArticleSlugs: ['schema-therapy-couples', 'toxic-relationship-signs', 'attachment-style-in-marriage'],
  },
];

export const getServiceMetaBySlug = (slug: string): ServiceMeta | undefined =>
  servicesMeta.find((s) => s.slug === slug);
