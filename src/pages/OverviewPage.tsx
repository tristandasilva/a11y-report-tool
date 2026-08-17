import { GcdsButton, GcdsHeading, GcdsText, GcdsNotice } from '@gcds-core/components-react';
import { overview, steps } from '../assessment/steps';
import { pageHref } from '../hooks/usePageRoute';
import { translationStrings as t } from '../i18n/translations';
import { CONFORMANCE_LEVEL, WCAG_VERSION } from '../assessment/criteria';

export function OverviewPage() {
  return (
    <>
      <GcdsHeading tag='h1' marginTop='0' marginBottom='300'>
        {overview.title}
      </GcdsHeading>

      <GcdsText size='body' textRole='secondary' marginBottom='500'>
        {overview.summary}
      </GcdsText>

      <GcdsNotice noticeRole='info' noticeTitle={t.conformanceTarget} noticeTitleTag='h2'>
        <GcdsText marginBottom='0'>
          {t.conformanceTargetBody(WCAG_VERSION, CONFORMANCE_LEVEL)}
        </GcdsText>
      </GcdsNotice>

      <GcdsHeading tag='h2'>{t.howItWorksTitle}</GcdsHeading>

      <GcdsText marginBottom='500'>{t.howItWorks}</GcdsText>

      <div>
        <GcdsButton type='link' buttonRole='primary' href={pageHref(steps[0].id)}>
          {t.startEvaluation}
        </GcdsButton>
      </div>
    </>
  );
}
