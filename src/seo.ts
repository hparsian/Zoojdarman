import { articlesMeta, getArticleMetaBySlug } from './data/articlesMeta';
import { getServiceMetaBySlug, servicesMeta } from './data/servicesMeta';
import { getTestMetaBySlug } from './data/testsMeta';
import { CITIES_META, getCityMetaBySlug } from './data/citiesMeta';
import { COUNTRIES_META, getCountryMetaBySlug } from './data/countriesMeta';
import { VIDEOS_DATA } from './data/videosData';
import type { FaqItem, RouteState } from './types';

/**
 * ماژول مرکزی سئوی سایت (Client-Side & Build-time Prerender SEO)
 *
 * برای هر مسیر، عنوان، توضیحات متا، canonical، برچسب‌های Open Graph / Twitter
 * و داده‌های ساختاریافته JSON-LD معتبر را به‌روزرسانی می‌کند.
 */

export const SITE_URL = 'https://zoojdarman.ir';
export const SITE_NAME = 'مرکز تخصصی زوج درمان مهناز خوینی (zoojdarman.ir)';

const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOT_FOUND_ROBOTS = 'noindex, follow';
const DEFAULT_IMAGE = '/images/og-cover.jpg';
const THERAPIST_ID = `${SITE_URL}/#therapist`;
const CLINIC_ID = `${SITE_URL}/#clinic`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PARENT_CLINIC_ID = 'https://peyvandamn.ir/#organization';
const PARENT_CLINIC_URL = 'https://peyvandamn.ir';
const PARENT_THERAPIST_URL = 'https://peyvandamn.ir/author/mkhoini/';
const PCOIRAN_MEMBER_URL =
  'https://my.pcoiran.ir/member/34627/681f39aa-c089-4d04-8ac8-9f06fb220300/';
const ENAMAD_URL =
  'https://trustseal.enamad.ir/?id=643054&Code=nx981iXskBJv092Gl1DLZ7th8oSh1hI2';
const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/b9dx9xeA69wJJPzd6';

const HOME_TITLE = 'زوج درمان | مشاوره زوج درمانی در تهران و آنلاین | مهناز خوینی';
const HOME_DESCRIPTION =
  'زوج درمانگر خوب در تهران (حضوری) و مشاوره آنلاین زوج درمانی در کرج، مشهد، اصفهان و خارج کشور با مهناز خوینی. درمان خیانت، طلاق عاطفی، خودسنجی رایگان رابطه و پاسخ مستقل دو شریک با تمرکز بر ایمنی.';

export interface SeoBreadcrumbItem {
  name: string;
  /** آدرس نسبی؛ برای صفحه جاری خالی بگذارید */
  path?: string;
}

