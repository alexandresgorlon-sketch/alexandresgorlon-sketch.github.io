// One source of truth for the four locales. `code` matches astro.config i18n.locales and the URL prefix.
export const LOCALES = {
  en: { lang: 'en', ogLocale: 'en_US', name: 'English' },
  it: { lang: 'it', ogLocale: 'it_IT', name: 'Italiano' },
  pt: { lang: 'pt-BR', ogLocale: 'pt_BR', name: 'Português' },
  es: { lang: 'es', ogLocale: 'es_ES', name: 'Español' },
} as const;

export type Locale = keyof typeof LOCALES;
export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_CODES = Object.keys(LOCALES) as Locale[];

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && Object.hasOwn(LOCALES, value);
}

/** "/it/projects/x/" → "projects/x/"; "/projects/x/" → "projects/x/". Used to link the same page in another locale. */
export function pathWithoutLocale(pathname: string): string {
  const [first, ...rest] = pathname.replace(/^\/+/, '').split('/');
  return isLocale(first) ? rest.join('/') : pathname.replace(/^\/+/, '');
}
