// Browser access for the language preference (RNF07: the only data kept in the browser).
const STORAGE_KEY = 'vaporos.locale';
const URL_PARAMETER = 'lang';

export function readUrlLocale() {
  return new URLSearchParams(window.location.search).get(URL_PARAMETER);
}

export function readStoredLocale() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage can be blocked (private mode, strict settings)
  }
}

export function readBrowserLanguage() {
  return window.navigator.languages?.[0] ?? window.navigator.language ?? null;
}

export function saveLocalePreference(locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Preference is a convenience; failing to save must not break the page.
  }
  updateUrlLocaleIfPresent(locale);
}

// A shared "?lang=en" link must not override a language the visitor picked afterwards.
function updateUrlLocaleIfPresent(locale) {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(URL_PARAMETER)) return;
  url.searchParams.set(URL_PARAMETER, locale);
  window.history.replaceState(window.history.state, '', url);
}
