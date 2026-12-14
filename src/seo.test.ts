import { describe, it, expect } from 'vitest';
import { parsePersianDateToIso } from './seo';

describe('parsePersianDateToIso', () => {
  it('returns undefined for empty input', () => {
    expect(parsePersianDateToIso()).toBeUndefined();
    expect(parsePersianDateToIso('')).toBeUndefined();
  });

  it('converts valid ISO date', () => {
    expect(parsePersianDateToIso('2024-05-10')).toBe('2024-05-10T10:00:00+03:30');
  });

  it('rejects invalid ISO date', () => {
    expect(parsePersianDateToIso('2024-13-40')).toBeUndefined();
  });

  it('converts Persian digits and Jalali date', () => {
    expect(parsePersianDateToIso('۲۲ آبان ۱۴۰۳')).toBe('2024-11-12T10:00:00+03:30');
  });

  it('defaults day to 1 when only month and year are provided', () => {
    expect(parsePersianDateToIso('آبان ۱۴۰۳')).toBe('2024-10-22T10:00:00+03:30');
  });

  it('rejects invalid day for month', () => {
    expect(parsePersianDateToIso('31 آبان ۱۴۰۳')).toBeUndefined();
    expect(parsePersianDateToIso('31 اسفند ۱۴۰۳')).toBeUndefined();
  });

  it('rejects unknown month or year', () => {
    expect(parsePersianDateToIso('22 فروردین 2024')).toBeUndefined();
    expect(parsePersianDateToIso('hello')).toBeUndefined();
  });

  it('converts Arabic-Indic digits', () => {
    expect(parsePersianDateToIso('٢٢ آبان ١٤٠٣')).toBe('2024-11-12T10:00:00+03:30');
  });
});
