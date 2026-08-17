import { lang } from './lang';

// WCAG criterion names and descriptions are only English for now
const enTranslations = {
  navLabel: 'Evaluation',
  stepPrefix: (n: number) => `Step ${n}: `,
  stepControlsLabel: 'Evaluation step',
  previous: (label: string) => `Previous: ${label}`,
  next: (label: string) => `Next: ${label}`,
  startEvaluation: 'Start the evaluation',
  saveDraft: 'Save draft',
  exportReport: 'Export report',
  importReport: 'Import report',
  clearReport: 'Clear report',
  importError: 'The selected file is not a valid saved report.',
  relatedResources: 'Related resources',
  contextualLinks: {
    'Web Experience Toolkit': 'https://wet-boew.github.io/wet-boew/index-en.html',
    'GC Design System': 'https://design-system.alpha.canada.ca/',
    'WCAG 2.2 quick reference': 'https://www.w3.org/WAI/WCAG22/quickref/',
  },
  accessibility: 'Accessibility',
  privacy: 'Privacy',

  // Conformance target
  conformanceTarget: 'Conformance target',
  conformanceTargetBody: (version: string, level: string) =>
    `This tool evaluates against WCAG ${version} at Level ${level}, which covers every Level A and Level AA success criterion. Level AAA criteria are out of scope.`,

  // Overview
  howItWorksTitle: 'How it works',
  howItWorks:
    'Describe the page you evaluated, who evaluated it, and what was in scope. Work through the success criteria, recording an outcome and any observations. Review the summary of what you recorded across every success criterion.',
  // Report details
  fieldTitle: 'Title of the assessment',
  fieldTitleHint: 'For example, "Departmental home page — quarterly review".',
  fieldUrl: 'URL of the page being assessed',
  fieldScope: 'Scope of the assessment',
  fieldScopeHint:
    'Describe what the evaluation covers, such as specific pages, templates, or user journeys.',
  fieldAssessorName: 'Assessor name',
  fieldOrganization: 'Organization or institution',
  fieldGithubUrl: 'GitHub profile URL',
  fieldDate: 'Date of assessment',
  optional: '(optional)',

  // Success criteria
  criteriaProgress: (evaluated: number, total: number) =>
    `${evaluated} of ${total} success criteria evaluated`,
  progressCount: (evaluated: number, total: number) => `${evaluated} of ${total} evaluated`,
  level: (value: string) => `Level ${value}`,
  notSelected: 'Not specified',
  understandingLink: (number: string) => `Understanding ${number}`,
  howToMeetLink: (number: string) => `How to meet ${number}`,
  outcomeLabelFor: (number: string, name: string) => `Outcome for ${number} ${name}`,
  outcomes: {
    passed: 'Passed',
    failed: 'Failed',
    cannotTell: 'Cannot tell',
    notApplicable: 'N/A',
    notEvaluated: 'Not evaluated',
  },
  testModeLegend: 'Test mode',
  testModes: {
    manual: 'Manual',
    automatic: 'Automatic',
  },
  testModeNote: 'Test note',
  observations: 'Observations',
  observationsHint: 'Record what you found, including examples and where they appear.',

  // Review
  detailsHeading: 'Report details',
  editDetails: 'Edit report details',
  summaryHeading: 'Summary of results',
  resultsHeading: 'Results by success criterion',
  missingDetailsTitle: 'Report details are incomplete',
  missingDetailsBody:
    'Add a title, a URL, an assessor name, and a date on the report details step so the exported report identifies what was evaluated.',
  columnCriterion: 'Success criterion',
  columnLevel: 'Level',
  columnOutcome: 'Outcome',
  columnTestMode: 'Test mode',
  columnObservations: 'Observations',
  notRecorded: '—',
};

