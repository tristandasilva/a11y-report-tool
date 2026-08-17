import { allCriteria } from '../assessment/criteria';
import { getResult, OUTCOMES, type Outcome, type Report } from './types';

export type SummaryKey = Outcome | 'notEvaluated';

export const SUMMARY_KEYS: SummaryKey[] = [...OUTCOMES, 'notEvaluated'];

export type Summary = Record<SummaryKey, number> & {
  total: number;
  evaluated: number;
};

export function summarize(report: Report): Summary {
  const counts: Record<SummaryKey, number> = {
    passed: 0,
    failed: 0,
    cannotTell: 0,
    notApplicable: 0,
    notEvaluated: 0,
  };

  for (const criterion of allCriteria) {
    const { outcome } = getResult(report, criterion.number);
    counts[outcome ? outcome : 'notEvaluated'] += 1;
  }

  return {
    ...counts,
    total: allCriteria.length,
    evaluated: allCriteria.length - counts.notEvaluated,
  };
}
