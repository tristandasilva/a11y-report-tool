import { fromAssessmentReport, toAssessmentReport } from './jsonld';
import { emptyReport, type Report } from './types';

const STORAGE_KEY = 'a11y-report-tool-draft';

function isReport(value: unknown): value is Report {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Partial<Report>;

  if (typeof candidate.metadata !== 'object' || candidate.metadata === null) {
    return false;
  }

  if (typeof candidate.results !== 'object' || candidate.results === null) {
    return false;
  }

  const metadata = candidate.metadata as unknown as Record<string, unknown>;
  const results = candidate.results as unknown as Record<string, unknown>;

  return (
    typeof metadata.title === 'string' &&
    typeof metadata.url === 'string' &&
    typeof metadata.scope === 'string' &&
    typeof metadata.assessorName === 'string' &&
    typeof metadata.organization === 'string' &&
    typeof metadata.githubUrl === 'string' &&
    typeof metadata.date === 'string' &&
    Object.values(results).every(
      (value) =>
        typeof value === 'object' &&
        value !== null &&
        'outcome' in value &&
        'testMode' in value &&
        'testModeNote' in value &&
        'observations' in value,
    )
  );
}

export function loadReportDraft(): Report {
  if (typeof window === 'undefined') {
    return emptyReport();
  }

  try {
    const serialized = window.localStorage.getItem(STORAGE_KEY);

    if (!serialized) {
      return emptyReport();
    }

    const parsed = JSON.parse(serialized);

    return isReport(parsed) ? parsed : emptyReport();
  } catch {
    return emptyReport();
  }
}

export function saveReportDraft(report: Report): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(report));
}

// Imported files are WET assessment reports, the same as what is exported
export function parseReportData(serialized: string): Report | null {
  try {
    return fromAssessmentReport(JSON.parse(serialized));
  } catch {
    return null;
  }
}

// Punctuation a title may carry that has meaning in a file name
function fileNameFrom(title: string): string {
  const cleaned = title
    .trim()
    .replace(/[/\\:*?"<>|]/g, '')
    .replace(/\s+/g, '-');

  return `${cleaned || 'accessibility-report'}.json`;
}

export function exportReportFile(report: Report): void {
  if (typeof window === 'undefined') {
    return;
  }

  const fileName = fileNameFrom(report.metadata.title);
  const serialized = JSON.stringify(toAssessmentReport(report), null, 2);
  const blob = new Blob([serialized], { type: 'application/ld+json' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName;
  link.click();
  window.URL.revokeObjectURL(url);
}
