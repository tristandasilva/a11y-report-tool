import { memo } from 'react';
import {
  GcdsInput,
  GcdsLink,
  GcdsSelect,
  GcdsSrOnly,
  GcdsText,
  GcdsTextarea,
} from '@gcds-core/components-react';
import { Disclosure } from './Disclosure';
import { translationStrings as t } from '../i18n/translations';
import type { ReportContextValue } from '../report/reportContext';
import {
  OUTCOMES,
  TEST_MODES,
  type CriterionResult,
  type Outcome,
  type TestMode,
} from '../report/types';
import {
  generateHowToMeetUrl,
  generateUnderstandingUrl,
  type Criterion,
} from '../assessment/criteria';

interface CriterionCardProps {
  criterion: Criterion;
  result: CriterionResult;
  onChange: ReportContextValue['setResultField'];
}

// Memoized because all 55 criteria are on one page. Without this, a change in
// any observations field would re-render every other criterion's form controls
export const CriterionCard = memo(function CriterionCard({
  criterion,
  result,
  onChange,
}: CriterionCardProps) {
  const { number, name, level, description } = criterion;

  const header = (
    <>
      <span className='criterion-number font-bold'>{number}</span>
      <span>{name}</span>
      <span className='bg-light b-sm b-default b-radius-sm font-size-text-small font-bold px-100'>
        {/* Shown as "AA", read out as "Level AA" */}
        <GcdsSrOnly tag='span'>{t.level(level)}</GcdsSrOnly>
        <span aria-hidden='true'>{level}</span>
      </span>
    </>
  );

  const outcome = (
    <GcdsSelect
      className='criterion-outcome'
      selectId={`outcome-${number}`}
      name={`outcome-${number}`}
      label={t.outcomeLabelFor(number, name)}
      hideLabel
      value={result.outcome}
      // GCDS select sends null for an empty option instead of an empty string, so we ensure
      // that the value is always a string to match the type of the other options
      onGcdsChange={(event) => onChange(number, 'outcome', (event.detail ?? '') as Outcome | '')}
    >
      <option value=''>{t.outcomes.notEvaluated}</option>
      {OUTCOMES.map((value) => (
        <option key={value} value={value}>
          {t.outcomes[value]}
        </option>
      ))}
    </GcdsSelect>
  );

  return (
    <Disclosure headingTag='h4' variant='criterion' header={header} aside={outcome}>
      <GcdsText>{description}</GcdsText>

      <p className='d-flex flex-wrap gap-400 mt-0 mb-400'>
        <GcdsLink href={generateUnderstandingUrl(criterion)} external>
          {t.understandingLink(number)}
        </GcdsLink>
        <GcdsLink href={generateHowToMeetUrl(criterion)} external>
          {t.howToMeetLink(number)}
        </GcdsLink>
      </p>

      <div className='criterion-fields'>
        <GcdsTextarea
          textareaId={`observations-${number}`}
          name={`observations-${number}`}
          label={`${t.observations} ${t.optional}`}
          rows={4}
          value={result.observations}
          onGcdsInput={(event) => onChange(number, 'observations', event.detail)}
        />

        <div className='d-flex gap-400 mt-400'>
          <GcdsSelect
            selectId={`test-mode-${number}`}
            name={`test-mode-${number}`}
            label={`${t.testModeLegend} ${t.optional}`}
            value={result.testMode}
            onGcdsChange={(event) =>
              onChange(number, 'testMode', (event.detail ?? '') as TestMode | '')
            }
          >
            <option value=''>{t.notSelected}</option>
            {TEST_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {t.testModes[mode]}
              </option>
            ))}
          </GcdsSelect>
          <GcdsInput
            className='flex-1'
            inputId={`test-note-${number}`}
            name={`test-note-${number}`}
            label={`${t.testModeNote} ${t.optional}`}
            value={result.testModeNote}
            onGcdsInput={(event) => onChange(number, 'testModeNote', event.detail)}
          />
        </div>
      </div>
    </Disclosure>
  );
});
