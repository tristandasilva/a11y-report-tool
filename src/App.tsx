import type { ComponentType } from 'react';
import { GcdsFooter, GcdsHeader } from '@gcds-core/components-react';
import { OVERVIEW_ID, getStep, type StepId } from './assessment/steps';
import { altLangHref, pageHref, usePageRoute } from './hooks/usePageRoute';
import { translationStrings as t } from './i18n/translations';
import { StepNav } from './layout/StepNav';
import { MAIN_CONTENT_ID, PageShell } from './layout/PageShell';
import { StepPage } from './layout/StepPage';
import { CriteriaPage } from './pages/CriteriaPage';
import { DetailsPage } from './pages/DetailsPage';
import { OverviewPage } from './pages/OverviewPage';
import { ReportPage } from './pages/ReportPage';
import { ReportProvider } from './report/ReportProvider';

const stepPages: Record<StepId, ComponentType> = {
  details: DetailsPage,
  criteria: CriteriaPage,
  report: ReportPage,
};

// Placeholder links for now
const subLinks = {
  [t.accessibility]: pageHref(OVERVIEW_ID),
  [t.privacy]: pageHref(OVERVIEW_ID),
};

function CurrentStep({ stepId }: { stepId: StepId }) {
  const Content = stepPages[stepId];

  return (
    <StepPage step={getStep(stepId)}>
      <Content />
    </StepPage>
  );
}

function App() {
  const { pageId } = usePageRoute();

  return (
    <ReportProvider>
      <GcdsHeader langHref={altLangHref(pageId)} skipToHref={`#${MAIN_CONTENT_ID}`}>
        <StepNav currentPageId={pageId} />
      </GcdsHeader>
      <PageShell pageId={pageId}>
        {pageId === OVERVIEW_ID ? <OverviewPage /> : <CurrentStep stepId={pageId} />}
      </PageShell>
      <GcdsFooter
        display='compact'
        contextualHeading={t.relatedResources}
        contextualLinks={t.contextualLinks}
        subLinks={subLinks}
      />
    </ReportProvider>
  );
}

export default App;
