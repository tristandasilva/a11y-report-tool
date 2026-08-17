import type { ReactNode } from 'react';
import { GcdsStepper, GcdsText } from '@gcds-core/components-react';
import { steps, getStepIndex, type AssessmentStep } from '../assessment/steps';
import { StepControls } from './StepControls';

interface StepPageProps {
  step: AssessmentStep;
  children: ReactNode;
}

export function StepPage({ step, children }: StepPageProps) {
  const stepIndex = getStepIndex(step.id);

  return (
    <>
      <GcdsStepper tag='h1' currentStep={stepIndex + 1} totalSteps={steps.length}>
        {step.title}
      </GcdsStepper>

      <GcdsText size='body' textRole='secondary'>
        {step.summary}
      </GcdsText>

      {children}

      <StepControls stepId={step.id} />
    </>
  );
}
