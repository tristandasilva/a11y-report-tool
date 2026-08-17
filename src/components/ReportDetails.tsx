import type { ReactNode } from 'react';
import { GcdsHeading, GcdsLink, GcdsText } from '@gcds-core/components-react';
import { lang } from '../i18n/lang';
import { translationStrings as t } from '../i18n/translations';
import { pageHref } from '../hooks/usePageRoute';
import type { ReportMetadata } from '../report/types';

interface Detail {
  label: string;
  value: ReactNode;
}

// GCDS date input is in the format YYYY-MM-DD
// This function converts it to a more readable format (e.g. "January 1, 2024")
function formatDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return value;
  }

  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));

  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat(lang, { dateStyle: 'long' }).format(date);
}

function link(url: string): ReactNode {
  return (
    <GcdsLink href={url} external>
      {url}
    </GcdsLink>
  );
}

function buildDetails(metadata: ReportMetadata): Detail[] {
  const { title, url, scope, assessorName, organization, githubUrl, date } = metadata;

  const details: Detail[] = [
    { label: t.fieldTitle, value: title.trim() || t.notRecorded },
    { label: t.fieldUrl, value: url.trim() ? link(url.trim()) : t.notRecorded },
    { label: t.fieldScope, value: scope.trim() || t.notRecorded },
    { label: t.fieldAssessorName, value: assessorName.trim() || t.notRecorded },
  ];

  // The optional fields are left out rather than shown as blank
  if (organization.trim()) {
    details.push({ label: t.fieldOrganization, value: organization.trim() });
  }

  if (githubUrl.trim()) {
    details.push({ label: t.fieldGithubUrl, value: link(githubUrl.trim()) });
  }

  details.push({
    label: t.fieldDate,
    value: date.trim() ? formatDate(date.trim()) : t.notRecorded,
  });

  return details;
}

export function ReportDetails({ metadata }: { metadata: ReportMetadata }) {
  return (
    <>
      <GcdsHeading tag='h2'>{t.detailsHeading}</GcdsHeading>

      <div className='report-details mb-300'>
        {buildDetails(metadata).map(({ label, value }) => (
          <GcdsText key={label} marginBottom='200'>
            <span className='font-bold'>{label}:</span> {value}
          </GcdsText>
        ))}
      </div>

      <p className='mt-0 mb-600'>
        <GcdsLink href={pageHref('details')}>{t.editDetails}</GcdsLink>
      </p>
    </>
  );
}
