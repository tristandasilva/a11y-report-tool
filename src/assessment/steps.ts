import { lang, type Lang } from '../i18n/lang';

export const STEP_IDS = ['details', 'criteria', 'report'] as const;
export const OVERVIEW_ID = 'overview';
export const DEFAULT_PAGE_ID: PageId = OVERVIEW_ID;

export type StepId = (typeof STEP_IDS)[number];
export type PageId = typeof OVERVIEW_ID | StepId;

// The translated part of a page. IDs are language independent
interface PageContent {
  navLabel: string;
  title: string;
  summary: string;
}

export interface PageMeta extends PageContent {
  id: PageId;
}

export interface AssessmentStep extends PageMeta {
  id: StepId;
}

const overviewContent: Record<Lang, PageContent> = {
  en: {
    navLabel: 'Overview',
    title: 'Accessibility Report Tool',
    summary:
      'Prepare a WCAG accessibility conformance report for a GCWeb or WET-BOEW site, then export it for review.',
  },
  fr: {
    navLabel: 'Aperçu',
    title: "Outil de rapport d'accessibilité",
    summary:
      "Préparez un rapport de conformité en matière d'accessibilité WCAG pour un site GCWeb ou BOEW, puis exportez-le aux fins d'examen.",
  },
};

const stepContent: Record<Lang, Record<StepId, PageContent>> = {
  en: {
    details: {
      navLabel: 'Report details',
      title: 'Report details',
      summary:
        'Describe what was evaluated, who evaluated it, and the conformance target. If you have a saved report, you can import it here to continue your evaluation.',
    },
    criteria: {
      navLabel: 'Success criteria',
      title: 'Success criteria',
      summary:
        'Record a result and supporting observations for each WCAG success criterion in scope.',
    },
    report: {
      navLabel: 'Review and export',
      title: 'Review and export',
      summary: 'Check the summary of results, then generate the accessibility conformance report.',
    },
  },
  fr: {
    details: {
      navLabel: 'Détails du rapport',
      title: 'Détails du rapport',
      summary:
        "Décrivez ce qui a été évalué, qui l'a évalué et la cible de conformité. Si vous disposez d'un rapport enregistré, vous pouvez l'importer ici pour poursuivre votre évaluation.",
    },
    criteria: {
      navLabel: 'Critères de succès',
      title: 'Critères de succès',
      summary:
        "Consignez un résultat et des observations à l'appui pour chaque critère de succès WCAG visé par l'évaluation.",
    },
    report: {
      navLabel: 'Examen et exportation',
      title: 'Examen et exportation',
      summary:
        "Vérifiez le sommaire des résultats, puis générez le rapport de conformité en matière d'accessibilité.",
    },
  },
};

//
export const overview: PageMeta = { id: OVERVIEW_ID, ...overviewContent[lang] };

export const steps: AssessmentStep[] = STEP_IDS.map((id) => ({ id, ...stepContent[lang][id] }));

// Every page that gets a nav link (in nav order)
export const navPages: PageMeta[] = [overview, ...steps];

export function getStepIndex(id: StepId): number {
  return STEP_IDS.indexOf(id);
}

export function getStep(id: StepId): AssessmentStep {
  return steps[getStepIndex(id)];
}