export interface SeoPage {
  title: string;
  description: string;
  /** آدرس نسبی مسیر، مثلاً `/articles/foo` */
  path: string;
  image?: string;
  ogType?: 'website' | 'article';
  robots?: string;
  skipCanonical?: boolean;
  webPageType?: string | string[];
  mainEntity?: Record<string, unknown>;
  webPageExtras?: Record<string, unknown>;
  breadcrumb?: SeoBreadcrumbItem[];
  /** گره‌های اضافی JSON-LD (Article، Service، Quiz و…) */
  jsonLd?: Record<string, unknown>[];
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function removeLink(rel: string): void {
  document.head.querySelector(`link[rel="${rel}"]`)?.remove();
}

/** یک گره JSON-LD با شناسه مشخص را در <head> قرار می‌دهد یا جایگزین می‌کند */
export function setJsonLd(id: string, data: unknown): void {
  let el = document.head.querySelector<HTMLScriptElement>(`script#${id}`);
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.setAttribute('type', 'application/ld+json');
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function removeJsonLd(id: string): void {
  document.head.querySelector(`script#${id}`)?.remove();
}

/**
 * ثبت داده‌های ساختاریافته FAQPage برای پرسش‌وپاسخ‌هایی که همان لحظه
 * در صفحه رندر می‌شوند. تابع برگشتی، اسکریپت را هنگام ترک کامپوننت پاک می‌کند.
 */
export function registerFaqSchema(faqs: FaqItem[]): () => void {
  const url = absoluteUrl(window.location.pathname || '/');
  setJsonLd('seo-faq', faqPageNode(faqs, url));
  return () => removeJsonLd('seo-faq');
}

/** گره FAQPage از پرسش‌وپاسخ‌های واقعیِ در حال نمایش در صفحه */
export function faqPageNode(faqs: FaqItem[], pageUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faqpage`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}

function webPageNode(page: SeoPage, url: string, image: string): Record<string, unknown> {
  return {
    '@type': page.webPageType ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'fa-IR',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': THERAPIST_ID },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: image,
    },
    ...(page.mainEntity ? { mainEntity: page.mainEntity } : {}),
    ...(page.webPageExtras ?? {}),
  };
}

function breadcrumbNode(items: SeoBreadcrumbItem[], currentUrl: string): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path ? absoluteUrl(item.path) : currentUrl,
    })),
  };
}

/** عنوان را با نام برند می‌سازد؛ اگر از قبل برند داشته باشد تکرار نمی‌شود */
function withBrand(title: string): string {
  return title.includes('مهناز خوینی') ? title : `${title} | مهناز خوینی`;
}

function notFoundSeo(): SeoPage {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  return {
    title: 'صفحه یافت نشد | مهناز خوینی',
    description:
      'این صفحه وجود ندارد یا آدرس آن تغییر کرده است. از صفحه اصلی، بانک مقالات یا ابزارهای خودسنجی رابطه بازدید کنید.',
    path,
    robots: NOT_FOUND_ROBOTS,
    skipCanonical: true,
    breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'صفحه یافت نشد' }],
  };
}

/* ------------------------------------------------------------------ */
/* اعمال تنظیمات سئو روی <head>                                      */
/* ------------------------------------------------------------------ */

export function applySeo(page: SeoPage): void {
  const url = absoluteUrl(page.path);
  const image = absoluteUrl(page.image ?? DEFAULT_IMAGE);

  document.title = page.title;

  upsertMeta('name', 'description', page.description);
  upsertMeta('name', 'robots', page.robots ?? DEFAULT_ROBOTS);
  if (page.skipCanonical) {
    removeLink('canonical');
  } else {
    upsertLink('canonical', url);
  }

  // Open Graph / WhatsApp & Instagram preview
  upsertMeta('property', 'og:title', page.title);
  upsertMeta('property', 'og:description', page.description);
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:type', page.ogType ?? 'website');
  upsertMeta('property', 'og:image', image);

  // Twitter Card
  upsertMeta('name', 'twitter:title', page.title);
  upsertMeta('name', 'twitter:description', page.description);
  upsertMeta('name', 'twitter:url', url);
  upsertMeta('name', 'twitter:image', image);

  const graph: Record<string, unknown>[] = [webPageNode(page, url, image)];
  if (page.jsonLd?.length) graph.push(...page.jsonLd);
  if (page.breadcrumb && page.breadcrumb.length > 0) {
    graph.push(breadcrumbNode(page.breadcrumb, url));
  }

  setJsonLd('seo-page', { '@context': 'https://schema.org', '@graph': graph });
}

/* ------------------------------------------------------------------ */
/* تبدیل مسیر (Route) به پیکربندی سئو                                */
/* ------------------------------------------------------------------ */

const JALALI_MONTHS = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];

/** تبدیل تاریخ هجری شمسی به میلادی (الگوریتم استاندارد jalaali) */
function jalaliToGregorian(
  jy: number,
  jm: number,
  jd: number
): { year: number; month: number; day: number } {
  const shiftedYear = jy + 1595;
  let days =
    -355668 +
    365 * shiftedYear +
    Math.floor(shiftedYear / 33) * 8 +
    Math.floor(((shiftedYear % 33) + 3) / 4) +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
  let gy = 400 * Math.floor(days / 146097);
  days %= 146097;
  if (days > 36524) {
    days--;
    gy += 100 * Math.floor(days / 36524);
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    gy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  let gd = days + 1;
  const isLeap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
  const monthDays = [0, 31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let gm = 1;
  for (; gm <= 12 && gd > monthDays[gm]; gm++) gd -= monthDays[gm];
  return { year: gy, month: gm, day: gd };
}

function isLeapJalali(jy: number): boolean {
  // Standard jalaali leap-year rule.
  const a = (jy + 1595) % 33;
  return [1, 5, 9, 13, 17, 22, 26, 30].includes(a);
}

function jalaliMonthLength(jy: number, jm: number): number {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  return isLeapJalali(jy) ? 30 : 29;
}

function isValidGregorianDate(year: number, month: number, day: number): boolean {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
  if (month < 1 || month > 12 || day < 1) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * تاریخ مقاله را از قالب‌های «۲۲ آبان ۱۴۰۵»، «آبان ۱۴۰۵» یا ISO به ISO تبدیل می‌کند.
 * اگر روز ذکر نشده باشد، اول ماه در نظر گرفته می‌شود.
 */
export function parsePersianDateToIso(raw?: string): string | undefined {
  if (!raw) return undefined;
  const toEn = (s: string) =>
    s
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  const normalized = toEn(raw).trim();

  // ISO date or datetime: validate without changing meaning.
  const isoDateMatch = normalized.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoDateMatch) {
    const [, y, m, d] = isoDateMatch;
    if (!isValidGregorianDate(Number(y), Number(m), Number(d))) return undefined;
    return `${y}-${m}-${d}T10:00:00+03:30`;
  }
  const isoDateTimeMatch = normalized.match(/^(\d{4})-(\d{2})-(\d{2})T.+$/);
  if (isoDateTimeMatch) {
    const [, y, m, d] = isoDateTimeMatch;
    if (!isValidGregorianDate(Number(y), Number(m), Number(d))) return undefined;
    return normalized;
  }

  // Jalali (Persian) date: "22 آبان 1405" or "آبان 1405".
  const yearMatch = normalized.match(/(1[34]\d{2})/);
  const monthIndex = JALALI_MONTHS.findIndex((m) => normalized.includes(m));
  if (!yearMatch || monthIndex === -1) return undefined;
  const jy = Number(yearMatch[1]);
  const jm = monthIndex + 1;
  const withoutYear = normalized.replace(yearMatch[1], ' ');
  const dayMatch = withoutYear.match(/(\d{1,2})/);
  const jd = dayMatch ? Number(dayMatch[1]) : 1;
  if (!Number.isInteger(jd) || jd < 1 || jd > jalaliMonthLength(jy, jm)) return undefined;
  const { year, month, day: gregDay } = jalaliToGregorian(jy, jm, jd);
  if (!isValidGregorianDate(year, month, gregDay)) return undefined;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${year}-${pad(month)}-${pad(gregDay)}T10:00:00+03:30`;
}

function articleSchema(slug: string, url: string): Record<string, unknown>[] {
  const article = getArticleMetaBySlug(slug);
  if (!article) return [];
  const keywords = Array.from(
    new Set([
      article.category,
      ...(article.targetKeywords || []),
      'زوج درمانی',
      'مهناز خوینی',
      'روانشناسی بالینی',
    ])
  );
  const dateModified = parsePersianDateToIso(article.updatedAt);
  const datePublished = (article as { publishedAt?: string }).publishedAt
    ? parsePersianDateToIso((article as { publishedAt?: string }).publishedAt)
    : undefined;
  return [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: article.h1 || article.title,
      description: article.description,
      image: absoluteUrl(DEFAULT_IMAGE),
      inLanguage: 'fa-IR',
      mainEntityOfPage: { '@id': `${url}#webpage` },
      ...(datePublished ? { datePublished } : {}),
      ...(dateModified ? { dateModified } : {}),
      wordCount: article.wordCount,
      keywords,
      publishingPrinciples: `${SITE_URL}/privacy-policy`,
      author: {
        '@type': 'Person',
        '@id': THERAPIST_ID,
        name: 'مهناز خوینی',
        jobTitle: 'کارشناس ارشد روان‌شناسی عمومی و زوج‌درمانگر بالینی',
        url: `${SITE_URL}/about`,
        sameAs: ['https://my.pcoiran.ir/member/34627/681f39aa-c089-4d04-8ac8-9f06fb220300/', PARENT_THERAPIST_URL],
      },
      reviewedBy: {
        '@id': THERAPIST_ID,
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#clinic`,
        name: 'مرکز تخصصی زوج درمان مهناز خوینی',
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/images/logo-512.png`,
          width: 512,
          height: 512,
        },
      },
      articleSection: article.category,
    },
  ];
}

function serviceSchema(slug: string, url: string): Record<string, unknown>[] {
  const service = getServiceMetaBySlug(slug);
  if (!service) return [];
  return [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.h1 || service.title,
      description: service.description,
      url,
      inLanguage: 'fa-IR',
      category: service.category || 'خدمات تخصصی زوج‌درمانی',
      serviceType: 'زوج‌درمانی، مشاوره خانواده و روانشناسی بالینی',
      provider: [{ '@id': THERAPIST_ID }, { '@id': PARENT_CLINIC_ID }],
      areaServed: [
        { '@type': 'City', name: 'تهران' },
        { '@type': 'Country', name: 'ایران' },
      ],
      availableLanguage: 'fa-IR',
      availableChannel: {
        '@type': 'ServiceChannel',
        name: 'رزرو نوبت تلفنی، واتساپ و فرم درخواست',
        serviceUrl: absoluteUrl('/contact'),
        servicePhone: [
          { '@type': 'ContactPoint', telephone: '+982144600980', contactType: 'appointments', availableLanguage: 'fa' },
          { '@type': 'ContactPoint', telephone: '+989199087264', contactType: 'appointments', availableLanguage: 'fa' },
        ],
        serviceLocation: {
          '@type': 'Place',
          name: 'کلینیک تخصصی روان‌شناسی پیوند امن',
          hasMap: GOOGLE_MAPS_URL,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'پونک، بلوار عدل شمالی، کوچه کربلایی',
            addressLocality: 'تهران',
            addressCountry: 'IR',
          },
        },
      },
      ...(service.relatedArticleSlugs && service.relatedArticleSlugs.length > 0
        ? {
            isRelatedTo: service.relatedArticleSlugs.map((aSlug) => absoluteUrl(`/articles/${aSlug}`)),
          }
        : {}),
    },
  ];
}

function testSchema(testSlug: string, url: string): Record<string, unknown>[] {
  const test = getTestMetaBySlug(testSlug);
  if (!test) return [];
  return [
    {
      '@type': 'Quiz',
      '@id': `${url}#quiz`,
      name: test.seoTitle,
      description: test.seoDescription,
      url,
      inLanguage: 'fa-IR',
      about: { '@type': 'Thing', name: 'سلامت رابطه زناشویی و زوج درمانی' },
      educationalLevel: 'عمومی',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'IRR',
        availability: 'https://schema.org/InStock',
      },
    },
  ];
}

function toolsHubSchema(url: string): Record<string, unknown>[] {
  return [
    {
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name: 'سامانه خودسنجی و تست آنلاین رابطه مهناز خوینی',
      alternateName: ['تست زوج درمانی آنلاین', 'آزمون انریچ آنلاین', 'تست سلامت رابطه زناشویی'],
      description:
        'مجموعه ابزارهای غیرتشخیصی و آموزشی خودسنجی رابطه شامل پرسشنامه رضایت زناشویی انریچ، ارزیابی آسیب خیانت، سبک دلبستگی و ۴ الگوی گاتمن.',
      url,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'All',
      inLanguage: 'fa-IR',
      author: {
        '@type': 'Person',
        '@id': THERAPIST_ID,
        name: 'مهناز خوینی',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'IRR',
        availability: 'https://schema.org/InStock',
      },
    },
  ];
}

function parentClinicNode(): Record<string, unknown> {
  return {
    '@type': ['MedicalClinic', 'Organization'],
    '@id': PARENT_CLINIC_ID,
    name: 'کلینیک تخصصی روان‌شناسی پیوند امن',
    alternateName: ['پيوند امن', 'مهناز خوینی زوج درمانگر | پيوند امن'],
    url: PARENT_CLINIC_URL,
    logo: {
      '@type': 'ImageObject',
      url: 'https://peyvandamn.ir/wp-content/uploads/2025/04/logoasl.webp',
    },
    telephone: '+989199087264',
    hasMap: GOOGLE_MAPS_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'پونک، بلوار عدل شمالی، کوچه کربلایی',
      addressLocality: 'تهران',
      addressRegion: 'منطقه ۲',
      addressCountry: 'IR',
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'پروانه مسئولیت فنی کلینیک روان‌شناسی',
        identifier: '1414083',
        url: PCOIRAN_MEMBER_URL,
        recognizedBy: {
          '@type': 'Organization',
          name: 'سازمان نظام روان‌شناسی و مشاوره جمهوری اسلامی ایران',
          url: 'https://pcoiran.ir',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'نماد اعتماد الکترونیکی (اینماد)',
        identifier: '643054',
        url: ENAMAD_URL,
        recognizedBy: {
          '@type': 'GovernmentOrganization',
          name: 'مرکز توسعه تجارت الکترونیکی (وزارت صمت)',
          url: 'https://enamad.ir',
        },
      },
    ],
    sameAs: [
      SITE_URL,
      GOOGLE_MAPS_URL,
      ENAMAD_URL,
      PCOIRAN_MEMBER_URL,
      'https://instagram.com/mahnaz.khoini',
      'https://t.me/MKHOINI',
      'https://www.aparat.com/Mahnaz.khoini_psychology',
      'https://youtube.com/@mahnaz.khoini',
    ],
  };
}

