import { GcdsButton, GcdsHeading } from '@gcds-core/components-react';
import { CriterionCard } from '../components/CriterionCard';
import { Disclosure } from '../components/Disclosure';
import { translationStrings as t } from '../i18n/translations';
import { useReport } from '../report/reportContext';
import { summarize } from '../report/summary';
import { getResult, type Report } from '../report/types';
import { principles, type Principle } from '../assessment/criteria';

function countEvaluated(report: Report, principle: Principle): [evaluated: number, total: number] {
  const criteria = principle.guidelines.flatMap((guideline) => guideline.criteria);
  const evaluated = criteria.filter((criterion) =>
    Boolean(getResult(report, criterion.number).outcome),
  );

  return [evaluated.length, criteria.length];
}

export function CriteriaPage() {
  const { report, setResultField, clearReport } = useReport();
  const summary = summarize(report);

  return (
    <>
      <div className='d-flex flex-wrap gap-300 justify-content-between align-items-center mb-600'>
        <p className='text-secondary mt-0' aria-live='polite'>
          {t.criteriaProgress(summary.evaluated, summary.total)}
        </p>

        <GcdsButton type='button' buttonRole='danger' onClick={clearReport}>
          {t.clearReport}
        </GcdsButton>
      </div>

      {principles.map((principle) => {
        const [evaluated, total] = countEvaluated(report, principle);

        return (
          <Disclosure
            key={principle.number}
            headingTag='h2'
            variant='principle'
            header={
              <>
                <span className='font-bold'>{principle.number}</span>
                <span>{principle.name}</span>
              </>
            }
            aside={
              <span className='text-secondary font-size-text-small'>
                {t.progressCount(evaluated, total)}
              </span>
            }
          >
            {principle.guidelines.map((guideline) => (
              <section key={guideline.number}>
                <GcdsHeading tag='h3' marginTop='400' marginBottom='300'>
                  {guideline.number} {guideline.name}
                </GcdsHeading>

                {guideline.criteria.map((criterion) => (
                  <CriterionCard
                    key={criterion.number}
                    criterion={criterion}
                    result={getResult(report, criterion.number)}
                    onChange={setResultField}
                  />
                ))}
              </section>
            ))}
          </Disclosure>
        );
      })}
    </>
  );
}
