/**
 * Conservative safety screening for relationship content.
 *
 * Used before offering joint conversation prompts or AI-assisted phrasing.
 * In any high-risk case we do NOT suggest joint discussion; instead we show
 * safety resources and advise professional support.
 */

export type SafetyLevel = 'safe' | 'caution' | 'high-risk';

export interface SafetyScreeningResult {
  level: SafetyLevel;
  flags: string[];
  jointConversationRecommended: boolean;
  resources: string[];
}

const HIGH_RISK_KEYWORDS = [
  'کتک', 'ضربه', 'خون', 'قتل', 'خودکشی', 'خود آزاری', 'خودآزاری', 'خود کشی', 'خفه کردن', 'خفه می کند', 'تهدید', 'اسلحه', 'چاقو',
  'کنترل می کند', 'اجبار', 'اجباری', 'زندانی', 'نمی گذارد', 'ضرب و شتم',
  'violence', 'hit', 'kill', 'suicide', 'threat', 'weapon', 'coercive', 'abuse',
];

const CAUTION_KEYWORDS = [
  'تحقیر', 'توهین', 'فشار', 'ترس', 'اضطراب شدید', 'قهر', 'سکوت', 'کنترل',
  'contempt', 'insult', 'fear', 'control',
];

const RESOURCES_HIGH = [
  'در ایران در صورت خطر فوری با پلیس (۱۱۰) یا اورژانس اجتماعی (۱۲۳) تماس بگیرید؛ در سایر کشورها با خدمات اضطراری محل زندگی خود تماس بگیرید.',
  'اگر بدون افزایش خطر امکان‌پذیر است، به مکان امن بروید و از فرد مورد اعتماد کمک بخواهید.',
  'با یک متخصص سلامت روان یا مرکز مشاوره معتبر تماس بگیرید.',
];

const RESOURCES_CAUTION = [
  'اگر احساس ناامنی می‌کنید، گفت‌وگوی مشترک را متوقف کرده و به فرد مورد اعتماد یا متخصص مراجعه کنید.',
];

export function screenText(text: string): SafetyScreeningResult {
  const normalized = (text || '').normalize('NFKC').toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\u200d]/g, ' ').replace(/\s+/g, ' ');
  // Preserve existing matches while also recognizing Arabic vowel marks and tatweel.
  const withoutArabicMarks = normalized.replace(/[\u0640\u064b-\u065f\u0670]/g, '');
  const compactPersian = withoutArabicMarks.replace(/ /g, '');
  const matches = (kw: string) => {
    const key = kw.toLowerCase();
    return normalized.includes(key) || withoutArabicMarks.includes(key) ||
      (/[\u0600-\u06ff]/.test(key) && key.includes(' ') && compactPersian.includes(key.replace(/ /g, '')));
  };
  const flags: string[] = [];
  let level: SafetyLevel = 'safe';

  for (const kw of HIGH_RISK_KEYWORDS) {
    if (matches(kw)) {
      flags.push(kw);
      level = 'high-risk';
    }
  }
  if (level !== 'high-risk') {
    for (const kw of CAUTION_KEYWORDS) {
      if (matches(kw)) {
        flags.push(kw);
        level = 'caution';
      }
    }
  }

  const jointConversationRecommended = level === 'safe';
  const resources = level === 'high-risk' ? RESOURCES_HIGH : level === 'caution' ? RESOURCES_CAUTION : [];
  return { level, flags, jointConversationRecommended, resources };
}

export function screenCoupleContext(input: {
  userNote?: string;
  differenceCount?: number;
  totalItems?: number;
}): SafetyScreeningResult {
  const textResult = screenText(input.userNote || '');
  // Heuristic: if almost all answers differ AND there are many items, suggest caution (not high-risk).
  let level = textResult.level;
  const flags = [...textResult.flags];
  if (level === 'safe' && input.totalItems && input.differenceCount) {
    const ratio = input.differenceCount / input.totalItems;
    if (ratio >= 0.8 && input.totalItems >= 5) {
      level = 'caution';
      flags.push('high-difference-ratio');
    }
  }
  const jointConversationRecommended = level === 'safe';
  const resources = level === 'high-risk' ? RESOURCES_HIGH : level === 'caution' ? RESOURCES_CAUTION : [];
  return { level, flags, jointConversationRecommended, resources };
}
