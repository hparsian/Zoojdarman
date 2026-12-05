import React, { useState } from 'react';
import {
  Sparkles,
  Heart,
  Activity,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  Share2,
  MessageSquare,
  ArrowLeft,
  ShieldCheck,
  TrendingUp,
  HelpCircle,
  Award,
  ChevronRight,
  Flame,
  Brain,
  Layers
} from 'lucide-react';

type LoveTrait = 'words' | 'quality_time' | 'gifts' | 'acts' | 'touch';

interface Question {
  id: number;
  text: string;
  category: string;
  options: { label: string; score: number; trait?: LoveTrait }[];
}

interface TestConfig {
  id: string;
  title: string;
  shortDesc: string;
  badge: string;
  icon: 'enrich' | 'gottman' | 'attachment' | 'love-language';
  questionsCount: number;
  timeEstimate: string;
}

interface InteractiveToolsSuiteProps {
  onNavigateContact?: () => void;
}

const LOVE_TRAIT_META: Record<LoveTrait, { label: string; advice: string; partnerTip: string }> = {
  words: {
    label: 'کلمات تأییدبخش و قدردانی',
    advice: 'ابراز قدردانی مشخص و صادقانه از تلاش‌ها و ویژگی‌های مثبت همسرتان به‌صورت روزانه.',
    partnerTip: 'با شریک عاطفی خود در میان بگذارید که شنیدن قدردانی و جملات محبت‌آمیز تا چه اندازه به شما امنیت می‌دهد.',
  },
  quality_time: {
    label: 'زمان باکیفیت دونفره',
    advice: 'تعیین ۲۰ تا ۳۰ دقیقه گفت‌وگوی بدون موبایل و کار در پایان روز برای توجه کامل به یکدیگر.',
    partnerTip: 'برنامه‌ریزی هفتگی برای یک قرار دونفره ثابت، حتی پیاده‌روی کوتاه بدون حواس‌پرتی.',
  },
  gifts: {
    label: 'هدایا و نشانه‌های یادآوری',
    advice: 'توجه به نشانه‌های کوچک یادآوری و به یاد داشتن مناسبت‌ها، نه لزوماً هدایای پرهزینه.',
    partnerTip: 'یادآوری کنید که نشانه‌های کوچک «به یادت بودم» برای شما معنای عاطفی عمیق دارد.',
  },
  acts: {
    label: 'خدمت‌رسانی و همراهی عملی',
    advice: 'تقسیم داوطلبانه مسئولیت‌های روزمره و کمک عملی هنگام خستگی بدون نیاز به یادآوری.',
    partnerTip: 'نیازهای عملی خود را شفاف و مشخص بیان کنید تا همسرتان بداند چه کمکی بار شما را سبک‌تر می‌کند.',
  },
  touch: {
    label: 'لمس محبت‌آمیز و نزدیکی فیزیکی',
    advice: 'گنجاندن تماس‌های گرم غیرکلامی مثل در آغوش گرفتن هنگام ورود، گرفتن دست و نوازش آرام‌بخش.',
    partnerTip: 'درباره میزان و نوع تماس بدنی آرامش‌بخش با همسرتان صریح و محترمانه گفت‌وگو کنید.',
  },
};

