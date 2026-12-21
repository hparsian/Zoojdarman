import { describe, it, expect } from 'vitest';
import {
  evaluate,
  validateAnswers,
  localizeView,
  type AssessmentDefinition,
} from './assessmentEngine';

const def: AssessmentDefinition = {
  id: 'sample',
  title: 'Sample',
  options: [
    { value: 1, label: 'Low' },
    { value: 2, label: 'Mid' },
    { value: 3, label: 'High' },
  ],
  questions: [
    { id: 'q1', text: 'Q1' },
    { id: 'q2', text: 'Q2', reverseScored: true },
    { id: 'q3', text: 'Q3', optional: true },
  ],
  scoring: {
    kind: 'sum',
    multiplier: 1,
    bands: [
      { id: 'low', min: 0, max: 3, label: 'Low' },
      { id: 'high', min: 4, max: 6, label: 'High' },
    ],
  },
};

describe('assessmentEngine', () => {
  it('validates complete answers', () => {
    const r = validateAnswers(def, { q1: 3, q2: 1 });
    expect(r.valid).toBe(true);
  });

  it('flags missing required answers', () => {
    const r = validateAnswers(def, { q1: 3 });
    expect(r.valid).toBe(false);
    expect(r.issues.some((i) => i.code === 'missing_answer' && i.questionId === 'q2')).toBe(true);
  });

  it('flags invalid values', () => {
    const r = validateAnswers(def, { q1: 9, q2: 1 });
    expect(r.valid).toBe(false);
    expect(r.issues.some((i) => i.code === 'invalid_value')).toBe(true);
  });

  it('scores sum with reverse scoring', () => {
    const r = evaluate(def, { q1: 3, q2: 1 });
    // q2 reverse: min1+max3-1 = 3, total 6
    expect(r.kind).toBe('scale');
    if (r.kind === 'scale') {
      expect(r.score).toBe(6);
      expect(r.band?.id).toBe('high');
    }
  });

  it('localizes view with 1-based index', () => {
    const v = localizeView(def, 'fa');
    expect(v.questions[0].index).toBe(1);
    expect(v.questions[0].options.length).toBe(3);
  });
});

describe('assessmentEngine subscales', () => {
  const d2: AssessmentDefinition = {
    id: 'd2',
    title: 'd2',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' },
    ],
    questions: [
      { id: 'a', text: 'a' },
      { id: 'b', text: 'b' },
    ],
    scoring: {
      kind: 'subscales',
      subscales: [
        { id: 's1', label: 'S1', questionIds: ['a', 'b'], multiplier: 2 },
      ],
    },
  };
  it('multiplies subscale', () => {
    const r = evaluate(d2, { a: 1, b: 1 });
    expect(r.kind).toBe('multiscale');
    if (r.kind === 'multiscale') {
      expect(r.scales[0].score).toBe(4);
    }
  });
});

describe('assessmentEngine count', () => {
  const d3: AssessmentDefinition = {
    id: 'd3',
    title: 'd3',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' },
    ],
    questions: [
      { id: 'a', text: 'a' },
      { id: 'b', text: 'b' },
    ],
    scoring: {
      kind: 'count',
      items: [
        { questionId: 'a', minValue: 1 },
        { questionId: 'b', minValue: 1 },
      ],
    },
  };
  it('counts positives', () => {
    const r = evaluate(d3, { a: 1, b: 0 });
    expect(r.kind).toBe('count');
    if (r.kind === 'count') expect(r.score).toBe(1);
  });
});

 describe('assessment evaluation validation', () => {
  it('rejects missing required responses', () => {
    expect(() => evaluate(def, { q1: 3 })).toThrow('Invalid assessment answers');
  });
  it('rejects invalid and unknown responses', () => {
    expect(() => evaluate(def, { q1: 9, q2: 1 })).toThrow();
    expect(() => evaluate(def, { q1: 3, q2: 1, unknown: 2 })).toThrow();
  });
});

describe('optional answer score bounds', () => {
  it('excludes unanswered optional items from sum bounds', () => {
    expect(evaluate(def, { q1: 1, q2: 3 })).toMatchObject({ kind: 'scale', score: 2, min: 2, max: 6 });
    expect(evaluate(def, { q1: 1, q2: 3, q3: 1 })).toMatchObject({ kind: 'scale', score: 3, min: 3, max: 9 });
  });
  it('excludes unanswered optional items from subscale bounds', () => {
    const sub: AssessmentDefinition = { ...def, scoring: { kind: 'subscales', subscales: [{ id: 's', label: 'S', questionIds: ['q1', 'q2', 'q3'], multiplier: 2 }] } };
    expect(evaluate(sub, { q1: 1, q2: 3 })).toMatchObject({ kind: 'multiscale', scales: [{ score: 4, min: 4, max: 12 }] });
  });
});
