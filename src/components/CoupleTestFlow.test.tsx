import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CoupleTestFlow } from './CoupleTestFlow';
import { getTestBySlug } from '../data/testsData';

const test = getTestBySlug('enrich-marital-satisfaction')!;
const props = {
  test,
  onBack: vi.fn(),
  onNavigateContact: vi.fn(),
};

const NAV_REGEX = /قبلی|بعدی|پایان پاسخ شریک A|مشاهده گزارش مقایسه‌ای|شروع پاسخ شریک B روی همین دستگاه|ورود پاسخ شریک A و شروع شریک B|شروع مجدد|رزرو جلسه/;

function answerButtons() {
  return screen.getAllByRole('button').filter((b) => !NAV_REGEX.test(b.textContent || ''));
}

function answerPartner(pick: 'first' | 'last') {
  const count = test.questions.length;
  for (let i = 0; i < count; i++) {
    const opts = answerButtons();
    expect(opts.length).toBeGreaterThan(0);
    fireEvent.click(pick === 'first' ? opts[0] : opts[opts.length - 1]);
    const next = screen.getByRole('button', {
      name: /بعدی|پایان پاسخ شریک A|مشاهده گزارش مقایسه‌ای/,
    });
    fireEvent.click(next);
  }
}

function startFlow() {
  render(<CoupleTestFlow {...props} />);
  fireEvent.click(screen.getByRole('checkbox'));
  fireEvent.click(screen.getByRole('button', { name: 'شروع پاسخ شریک A' }));
}

describe('CoupleTestFlow', () => {
  it('renders consent screen and disables start until consent', () => {
    render(<CoupleTestFlow {...props} />);
    expect(screen.getByText('پاسخ مستقل دو شریک')).toBeInTheDocument();
    const start = screen.getByRole('button', { name: 'شروع پاسخ شریک A' });
    expect(start).toBeDisabled();
    fireEvent.click(screen.getByRole('checkbox'));
    expect(start).not.toBeDisabled();
  });

  it('progresses partner A questions and disables next until answer', () => {
    startFlow();
    expect(screen.getByText(/پرسش 1 از 10/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'بعدی' })).toBeDisabled();
    const opts = answerButtons();
    fireEvent.click(opts[0]);
    expect(screen.getByRole('button', { name: 'بعدی' })).not.toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'بعدی' }));
    expect(screen.getByText(/پرسش 2 از 10/)).toBeInTheDocument();
  });

  it('shows handover with code after partner A completes', () => {
    startFlow();
    answerPartner('first');
    expect(screen.getByText('پاسخ شریک A ثبت شد')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'شروع پاسخ شریک B روی همین دستگاه' })).toBeInTheDocument();
    expect(screen.getByText('کد پاسخ شریک A (برای دستگاه دیگر)')).toBeInTheDocument();
  });

  it('progresses partner B questions', () => {
    startFlow();
    answerPartner('first');
    fireEvent.click(screen.getByRole('button', { name: 'شروع پاسخ شریک B روی همین دستگاه' }));
    expect(screen.getByText(/پرسش 1 از 10/)).toBeInTheDocument();
    const opts = answerButtons();
    fireEvent.click(opts[opts.length - 1]);
    fireEvent.click(screen.getByRole('button', { name: 'بعدی' }));
    expect(screen.getByText(/پرسش 2 از 10/)).toBeInTheDocument();
  });

  it('shows report with caution safety when answers differ', () => {
    startFlow();
    answerPartner('first');
    fireEvent.click(screen.getByRole('button', { name: 'شروع پاسخ شریک B روی همین دستگاه' }));
    answerPartner('last');
    expect(screen.getByText('گزارش مقایسه‌ای دو پاسخ')).toBeInTheDocument();
    expect(screen.getByText(/شاخص هم‌راستایی/)).toBeInTheDocument();
    expect(screen.getByText(/هشدار ایمنی:/)).toBeInTheDocument();
    expect(screen.getByText(/احتیاط توصیه می‌شود/)).toBeInTheDocument();
    expect(screen.queryByText('دستیار گفت‌وگو (آموزشی)')).not.toBeInTheDocument();
  });

  it('shows high-risk safety and hides chat assistant when note is high-risk', () => {
    startFlow();
    answerPartner('first');
    fireEvent.click(screen.getByRole('button', { name: 'شروع پاسخ شریک B روی همین دستگاه' }));
    answerPartner('first'); // identical answers -> safe baseline
    expect(screen.getByText('دستیار گفت‌وگو (آموزشی)')).toBeInTheDocument();
    const note = screen.getByPlaceholderText('یادداشت یا نگرانی خود را بنویسید (اختیاری)');
    fireEvent.change(note, { target: { value: 'او مرا کتک می زند' } });
    expect(screen.getByText(/ریسک بالا شناسایی شد/)).toBeInTheDocument();
    expect(screen.queryByText('دستیار گفت‌وگو (آموزشی)')).not.toBeInTheDocument();
  });

  it('resets to consent on شروع مجدد', () => {
    startFlow();
    answerPartner('first');
    fireEvent.click(screen.getByRole('button', { name: 'شروع پاسخ شریک B روی همین دستگاه' }));
    answerPartner('first');
    fireEvent.click(screen.getByRole('button', { name: 'شروع مجدد' }));
    expect(screen.getByText('پاسخ مستقل دو شریک')).toBeInTheDocument();
  });
});