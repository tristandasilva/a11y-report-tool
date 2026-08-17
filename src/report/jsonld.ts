import { allCriteria, testId, CONFORMANCE_LEVEL, WCAG_VERSION } from '../assessment/criteria';
import { lang } from '../i18n/lang';
import { testNoteLabels, translationStrings as t } from '../i18n/translations';
import { emptyReport, getResult, type Outcome, type Report, type TestMode } from './types';

const CONTEXT_URL = 'https://wet-boew.github.io/vocab/context/2023/assessment-report-en.json-ld';
const SUBJECT_ID = '_:subject';
const STANDARD_URL = `https://www.w3.org/TR/WCAG${WCAG_VERSION.replace('.', '')}`;
const CONFORMANCE_OPTION = `act:standard/profiles/wcag#level${CONFORMANCE_LEVEL}`;

// Every result has these even though the tool does not collect them right now
const NO_SEVERITY = 'acr:noSeverity';
const NO_RELEVANCY = 'wbv:acr#noRelevancy';

const OUTCOME_IRIS: Record<Outcome, string> = {
  passed: 'earl:passed',
  failed: 'earl:failed',
  cannotTell: 'earl:cantTell',
  notApplicable: 'earl:inapplicable',
};

const UNTESTED = 'earl:untested';

const MODE_IRIS: Record<TestMode, string> = {
  manual: 'earl:manual',
  automatic: 'earl:automatic',
};

const UNKNOWN_MODE = 'earl:unknownMode';

interface Assertor {
  'foaf:name': string;
  'foaf:homepage'?: string;
  '@type': string[];
  'earl:mainAssertor'?: Assertor;
}

interface TestResult {
  'earl:test': string;
  'earl:subject': string;
  'earl:outcome': string;
  'dct:description': string;
  'dct:modified': null;
  'acr:severity': string;
  'acr:relevancy': string;
  'earl:mode': string;
  '@type': string[];
}

export interface AssessmentReport {
  '@context': string;
  '@type': string[];
  'earl:subject': {
    '@id': string;
    'dct:references': string;
    '@type': string[];
    'dct:description': string;
  };
  'earl:assertedBy': Assertor;
  'dct:date': string;
  'dct:title': string;
  'dct:description': string;
  'acr:standard': string;
  'acr:conformanceOption': string;
  'earl:result': TestResult[];
}

// The assessor is the assertor. When an organization is used, it becomes
// the assertor and the assessor is nested as its main assertor
function buildAssertor(name: string, homepage: string, organization: string): Assertor {
  const person: Assertor = {
    'foaf:name': name,
    ...(homepage ? { 'foaf:homepage': homepage } : {}),
    '@type': ['earl:Assertor', 'foaf:Person'],
  };

  if (!organization) {
    return person;
  }

  return {
    'foaf:name': organization,
    '@type': ['earl:Assertor', 'foaf:Organization'],
    'earl:mainAssertor': person,
  };
}

// There is no field for the test note, so it is appended to
// the result description under its label and split back out on import
function buildDescription(observations: string, testModeNote: string): string {
  const note = testModeNote.trim();
  const label = `${t.testModeNote}${lang === 'fr' ? ' : ' : ': '}`;

  return [observations.trim(), note && `${label}${note}`].filter(Boolean).join('\n\n');
}

function splitDescription(description: string): { observations: string; testModeNote: string } {
  const labels = testNoteLabels.map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const match = new RegExp(`\\n\\n(?:${labels.join('|')})\\s*:[ \\t]*([\\s\\S]*)$`).exec(
    description,
  );

  if (!match) {
    return { observations: description.trim(), testModeNote: '' };
  }

  return {
    observations: description.slice(0, match.index).trim(),
    testModeNote: match[1].trim(),
  };
}