export const InteractiveToolsSuite: React.FC<InteractiveToolsSuiteProps> = ({
  onNavigateContact,
}) => {
  const [activeTestId, setActiveTestId] = useState<string>('enrich');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [selectedOptionIndices, setSelectedOptionIndices] = useState<Record<number, number>>({});
  const [testCompleted, setTestCompleted] = useState<boolean>(false);
  const [copiedResult, setCopiedResult] = useState<boolean>(false);

  // Tests list
  const tests: TestConfig[] = [
    {
      id: 'enrich',
      title: 'تست علمی سلامت و رضایت زناشویی (ENRICH)',
      shortDesc: 'سنجش ۱۰ فاکتور حیاتی صمیمیت، حل تعارض و پایداری رابطه بر پایه مقیاس استاندارد انریچ',
      badge: 'پرطرفدارترین تست',
      icon: 'enrich',
      questionsCount: 10,
      timeEstimate: '۳ دقیقه',
    },
    {
      id: 'gottman',
      title: 'شاخص پیش‌بینی طلاق عاطفی (۴ سوارکار گاتمن)',
      shortDesc: 'شناسایی و سنجش ۴ رفتار ویرانگر رابطه: سرزنش، تحقیر، جبهه‌گیری و دیوارکشی سکوت',
      badge: 'هشدار زودهنگام',
      icon: 'gottman',
      questionsCount: 8,
      timeEstimate: '۲ دقیقه',
    },
    {
      id: 'attachment',
      title: 'تست سبک دلبستگی در روابط عاطفی',
      shortDesc: 'تشخیص سبک دلبستگی شما و همسرتان (ایمن، اضطرابی، اجتنابی) برای شکستن چرخه دعوا',
      badge: 'شناخت رفتار رابطه',
      icon: 'attachment',
      questionsCount: 9,
      timeEstimate: '۳ دقیقه',
    },
    {
      id: 'love-language',
      title: 'آزمون ۵ زبان عشق در زندگی مشترک',
      shortDesc: 'کشف نحوه بیان و دریافت عشق (کلامی، زمان باکیفیت، هدیه، خدمات، لمس و نوازش)',
      badge: 'بهبود صمیمیت',
      icon: 'love-language',
      questionsCount: 5,
      timeEstimate: '۲ دقیقه',
    },
  ];

  // Questions Database
  const enrichQuestions: Question[] = [
    {
      id: 1,
      text: 'هنگامی که با همسرم اختلاف نظر دارم، می‌توانم بدون ترس از فریاد، قهر یا تحقیر احساساتم را بیان کنم.',
      category: 'مهارت گفتگو و امنیت',
      options: [
        { label: 'تقریباً همیشه (کاملاً موافقم)', score: 4 },
        { label: 'اغلب اوقات', score: 3 },
        { label: 'به ندرت', score: 2 },
        { label: 'هرگز (همیشه گفتگو به دعوا یا سکوت ختم می‌شود)', score: 1 },
      ],
    },
    {
      id: 2,
      text: 'از نظر صمیمیت عاطفی و حس درک متقابل، همسرم را امن‌ترین پناهگاه خود می‌دانم.',
      category: 'صمیمیت عاطفی',
      options: [
        { label: 'کاملاً همین‌طور است', score: 4 },
        { label: 'تا حد زیادی', score: 3 },
        { label: 'گاهی احساس تنهایی می‌کنم', score: 2 },
        { label: 'اصلاً، در کنار او احساس غربت و تنهایی دارم', score: 1 },
      ],
    },
    {
      id: 3,
      text: 'در رابطه با دخالت اطرافیان یا خانواده‌های پدری، مرزبندی محکم و حریم خصوصی مستقل داریم.',
      category: 'مرزبندی و استقلال',
      options: [
        { label: 'کاملاً مستقل هستیم و تصمیمات مشترک می‌گیریم', score: 4 },
        { label: 'معمولاً تعادل را حفظ می‌کنیم', score: 3 },
        { label: 'گاهی دخالت‌ها باعث تنش زناشویی می‌شود', score: 2 },
        { label: 'دخالت خانواده‌ها رابطه ما را شدیداً تخریب کرده است', score: 1 },
      ],
    },
    {
      id: 4,
      text: 'از کیفیت صمیمیت فیزیکی، نوازش و رابطه زناشویی خود رضایت داریم.',
      category: 'صمیمیت زناشویی',
      options: [
        { label: 'بسیار رضایت‌بخش و پرحرارت است', score: 4 },
        { label: 'خوب و قابل قبول است', score: 3 },
        { label: 'دچار سردی یا فاصله شده‌ایم', score: 2 },
        { label: 'رابطه ما تقریباً کاملاً سرد یا قطع شده است', score: 1 },
      ],
    },
    {
      id: 5,
      text: 'پس از دعوا یا دلخوری، می‌توانیم ظرف ۲۴ ساعت عذرخواهی کرده و پیوند را ترمیم کنیم.',
      category: 'ترمیم و بخشش',
      options: [
        { label: 'بله، سریعاً آشتی کرده و موضوع را حل می‌کنیم', score: 4 },
        { label: 'با کمی زمان معمولاً حل می‌شود', score: 3 },
        { label: 'قهرهای طولانی چندروزه یا چندهفته‌ای داریم', score: 2 },
        { label: 'کینه و خشم حل‌نشده در رابطه انباشته شده است', score: 1 },
      ],
    },
    {
      id: 6,
      text: 'در مسائل مالی، پس‌انداز و خرج‌کردها با یکدیگر شفاف و همدل هستیم.',
      category: 'شفافیت و اعتماد',
      options: [
        { label: 'کاملاً شفاف و متفق‌القول هستیم', score: 4 },
        { label: 'اکثراً هماهنگ عمل می‌کنیم', score: 3 },
        { label: 'پنهان‌کاری مالی یا اختلاف نظر مکرر داریم', score: 2 },
        { label: 'پول و مسائل مالی منبع دائمی نزاع ماست', score: 1 },
      ],
    },
    {
      id: 7,
      text: 'همسرم به ارزش‌ها، علایق فردی و رشد شخصی من احترام می‌گذارد.',
      category: 'احترام متقابل',
      options: [
        { label: 'همیشه مشوق و حامی من است', score: 4 },
        { label: 'معمولاً احترام می‌گذارد', score: 3 },
        { label: 'گاهی حس کنترل‌گری یا نادیده گرفته‌شدن دارم', score: 2 },
        { label: 'مدام تحقیر یا محدود می‌شوم', score: 1 },
      ],
    },
    {
      id: 8,
      text: 'در طول روز وقت باکیفیت دونفره (بدون موبایل و فرزندان) برای گپ زدن اختصاص می‌دهیم.',
      category: 'صمیمیت عاطفی',
      options: [
        { label: 'بله، حداقل نیم ساعت صحبت دوستانه داریم', score: 4 },
        { label: 'چند بار در هفته این فرصت پیش می‌آید', score: 3 },
        { label: 'خیلی کم، فقط در حد کارهای روزمره صحبت می‌کنیم', score: 2 },
        { label: 'مثل دو هم‌خانه غریبه زیر یک سقف زندگی می‌کنیم', score: 1 },
      ],
    },
    {
      id: 9,
      text: 'میزان اعتماد قلبی من به وفاداری و صداقت همسرم در بالاترین حد است.',
      category: 'شفافیت و اعتماد',
      options: [
        { label: 'به او اعتماد کامل دارم و شک و تردیدی ندارم', score: 4 },
        { label: 'اعتماد نسبی بالایی دارم', score: 3 },
        { label: 'سوءظن یا عدم شفافیت‌های آزاردهنده‌ای وجود دارد', score: 2 },
        { label: 'تجربه خیانت یا از دست رفتن کامل اعتماد را داریم', score: 1 },
      ],
    },
    {
      id: 10,
      text: 'چشم‌انداز مشترکی برای آینده رابطه داریم و از بودن با هم احساس غرور و رضایت می‌کنم.',
      category: 'پایداری و تعهد',
      options: [
        { label: 'قطعاً، بهترین انتخاب زندگی‌ام بوده است', score: 4 },
        { label: 'امیدوارم و نگاهم به آینده مثبت است', score: 3 },
        { label: 'به تردید افتاده‌ام و نگران آینده رابطه‌ام هستم', score: 2 },
        { label: 'احساس بن‌بست کامل و ناامیدی از ادامه زندگی مشترک دارم', score: 1 },
      ],
    },
  ];

  const gottmanQuestions: Question[] = [
    {
      id: 1,
      text: 'در حین گفتگو، همسرم یا من از عبارات مطلق مثل «تو همیشه فلان کارو می‌کنی» یا «تو هیچ‌وقت نمی‌فهمی» استفاده می‌کنیم.',
      category: 'انتقاد و سرزنش (Criticism)',
      options: [
        { label: 'به ندرت، درباره رفتار مشخص صحبت می‌کنیم', score: 4 },
        { label: 'گاهی در خشم اتفاق می‌افتد', score: 3 },
        { label: 'اغلب دعواهای ما با این کلمات شروع می‌شود', score: 2 },
        { label: 'دائماً شخصیت همدیگر را هدف حمله قرار می‌دهیم', score: 1 },
      ],
    },
    {
      id: 2,
      text: 'آیا در گفتگوها تمسخر، کنایه، نیشخند یا چشم‌غره و احساس برتری دیده می‌شود؟',
      category: 'تحقیر (Contempt)',
      options: [
        { label: 'اصلاً، حریم احترام همیشه حفظ می‌شود', score: 4 },
        { label: 'خیلی به ندرت', score: 3 },
        { label: 'بله، متلک و طعنه در حرف‌هایمان زیاد است', score: 2 },
        { label: 'کاملاً، احساس بی‌ارزش شمرده شدن و تحقیر مزمن دارم', score: 1 },
      ],
    },
    {
      id: 3,
      text: 'وقتی یکی از ما انتقادی را مطرح می‌کند، دیگری فوراً تقصیر را گردن طرف مقابل می‌اندازد یا نقش قربانی می‌گیرد.',
      category: 'حالت تدافعی (Defensiveness)',
      options: [
        { label: 'مسئولیت سهم خود را می‌پذیریم و گوش می‌دهیم', score: 4 },
        { label: 'ابتدا موضع می‌گیریم اما بعد آرام می‌شویم', score: 3 },
        { label: 'همیشه جواب متقابل داده و گذشته را پیش می‌کشیم', score: 2 },
        { label: 'هیچ‌کس هیچ خطایی را قبول نمی‌کند', score: 1 },
      ],
    },
    {
      id: 4,
      text: 'در اوج عصبانیت، یکی از زوجین اتاق را ترک کرده، قهر می‌کند یا کاملاً سکوت مطلق و بی‌اعتنایی پیشه می‌کند.',
      category: 'دیوارکشی سکوت (Stonewalling)',
      options: [
        { label: 'گفتگو را ادامه داده و به بن‌بست سکوت نمی‌رسیم', score: 4 },
        { label: 'کمی وقفه می‌اندازیم و دوباره صحبت می‌کنیم', score: 3 },
        { label: 'ساعت‌ها یا روزها سکوت سرد و قهر حاکم می‌شود', score: 2 },
        { label: 'یکی از ما کاملاً گوش‌هایش را بسته و خاموش شده است', score: 1 },
      ],
    },
    {
      id: 5,
      text: 'آیا خاطرات خوش اوایل آشنایی و ازدواج هنوز برای شما گرمابخش است یا همه گذشته تلخ به نظر می‌رسد؟',
      category: 'بازنویسی منفی گذشته',
      options: [
        { label: 'خاطرات شیرین پررنگ هستند و ارزش رابطه را یادآوری می‌کنند', score: 4 },
        { label: 'هنوز لحظات قشنگی در خاطرمان هست', score: 3 },
        { label: 'بیشتر رنج‌ها و دلخوری‌ها یادم می‌آید', score: 2 },
        { label: 'احساس می‌کنم از اول اشتباه کردم و هیچ حس خوبی نمانده', score: 1 },
      ],
    },
    {
      id: 6,
      text: 'ضربان قلب یا احساس گرگرفتگی شدید و سرگیجه حین مکالمات مهم رابطه:',
      category: 'غرق‌شدگی فیزیولوژیک (Flooding)',
      options: [
        { label: 'آرامش جسمی دارم و تسلطم را از دست نمی‌دهم', score: 4 },
        { label: 'گاهی مضطرب می‌شوم', score: 3 },
        { label: 'سریعاً از شدت خشم یا گریه کنترلم را از دست می‌دهم', score: 2 },
        { label: 'هر صحبتی تبدیل به بحران پانیک، تپش قلب یا انفجار خشم می‌شود', score: 1 },
      ],
    },
    {
      id: 7,
      text: 'آیا تلاش‌های همسرتان برای تنش‌زدایی (مانند شوخی کوچک، لبخند یا پیشنهاد صلح) را می‌پذیرید؟',
      category: 'تلاش‌های ترمیم (Repair Attempts)',
      options: [
        { label: 'با آغوش باز استقبال می‌کنم و جو سبک می‌شود', score: 4 },
        { label: 'معمولاً بعد از چند دقیقه می‌پذیرم', score: 3 },
        { label: 'اغلب آن را نادیده گرفته یا رد می‌کنم', score: 2 },
        { label: 'تلاش‌های ترمیم را فریبکاری یا بی‌اهمیت تلقی می‌کنم', score: 1 },
      ],
    },
    {
      id: 8,
      text: 'آیا فکر به جدایی یا تنهایی برای شما تسکین‌دهنده به نظر می‌رسد یا اولویت‌تان حفظ رابطه است؟',
      category: 'تمایل به بقای پیوند',
      options: [
        { label: 'قطعاً اولویتم بازسازی و حل ریشه‌ای مشکلات است', score: 4 },
        { label: 'نگرانم ولی می‌خواهم با مشاوره اصلاح شود', score: 3 },
        { label: 'بارها به طلاق فکر کرده‌ام اما هنوز مرددم', score: 2 },
        { label: 'از نظر روانی طلاق گرفته‌ام و فقط جسمم در خانه است', score: 1 },
      ],
    },
  ];

  const attachmentQuestions: Question[] = [
    {
      id: 1,
      text: 'وقتی همسرم به تماس من پاسخ نمی‌دهد یا دیر پیام می‌دهد، اولین واکنشم چیست؟',
      category: 'اضطراب جدایی',
      options: [
        { label: 'نگران نمی‌شوم، فرض می‌کنم سرش شلوغ است (ایمن)', score: 4 },
        { label: 'کمی دلواپس می‌شوم ولی خودداری می‌کنم', score: 3 },
        { label: 'دچار اضطراب شدید شده و بارها تماس می‌گیرم (اضطرابی)', score: 2 },
        { label: 'خودم را بی‌تفاوت نشان می‌دهم تا نشان ندهم اهمیت دارد (اجتنابی)', score: 1 },
      ],
    },
    {
      id: 2,
      text: 'میزان راحتی شما در نشان دادن آسیب‌پذیری و گریه کردن جلوی همسر:',
      category: 'صمیمیت و آسیب‌پذیری',
      options: [
        { label: 'خیلی راحت احساسات عمیق و اشکم را در آغوش او رها می‌کنم', score: 4 },
        { label: 'معمولاً می‌توانم احساسم را بگویم', score: 3 },
        { label: 'نیاز به توجه مداوم دارم و مدام تایید می‌خواهم', score: 2 },
        { label: 'سخت است، ترجیح می‌دهم در تنهایی باشم تا ضعف نشان ندهم', score: 1 },
      ],
    },
    {
      id: 3,
      text: 'هنگام بروز مشکل در رابطه، بیشتر احساس می‌کنید که:',
      category: 'چرخه تعارض',
      options: [
        { label: 'می‌توانیم کنار هم بنشینیم و حلش کنیم (ایمن)', score: 4 },
        { label: 'ترس از این دارم که اگر پیگیری نکنم رابطه تمام شود', score: 3 },
        { label: 'مدام دنبالش می‌دوم و او از من فرار می‌کند (تعقیب‌کننده)', score: 2 },
        { label: 'احساس خفگی می‌کنم و می‌خواهم فاصله بگیرم (گریزنده)', score: 1 },
      ],
    },
    {
      id: 4,
      text: 'باور ذهنی شما درباره میزان اتکا به همسر:',
      category: 'باور به دلبستگی',
      options: [
        { label: 'انسان‌ها به وابستگی ایمن به یکدیگر نیاز دارند', score: 4 },
        { label: 'دوست دارم همیشه کنارم باشد و یک لحظه ترکم نکند', score: 3 },
        { label: 'فقط به خودم تکیه می‌کنم چون دیگران دیر یا زود ناامیدم می‌کنند', score: 1 },
        { label: 'وابستگی نشانه ضعف است و باید کاملاً خودکفا بود', score: 1 },
      ],
    },
    {
      id: 5,
      text: 'وقتی همسرم از من کمی فضای تنهایی می‌خواهد:',
      category: 'تاب‌آوری استقلال',
      options: [
        { label: 'با احترام فرصت می‌دهم و نگران محبتمان نیستم (ایمن)', score: 4 },
        { label: 'می‌پذیرم ولی کمی در دلم دلخور می‌شوم', score: 3 },
        { label: 'حس می‌کنم دیگر دوستم ندارد و به من خیانت روحی می‌کند (اضطرابی)', score: 2 },
        { label: 'من هم فوراً دیوار دفاعی می‌کشم و دورتر می‌شوم (اجتنابی)', score: 1 },
      ],
    },
    {
      id: 6,
      text: 'در رابطه عاطفی، ترس بزرگ‌تر شما کدام است؟',
      category: 'هسته تله‌های دلبستگی',
      options: [
        { label: 'ترس غیرمنطقی خاصی ندارم و گفتگو می‌کنم', score: 4 },
        { label: 'ترس از رها شدن و تنها ماندن (طرحواره رهاشدگی)', score: 2 },
        { label: 'ترس از کنترل شدن، از دست دادن آزادی و خفگی عاطفی', score: 1 },
        { label: 'ترس از فاش شدن نقص‌هایم و پس زده شدن', score: 2 },
      ],
    },
    {
      id: 7,
      text: 'درخواست نوازش و در آغوش کشیده شدن از همسر برای شما:',
      category: 'بیان نیاز دلبستگی',
      options: [
        { label: 'بسیار طبیعی و لذت‌بخش است', score: 4 },
        { label: 'با خواهش یا قهر مطرح می‌کنم تا خودش بفهمد', score: 2 },
        { label: 'هیچ‌وقت درخواست نمی‌کنم، اگر خودش ندهد غرورم اجازه نمی‌دهد', score: 1 },
        { label: 'تماس جسمی زیاد برایم راحت نیست', score: 1 },
      ],
    },
    {
      id: 8,
      text: 'اگر همسرتان در شرایط استرس‌زایی باشد، چگونه واکنش نشان می‌دهید؟',
      category: 'همدلی بالینی',
      options: [
        { label: 'گوش شنوای صبور بدون نصیحت می‌شوم و کنارش می‌مانم', score: 4 },
        { label: 'سریعاً نگران می‌شوم که نکند من اشتباهی کرده‌ام', score: 2 },
        { label: 'راهکارهای منطقی سریع می‌دهم و از شنیدن احساسات فرار می‌کنم', score: 1 },
        { label: 'عصبی می‌شوم و می‌خواهم ماجرا زودتر تمام شود', score: 1 },
      ],
    },
    {
      id: 9,
      text: 'دیدگاه کلی شما درباره میزان دوست‌داشتنی بودن خودتان در نگاه همسر:',
      category: 'عزت نفس رابطه‌ای',
      options: [
        { label: 'باور دارم بدون قید و شرط مورد علاقه و پذیرش او هستم', score: 4 },
        { label: 'مدام نیاز به شنیدن جمله دوستت دارم و اطمینان‌بخشی دارم', score: 2 },
        { label: 'فکر می‌کنم اگر خودم را صددرصد نشان دهم ترکم می‌کند', score: 1 },
        { label: 'برایم مهم نیست، به هیچ‌کس وابسته نمی‌شوم', score: 1 },
      ],
    },
  ];

  const loveLanguageQuestions: Question[] = [
    {
      id: 1,
      text: 'کدام یک از این رفتارها بیشترین احساس ارزشمندی را به شما منتقل می‌کند؟',
      category: 'زبان عشق',
      options: [
        { label: 'شنیدن تحسین، کلمات محبت‌آمیز و قدردانی زبانی (کلام تأیید)', score: 4, trait: 'words' },
        { label: 'پیاده‌روی دونفره و گفتگوی عمیق بدون نگاه به گوشی (زمان باکیفیت)', score: 4, trait: 'quality_time' },
        { label: 'آوردن یک هدیه یا یادگاری کوچک بی‌بهانه (دریافت هدایا)', score: 4, trait: 'gifts' },
        { label: 'وقتی خسته‌ام بدون اینکه بگویم ظرف‌ها یا کاری را انجام دهد (خدمت‌رسانی)', score: 4, trait: 'acts' },
      ],
    },
    {
      id: 2,
      text: 'بزرگترین کمبود عاطفی که در رابطه حس می‌کنید معمولاً مربوط به چیست؟',
      category: 'نیاز سرکوب‌شده',
      options: [
        { label: 'نشنیدن ابراز علاقه و جملات محبت‌آمیز روزانه', score: 3, trait: 'words' },
        { label: 'نداشتن خلوت و تفریح دونفره مشترک', score: 3, trait: 'quality_time' },
        { label: 'بی‌توجهی به مناسبت‌ها و بی‌ذوقی در هدیه دادن', score: 3, trait: 'gifts' },
        { label: 'کمبود لمس، نوازش، بغل گرفتن و صمیمیت فیزیکی', score: 3, trait: 'touch' },
      ],
    },
    {
      id: 3,
      text: 'هنگام عذرخواهی، کدام رفتار همسر بیشترین اثر ترمیمی را روی شما دارد؟',
      category: 'ترمیم صمیمیت',
      options: [
        { label: 'گفتن صادقانه «معذرت می‌خواهم، تو برام مهمی و دوستت دارم»', score: 4, trait: 'words' },
        { label: 'در آغوش گرفتن صمیمانه و نگاه آرام‌بخش', score: 4, trait: 'touch' },
        { label: 'انجام دادن کاری عملی برای جبران ناراحتی', score: 4, trait: 'acts' },
        { label: 'گذاشتن چند ساعت وقت اختصاصی برای صحبت و دلجویی', score: 4, trait: 'quality_time' },
      ],
    },
    {
      id: 4,
      text: 'شما عشق خود را معمولاً چگونه به همسرتان ابراز می‌کنید؟',
      category: 'ابراز عشق',
      options: [
        { label: 'با زبان و پیام‌های عاشقانه مداوم', score: 4, trait: 'words' },
        { label: 'با ماساژ، بغل کردن و لمس‌های محبت‌آمیز', score: 4, trait: 'touch' },
        { label: 'با رسیدگی به کارهای خانه، خرید و آسایش مادی او', score: 4, trait: 'acts' },
        { label: 'با غافلگیر کردن با هدایای خاص و یادداشت عاشقانه', score: 4, trait: 'gifts' },
      ],
    },
    {
      id: 5,
      text: 'کدام رفتار همسرتان شما را عمیقاً سرد و دلزده می‌کند؟',
      category: 'تله‌های ناهماهنگی',
      options: [
        { label: 'تحقیر کلامی و بددهنی هنگام ناراحتی', score: 2, trait: 'words' },
        { label: 'رد کردن تماس بدنی و پس زدن نوازش', score: 2, trait: 'touch' },
        { label: 'بی‌توجهی کامل به وقت‌گذرانی مشترک و فرار از خانه', score: 2, trait: 'quality_time' },
        { label: 'طلبکار بودن و نادیده گرفتن زحمات شبانه‌روزی من', score: 2, trait: 'acts' },
      ],
    },
  ];

  const getActiveQuestions = (): Question[] => {
    switch (activeTestId) {
      case 'gottman':
        return gottmanQuestions;
      case 'attachment':
        return attachmentQuestions;
      case 'love-language':
        return loveLanguageQuestions;
      default:
        return enrichQuestions;
    }
  };

  const currentQuestions = getActiveQuestions();
  const currentQuestion = currentQuestions[currentQuestionIndex];

  const handleSelectOption = (score: number, optionIndex: number) => {
    const updatedAnswers = {
      ...selectedAnswers,
      [currentQuestion.id]: score,
    };
    const updatedIndices = {
      ...selectedOptionIndices,
      [currentQuestion.id]: optionIndex,
    };
    setSelectedAnswers(updatedAnswers);
    setSelectedOptionIndices(updatedIndices);

    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setTestCompleted(true);
    }
  };

  const handleResetTest = (newTestId?: string) => {
    if (newTestId) {
      setActiveTestId(newTestId);
    }
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setSelectedOptionIndices({});
    setTestCompleted(false);
    setCopiedResult(false);
  };

  // Score Calculation
  const totalScore = Object.values(selectedAnswers).reduce((a, b) => a + b, 0);
  const maxPossibleScore = currentQuestions.length * 4;
  const scorePercentage = Math.round((totalScore / maxPossibleScore) * 100);

  // Interpretation based on test
  const getEnrichDiagnosis = (scorePct: number) => {
    if (scorePct >= 80) {
      return {
        level: 'سلامت عالی و پیوند عاطفی مستحکم',
        color: 'text-[#344A42] bg-[#EDF2EE] border-[#D3E0D7]',
        badge: 'رابطه پایدار و شکوفا',
        summary:
          'پیوند شما دارای ذخیره امنیت عاطفی بالایی است. شما مهارت‌های گفتگو، ترمیم تعارض و احترام متقابل را به خوبی به کار می‌گیرید. جهت ارتقای صمیمیت، جلسات غنی‌سازی سالانه پیشنهاد می‌شود.',
        advice: [
          'زمان‌های باکیفیت دونفره هفتگی را حتی در شلوغی‌های کاری حفظ کنید.',
          'تمرین گفتگوی عمیق هیجانی (Check-in) هفتگی را در برنامه قرار دهید.',
          'روی پروژه‌ها و اهداف مشترک معنادار سرمایه‌گذاری کنید.',
        ],
      };
    } else if (scorePct >= 60) {
      return {
        level: 'پایدار اما نیازمند مراقبت و ترمیم مهارت‌ها',
        color: 'text-[#7C4330] bg-[#FAF1ED] border-[#E8CEC4]',
        badge: 'زنگ هشدار فاصله عاطفی',
        summary:
          'پایه عاطفی رابطه هنوز زنده است، اما در بخش‌هایی مانند نحوه حل تعارض، دخالت اطرافیان یا صمیمیت جنسی دلخوری‌های پنهان وجود دارد. اگر این گره‌ها با زوج‌درمانی باز نشوند، احتمال ورود به طلاق عاطفی در ۲ سال آینده بالاست.',
        advice: [
          'توقف سرزنش‌های کلی در هنگام دعوا و تبدیل انتقاد به بیان نیاز عاطفی.',
          'تمرین گوش دادن بازتابی بدون دفاع و گارد گرفتن.',
          'گذراندن ۴ الی ۶ جلسه زوج‌درمانی شناختی-رفتاری (CBCT) متمرکز بر حل تعارض.',
        ],
      };
    } else if (scorePct >= 40) {
      return {
        level: 'وضعیت پرخطر: چرخه فرسایشی تعارض یا سردی مزمن',
        color: 'text-[#7C4330] bg-[#FAF1ED] border-[#E8CEC4]',
        badge: 'نیازمند مداخله تخصصی فوری',
        summary:
          'رابطه شما در چرخه منفی «انتقاد - دفاع - کناره‌گیری» به دام افتاده است. امنیت رابطه به شدت آسیب دیده و مکالمات روزمره به سرعت به میدان جنگ یا سکوت سنگین تبدیل می‌شود.',
        advice: [
          'از تصمیم‌گیری‌های شتاب‌زده درباره جدایی یا بارداری در این برهه خودداری کنید.',
          'سریعاً یک دوره ارزیابی زوج‌درمانی تخصصی با مهناز خوینی رزرو نمایید.',
          'پروتکل توقف مشاجره و قانون تایم‌اوت ۲۰ دقیقه‌ای هنگام خشم را فوراً اجرا کنید.',
        ],
      };
    } else {
      return {
        level: 'بحران حاد رابطه و طلاق عاطفی پیشرفته',
        color: 'text-[#8C3F30] bg-[#F7ECE9] border-[#E0C2BA]',
        badge: 'وضعیت اضطراری پیوند زناشویی',
        summary:
          'میزان ناامیدی، انباشت کینه و دیوارکشی سکوت در رابطه به حد نهایی رسیده است. این وضعیت بدون حضور متخصص بی‌طرف و مسلط بر ترومای رابطه و طرحواره‌درمانی، خودبه‌خود بهبود نخواهد یافت.',
        advice: [
          'قبل از اقدام حقوقی، حداقل ۶ جلسه مشاوره بالینی برای بررسی امکان بازسازی یا جدایی کم‌خسارت انجام دهید.',
          'هرگونه تهدید، تحقیر یا صحبت از رفتن را فوراً متوقف کنید.',
          'جهت تثبیت بحران فوراً نوبت ارزیابی اورژانسی هماهنگ کنید.',
        ],
      };
    }
  };

  const getGottmanDiagnosis = (scorePct: number) => {
    if (scorePct >= 75) {
      return {
        level: 'ایمن: مکالمات سازنده بدون ۴ ویرانگر گاتمن',
        color: 'text-[#344A42] bg-[#EDF2EE] border-[#D3E0D7]',
        badge: 'احترام متقابل فعال',
        summary:
          'خوشبختانه الگوهای تخریبی چهارگانه رابطه (تحقیر، سرزنش، جبهه‌گیری و دیوارکشی) در تعامل شما اندک است و تلاش‌های ترمیم به ثمر می‌نشیند.',
        advice: [
          'قدردان لحن آرام در شروع گفت‌وگوهای حساس باشید.',
          'تلاش‌های آشتی و نزدیک‌شدن همسر را با گشودگی بپذیرید.',
        ],
      };
    } else if (scorePct >= 50) {
      return {
        level: 'الگوهای نیازمند توجه: نفوذ تحقیر و حالت تدافعی در مشاجرات',
        color: 'text-[#7C4330] bg-[#FAF1ED] border-[#E8CEC4]',
        badge: 'الگوهای نیازمند توجه جدی',
        summary:
          'یافته‌های پژوهشی نشان می‌دهد حضور تحقیر و دفاعی‌پذیری پیوسته در گفت‌وگو، احساس امنیت عاطفی را تضعیف می‌کند و نیازمند اصلاح سبک گفت‌وگو است.',
        advice: [
          'تحقیر و کنایه را به‌عنوان خط قرمز گفت‌وگوهای دوطرفه متوقف کنید.',
          'به جای جبهه‌گیری فوری، گوش دادن به تجربه احساسی طرف مقابل را تمرین کنید.',
        ],
      };
    } else {
      return {
        level: 'ضرورت گفت‌وگوی تخصصی: فرسایش احترام و دیوارکشی سکوت',
        color: 'text-[#8C3F30] bg-[#F7ECE9] border-[#E0C2BA]',
        badge: 'نیازمند حمایت تخصصی',
        summary:
          'وجود دیوارکشی سکوت یا واکنش‌های تدافعی شدید نشان می‌دهد مکالمات دونفره به‌تنهایی به تنش یا فاصله عمیق ختم می‌شوند و کمک تخصصی بی‌طرف بسیار راهگشاست.',
        advice: [
          'بررسی خستگی عاطفی و الگوهای گفت‌وگو در کنار زوج‌درمانگر متخصص.',
          'توقف مکالمات پرتنش بدون ساختار در زمان عصبانیت شدید.',
        ],
      };
    }
  };

  const getAttachmentDiagnosis = (scorePct: number) => {
    if (scorePct >= 70) {
      return {
        level: 'سبک دلبستگی غالب: ایمن و تاب‌آور (Secure)',
        color: 'text-[#344A42] bg-[#EDF2EE] border-[#D3E0D7]',
        badge: 'دلبستگی ایمن',
        summary:
          'شما توانایی بالایی در ایجاد صمیمیت بدون ترس از دست دادن هویت شخصی دارید. در برابر قهر یا فاصله عاطفی، واکنش آرام و سازنده‌ای نشان می‌دهید.',
        advice: [
          'پناهگاه امن همسرتان در لحظات بحرانی باشید.',
          'به شریک عاطفی‌تان کمک کنید تا ترس‌های اضطرابی یا اجتنابی‌اش را آرام کند.',
        ],
      };
    } else if (scorePct >= 45) {
      return {
        level: 'سبک دلبستگی غالب: اضطرابی - نگران (Anxious/Preoccupied)',
        color: 'text-[#7C4330] bg-[#FAF1ED] border-[#E8CEC4]',
        badge: 'ترس از رهاشدگی و تله تعقیب',
        summary:
          'شما شدیداً نگران میزان علاقه و وفاداری همسر هستید و در غیاب توجه مداوم، احساس طردشدگی و وحشت می‌کنید. این رفتار باعث می‌شود ناخودآگاه با پیام‌های رگباری یا شکایت، همسر را بیشتر به سمت فرار و اجتناب سوق دهید.',
        advice: [
          'تمرین خودآرام‌بخشی قبل از واکنش هیجانی به دیر پاسخ دادن همسر.',
          'کار بر روی طرحواره رهاشدگی و طرحواره نقص/شرم با روانشناس بالینی.',
        ],
      };
    } else {
      return {
        level: 'سبک دلبستگی غالب: اجتنابی - دوری‌گزین (Avoidant/Dismissive)',
        color: 'text-[#344A42] bg-[#F4F1EC] border-[#CFC7BA]',
        badge: 'ترس از خفگی و استقلال افراطی',
        summary:
          'شما صمیمیت زیاد را تهدیدی برای استقلال خود حس می‌کنید و هنگام بروز تعارض یا گریه همسر، سریعاً خاموش شده و دیوار می‌کشید. این رفتار از زخم‌های گذشته برای محافظت از خود نشأت می‌گیرد.',
        advice: [
          'فاصله گرفتن را با توضیح همراه کنید: «الان عصبی‌ام، ۲۰ دقیقه می‌رم تو اتاق بعد با هم حرف می‌زنیم».',
          'یادگیری نام‌گذاری هیجانات در جلسات طرحواره‌درمانی.',
        ],
      };
    }
  };

  const getLoveLanguageDiagnosis = () => {
    const allTraits: LoveTrait[] = ['words', 'quality_time', 'gifts', 'acts', 'touch'];
    const appearances: Record<LoveTrait, number> = { words: 0, quality_time: 0, gifts: 0, acts: 0, touch: 0 };
    const selected: Record<LoveTrait, number> = { words: 0, quality_time: 0, gifts: 0, acts: 0, touch: 0 };

    loveLanguageQuestions.forEach((q) => {
      q.options.forEach((opt) => {
        if (opt.trait) appearances[opt.trait] += 1;
      });
      const chosenIndex = selectedOptionIndices[q.id];
      const chosenTrait = chosenIndex !== undefined ? q.options[chosenIndex]?.trait : undefined;
      if (chosenTrait) selected[chosenTrait] += 1;
    });

    const ratios = allTraits.map((key) => ({
      key,
      label: LOVE_TRAIT_META[key].label,
      raw: appearances[key] > 0 ? selected[key] / appearances[key] : 0,
    }));
    const ratioSum = ratios.reduce((acc, item) => acc + item.raw, 0) || 1;
    const breakdown = ratios
      .map((item) => ({
        key: item.key,
        label: item.label,
        pct: Math.round((item.raw / ratioSum) * 100),
      }))
      .sort((a, b) => b.pct - a.pct);

    const primary = breakdown[0];
    const secondary = breakdown[1];

    return {
      isProfile: true as const,
      level: `زبان عشق اول: ${primary.label}${secondary.pct > 0 ? ` · زبان دوم: ${secondary.label}` : ''}`,
      color: 'text-[#344A42] bg-[#EDF2EE] border-[#D3E0D7]',
      badge: `اولین زبان عشق: ${primary.label}`,
      summary: `بر اساس انتخاب‌های شما، زبان عشق اصلی شما «${primary.label}»${
        secondary.pct > 0 ? ` و زبان مکمل شما «${secondary.label}»` : ''
      } است. زمانی که شریک عاطفی عشق خود را به این زبان ابراز کند، مخزن عاطفی شما سریع‌تر پر می‌شود و سوءتفاهم‌های فاصله عاطفی کاهش می‌یابد.`,
      advice: [
        LOVE_TRAIT_META[primary.key].advice,
        LOVE_TRAIT_META[primary.key].partnerTip,
        secondary.pct > 0
          ? `برای زبان مکمل («${secondary.label}»): ${LOVE_TRAIT_META[secondary.key].advice}`
          : 'از همسرتان نیز بخواهید این ۵ پرسش را پاسخ دهد تا دو زبان اصلی خود را با هم مقایسه کنید.',
      ],
      breakdown,
    };
  };

  const diagnosis: {
    isProfile?: boolean;
    level: string;
    color: string;
    badge: string;
    summary: string;
    advice: string[];
    breakdown?: { key: LoveTrait; label: string; pct: number }[];
  } =
    activeTestId === 'love-language'
      ? getLoveLanguageDiagnosis()
      : activeTestId === 'gottman'
      ? getGottmanDiagnosis(scorePercentage)
      : activeTestId === 'attachment'
      ? getAttachmentDiagnosis(scorePercentage)
      : getEnrichDiagnosis(scorePercentage);

  // Generate shareable WhatsApp text
  const activeTestTitle = tests.find((t) => t.id === activeTestId)?.title ?? 'خودسنجی رابطه';
  const shareText = diagnosis.isProfile
    ? `خلاصه خودسنجی «${activeTestTitle}»:\n${diagnosis.level}\nتحلیل: ${diagnosis.summary}\nلینک خودسنجی رایگان: https://zoojdarman.ir/tools`
    : `سلام، من در آزمون آنلاین سلامت رابطه «زوج‌درمان» شرکت کردم.\nنتیجه شاخص رابطه من: ${scorePercentage}٪ (${diagnosis.level})\nتحلیل بالینی: ${diagnosis.summary}\nلینک شرکت رایگان در تست: https://zoojdarman.ir/tools`;

  const copyToClipboard = () => {
    navigator.clipboard?.writeText(shareText);
    setCopiedResult(true);
    setTimeout(() => setCopiedResult(false), 3000);
  };

  return (
    <section className="py-10 sm:py-14 bg-[#F4F1EC]" id="tools-suite">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-semibold text-[#3D5E4E] mb-2">
            خودسنجی محرمانه و بدون ذخیره در سرور
          </p>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#292D2A] mb-3 leading-snug">
            پرسشنامه‌های خودآگاهی رابطه
          </h2>

          <p className="text-sm text-[#555650] leading-relaxed">
            با پاسخ به پرسش‌های کوتاه زیر، تصویر اولیه‌ای از نقاط قوت و الگوهای نیازمند توجه رابطه‌تان در مرورگر خود مشاهده کنید.
          </p>
        </div>

        {/* Test Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {tests.map((test) => {
            const isSelected = activeTestId === test.id;
            return (
              <button
                key={test.id}
                type="button"
                onClick={() => handleResetTest(test.id)}
                className={`p-5 rounded-xl text-right transition-colors border flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#344A42] text-[#FCFBF8] border-[#344A42]'
                    : 'bg-[#FCFBF8] border-[#E5E0D8] hover:border-[#8FAE9B] text-[#292D2A]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[11px] font-semibold ${
                      isSelected ? 'text-[#DCE4DE]' : 'text-[#3D5E4E]'
                    }`}
                  >
                    {test.badge}
                  </span>
                  <span className={`text-[11px] ${isSelected ? 'text-[#DCE4DE]' : 'text-[#6B6D67]'}`}>
                    {test.timeEstimate}
                  </span>
                </div>

                <h3 className={`text-sm font-bold mb-2 leading-snug ${isSelected ? 'text-[#FCFBF8]' : 'text-[#292D2A]'}`}>
                  {test.title}
                </h3>

                <p className={`text-xs leading-relaxed line-clamp-2 mb-4 ${isSelected ? 'text-[#DCE4DE]' : 'text-[#555650]'}`}>
                  {test.shortDesc}
                </p>

                <div className={`flex items-center justify-between pt-3 border-t text-xs font-semibold ${
                  isSelected ? 'border-[#8FAE9B]/25 text-[#FCFBF8]' : 'border-[#E5E0D8] text-[#344A42]'
                }`}>
                  <span>{isSelected ? 'پرسشنامه فعال' : 'شروع خودسنجی'}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Test Execution or Result Card */}
        <div className="bg-[#FCFBF8] rounded-2xl p-6 sm:p-10 border border-[#E5E0D8] max-w-4xl mx-auto">
          {!testCompleted ? (
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E5E0D8]">
                <div>
                  <span className="text-xs font-semibold text-[#3D5E4E] block mb-1 tabular-nums">
                    سوال {currentQuestionIndex + 1} از {currentQuestions.length}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#292D2A]">
                    {tests.find((t) => t.id === activeTestId)?.title}
                  </h3>
                </div>

                <div className="text-left">
                  <span className="text-xs font-medium text-[#6B6D67] block">پیشرفت</span>
                  <span className="text-sm font-bold text-[#344A42] tabular-nums" dir="ltr">
                    {Math.round(((currentQuestionIndex + 1) / currentQuestions.length) * 100)}%
                  </span>
                </div>
              </div>

              <div className="w-full bg-[#ECE7DF] h-2 rounded-full mb-8 overflow-hidden">
                <div
                  className="bg-[#344A42] h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`,
                  }}
                />
              </div>

              <div className="mb-8">
                <span className="inline-block text-xs font-semibold text-[#3D5E4E] mb-2">
                  محور: {currentQuestion.category}
                </span>
                <p className="text-base sm:text-xl font-extrabold text-[#292D2A] leading-relaxed">
                  {currentQuestion.text}
                </p>
              </div>

              <div className="flex flex-col gap-3 mb-8">
                {currentQuestion.options.map((opt, idx) => {
                  const isOptionSelected = selectedOptionIndices[currentQuestion.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      aria-pressed={isOptionSelected}
                      onClick={() => handleSelectOption(opt.score, idx)}
                      className={`w-full p-4 sm:p-5 rounded-xl text-right text-xs sm:text-sm font-bold text-[#292D2A] border transition-colors flex items-center justify-between group cursor-pointer ${
                        isOptionSelected
                          ? 'bg-[#EDF2EE] border-[#344A42] ring-1 ring-[#344A42]'
                          : 'bg-[#F4F1EC] hover:bg-[#EDF2EE] border-[#E5E0D8] hover:border-[#344A42]'
                      }`}
                    >
                      <span className="flex-1">{opt.label}</span>
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mr-3 transition-colors ${
                          isOptionSelected
                            ? 'border-[#344A42]'
                            : 'border-[#C7C2B8] group-hover:border-[#344A42]'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full transition-colors ${
                            isOptionSelected
                              ? 'bg-[#344A42]'
                              : 'bg-transparent group-hover:bg-[#344A42]'
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs text-[#6B6D67] pt-4 border-t border-[#E5E0D8]">
                <span>پاسخ‌های شما به هیچ سروری ارسال نمی‌شوند.</span>
                {currentQuestionIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
                    className="font-semibold text-[#344A42] hover:underline cursor-pointer"
                  >
                    بازگشت به سوال قبل
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div>
              {/* Top Result Banner */}
              <div className="text-center mb-8 pb-8 border-b border-[#E5E0D8]">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#EDF2EE] text-[#344A42] mb-4">
                  <Award className="w-7 h-7" />
                </div>

                <span className="block text-xs font-semibold text-[#3D5E4E] mb-1">
                  نتیجه خودسنجی آموزشی (محلی در مرورگر)
                </span>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#292D2A] mb-4">
                  {activeTestTitle}
                </h3>

                {diagnosis.breakdown ? (
                  <div className="max-w-lg mx-auto bg-[#F4F1EC] border border-[#E5E0D8] rounded-2xl p-5 sm:p-6 mb-5 text-right space-y-3">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-[#555650]">توزیع زبان‌های عشق شما</span>
                      <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold border ${diagnosis.color}`}>
                        {diagnosis.badge}
                      </span>
                    </div>
                    {diagnosis.breakdown.map((item, idx) => (
                      <div key={item.key} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className={idx === 0 ? 'font-bold text-[#344A42]' : 'font-medium text-[#292D2A]'}>
                            {item.label}
                          </span>
                          <span className="font-bold text-[#344A42] tabular-nums" dir="ltr">
                            {item.pct}%
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[#E5E0D8] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${idx === 0 ? 'bg-[#344A42]' : 'bg-[#8FAE9B]'}`}
                            style={{ width: `${Math.max(item.pct, 4)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="inline-flex flex-col items-center justify-center p-6 rounded-2xl bg-[#F4F1EC] border border-[#E5E0D8] mb-4">
                    <span className="text-xs text-[#555650] font-semibold mb-1">شاخص کلی خودسنجی</span>
                    <div className="text-4xl font-extrabold text-[#344A42] tabular-nums" dir="ltr">
                      {scorePercentage} <span className="text-xl font-bold text-[#6B6D67]">/ ۱۰۰</span>
                    </div>
                    <span className={`inline-block px-3.5 py-1 rounded-lg text-xs font-bold mt-3 border ${diagnosis.color}`}>
                      {diagnosis.badge}
                    </span>
                  </div>
                )}

                <h4 className="text-base sm:text-lg font-extrabold text-[#292D2A] max-w-xl mx-auto">
                  {diagnosis.level}
                </h4>
              </div>

              {/* Educational Reflection Note */}
              <div className="bg-[#F4F1EC] p-6 sm:p-8 rounded-2xl border border-[#E5E0D8] mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src="/images/mahnaz-khoini-thumb.webp"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/mahnaz-khoini.jpg';
                    }}
                    alt="مهناز خوینی"
                    width={617}
                    height={775}
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-xl object-cover border border-[#E5E0D8]"
                  />
                  <div>
                    <h5 className="text-sm font-extrabold text-[#292D2A]">
                      جمع‌بندی آموزشی مهناز خوینی
                    </h5>
                    <span className="text-[11px] text-[#555650]">
                      زوج‌درمانگر بالینی · پروانه نظام ۱۴۱۴۰۸۳
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#292D2A] leading-[1.9] mb-5 text-justify">
                  {diagnosis.summary}
                </p>

                <h6 className="text-xs font-bold text-[#344A42] mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3D5E4E]" />
                  <span>گام‌های پیشنهادی برای گفت‌وگو و پیگیری:</span>
                </h6>

                <ul className="space-y-2 mb-4">
                  {diagnosis.advice.map((item, aIdx) => (
                    <li
                      key={aIdx}
                      className="text-xs sm:text-sm text-[#555650] flex items-start gap-2 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#344A42] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-[11px] text-[#6B6D67] pt-3 border-t border-[#E5E0D8]">
                  توضیح حرفه‌ای: این جمع‌بندی صرفاً جنبه خودآگاهی دارد و تشخیص بالینی قطعی محسوب نمی‌شود.
                </p>
              </div>

              {/* Privacy-First Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {onNavigateContact ? (
                  <button
                    type="button"
                    onClick={onNavigateContact}
                    className="py-3.5 px-5 bg-[#344A42] hover:bg-[#273932] text-[#FCFBF8] rounded-lg font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>هماهنگی جلسه ارزیابی بالینی</span>
                  </button>
                ) : (
                  <a
                    href="https://wa.me/989199087264?text=%D8%B3%D9%84%D8%A7%D9%85%D8%8C%20%D8%A8%D8%B1%D8%A7%DB%8C%20%D9%87%D9%85%D8%A7%D9%87%D9%86%DA%AF%DB%8C%20%D9%86%D9%88%D8%A8%D8%AA%20%D9%85%D8%B4%D8%A7%D9%88%D8%B1%D9%87%20%D8%B2%D9%88%D8%AC%E2%80%8C%D8%AF%D8%B1%D9%85%D8%A7%D9%86%DB%8C%20%D9%BE%DB%8C%D8%A7%D9%85%20%D9%85%DB%8C%E2%80%8C%D8%AF%D9%87%D9%85."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-5 bg-[#344A42] hover:bg-[#273932] text-[#FCFBF8] rounded-lg font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>هماهنگی نوبت جلسه در واتساپ</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="py-3.5 px-5 bg-[#EDF2EE] hover:bg-[#DDE7DF] text-[#344A42] rounded-lg font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 border border-[#D3E0D7] transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{copiedResult ? 'خلاصه نتیجه کپی شد' : 'کپی خلاصه در مرورگر (خصوصی)'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5E0D8] text-xs">
                <span className="text-[#6B6D67]">
                  هیچ نمره یا پاسخی از طریق لینک یا سرور ذخیره و ارسال نمی‌شود.
                </span>

                <button
                  type="button"
                  onClick={() => handleResetTest()}
                  className="font-semibold text-[#344A42] hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>تکرار مجدد خودسنجی</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10 max-w-4xl mx-auto">
          <div className="bg-[#FCFBF8] p-5 rounded-xl border border-[#E5E0D8] flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#EDF2EE] text-[#344A42] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#292D2A] mb-1">کاملاً محرمانه در مرورگر</h4>
              <p className="text-[11px] text-[#555650] leading-relaxed">
                بدون ثبت‌نام یا ارسال داده؛ تمامی پاسخ‌ها فقط در دستگاه شما پردازش می‌شوند.
              </p>
            </div>
          </div>

          <div className="bg-[#FCFBF8] p-5 rounded-xl border border-[#E5E0D8] flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#EDF2EE] text-[#3D5E4E] flex items-center justify-center shrink-0">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#292D2A] mb-1">مبتنی بر مفاهیم CBCT، دلبستگی و گاتمن</h4>
              <p className="text-[11px] text-[#555650] leading-relaxed">
                طراحی‌شده بر پایه مقیاس‌های پژوهشی انریچ، دلبستگی و الگوهای گفت‌وگوی زوجین.
              </p>
            </div>
          </div>

          <div className="bg-[#FCFBF8] p-5 rounded-xl border border-[#E5E0D8] flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#F4F1EC] text-[#344A42] flex items-center justify-center shrink-0">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#292D2A] mb-1">آماده‌سازی برای جلسه اول</h4>
              <p className="text-[11px] text-[#555650] leading-relaxed">
                می‌توانید خلاصه خودسنجی را به‌صورت خصوصی نگه دارید و در جلسه مطرح کنید.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