function therapistEntityNode(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': THERAPIST_ID,
    name: 'مهناز خوینی',
    alternateName: ['Mahnaz Khoini'],
    jobTitle: 'زوج‌درمانگر بالینی و مشاور خانواده (کارشناس ارشد روان‌شناسی عمومی)',
    description:
      'کارشناس ارشد روان‌شناسی عمومی، زوج‌درمانگر متمرکز بر رویکرد شناختی-رفتاری (CBT / CBCT) و طرحواره‌درمانی، مسئول فنی کلینیک پیوند امن با پروانه اشتغال ۱۴۱۴۰۸۳ سازمان نظام روان‌شناسی',
    identifier: '1414083',
    url: `${SITE_URL}/about`,
    mainEntityOfPage: `${SITE_URL}/about`,
    image: absoluteUrl('/images/mahnaz-khoini.jpg'),
    telephone: '+989199087264',
    email: 'Khoini.1988@gmail.com',
    knowsLanguage: ['fa', 'en'],
    publishingPrinciples: `${SITE_URL}/privacy-policy`,
    worksFor: { '@id': PARENT_CLINIC_ID },
    affiliation: [
      { '@id': CLINIC_ID },
      { '@id': PARENT_CLINIC_ID },
    ],
    memberOf: [
      {
        '@type': 'Organization',
        name: 'سازمان نظام روان‌شناسی و مشاوره جمهوری اسلامی ایران',
        url: PCOIRAN_MEMBER_URL,
      },
      { '@id': PARENT_CLINIC_ID },
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'پروانه اشتغال تخصصی روان‌شناسی',
        identifier: '1414083',
        url: PCOIRAN_MEMBER_URL,
        validThrough: '2028-04-20',
        recognizedBy: {
          '@type': 'Organization',
          name: 'سازمان نظام روان‌شناسی و مشاوره جمهوری اسلامی ایران',
          url: 'https://pcoiran.ir',
        },
        validIn: {
          '@type': 'AdministrativeArea',
          name: 'ایران',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'عضویت رسمی سازمان نظام روان‌شناسی و مشاوره ایران',
        identifier: '34627',
        url: PCOIRAN_MEMBER_URL,
        validThrough: '2028-04-20',
        recognizedBy: {
          '@type': 'Organization',
          name: 'سازمان نظام روان‌شناسی و مشاوره جمهوری اسلامی ایران',
          url: 'https://pcoiran.ir',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        educationalLevel: 'کارشناسی ارشد روان‌شناسی عمومی',
        url: PCOIRAN_MEMBER_URL,
        recognizedBy: {
          '@type': 'Organization',
          name: 'سازمان نظام روان‌شناسی و مشاوره جمهوری اسلامی ایران',
          url: 'https://pcoiran.ir',
        },
      },
    ],
    knowsAbout: [
      'زوج‌درمانی شناختی-رفتاری (CBCT)',
      'درمان شناختی-رفتاری (CBT)',
      'طرحواره‌درمانی زوجین',
      'مداخله در بحران و ترومای خیانت',
      'درمان طلاق عاطفی و بازسازی مهارت‌های ارتباطی',
      'ارزیابی و مشاوره پیش از ازدواج',
      'زوج‌درمانی آنلاین برای ایرانیان خارج از کشور',
      'روان‌شناسی بالینی و اصلاح خطاهای شناختی',
    ],
    sameAs: [
      PCOIRAN_MEMBER_URL,
      GOOGLE_MAPS_URL,
      PARENT_CLINIC_URL,
      PARENT_THERAPIST_URL,
      'https://instagram.com/mahnaz.khoini',
      'https://t.me/MKHOINI',
      'https://www.aparat.com/Mahnaz.khoini_psychology',
      'https://youtube.com/@mahnaz.khoini',
    ],
    workLocation: { '@id': CLINIC_ID },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'پونک، بلوار عدل شمالی، کوچه کربلایی',
      addressLocality: 'تهران',
      addressRegion: 'منطقه ۲',
      addressCountry: 'IR',
    },
  };
}

