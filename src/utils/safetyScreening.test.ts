import { describe, it, expect } from 'vitest';
import { screenText, screenCoupleContext } from './safetyScreening';

describe('safetyScreening', () => {
  it('flags high-risk keywords', () => {
    const r = screenText('او مرا کتک زد');
    expect(r.level).toBe('high-risk');
    expect(r.jointConversationRecommended).toBe(false);
    expect(r.resources.length).toBeGreaterThan(0);
  });

  it('flags caution keywords', () => {
    const r = screenText('احساس تحقیر دارم');
    expect(r.level).toBe('caution');
    expect(r.jointConversationRecommended).toBe(false);
  });

  it('safe text allows joint conversation', () => {
    const r = screenText('درباره وقت دونفره صحبت کنیم');
    expect(r.level).toBe('safe');
    expect(r.jointConversationRecommended).toBe(true);
  });

  it('high difference ratio becomes caution', () => {
    const r = screenCoupleContext({ totalItems: 10, differenceCount: 9 });
    expect(r.level).toBe('caution');
  });
});

it.each(['خود‌آزاری', 'خود کشی', 'او مرا كتك زد', 'کنترل می‌کند'])('recognizes spelling variant %s', (note) => {
  expect(screenText(note).level).toBe('high-risk');
  expect(screenText(note).jointConversationRecommended).toBe(false);
});

it.each(['او مرا کَتک زد', 'خودکُشی', 'تهـدید'])('recognizes marked risk text %s', (note) => {
  expect(screenText(note).level).toBe('high-risk');
  expect(screenText(note).jointConversationRecommended).toBe(false);
});

it.each(['نمیگذارد', 'خفه میکند', 'کنترل میکند'])('recognizes joined Persian risk phrase %s', (note) => {
  expect(screenText(note).level).toBe('high-risk');
  expect(screenText(note).jointConversationRecommended).toBe(false);
});
