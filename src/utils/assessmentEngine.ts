/**
 * Data-driven assessment engine.
 *
 * Inspired by the open-source `psytools` project (https://github.com/urtuba/psytools),
 * adapted to the Persian/RTL, client-only context of Zoojdarman.
 *
 * Assessments are plain JSON-serializable objects: questions, options and scoring
 * rules are data, not code. This keeps definitions storable, shareable and
 * testable, and lets new self-assessments be added without touching the scoring
 * implementation.
 */

export interface AssessmentOption {
  value: number;
  label: string;
}

export interface AssessmentQuestion {
  id: string;
  text: string;
  category?: string;
  options?: AssessmentOption[];
  reverseScored?: boolean;
  optional?: boolean;
}

export interface ScoreBand {
  id: string;
  min: number;
  max: number;
  label: string;
}

export interface SumScoring {
  kind: 'sum';
  multiplier?: number;
  bands?: ScoreBand[];
}

export interface SubscaleDefinition {
  id: string;
  label: string;
  questionIds: string[];
  multiplier?: number;
  bands?: ScoreBand[];
}

export interface SubscaleScoring {
  kind: 'subscales';
  subscales: SubscaleDefinition[];
}

export interface CountScoringItem {
  questionId: string;
  minValue: number;
}

export interface CountScoring {
  kind: 'count';
  items: CountScoringItem[];
  bands?: ScoreBand[];
}

export type ScoringDefinition =
  | SumScoring
  | SubscaleScoring
  | CountScoring;

export interface AssessmentDefinition {
  id: string;
  version?: string;
  title: string;
  description?: string;
  instructions?: string;
  categories?: string[];
  /** Default option scale applied to every question without own options. */
  options: AssessmentOption[];
  questions: AssessmentQuestion[];
  scoring?: ScoringDefinition;
  meta?: Record<string, unknown>;
}

export type AnswerMap = Record<string, number>;

export interface ValidationIssue {
  code: 'unknown_question' | 'invalid_value' | 'missing_answer';
  message: string;
  questionId?: string;
}

export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

export interface ScaleResult {
  kind: 'scale';
  score: number;
  min: number;
  max: number;
  band?: ScoreBand;
  flags: string[];
}

export interface MultiScaleResult {
  kind: 'multiscale';
  scales: Array<{ id: string; label: string; score: number; min: number; max: number; band?: ScoreBand }>;
  flags: string[];
}

export interface CountResult {
  kind: 'count';
  score: number;
  min: number;
  max: number;
  band?: ScoreBand;
  flags: string[];
}

export type EvaluationResult = ScaleResult | MultiScaleResult | CountResult;

function questionOptions(def: AssessmentDefinition, q: AssessmentQuestion): AssessmentOption[] {
  return q.options && q.options.length > 0 ? q.options : def.options;
}

function rawValue(q: AssessmentQuestion, opt: AssessmentOption): number {
  if (q.reverseScored) {
    // reversal happens against the option scale of this question
    return opt.value;
  }
  return opt.value;
}

function reverseIfNeeded(q: AssessmentQuestion, value: number, options: AssessmentOption[]): number {
  if (!q.reverseScored) return value;
  const vals = options.map((o) => o.value);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  return min + max - value;
}

export function validateAnswers(def: AssessmentDefinition, answers: AnswerMap): ValidationResult {
  const issues: ValidationIssue[] = [];
  const qMap = new Map(def.questions.map((q) => [q.id, q]));
  for (const [qid, val] of Object.entries(answers)) {
    const q = qMap.get(qid);
    if (!q) {
      issues.push({ code: 'unknown_question', message: `Unknown question: ${qid}`, questionId: qid });
      continue;
    }
    const opts = questionOptions(def, q);
    if (!opts.some((o) => o.value === val)) {
      issues.push({ code: 'invalid_value', message: `Invalid value for ${qid}`, questionId: qid });
    }
  }
  for (const q of def.questions) {
    if (q.optional) continue;
    if (answers[q.id] === undefined) {
      issues.push({ code: 'missing_answer', message: `Missing answer for ${q.id}`, questionId: q.id });
    }
  }
  return { valid: issues.length === 0, issues };
}

