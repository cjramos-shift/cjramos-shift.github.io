import { DEFAULT_LOCALE, isSupportedLocale, normalizeLocale } from './locales.js';

// RF19 / ND-19: URL parameter → saved preference → browser language → default.
export function resolveInitialLocale({ urlLocale, storedLocale, browserLanguage }) {
  return (
    normalizeLocale(urlLocale) ??
    (isSupportedLocale(storedLocale) ? storedLocale : null) ??
    normalizeLocale(browserLanguage) ??
    DEFAULT_LOCALE
  );
}
