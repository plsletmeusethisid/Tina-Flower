export const locales = ['ko', 'en'] as const;
export type Locale = (typeof locales)[number];
export type L10n = Record<Locale, string>;

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Link to a page in the given language. Korean has no prefix. */
export const href = (locale: Locale, path: string) => (locale === 'ko' ? path : `/en${path === '/' ? '' : path}`);
