export const DEFAULT_LOCALE = 'pt-BR';

// Native names are never translated: each language is shown in its own language.
export const LOCALE_OPTIONS = [
  { code: 'pt-BR', shortLabel: 'PT', nativeName: 'Português' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
];

export const SUPPORTED_LOCALES = LOCALE_OPTIONS.map((option) => option.code);

export function isSupportedLocale(value) {
  return SUPPORTED_LOCALES.includes(value);
}

// Maps free-form language tags ("pt", "pt-PT", "en-US", "EN") to a supported locale.
export function normalizeLocale(languageTag) {
  if (typeof languageTag !== 'string' || languageTag.trim() === '') return null;
  return languageTag.trim().toLowerCase().startsWith('pt') ? 'pt-BR' : 'en';
}
