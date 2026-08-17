export const LANGS = ['en', 'fr'] as const;

export type Lang = (typeof LANGS)[number];

export const lang: Lang = document.documentElement.lang.toLowerCase().startsWith('fr')
  ? 'fr'
  : 'en';

export const altLang: Lang = lang === 'en' ? 'fr' : 'en';

// The HTML entry point serving a given language.
export function langEntry(target: Lang): string {
  return target === 'fr' ? '../fr/' : '../en/';
}
