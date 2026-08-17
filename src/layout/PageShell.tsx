import { useEffect, useRef, type ReactNode } from 'react';
import { GcdsContainer } from '@gcds-core/components-react';
import type { PageId } from '../assessment/steps';

export const MAIN_CONTENT_ID = 'main-content';

interface PageShellProps {
  pageId: PageId;
  children: ReactNode;
}

export function PageShell({ pageId, children }: PageShellProps) {
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pageId]);

  return (
    <GcdsContainer ref={mainRef} tag='main' id={MAIN_CONTENT_ID} tabIndex={-1} layout='page'>
      {children}
    </GcdsContainer>
  );
}
