import { useEffect, useState } from 'react';
import { DEFAULT_PAGE_ID, type PageId } from '../assessment/steps';
import { lang, altLang, langEntry, type Lang } from '../i18n/lang';

// URL slug for each page per language. IDs are language independent, but the slugs themselves are translated
const slugs: Record<Lang, Record<PageId, string>> = {
  en: { overview: 'overview', details: 'details', criteria: 'criteria', report: 'report' },
  fr: { overview: 'apercu', details: 'details', criteria: 'criteres', report: 'rapport' },
};

const pageBySlug = new Map<string, PageId>(
  (Object.keys(slugs[lang]) as PageId[]).map((id) => [slugs[lang][id], id]),
);

// The href a link should use to reach a page in the current language
export function pageHref(id: PageId): string {
  return `#/${slugs[lang][id]}`;
}

// The same page in the other language
export function altLangHref(id: PageId): string {
  return `${langEntry(altLang)}#/${slugs[altLang][id]}`;
}

// Returns the page in the URL hash or null when it points at something else
function readPageFromHash(): PageId | null {
  const value = window.location.hash.replace(/^#\/?/, '');
  return pageBySlug.get(value) ?? null;
}

export function usePageRoute() {
  const [pageId, setPageId] = useState<PageId>(() => readPageFromHash() ?? DEFAULT_PAGE_ID);

  useEffect(() => {
    const handleHashChange = () => {
      const next = readPageFromHash();
      if (next) {
        setPageId(next);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return { pageId };
}