const frTranslations = {
  navLabel: 'Évaluation',
  stepPrefix: (n: number) => `Étape ${n} : `,
  stepControlsLabel: "Étape de l'évaluation",
  previous: (label: string) => `Précédent : ${label}`,
  next: (label: string) => `Suivant : ${label}`,
  startEvaluation: "Commencer l'évaluation",
  saveDraft: 'Enregistrer le brouillon',
  exportReport: 'Exporter le rapport',
  importReport: 'Importer le rapport',
  clearReport: 'Effacer le rapport',
  importError: "Le fichier sélectionné n'est pas un rapport enregistré valide.",
  relatedResources: 'Ressources connexes',
  contextualLinks: {
    "Boîte à outils de l'expérience Web": 'https://wet-boew.github.io/wet-boew/index-fr.html',
    'Système de design GC': 'https://design-system.alpha.canada.ca/fr/',
    'Référence rapide WCAG 2.2': 'https://www.w3.org/WAI/WCAG22/quickref/?lang=fr',
  },
  accessibility: 'Accessibilité',
  privacy: 'Confidentialité',

  conformanceTarget: 'Cible de conformité',
  conformanceTargetBody: (version: string, level: string) =>
    `Cet outil évalue la conformité aux WCAG ${version} au niveau ${level}, ce qui couvre tous les critères de succès de niveau A et de niveau AA. Les critères de niveau AAA sont hors de portée.`,

  howItWorksTitle: 'Comment ça fonctionne',
  howItWorks:
    "Décrivez la page évaluée, la personne qui l'a évaluée et la portée de l'évaluation. Passez en revue les critères de succès en consignant un résultat et vos observations. Vérifiez le sommaire de ce que vous avez consigné pour chaque critère de succès.",
  fieldTitle: "Titre de l'évaluation",
  fieldTitleHint: "Par exemple, « Page d'accueil ministérielle — examen trimestriel ».",
  fieldUrl: 'URL de la page évaluée',
  fieldScope: "Portée de l'évaluation",
  fieldScopeHint:
    "Décrivez ce que l'évaluation couvre, comme des pages, des gabarits ou des parcours utilisateurs précis.",
  fieldAssessorName: "Nom de la personne qui a fait l'évaluation",
  fieldOrganization: 'Organisation ou institution',
  fieldGithubUrl: 'URL du profil GitHub',
  fieldDate: "Date de l'évaluation",
  optional: '(facultatif)',

  criteriaProgress: (evaluated: number, total: number) =>
    `${evaluated} critères de succès évalués sur ${total}`,
  progressCount: (evaluated: number, total: number) => `${evaluated} évalués sur ${total}`,
  level: (value: string) => `Niveau ${value}`,
  notSelected: 'Non précisé',
  understandingLink: (number: string) => `Comprendre le critère ${number}`,
  howToMeetLink: (number: string) => `Comment satisfaire au critère ${number}`,
  outcomeLabelFor: (number: string, name: string) => `Résultat pour ${number} ${name}`,
  outcomes: {
    passed: 'Réussi',
    failed: 'Échoué',
    cannotTell: 'Impossible à déterminer',
    notApplicable: 'S/O',
    notEvaluated: 'Non évalué',
  },
  testModeLegend: 'Mode de test',
  testModes: {
    manual: 'Manuel',
    automatic: 'Automatique',
  },
  testModeNote: 'Note sur le test',
  observations: 'Observations',
  observationsHint:
    'Consignez vos constats, y compris des exemples et les endroits où ils se trouvent.',

  detailsHeading: 'Détails du rapport',
  editDetails: 'Modifier les détails du rapport',
  summaryHeading: 'Sommaire des résultats',
  resultsHeading: 'Résultats par critère de succès',
  missingDetailsTitle: 'Les détails du rapport sont incomplets',
  missingDetailsBody:
    "Ajoutez un titre, une URL, un nom et une date à l'étape des détails du rapport afin que le rapport exporté indique ce qui a été évalué.",
  columnCriterion: 'Critère de succès',
  columnLevel: 'Niveau',
  columnOutcome: 'Résultat',
  columnTestMode: 'Mode de test',
  columnObservations: 'Observations',
  notRecorded: '—',
};

export const translationStrings = lang === 'en' ? enTranslations : frTranslations;

// The exported report has no field of its own for the test note, so it is
// written into the result description behind this label. Both languages are
// listed so a report exported in one language still imports in the other.
export const testNoteLabels = [enTranslations.testModeNote, frTranslations.testModeNote];
