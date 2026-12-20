export const PARENT_CLINIC_BASE_URL = 'https://peyvandamn.ir';
export const PARENT_CLINIC_ORG_ID = 'https://peyvandamn.ir/#organization';
export const PARENT_THERAPIST_ID = 'https://peyvandamn.ir/author/mkhoini/';

export function withParentUtm(path = '/', campaign = 'brand_bridge'): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${PARENT_CLINIC_BASE_URL}${cleanPath}?utm_source=zoojdarman&utm_medium=referral&utm_campaign=${encodeURIComponent(
    campaign
  )}`;
}

/**
 * زوج‌درمان سایت آموزشی است؛ رزرو و صفحات خدماتی روی کلینیک پیوند امن
 * (peyvandamn.ir) قرار دارند و هر موضوع آموزشی به صفحه برنده متناظر لینک می‌دهد.
 */
export const PARENT_CLINIC_LINKS = {
  home: withParentUtm('/', 'footer_brand'),
  portal: withParentUtm('/panel/', 'client_portal'),
  aboutClinic: withParentUtm('/مهنازخوینی/', 'about_clinic'),
  contact: withParentUtm('/contact-us/', 'contact_booking'),
  pricing: withParentUtm('/pricing/', 'pricing'),
  couplesTherapy: withParentUtm('/زوج-درمانی/', 'service_couples'),
  couplesTherapyTehran: withParentUtm('/couple-therapy-tehran/', 'service_couples_tehran'),
  premarital: withParentUtm('/پیش-از-ازدواج/', 'service_premarital'),
  infidelity: withParentUtm('/خیانت/', 'service_infidelity'),
  divorce: withParentUtm('/طلاق/', 'service_divorce'),
  familyCounseling: withParentUtm('/خانواده/', 'family_referral'),
  groupCounseling: withParentUtm('/گروه-درمانی/', 'group_referral'),
  individual: withParentUtm('/individual-counseling-services/', 'service_individual'),
  online: withParentUtm('/online-and-telephone-psychology/', 'service_online'),
  iraniansAbroad: withParentUtm(
    '/psychological-counseling-for-iranians-abroad/',
    'service_abroad'
  ),
  onlineStore: withParentUtm('/online-store/', 'courses_referral'),
} as const;

export interface ParentClinicLink {
  url: string;
  label: string;
}

const SERVICE_PARENT_MAP: Record<string, ParentClinicLink> = {
  'couples-therapy': {
    url: PARENT_CLINIC_LINKS.couplesTherapy,
    label: 'رزرو زوج‌درمانی در کلینیک پیوند امن',
  },
  'infidelity-counseling': {
    url: PARENT_CLINIC_LINKS.infidelity,
    label: 'مشاوره خیانت و بازسازی اعتماد در کلینیک پیوند امن',
  },
  'divorce-counseling': {
    url: PARENT_CLINIC_LINKS.divorce,
    label: 'مشاوره طلاق و تصمیم‌گیری آگاهانه در کلینیک پیوند امن',
  },
  'premarital-counseling': {
    url: PARENT_CLINIC_LINKS.premarital,
    label: 'مشاوره پیش از ازدواج در کلینیک پیوند امن',
  },
  'online-counseling': {
    url: PARENT_CLINIC_LINKS.iraniansAbroad,
    label: 'مشاوره روانشناسی ایرانیان خارج از کشور در پیوند امن',
  },
  'relationship-patterns-therapy': {
    url: PARENT_CLINIC_LINKS.groupCounseling,
    label: 'گروه‌درمانی و درمان الگوهای رابطه در پیوند امن',
  },
};

export function getParentServiceLink(serviceSlug: string): ParentClinicLink {
  return (
    SERVICE_PARENT_MAP[serviceSlug] || {
      url: PARENT_CLINIC_LINKS.home,
      label: 'مشاهده کلینیک تخصصی پیوند امن (peyvandamn.ir)',
    }
  );
}

export type ParentLinkTopic =
  | 'couples'
  | 'tehran'
  | 'premarital'
  | 'infidelity'
  | 'divorce'
  | 'family'
  | 'individual'
  | 'online'
  | 'abroad'
  | 'general';

const TOPIC_PARENT_LINKS: Record<ParentLinkTopic, ParentClinicLink[]> = {
  couples: [
    { url: PARENT_CLINIC_LINKS.couplesTherapy, label: 'رزرو زوج‌درمانی در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.pricing, label: 'تعرفه جلسات مشاوره پیوند امن' },
    { url: PARENT_CLINIC_LINKS.contact, label: 'تماس و رزرو نوبت پیوند امن' },
  ],
  tehran: [
    {
      url: PARENT_CLINIC_LINKS.couplesTherapyTehran,
      label: 'زوج‌درمانی حضوری در تهران (پونک) در پیوند امن',
    },
    { url: PARENT_CLINIC_LINKS.couplesTherapy, label: 'رزرو زوج‌درمانی در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.contact, label: 'تماس و رزرو نوبت پیوند امن' },
  ],
  premarital: [
    { url: PARENT_CLINIC_LINKS.premarital, label: 'مشاوره پیش از ازدواج در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.pricing, label: 'تعرفه جلسات مشاوره پیوند امن' },
    { url: PARENT_CLINIC_LINKS.contact, label: 'تماس و رزرو نوبت پیوند امن' },
  ],
  infidelity: [
    {
      url: PARENT_CLINIC_LINKS.infidelity,
      label: 'مشاوره خیانت و بازسازی اعتماد در کلینیک پیوند امن',
    },
    { url: PARENT_CLINIC_LINKS.couplesTherapy, label: 'رزرو زوج‌درمانی در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.contact, label: 'تماس و رزرو نوبت پیوند امن' },
  ],
  divorce: [
    {
      url: PARENT_CLINIC_LINKS.divorce,
      label: 'مشاوره طلاق و تصمیم‌گیری آگاهانه در کلینیک پیوند امن',
    },
    { url: PARENT_CLINIC_LINKS.familyCounseling, label: 'مشاوره خانواده در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.contact, label: 'تماس و رزرو نوبت پیوند امن' },
  ],
  family: [
    { url: PARENT_CLINIC_LINKS.familyCounseling, label: 'مشاوره خانواده در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.couplesTherapy, label: 'رزرو زوج‌درمانی در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.contact, label: 'تماس و رزرو نوبت پیوند امن' },
  ],
  individual: [
    { url: PARENT_CLINIC_LINKS.individual, label: 'مشاوره فردی در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.online, label: 'مشاوره آنلاین و تلفنی پیوند امن' },
    { url: PARENT_CLINIC_LINKS.contact, label: 'تماس و رزرو نوبت پیوند امن' },
  ],
  online: [
    { url: PARENT_CLINIC_LINKS.online, label: 'مشاوره آنلاین و تلفنی پیوند امن' },
    { url: PARENT_CLINIC_LINKS.couplesTherapy, label: 'رزرو زوج‌درمانی در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.pricing, label: 'تعرفه جلسات مشاوره پیوند امن' },
  ],
  abroad: [
    {
      url: PARENT_CLINIC_LINKS.iraniansAbroad,
      label: 'مشاوره روانشناسی ایرانیان خارج از کشور در پیوند امن',
    },
    { url: PARENT_CLINIC_LINKS.online, label: 'مشاوره آنلاین و تلفنی پیوند امن' },
    { url: PARENT_CLINIC_LINKS.contact, label: 'تماس و رزرو نوبت پیوند امن' },
  ],
  general: [
    { url: PARENT_CLINIC_LINKS.couplesTherapy, label: 'رزرو زوج‌درمانی در کلینیک پیوند امن' },
    { url: PARENT_CLINIC_LINKS.aboutClinic, label: 'آشنایی با مهناز خوینی در پیوند امن' },
    { url: PARENT_CLINIC_LINKS.contact, label: 'تماس و رزرو نوبت پیوند امن' },
  ],
};

export function getParentLinksForTopic(topic: ParentLinkTopic): ParentClinicLink[] {
  return TOPIC_PARENT_LINKS[topic] ?? TOPIC_PARENT_LINKS.general;
}

/** نگاشت اسلاگ/دسته مقاله آموزشی به موضوع خدمت متناظر در پیوند امن. */
export function parentTopicForArticle(slug: string, category = ''): ParentLinkTopic {
  const haystack = `${slug} ${category}`.toLowerCase();
  if (/premarital|پیش از ازدواج/.test(haystack)) return 'premarital';
  if (/infidelity|cheating|خیانت/.test(haystack)) return 'infidelity';
  if (/divorce|طلاق/.test(haystack)) return 'divorce';
  if (/tehran|تهران/.test(haystack)) return 'tehran';
  if (/online|phone|آنلاین|تلفنی/.test(haystack)) return 'online';
  if (/family|خانواده/.test(haystack)) return 'family';
  if (/couples-therapy-/.test(haystack)) return 'online';
  return 'couples';
}
