import {
  GcdsButton,
  GcdsHeading,
  GcdsLink,
  GcdsNotice,
  GcdsTable,
  GcdsText,
} from '@gcds-core/components-react';
import type { ReactTableColumn } from '@gcds-core/components-react';
import { translationStrings as t } from '../i18n/translations';
import { useReport } from '../report/reportContext';
import { SUMMARY_KEYS, summarize } from '../report/summary';
import { getResult, type Report } from '../report/types';
import { allCriteria } from '../assessment/criteria';
import { ReportDetails } from '../components/ReportDetails';
import { pageHref } from '../hooks/usePageRoute';

const columns: ReactTableColumn[] = [
  { field: 'criterion', header: t.columnCriterion, rowHeader: true, sort: true },
  { field: 'level', header: t.columnLevel, sort: true },
  { field: 'outcome', header: t.columnOutcome, sort: true },
  { field: 'testMode', header: t.columnTestMode },
  { field: 'observations', header: t.columnObservations },
];

function buildRows(report: Report): Record<string, unknown>[] {
  return allCriteria.map((criterion) => {
    const { outcome, testMode, testModeNote, observations } = getResult(report, criterion.number);
    const mode = testMode ? t.testModes[testMode] : '';

    return {
      criterion: `${criterion.number} ${criterion.name}`,
      level: criterion.level,
      outcome: outcome ? t.outcomes[outcome] : t.outcomes.notEvaluated,
      testMode: [mode, testModeNote.trim()].filter(Boolean).join(' — ') || t.notRecorded,
      observations: observations.trim() || t.notRecorded,
    };
  });
}

export function ReportPage() {
  const { report, clearReport } = useReport();

  const summary = summarize(report);
  const rows = buildRows(report);

  const { title, url, assessorName, date } = report.metadata;
  const detailsIncomplete = !title.trim() || !url.trim() || !assessorName.trim() || !date.trim();

  return (
    <>
      {detailsIncomplete && (
        <GcdsNotice noticeRole='warning' noticeTitle={t.missingDetailsTitle} noticeTitleTag='h2'>
          <GcdsText marginBottom='0'>{t.missingDetailsBody}</GcdsText>
        </GcdsNotice>
      )}

      <ReportDetails metadata={report.metadata} />

      <GcdsHeading tag='h2'>{t.summaryHeading}</GcdsHeading>

      <dl className='d-flex flex-wrap gap-300 mt-0 mb-500 p-0'>
        {SUMMARY_KEYS.map((key) => (
          <div key={key} className='summary-count b-sm b-default p-300'>
            <dt className='font-text-small'>{t.outcomes[key]}</dt>
            <dd className='font-h3 m-0'>{summary[key]}</dd>
          </div>
        ))}
      </dl>

      <div className='d-flex flex-wrap gap-300 justify-content-between align-items-start'>
        <p className='m-0'>
          <GcdsLink href={pageHref('criteria')}>Edit criteria results</GcdsLink>
        </p>

        <GcdsButton type='button' buttonRole='danger' onClick={clearReport}>
          {t.clearReport}
        </GcdsButton>
      </div>

      <GcdsHeading tag='h2'>{t.resultsHeading}</GcdsHeading>

      <GcdsTable
        columns={columns}
        data={rows}
        sort
        filter
        captionSlot={t.criteriaProgress(summary.evaluated, summary.total)}
      />
    </>
  );
}
