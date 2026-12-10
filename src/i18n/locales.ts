import type { Lang } from '../data/types';

export interface Locale {
  readonly lang: Lang;
  readonly path: string;
  readonly openGraphLocale: string;
  readonly shortName: string;
  readonly nativeName: string;
}

export const LOCALES: readonly Locale[] = [
  { lang: 'fr', path: '/', openGraphLocale: 'fr_FR', shortName: 'FR', nativeName: 'Français' },
  { lang: 'en', path: '/en/', openGraphLocale: 'en_GB', shortName: 'EN', nativeName: 'English' },
];

export const DEFAULT_LOCALE = findLocale('fr');

export function findLocale(lang: Lang): Locale {
  const locale = LOCALES.find((candidate) => candidate.lang === lang);
  if (locale === undefined) {
    throw new Error(`No locale configured for language "${lang}".`);
  }
  return locale;
}