function clinicEntityNode(): Record<string, unknown> {
  return {
    '@type': ['MedicalBusiness', 'MedicalClinic'],
    '@id': CLINIC_ID,
    name: 'مرکز تخصصی زوج درمان مهناز خوینی',
    alternateName: ['کلینیک پیوند امن', 'سامانه تخصصی زوج‌درمانی کلینیک پیوند امن'],
    description:
      'پرتال تخصصی زوج درمان، مشاوره خیانت، درمان طلاق عاطفی و حل تعارضات زناشویی با رویکرد شناختی-رفتاری (CBCT) زیرمجموعه کلینیک پیوند امن تحت مسئولیت فنی مهناز خوینی (نظام ۱۴۱۴۰۸۳)',
    url: SITE_URL,
    parentOrganization: { '@id': PARENT_CLINIC_ID },
    branchOf: { '@id': PARENT_CLINIC_ID },
    publishingPrinciples: `${SITE_URL}/privacy-policy`,
    hasMap: GOOGLE_MAPS_URL,
    sameAs: [
      GOOGLE_MAPS_URL,
      PCOIRAN_MEMBER_URL,
      ENAMAD_URL,
      PARENT_CLINIC_URL,
      'https://instagram.com/mahnaz.khoini',
      'https://www.aparat.com/Mahnaz.khoini_psychology',
      'https://youtube.com/@mahnaz.khoini',
    ],
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/logo-512.png`,
      width: 512,
      height: 512,
    },
    image: absoluteUrl(DEFAULT_IMAGE),
    medicalSpecialty: 'Psychological',
    isAcceptingNewPatients: true,
    telephone: '+989199087264',
    email: 'Khoini.1988@gmail.com',
    priceRange: '$$',
    currenciesAccepted: 'IRR, USD, EUR, CAD, GBP, AED',
    paymentAccepted:
      'کارت‌خوان (POS)، واریز بانکی، پی‌پال (PayPal)، وایز (Wise)، کردیت‌کارت بین‌المللی، پذیرش فاکتور بیمه تکمیلی',
    founder: { '@id': THERAPIST_ID },
    employee: [{ '@id': THERAPIST_ID }],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'پروانه اشتغال تخصصی سازمان نظام روان‌شناسی و مشاوره',
        identifier: '1414083',
        url: PCOIRAN_MEMBER_URL,
        validThrough: '2028-04-20',
        recognizedBy: {
          '@type': 'Organization',
          name: 'سازمان نظام روان‌شناسی و مشاوره جمهوری اسلامی ایران',
          url: 'https://pcoiran.ir',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'نماد اعتماد الکترونیکی (اینماد)',
        identifier: '643054',
        url: ENAMAD_URL,
        recognizedBy: {
          '@type': 'GovernmentOrganization',
          name: 'مرکز توسعه تجارت الکترونیکی (وزارت صمت)',
          url: 'https://enamad.ir',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'مسئولیت فنی کلینیک تخصصی روان‌شناسی پیوند امن',
        url: PARENT_CLINIC_URL,
        recognizedBy: {
          '@type': 'Organization',
          name: 'سازمان نظام روان‌شناسی و مشاوره',
          url: 'https://pcoiran.ir',
        },
      },
    ],
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 35.7208,
      longitude: 51.3347,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'],
        opens: '11:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Thursday'],
        opens: '11:00',
        closes: '15:00',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+989199087264',
        contactType: 'reservations',
        areaServed: ['تهران', 'کرج', 'اصفهان', 'کرمان', 'شیراز', 'مشهد', 'IR', 'خارج از کشور'],
        availableLanguage: ['fa', 'en'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+982144600980',
        contactType: 'customer support',
        areaServed: 'IR',
        availableLanguage: ['fa'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'پونک، بلوار عدل شمالی، کوچه کربلایی',
      addressLocality: 'تهران',
      addressRegion: 'منطقه ۲',
      addressCountry: 'IR',
    },
  };
}

function homeJsonLdSchema(url: string): Record<string, unknown>[] {
  return [
    parentClinicNode(),
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url,
      name: 'مرکز تخصصی زوج درمان مهناز خوینی',
      alternateName: ['Zoojdarman', 'zoojdarman.ir'],
      description:
        'مرکز تخصصی زوج‌درمانی، مشاوره خیانت، درمان طلاق عاطفی و روان‌شناسی روابط؛ بخش تخصصی زوج‌درمانی کلینیک پیوند امن با مهناز خوینی (پروانه نظام ۱۴۱۴۰۸۳)',
      inLanguage: 'fa-IR',
      publisher: { '@id': PARENT_CLINIC_ID },
      creator: { '@id': THERAPIST_ID },
    },
    therapistEntityNode(),
    clinicEntityNode(),
    {
      '@type': 'ItemList',
      '@id': `${url}#sitelinks`,
      name: 'خدمات و بخش‌های اصلی مرکز زوج درمان',
      itemListElement: [
        {
          '@type': 'SiteNavigationElement',
          position: 1,
          name: 'راهنمای آموزشی انتخاب زوج‌درمانگر در تهران',
          url: `${SITE_URL}/services/couples-therapy`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 2,
          name: 'مشاوره خیانت و بازسازی اعتماد',
          url: `${SITE_URL}/services/infidelity-counseling`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 3,
          name: 'خودسنجی و تست آنلاین رابطه',
          url: `${SITE_URL}/tools`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 4,
          name: 'راهنمای آموزشی تعرفه جلسات',
          url: `${SITE_URL}/fees`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 5,
          name: 'بانک مقالات تخصصی رابطه',
          url: `${SITE_URL}/articles`,
        },
      ],
    },
  ];
}

