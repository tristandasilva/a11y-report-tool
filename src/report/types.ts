export const OUTCOMES = ['passed', 'failed', 'cannotTell', 'notApplicable'] as const;
export type Outcome = (typeof OUTCOMES)[number];

export const TEST_MODES = ['manual', 'automatic'] as const;
export type TestMode = (typeof TEST_MODES)[number];

export interface CriterionResult {
  outcome: Outcome | '';
  testMode: TestMode | '';
  testModeNote: string;
  observations: string;
}

export interface ReportMetadata {
  title: string;
  url: string;
  scope: string;
  assessorName: string;
  organization: string;
  githubUrl: string;
  date: string;
}

export interface Report {
  metadata: ReportMetadata;
  results: Record<string, CriterionResult>;
}

export const emptyResult: CriterionResult = {
  outcome: '',
  testMode: '',
  testModeNote: '',
  observations: '',
};

export function emptyReport(): Report {
  return {
    metadata: {
      title: '',
      url: '',
      scope: '',
      assessorName: '',
      organization: '',
      githubUrl: '',
      date: '',
    },
    results: {},
  };
}

export function getResult(report: Report, number: string): CriterionResult {
  return report.results[number] ?? emptyResult;
}
