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
    title: 'راهنمای آموزشی زوج‌درمانی؛ رویکردها و معیارهای انتخاب درمانگر | مهناز خوینی',
    h1: 'زوج‌درمانی چیست و چه زمانی کمک می‌کند؟ راهنمای آموزشی رویکردها و معیارهای انتخاب',
    description:
      'راهنمای آموزشی زوج‌درمانی: رویکرد شناختی-رفتاری (CBCT) و گاتمن، چه زمانی مراجعه کنیم و معیارهای انتخاب درمانگر؛ رزرو جلسه در کلینیک پیوند امن.',
    category: 'زوج‌درمانی شناختی-رفتاری (CBCT و گاتمن)',
    shortSummary: 'توقف چرخه‌های تکرارشونده بحث، اصلاح خطاهای شناختی، کاهش قهر و بازگرداندن گفت‌وگوی سازنده به خانه.',
    relatedArticleSlugs: ['what-is-couples-therapy', 'how-many-sessions-couples-therapy', 'gottman-couples-therapy'],
  },
  {
    slug: 'infidelity-counseling',
    title: 'راهنمای آموزشی مشاوره خیانت؛ نشانه‌ها و بازسازی اعتماد | مهناز خوینی',
    h1: 'مشاوره خیانت چیست؟ راهنمای آموزشی مدیریت شوک و بازسازی اعتماد',
    description:
      'راهنمای آموزشی خیانت زناشویی: نشانه‌ها، مدیریت شوک اولیه و مسیر بازسازی اعتماد؛ برای مشاوره تخصصی به کلینیک پیوند امن مراجعه کنید.',
    category: 'مدیریت بحران و درمان ترومای خیانت',
    shortSummary: 'مدیریت شوک اولیه، جلوگیری از تصمیم‌های شتاب‌زده و بررسی دقیق امکان ترمیم یا جدایی.',
    relatedArticleSlugs: ['marital-infidelity-causes-signs-recovery', 'rebuilding-trust-after-infidelity', 'dealing-with-infidelity-shock'],
  },
  {
    slug: 'divorce-counseling',
    title: 'راهنمای آموزشی مشاوره طلاق؛ تصمیم آگاهانه و جدایی کم‌آسیب | مهناز خوینی',
    h1: 'مشاوره طلاق چه کمکی می‌کند؟ راهنمای آموزشی تصمیم‌گیری آگاهانه',
    description:
      'راهنمای آموزشی تصمیم‌گیری درباره طلاق و جدایی کم‌آسیب و مراقبت از فرزندان؛ برای مشاوره تخصصی به کلینیک پیوند امن مراجعه کنید.',
    category: 'مشاوره تصمیم‌گیری و طلاق آگاهانه',
    shortSummary: 'رسیدن به قطعیت بدون پشیمانی؛ تفکیک ماندنِ آگاهانه از جداییِ محترمانه و مراقبت از فرزندان.',
    relatedArticleSlugs: ['deciding-about-divorce', 'consensual-divorce-counseling', 'emotional-divorce'],
  },
  {
    slug: 'premarital-counseling',
    title: 'راهنمای آموزشی مشاوره پیش از ازدواج؛ تست‌ها و معیارهای تناسب | مهناز خوینی',
    h1: 'مشاوره پیش از ازدواج چیست؟ راهنمای آموزشی ارزیابی تناسب و تست‌های شخصیت',
    description:
      'راهنمای آموزشی مشاوره پیش از ازدواج: تست‌های روان‌سنجی، سبک دلبستگی و معیارهای تناسب؛ برای ارزیابی تخصصی به کلینیک پیوند امن مراجعه کنید.',
    category: 'مشاوره پیش از ازدواج و ارزیابی علمی',
    shortSummary: 'شناخت دقیق نقاط اشتراک، خطوط قرمز و سبک تعارض پیش از عقد؛ دور از هیجان‌زدگی اولیه.',
    relatedArticleSlugs: ['premarital-counseling-questions', 'premarital-psychological-tests', 'engagement-period-conflicts'],
  },
  {
    slug: 'online-counseling',
    title: 'راهنمای آموزشی مشاوره آنلاین برای ایرانیان خارج از کشور | مهناز خوینی',
    h1: 'مشاوره آنلاین زوج‌درمانی چگونه برگزار می‌شود؟ راهنمای آموزشی ایرانیان خارج از کشور',
    description:
      'راهنمای آموزشی جلسات آنلاین زوج‌درمانی برای ایرانیان خارج از کشور: استاندارد جلسه امن، تایم‌زون و معیار انتخاب؛ رزرو در کلینیک پیوند امن.',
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