function videosMainEntity(url: string): Record<string, unknown> {
  return {
    '@type': 'ItemList',
    itemListElement: VIDEOS_DATA.map((v, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'VideoObject',
        '@id': `${url}#video-${v.id}`,
        name: v.title,
        description: v.description,
        thumbnailUrl: [absoluteUrl(v.thumbnail)],
        contentUrl: v.youtubeUrl,
        embedUrl: v.youtubeEmbedUrl,
        inLanguage: 'fa-IR',
        author: { '@id': THERAPIST_ID },
        publisher: { '@id': CLINIC_ID },
      },
    })),
  };
}

export function seoForRoute(route: RouteState): SeoPage {
  switch (route.type) {
    case 'videos': {
      const url = absoluteUrl('/videos');
      return {
        title: 'ویدیوهای آموزشی و برنامه‌های آپارات و یوتیوب | مهناز خوینی',
        description:
          'مشاهده کارگاه‌ها و فیلم‌های آموزشی زوج‌درمانی، مشاوره خیانت، درمان طلاق عاطفی و مهارت‌های ارتباطی مهناز خوینی در آپارات و یوتیوب.',
        path: '/videos',
        webPageType: 'CollectionPage',
        mainEntity: videosMainEntity(url),
        webPageExtras: {
          name: 'ویدیوهای آموزشی و کارگاه‌های روان‌شناسی مهناز خوینی',
        },
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'ویدیوهای آموزشی و رسانه' }],
      };
    }

    case 'home': {
      const path = '/';
      const hasSearchQuery =
        typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('s');
      return {
        title: HOME_TITLE,
        description: HOME_DESCRIPTION,
        path,
        robots: hasSearchQuery ? NOT_FOUND_ROBOTS : DEFAULT_ROBOTS,
        jsonLd: homeJsonLdSchema(absoluteUrl(path)),
      };
    }

    case 'article': {
      const article = getArticleMetaBySlug(route.slug);
      if (!article) return notFoundSeo();
      const path = `/articles/${article.slug}`;
      return {
        title: withBrand(article.title),
        description: article.description,
        path,
        ogType: 'article',
        breadcrumb: [
          { name: 'صفحه اصلی', path: '/' },
          { name: 'راهنمای رابطه و مقالات', path: '/articles' },
          { name: article.h1 || article.title },
        ],
        jsonLd: articleSchema(article.slug, absoluteUrl(path)),
      };
    }

    case 'articles':
      return {
        title: 'بانک مقالات تخصصی زوج درمان، خیانت و بهبود روابط عاطفی | مهناز خوینی',
        description:
          '۶۳ مقاله تخصصی زوج درمان، خیانت، طلاق عاطفی، سردی رابطه و حل تعارض با رویکردهای شناختی-رفتاری (CBCT)، طرحواره‌درمانی و گاتمن؛ مطالعه رایگان و جستجوی موضوعی.',
        path: '/articles',
        webPageType: 'CollectionPage',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: articlesMeta.length,
          itemListElement: articlesMeta.map((a, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: absoluteUrl(`/articles/${a.slug}`),
            name: a.h1 || a.title,
          })),
        },
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'مقالات و راهنما' }],
      };

    case 'service': {
      const service = getServiceMetaBySlug(route.slug);
      if (!service) return notFoundSeo();
      const path = `/services/${service.slug}`;
      return {
        title: withBrand(service.title),
        description: service.description,
        path,
        breadcrumb: [
          { name: 'صفحه اصلی', path: '/' },
          { name: 'خدمات تخصصی', path: '/services' },
          { name: service.h1 || service.title },
        ],
        jsonLd: [...serviceSchema(service.slug, absoluteUrl(path)), therapistEntityNode(), parentClinicNode()],
      };
    }

    case 'services':
      return {
        title: 'خدمات زوج درمانی، مشاوره خیانت، طلاق و قبل از ازدواج | مهناز خوینی',
        description:
          'راهنمای آموزشی ۶ موضوع زوج‌درمانی، خیانت، طلاق، پیش از ازدواج، الگوهای رابطه و مشاوره آنلاین؛ رزرو جلسه در کلینیک پیوند امن.',
        path: '/services',
        webPageType: 'CollectionPage',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: servicesMeta.length,
          itemListElement: servicesMeta.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: absoluteUrl(`/services/${s.slug}`),
            name: s.h1 || s.title,
          })),
        },
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'خدمات تخصصی' }],
      };

    case 'singleTest': {
      const test = getTestMetaBySlug(route.testSlug);
      if (!test) return notFoundSeo();
      const path = `/tests/${test.slug}`;
      return {
        title: test.seoTitle,
        description: test.seoDescription,
        path,
        breadcrumb: [
          { name: 'صفحه اصلی', path: '/' },
          { name: 'خودسنجی رابطه', path: '/tools' },
          { name: test.title },
        ],
        jsonLd: testSchema(test.slug, absoluteUrl(path)),
      };
    }

    case 'tools':
      return {
        title: 'تست زوج درمانی آنلاین رایگان و خودسنجی رابطه | مهناز خوینی',
        description:
          'سامانه خودسنجی آنلاین رابطه مهناز خوینی: انریچ، آسیب خیانت (PISD)، الگوی گاتمن، سبک دلبستگی و ۵ زبان عشق.',
        path: '/tools',
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'تست زوج درمانی آنلاین' }],
        jsonLd: toolsHubSchema(absoluteUrl('/tools')),
      };

    case 'fees':
      return {
        title: 'راهنمای آموزشی تعرفه زوج‌درمانی و بیمه تکمیلی | مهناز خوینی',
        description:
          'تعرفه مصوب زوج درمانی، مشاوره خیانت و پیش از ازدواج، شرایط فاکتور بیمه تکمیلی، پرداخت ارزی و راهنمای برنامه‌ریزی جلسات.',
        path: '/fees',
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'تعرفه و هزینه جلسات' }],
      };

    case 'topics':
      return {
        title: 'دانشنامه موضوعات و پرسش‌های زوج‌درمانی | مهناز خوینی',
        description:
          'راهنمای جامع موضوعات و پرسش‌های مراجعان زوج‌درمانی؛ انتخاب مقاله یا خدمت مناسب مشاجرات مکرر، خیانت، سردی رابطه و تصمیم‌گیری درباره طلاق.',
        path: '/topics',
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'موضوعات پرجستجو' }],
      };

    case 'about':
      return {
        title: 'درباره مهناز خوینی | زوج درمانگر بالینی (نظام ۱۴۱۴۰۸۳)',
        description:
          'مهناز خوینی، کارشناس ارشد روان‌شناسی عمومی (پروانه ۱۴۱۴۰۸۳)، مسئول فنی کلینیک پیوند امن و زوج‌درمانگر رویکرد شناختی-رفتاری (CBCT)؛ رزرو مشاوره حضوری تهران و آنلاین.',
        path: '/about',
        webPageType: 'ProfilePage',
        mainEntity: therapistEntityNode(),
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'درباره مهناز خوینی' }],
        jsonLd: [clinicEntityNode(), parentClinicNode()],
      };

    case 'process':
      return {
        title: 'مراحل ۴ گانه زوج درمان شناختی-رفتاری (CBCT) | مهناز خوینی',
        description:
          'فرآیند گام‌به‌گام زوج درمان شناختی-رفتاری: ارزیابی و شناخت خطاهای شناختی، تنش‌زدایی رفتاری، آموزش حل مسئله و تثبیت دستاوردها برای پایداری رابطه زناشویی.',
        path: '/process',
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'مراحل درمان' }],
      };

    case 'faq':
      return {
        title: 'پرسش‌های متداول جلسات زوج درمان و مشاوره رابطه | مهناز خوینی',
        description:
          'پاسخ پرتکرارترین پرسش‌های مراجعان درباره مدت و تعداد جلسات زوج درمان، محرمانگی، مشاوره آنلاین، خیانت و شرایط نوبت‌دهی.',
        path: '/faq',
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'پرسش‌های متداول' }],
      };

    case 'contact':
      return {
        title: 'رزرو نوبت زوج درمانی و تماس | مهناز خوینی',
        description:
          'رزرو وقت حضوری در تهران و مشاوره آنلاین سراسر جهان؛ آدرس کلینیک پیوند امن، ساعات کاری، تماس مستقیم و هماهنگی نوبت.',
        path: '/contact',
        webPageType: 'ContactPage',
        mainEntity: { '@id': CLINIC_ID },
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'تماس و نوبت‌دهی' }],
        jsonLd: [clinicEntityNode(), therapistEntityNode(), parentClinicNode()],
      };

    case 'bestTherapist': {
      const path = '/best-couples-therapist-tehran';
      return {
        title: 'معیارهای انتخاب زوج درمانگر خوب در تهران و آنلاین | مهناز خوینی',
        description:
          'راهنمای انتخاب زوج درمانگر خوب در تهران و آنلاین؛ پروانه رسمی ۱۴۱۴۰۸۳ نظام روانشناسی، رویکردهای شناختی-رفتاری (CBCT) و گاتمن و کلینیک منطقه ۲ تهران.',
        path,
        webPageType: 'MedicalWebPage',
        webPageExtras: {
          name: 'راهنمای انتخاب زوج درمانگر خوب در تهران و آنلاین',
          author: { '@id': THERAPIST_ID },
          reviewedBy: { '@id': THERAPIST_ID },
          publisher: { '@id': CLINIC_ID },
        },
        breadcrumb: [
          { name: 'صفحه اصلی', path: '/' },
          { name: 'راهنمای انتخاب زوج درمانگر' },
        ],
        jsonLd: [therapistEntityNode(), clinicEntityNode()],
      };
    }

    case 'privacy':
      return {
        title: 'حریم خصوصی و محرمانگی | سامانه زوج درمان zoojdarman.ir',
        description:
          'تعهد مرکز تخصصی زوج درمان مهناز خوینی به محرمانگی جلسات بالینی، حفظ داده‌های مراجعان و تطابق با موازین سازمان نظام روان‌شناسی و مشاوره.',
        path: '/privacy-policy',
        webPageExtras: {
          name: 'منشور محرمانگی بالینی و حریم خصوصی کلینیک پیوند امن',
          publisher: { '@id': CLINIC_ID },
        },
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'حریم خصوصی' }],
        jsonLd: [clinicEntityNode()],
      };

    case 'city': {
      const city = getCityMetaBySlug(route.citySlug);
      if (!city) return notFoundSeo();
      const path = `/cities/${city.slug}`;
      const url = absoluteUrl(path);
      return {
        title: city.title,
        description: city.metaDescription,
        path,
        breadcrumb: [
          { name: 'صفحه اصلی', path: '/' },
          { name: 'مراکز و شهرهای ایران', path: '/cities' },
          { name: `زوج درمانی در ${city.cityName}` },
        ],
        jsonLd: [
          {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: `راهنمای آموزشی زوج‌درمانی برای زوج‌های ${city.cityName}`,
            description: city.metaDescription,
            url,
            inLanguage: 'fa-IR',
            serviceType: 'زوج‌درمانی آنلاین، مشاوره خیانت و حل تعارضات زناشویی',
            provider: {
              '@type': 'MedicalBusiness',
              '@id': `${SITE_URL}/#clinic`,
              name: 'مرکز تخصصی زوج درمان مهناز خوینی',
              telephone: '+989199087264',
              parentOrganization: { '@id': PARENT_CLINIC_ID },
            },
            areaServed: {
              '@type': 'City',
              name: city.cityName,
            },
            availableLanguage: 'fa-IR',
          },
        ],
      };
    }

    case 'cities':
      return {
        title: 'راهنمای آموزشی زوج‌درمانی برای شهرهای ایران؛ معیارهای انتخاب درمانگر | مهناز خوینی',
        description:
          'راهنمای آموزشی انتخاب زوج‌درمانگر برای تهران، کرج، مشهد، اصفهان، شیراز، تبریز، اهواز، رشت و کرمان؛ رزرو جلسه در کلینیک پیوند امن.',
        path: '/cities',
        webPageType: 'CollectionPage',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: CITIES_META.length,
          itemListElement: CITIES_META.map((c, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: absoluteUrl(`/cities/${c.slug}`),
            name: c.h1 || c.title,
          })),
        },
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'مراکز و شهرهای ایران' }],
      };

    case 'country': {
      const country = getCountryMetaBySlug(route.countrySlug);
      if (!country) return notFoundSeo();
      const path = `/countries/${country.slug}`;
      const url = absoluteUrl(path);
      return {
        title: country.title,
        description: country.metaDescription,
        path,
        breadcrumb: [
          { name: 'صفحه اصلی', path: '/' },
          { name: 'کشورها و ایرانیان خارج از کشور', path: '/countries' },
          { name: `زوج درمانی آنلاین در ${country.countryNameFa}` },
        ],
        jsonLd: [
          {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: `راهنمای آموزشی زوج‌درمانی آنلاین برای ایرانیان مقیم ${country.countryNameFa}`,
            description: country.metaDescription,
            url,
            inLanguage: 'fa-IR',
            serviceType: 'زوج‌درمانی آنلاین بین‌المللی به زبان فارسی',
            provider: {
              '@type': 'MedicalBusiness',
              '@id': `${SITE_URL}/#clinic`,
              name: 'مرکز تخصصی زوج درمان مهناز خوینی',
              telephone: '+989199087264',
              parentOrganization: { '@id': PARENT_CLINIC_ID },
            },
            areaServed: {
              '@type': 'Country',
              name: country.countryNameFa,
            },
            availableLanguage: 'fa-IR',
          },
        ],
      };
    }

    case 'countries':
      return {
        title: 'راهنمای آموزشی زوج‌درمانی آنلاین برای ایرانیان خارج از کشور | مهناز خوینی',
        description:
          'راهنمای آموزشی مشاوره آنلاین فارسی‌زبان برای ایرانیان مقیم کانادا، آمریکا، آلمان، انگلیس، استرالیا، امارات، سوئد و ترکیه؛ رزرو در کلینیک پیوند امن.',
        path: '/countries',
        webPageType: 'CollectionPage',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: COUNTRIES_META.length,
          itemListElement: COUNTRIES_META.map((co, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: absoluteUrl(`/countries/${co.slug}`),
            name: co.h1 || co.title,
          })),
        },
        breadcrumb: [{ name: 'صفحه اصلی', path: '/' }, { name: 'کشورها و ایرانیان خارج از کشور' }],
      };

    case '404':
    default:
      return notFoundSeo();
  }
}