export function toAssessmentReport(report: Report): AssessmentReport {
  const { title, url, scope, assessorName, organization, githubUrl, date } = report.metadata;

  return {
    '@context': CONTEXT_URL,
    '@type': ['earl:Assertion', 'acr:AssessmentReport'],

    'earl:subject': {
      '@id': SUBJECT_ID,
      'dct:references': url.trim(),
      '@type': ['earl:TestSubject', 'schema:WebPage'],
      'dct:description': scope.trim(),
    },

    'earl:assertedBy': buildAssertor(assessorName.trim(), githubUrl.trim(), organization.trim()),

    'dct:date': date.trim(),
    'dct:title': title.trim(),
    'dct:description': `Evaluation of all WCAG ${WCAG_VERSION} SC at level ${CONFORMANCE_LEVEL}.`,

    'acr:standard': STANDARD_URL,
    'acr:conformanceOption': CONFORMANCE_OPTION,

    'earl:result': allCriteria.map((criterion) => {
      const { outcome, testMode, testModeNote, observations } = getResult(report, criterion.number);

      return {
        'earl:test': testId(criterion),
        'earl:subject': SUBJECT_ID,
        'earl:outcome': outcome ? OUTCOME_IRIS[outcome] : UNTESTED,
        'dct:description': buildDescription(observations, testModeNote),
        'dct:modified': null,
        'acr:severity': NO_SEVERITY,
        'acr:relevancy': NO_RELEVANCY,
        'earl:mode': testMode ? MODE_IRIS[testMode] : UNKNOWN_MODE,
        '@type': ['earl:TestResult', 'earl:Assertion'],
      };
    }),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readString(source: Record<string, unknown>, key: string): string {
  const value = source[key];

  return typeof value === 'string' ? value : '';
}

function readRecord(source: Record<string, unknown>, key: string): Record<string, unknown> {
  const value = source[key];

  return isRecord(value) ? value : {};
}

function invert<Key extends string>(iris: Record<Key, string>): Record<string, Key> {
  return Object.fromEntries(Object.entries(iris).map(([key, iri]) => [iri, key])) as Record<
    string,
    Key
  >;
}

const OUTCOMES_BY_IRIS = invert(OUTCOME_IRIS);
const MODES_BY_IRIS = invert(MODE_IRIS);
const NUMBERS_BY_TEST_ID = Object.fromEntries(
  allCriteria.map((criterion) => [testId(criterion), criterion.number]),
);

function isAssessmentReport(value: unknown): boolean {
  if (!isRecord(value)) {
    return false;
  }

  const types = value['@type'];

  return Array.isArray(types) && types.includes('acr:AssessmentReport');
}

// Reads back what toAssessmentReport writes. Results for criteria outside this
// tool's scope, and results with nothing recorded, are left out.
export function fromAssessmentReport(value: unknown): Report | null {
  if (!isRecord(value) || !isAssessmentReport(value)) {
    return null;
  }

  const subject = readRecord(value, 'earl:subject');
  const assertedBy = readRecord(value, 'earl:assertedBy');
  const mainAssertor = readRecord(assertedBy, 'earl:mainAssertor');
  const assessor = Object.keys(mainAssertor).length > 0 ? mainAssertor : assertedBy;

  const report = emptyReport();

  report.metadata = {
    title: readString(value, 'dct:title'),
    url: readString(subject, 'dct:references'),
    scope: readString(subject, 'dct:description'),
    assessorName: readString(assessor, 'foaf:name'),
    organization: assessor === assertedBy ? '' : readString(assertedBy, 'foaf:name'),
    githubUrl: readString(assessor, 'foaf:homepage'),
    date: readString(value, 'dct:date'),
  };

  const results = value['earl:result'];

  if (!Array.isArray(results)) {
    return report;
  }

  for (const entry of results) {
    if (!isRecord(entry)) {
      continue;
    }

    const number = NUMBERS_BY_TEST_ID[readString(entry, 'earl:test')];

    if (!number) {
      continue;
    }

    const outcome = OUTCOMES_BY_IRIS[readString(entry, 'earl:outcome')] ?? '';
    const testMode = MODES_BY_IRIS[readString(entry, 'earl:mode')] ?? '';
    const { observations, testModeNote } = splitDescription(readString(entry, 'dct:description'));

    if (!outcome && !testMode && !observations && !testModeNote) {
      continue;
    }

    report.results[number] = { outcome, testMode, testModeNote, observations };
  }

  return report;
}
