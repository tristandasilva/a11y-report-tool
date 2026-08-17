import { GcdsNavLink, GcdsSrOnly, GcdsTopNav } from '@gcds-core/components-react';
import { navPages, steps, type PageId } from '../assessment/steps';
import { pageHref } from '../hooks/usePageRoute';
import { translationStrings as t } from '../i18n/translations';

interface StepNavProps {
  currentPageId: PageId;
}

export function StepNav({ currentPageId }: StepNavProps) {
  return (
    <GcdsTopNav slot='menu' label={t.navLabel} alignment='end'>
      {navPages.map((page) => {
        const stepIndex = steps.findIndex((step) => step.id === page.id);

        return (
          <GcdsNavLink
            key={page.id}
            href={pageHref(page.id)}
            current={page.id === currentPageId}
            slot={page.id === 'overview' ? 'home' : undefined}
          >
            {stepIndex >= 0 && <GcdsSrOnly tag='span'>{t.stepPrefix(stepIndex + 1)}</GcdsSrOnly>}
            {page.navLabel}
          </GcdsNavLink>
        );
      })}
    </GcdsTopNav>
  );
}
