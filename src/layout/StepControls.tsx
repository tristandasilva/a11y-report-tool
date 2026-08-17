import { GcdsButton } from '@gcds-core/components-react';
import { steps, getStepIndex, type StepId } from '../assessment/steps';
import { pageHref } from '../hooks/usePageRoute';
import { translationStrings as t } from '../i18n/translations';
import { useReport } from '../report/reportContext';

interface StepControlsProps {
  stepId: StepId;
}

export function StepControls({ stepId }: StepControlsProps) {
  const index = getStepIndex(stepId);
  const previous = index > 0 ? steps[index - 1] : null;
  const next = index < steps.length - 1 ? steps[index + 1] : null;
  const { exportReport } = useReport();

  return (
    <nav
      className='d-flex flex-wrap gap-300 justify-content-between mt-600'
      aria-label={t.stepControlsLabel}
    >
      <div className='d-flex flex-wrap gap-300'>
        {previous && (
          <GcdsButton type='link' buttonRole='secondary' href={pageHref(previous.id)}>
            {t.previous(previous.navLabel)}
          </GcdsButton>
        )}
      </div>
      {next && (
        <GcdsButton type='link' buttonRole='primary' href={pageHref(next.id)}>
          {t.next(next.navLabel)}
        </GcdsButton>
      )}
      {stepId === 'report' && (
        <GcdsButton type='link' buttonRole='primary' onClick={exportReport}>
          {t.exportReport}
        </GcdsButton>
      )}
    </nav>
  );
}