export function evaluate(def: AssessmentDefinition, answers: AnswerMap): EvaluationResult {
  const validation = validateAnswers(def, answers);
  if (!validation.valid) {
    throw new Error('Invalid assessment answers: ' + validation.issues.map((issue) => issue.code).join(', '));
  }
  const scoring = def.scoring;
  if (!scoring) {
    // default: sum
    return evaluateSum(def, answers, { kind: 'sum' });
  }
  if (scoring.kind === 'sum') return evaluateSum(def, answers, scoring);
  if (scoring.kind === 'subscales') return evaluateSubscales(def, answers, scoring);
  return evaluateCount(def, answers, scoring);
}

function evaluateSum(def: AssessmentDefinition, answers: AnswerMap, scoring: SumScoring): ScaleResult {
  const mult = scoring.multiplier ?? 1;
  let raw = 0;
  let minRaw = 0;
  let maxRaw = 0;
  for (const q of def.questions) {
    const opts = questionOptions(def, q);
    const vals = opts.map((o) => o.value);
    const qMin = Math.min(...vals);
    const qMax = Math.max(...vals);
    const a = answers[q.id];
    if (a === undefined) continue;
    minRaw += qMin;
    maxRaw += qMax;
    const v = reverseIfNeeded(q, a, opts);
    raw += v;
  }
  const score = Math.round(raw * mult);
  const min = Math.round(minRaw * mult);
  const max = Math.round(maxRaw * mult);
  const band = (scoring.bands || []).find((b) => score >= b.min && score <= b.max);
  return { kind: 'scale', score, min, max, band, flags: [] };
}

function evaluateSubscales(def: AssessmentDefinition, answers: AnswerMap, scoring: SubscaleScoring): MultiScaleResult {
  const scales = scoring.subscales.map((sub) => {
    const mult = sub.multiplier ?? 1;
    let raw = 0;
    let minRaw = 0;
    let maxRaw = 0;
    for (const qid of sub.questionIds) {
      const q = def.questions.find((x) => x.id === qid);
      if (!q) continue;
      const opts = questionOptions(def, q);
      const vals = opts.map((o) => o.value);
      const qMin = Math.min(...vals);
      const qMax = Math.max(...vals);
      const a = answers[qid];
      if (a === undefined) continue;
      minRaw += qMin;
      maxRaw += qMax;
      const v = reverseIfNeeded(q, a, opts);
      raw += v;
    }
    const score = Math.round(raw * mult);
    const min = Math.round(minRaw * mult);
    const max = Math.round(maxRaw * mult);
    const band = (sub.bands || []).find((b) => score >= b.min && score <= b.max);
    return { id: sub.id, label: sub.label, score, min, max, band };
  });
  return { kind: 'multiscale', scales, flags: [] };
}

function evaluateCount(def: AssessmentDefinition, answers: AnswerMap, scoring: CountScoring): CountResult {
  const itemMap = new Map(scoring.items.map((i) => [i.questionId, i]));
  let count = 0;
  let total = scoring.items.length;
  for (const item of scoring.items) {
    const q = def.questions.find((x) => x.id === item.questionId);
    if (!q) continue;
    const opts = questionOptions(def, q);
    const a = answers[item.questionId];
    if (a === undefined) continue;
    const v = reverseIfNeeded(q, a, opts);
    if (v >= item.minValue) count += 1;
  }
  // prorate if incomplete
  const answered = scoring.items.filter((i) => answers[i.questionId] !== undefined).length;
  if (answered > 0 && answered < total) {
    count = Math.round((count / answered) * total);
  }
  const band = (scoring.bands || []).find((b) => count >= b.min && count <= b.max);
  return { kind: 'count', score: count, min: 0, max: total, band, flags: [] };
}

export function localizeView(def: AssessmentDefinition, locale: string): {
  id: string;
  locale: string;
  title: string;
  description?: string;
  instructions?: string;
  questions: Array<{ id: string; index: number; text: string; optional: boolean; options: Array<{ value: number; label: string }> }>;
} {
  return {
    id: def.id,
    locale,
    title: def.title,
    description: def.description,
    instructions: def.instructions,
    questions: def.questions.map((q, idx) => ({
      id: q.id,
      index: idx + 1,
      text: q.text,
      optional: !!q.optional,
      options: questionOptions(def, q).map((o) => ({ value: o.value, label: o.label })),
    })),
  };
}
