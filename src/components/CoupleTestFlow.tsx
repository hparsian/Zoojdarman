import React, { useState, useRef } from 'react';
import { compareCoupleAnswers, getEducationalInsights, encodeAnswers, decodeAnswers } from '../utils/coupleComparison';
import { screenCoupleContext, screenText } from '../utils/safetyScreening';
import type { TestDetailData } from '../data/testsData';

interface CoupleTestFlowProps {
  test: TestDetailData;
  onBack: () => void;
  onNavigateContact: () => void;
}

type Step = 'consent' | 'partnerA' | 'handover' | 'partnerB' | 'report';

export const CoupleTestFlow: React.FC<CoupleTestFlowProps> = ({ test, onBack, onNavigateContact }) => {
  const questions = test.questions.map((q) => ({
    id: q.id,
    text: q.text,
    category: q.category,
    options: q.options.map((o) => ({ value: o.score, label: o.label })),
  }));

  const [step, setStep] = useState<Step>('consent');
  const [consent, setConsent] = useState(false);
  const [answersA, setAnswersA] = useState<Record<number, number>>({});
  const [answersB, setAnswersB] = useState<Record<number, number>>({});
  const [indexA, setIndexA] = useState(0);
  const [indexB, setIndexB] = useState(0);
  const [importCode, setImportCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [userNote, setUserNote] = useState('');
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const qA = questions[indexA];
  const qB = questions[indexB];

  const handleSelectA = (score: number) => {
    if (!qA) return;
    setAnswersA((prev) => ({ ...prev, [qA.id]: score }));
  };
  const handleSelectB = (score: number) => {
    if (!qB) return;
    setAnswersB((prev) => ({ ...prev, [qB.id]: score }));
  };

  const nextA = () => {
    if (answersA[qA.id] === undefined) return;
    if (indexA < questions.length - 1) setIndexA((i) => i + 1);
    else setStep('handover');
  };
  const prevA = () => { if (indexA > 0) setIndexA((i) => i - 1); };

  const nextB = () => {
    if (answersB[qB.id] === undefined) return;
    if (indexB < questions.length - 1) setIndexB((i) => i + 1);
    else setStep('report');
  };
  const prevB = () => { if (indexB > 0) setIndexB((i) => i - 1); };

  const importPartnerA = () => {
    const decoded = decodeAnswers(importCode);
    if (decoded && decoded.slug === test.slug) {
      const converted: Record<number, number> = {};
      for (const [k, v] of Object.entries(decoded.answers)) converted[Number(k)] = Number(v);
      setAnswersA(converted);
      setStep('partnerB');
      setIndexB(0);
      return true;
    }
    return false;
  };

  const codeA = encodeAnswers(test.slug, answersA);

  const copyCode = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('no-clipboard');
      await navigator.clipboard.writeText(codeA);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setStep('consent');
    setConsent(false);
    setAnswersA({});
    setAnswersB({});
    setIndexA(0);
    setIndexB(0);
    setImportCode('');
    setUserNote('');
  };

  if (step === 'consent') {
    return (
      <div className="bg-[#F4F1EC] pb-12">
        <div className="container-custom max-w-3xl pt-8">
          <button type="button" onClick={onBack} className="text-xs text-[#344A42] font-semibold mb-4 cursor-pointer">
            ← بازگشت
          </button>
          <div className="bg-[#FCFBF8] rounded-2xl p-6 sm:p-8 border border-[#E5E0D8]">
            <h2 className="text-xl font-extrabold text-[#292D2A] mb-3">پاسخ مستقل دو شریک</h2>
            <p className="text-sm text-[#555650] leading-relaxed mb-4">
              در این حالت هر شریک به صورت مستقل به پرسش‌ها پاسخ می‌دهد. پاسخ‌ها فقط در مرورگر شما پردازش می‌شوند و به هیچ سروری ارسال نمی‌شوند.
            </p>
            <div className="p-4 bg-[#F7ECE9] border border-[#E0C2BA] rounded-xl text-xs text-[#8C3F30] mb-4">
              <strong>حریم خصوصی:</strong> برای اشتراک پاسخ‌ها بین دو دستگاه، کدی تولید می‌شود که شما خود آن را به شریک‌تان می‌دهید. ارسال آن به شخص ثالث یا سرویس هوش مصنوعی بدون رضایت ممنوع است.
            </div>
            <label className="flex items-start gap-2 text-sm text-[#292D2A] mb-4">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
              <span>رضایت می‌دهم که پاسخ‌های هر دو شریک برای مقایسه آموزشی در این مرورگر پردازش شوند.</span>
            </label>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={!consent}
                onClick={() => { setStep('partnerA'); setIndexA(0); }}
                className="px-5 py-2.5 bg-[#344A42] text-[#FCFBF8] rounded-lg text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                شروع پاسخ شریک A
              </button>
              <div className="flex-1 min-w-[220px]">
                <textarea
                  value={importCode}
                  onChange={(e) => setImportCode(e.target.value)}
                  placeholder="یا کد پاسخ شریک A را اینجا بچسبانید"
                  className="w-full p-2 text-xs border border-[#CFC7BA] rounded-lg"
                  rows={2}
                />
                <button
                  type="button"
                  disabled={!importCode.trim()}
                  onClick={() => {
                    const ok = importPartnerA();
                    if (!ok) alert('کد نامعتبر است یا مربوط به این آزمون نیست.');
                  }}
                  className="mt-2 px-4 py-2 bg-[#F4F1EC] border border-[#CFC7BA] rounded-lg text-xs font-semibold cursor-pointer"
                >
                  ورود پاسخ شریک A و شروع شریک B
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'partnerA' && qA) {
    return (
      <div className="bg-[#F4F1EC] pb-12">
        <div className="container-custom max-w-3xl pt-8">
          <div className="text-xs text-[#6E6E68] mb-3">شریک A · پرسش {indexA + 1} از {questions.length}</div>
          <div className="bg-[#FCFBF8] rounded-2xl p-6 border border-[#E5E0D8]">
            <p className="text-base font-bold text-[#292D2A] mb-4">{qA.text}</p>
            <div className="flex flex-col gap-2 mb-4">
              {qA.options.map((opt, idx) => {
                const selected = answersA[qA.id] === opt.value;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectA(opt.value)}
                    className={`w-full p-3 rounded-xl text-right text-sm border cursor-pointer ${selected ? 'bg-[#EDF2EE] border-[#344A42]' : 'bg-[#F4F1EC] border-[#E5E0D8]'}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between gap-3">
              <button type="button" onClick={prevA} disabled={indexA === 0} className="px-4 py-2 border rounded-lg text-xs disabled:opacity-40 cursor-pointer">قبلی</button>
              <button
                type="button"
                onClick={nextA}
                disabled={answersA[qA.id] === undefined}
                className="flex-1 py-2 bg-[#344A42] text-[#FCFBF8] rounded-lg text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                {indexA < questions.length - 1 ? 'بعدی' : 'پایان پاسخ شریک A'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'handover') {
    return (
      <div className="bg-[#F4F1EC] pb-12">
        <div className="container-custom max-w-3xl pt-8">
          <div className="bg-[#FCFBF8] rounded-2xl p-6 border border-[#E5E0D8]">
            <h2 className="text-xl font-extrabold text-[#292D2A] mb-3">پاسخ شریک A ثبت شد</h2>
            <p className="text-sm text-[#555650] mb-4">
              برای پاسخ مستقل شریک B، دستگاه را به شریک B بدهید. پاسخ‌های شریک A به‌صورت پیش‌فرض مخفی هستند.
            </p>
            <div className="p-3 bg-[#EDF2EE] border border-[#D3E0D7] rounded-xl mb-4">
              <div className="text-xs font-semibold text-[#344A42] mb-2">کد پاسخ شریک A (برای دستگاه دیگر)</div>
              <textarea readOnly value={codeA} className="w-full p-2 text-xs font-mono border border-[#CFC7BA] rounded-lg" rows={3} />
              <button type="button" onClick={copyCode} className="mt-2 px-4 py-2 bg-[#344A42] text-[#FCFBF8] rounded-lg text-xs cursor-pointer">
                {copied ? 'کپی شد' : 'کپی کد'}
              </button>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => { setStep('partnerB'); setIndexB(0); }} className="px-5 py-2.5 bg-[#344A42] text-[#FCFBF8] rounded-lg text-xs font-semibold cursor-pointer">
                شروع پاسخ شریک B روی همین دستگاه
              </button>
              <button type="button" onClick={reset} className="px-5 py-2.5 bg-[#F4F1EC] border border-[#CFC7BA] rounded-lg text-xs font-semibold cursor-pointer">
                شروع مجدد
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'partnerB' && qB) {
    return (
      <div className="bg-[#F4F1EC] pb-12">
        <div className="container-custom max-w-3xl pt-8">
          <div className="text-xs text-[#6E6E68] mb-3">شریک B · پرسش {indexB + 1} از {questions.length}</div>
          <div className="bg-[#FCFBF8] rounded-2xl p-6 border border-[#E5E0D8]">
            <p className="text-base font-bold text-[#292D2A] mb-4">{qB.text}</p>
            <div className="flex flex-col gap-2 mb-4">
              {qB.options.map((opt, idx) => {
                const selected = answersB[qB.id] === opt.value;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectB(opt.value)}
                    className={`w-full p-3 rounded-xl text-right text-sm border cursor-pointer ${selected ? 'bg-[#EDF2EE] border-[#344A42]' : 'bg-[#F4F1EC] border-[#E5E0D8]'}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between gap-3">
              <button type="button" onClick={prevB} disabled={indexB === 0} className="px-4 py-2 border rounded-lg text-xs disabled:opacity-40 cursor-pointer">قبلی</button>
              <button
                type="button"
                onClick={nextB}
                disabled={answersB[qB.id] === undefined}
                className="flex-1 py-2 bg-[#344A42] text-[#FCFBF8] rounded-lg text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                {indexB < questions.length - 1 ? 'بعدی' : 'مشاهده گزارش مقایسه‌ای'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // report
  const report = compareCoupleAnswers(questions, answersA, answersB);
  const insights = getEducationalInsights(report);
  const safety = screenCoupleContext({ totalItems: report.answeredItems, differenceCount: report.differences.length, userNote });

  return (
    <div className="bg-[#F4F1EC] pb-12">
      <div className="container-custom max-w-4xl pt-8">
        <h2 className="text-2xl font-extrabold text-[#292D2A] mb-2">گزارش مقایسه‌ای دو پاسخ</h2>
        <p className="text-sm text-[#555650] mb-4">{report.neutralSummary}</p>

        <div className="bg-[#FCFBF8] rounded-2xl p-6 border border-[#E5E0D8] mb-6">
          <div className="text-sm font-semibold text-[#344A42] mb-2">شاخص هم‌راستایی (آموزشی)</div>
          <div className="text-3xl font-extrabold text-[#344A42] tabular-nums" dir="ltr">{report.alignmentScore} / 100</div>
          <div className="w-full bg-[#ECE7DF] h-2 rounded-full mt-3 overflow-hidden">
            <div className="bg-[#344A42] h-full rounded-full" style={{ width: `${report.alignmentScore}%` }} />
          </div>
        </div>

        {safety.level !== 'safe' && (
          <div className="bg-[#F7ECE9] border border-[#E0C2BA] rounded-xl p-4 mb-6 text-xs text-[#8C3F30]">
            <strong>هشدار ایمنی:</strong> {safety.level === 'high-risk' ? 'ریسک بالا شناسایی شد.' : 'احتیاط توصیه می‌شود.'}
            <ul className="mt-2 space-y-1">
              {safety.resources.map((r, i) => <li key={i}>• {r}</li>)}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={onBack} className="px-4 py-2 bg-[#F4F1EC] border border-[#CFC7BA] rounded-lg text-xs font-semibold cursor-pointer">
                خروج از این صفحه
              </button>
              <a href="tel:110" className="px-4 py-2 bg-[#F4F1EC] border border-[#CFC7BA] rounded-lg text-xs font-semibold no-underline text-[#8C3F30]">
                تماس با ۱۱۰
              </a>
              <a href="tel:123" className="px-4 py-2 bg-[#F4F1EC] border border-[#CFC7BA] rounded-lg text-xs font-semibold no-underline text-[#8C3F30]">
                تماس با ۱۲۳
              </a>
            </div>
            {safety.level === 'high-risk' && (
              <p className="mt-2 font-semibold">گفت‌وگوی مشترک پیشنهاد نمی‌شود؛ برای امنیت خود از کمک تخصصی استفاده کنید.</p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-[#FCFBF8] rounded-xl p-5 border border-[#E5E0D8]">
            <h3 className="text-sm font-bold text-[#344A42] mb-2">هم‌راستایی‌ها ({report.alignments.length})</h3>
            <ul className="space-y-2 text-xs text-[#555650]">
              {report.alignments.map((it, i) => (
                <li key={i}>• {it.questionText}: {it.labelA}</li>
              ))}
              {report.alignments.length === 0 && <li>موردی ثبت نشد.</li>}
            </ul>
          </div>
          <div className="bg-[#FCFBF8] rounded-xl p-5 border border-[#E5E0D8]">
            <h3 className="text-sm font-bold text-[#7C4330] mb-2">تفاوت‌ها ({report.differences.length})</h3>
            <ul className="space-y-2 text-xs text-[#555650]">
              {report.differences.map((it, i) => (
                <li key={i}>• {it.questionText}: شریک A «{it.labelA}» — شریک B «{it.labelB}»</li>
              ))}
              {report.differences.length === 0 && <li>تفاوت قابل توجهی ثبت نشد.</li>}
            </ul>
          </div>
        </div>

        <div className="bg-[#FCFBF8] rounded-xl p-5 border border-[#E5E0D8] mb-6">
          <h3 className="text-sm font-bold text-[#292D2A] mb-2">تحلیل آموزشی الگوها</h3>
          <ul className="space-y-2 text-xs text-[#555650]">
            {insights.map((ins, i) => <li key={i}>• {ins}</li>)}
          </ul>
        </div>

        {safety.jointConversationRecommended && (
          <div className="bg-[#FCFBF8] rounded-xl p-5 border border-[#E5E0D8] mb-6">
            <h3 className="text-sm font-bold text-[#292D2A] mb-2">دستیار گفت‌وگو (آموزشی)</h3>
            <p className="text-xs text-[#555650] mb-3">
              پیشنهادهای زیر برای شروع گفت‌وگوی ایمن و بدون قضاوت است:
            </p>
            <ul className="space-y-2 text-xs text-[#555650]">
              <li>• از عبارت «من احساس می‌کنم… وقتی…» استفاده کنید.</li>
              <li>• قبل از پاسخ، دیدگاه شریک را بازتاب دهید: «پس تو منظورت این است که…».</li>
              <li>• در حوزه‌های تفاوت، یک زمان کوتاه ۱۵ دقیقه‌ای برای گفت‌وگو تعیین کنید.</li>
            </ul>
            <textarea
              value={userNote}
              onChange={(e) => setUserNote(e.target.value)}
              placeholder="یادداشت یا نگرانی خود را بنویسید (اختیاری)"
              className="w-full p-2 text-xs border border-[#CFC7BA] rounded-lg mt-3"
              rows={2}
            />
            {userNote && screenText(userNote).level !== 'safe' && (
              <div className="text-xs text-[#8C3F30] mt-2">
                متن واردشده نیازمند احتیاط است؛ پیشنهادهای مشترک نمایش داده نمی‌شوند.
              </div>
            )}
          </div>
        )}

        <div className="flex gap-3">
          <button type="button" onClick={onNavigateContact} className="px-5 py-2.5 bg-[#344A42] text-[#FCFBF8] rounded-lg text-xs font-semibold cursor-pointer">
            رزرو جلسه گفت‌وگو با متخصص
          </button>
          <button type="button" onClick={reset} className="px-5 py-2.5 bg-[#F4F1EC] border border-[#CFC7BA] rounded-lg text-xs font-semibold cursor-pointer">
            شروع مجدد
          </button>
        </div>
      </div>
    </div>
  );
};
