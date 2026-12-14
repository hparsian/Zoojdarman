import { describe, it, expect } from 'vitest';
import {
  compareCoupleAnswers,
  getEducationalInsights,
  encodeAnswers,
  decodeAnswers,
} from './coupleComparison';

const questions = [
  { id: 1, text: 'Q1', category: 'communication', options: [{ value: 1, label: 'A' }, { value: 2, label: 'B' }, { value: 3, label: 'C' }, { value: 4, label: 'D' }] },
  { id: 2, text: 'Q2', category: 'conflict', options: [{ value: 1, label: 'A' }, { value: 2, label: 'B' }, { value: 3, label: 'C' }, { value: 4, label: 'D' }] },
];

describe('coupleComparison', () => {
  it('reports full alignment', () => {
    const r = compareCoupleAnswers(questions, { 1: 2, 2: 3 }, { 1: 2, 2: 3 });
    expect(r.alignmentScore).toBe(100);
    expect(r.differences.length).toBe(0);
    expect(r.alignments.length).toBe(2);
  });

  it('reports differences neutrally', () => {
    const r = compareCoupleAnswers(questions, { 1: 1, 2: 1 }, { 1: 4, 2: 4 });
    expect(r.differences.length).toBe(2);
    expect(r.neutralSummary).toContain('قضاوت');
    expect(r.neutralSummary).not.toContain('مقصر');
  });

  it('produces educational insights', () => {
    const r = compareCoupleAnswers(questions, { 1: 1, 2: 1 }, { 1: 4, 2: 4 });
    const insights = getEducationalInsights(r);
    expect(insights.length).toBeGreaterThan(0);
  });

  it('round-trips encoded answers', () => {
    const code = encodeAnswers('enrich', { 1: 2, 2: 3 });
    const decoded = decodeAnswers(code);
    expect(decoded?.slug).toBe('enrich');
    expect(decoded?.answers).toEqual({ 1: 2, 2: 3 });
  });

  it('returns null for bad code', () => {
    expect(decodeAnswers('!!!')).toBeNull();
  });
});
