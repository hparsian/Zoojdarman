import { describe, it, expect } from 'vitest';
import { testsData, getTestBySlug } from './data/testsData';

describe('tests data integrity', () => {
  const tests = Object.values(testsData);

  it('has tests', () => {
    expect(tests.length).toBeGreaterThan(0);
  });

  for (const test of tests) {
    describe(test.id, () => {
      it('questionsCount matches actual questions', () => {
        expect(test.questions.length).toBe(test.questionsCount);
      });

      it('has unique question ids', () => {
        const ids = test.questions.map((q) => q.id);
        expect(new Set(ids).size).toBe(ids.length);
      });

      it('each question has at least 2 options', () => {
        for (const q of test.questions) {
          expect(q.options.length).toBeGreaterThanOrEqual(2);
        }
      });

      it('option scores are finite numbers', () => {
        for (const q of test.questions) {
          for (const opt of q.options) {
            expect(typeof opt.score).toBe('number');
            expect(Number.isFinite(opt.score)).toBe(true);
          }
        }
      });

      it('maxPossible is positive', () => {
        const max = test.questions.length * Math.max(...test.questions.flatMap((q) => q.options.map((o) => o.score)));
        expect(max).toBeGreaterThan(0);
      });

      it('getTestBySlug resolves the test', () => {
        expect(getTestBySlug(test.slug)).toBe(test);
      });
    });
  }
});