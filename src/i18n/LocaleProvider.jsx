import { useEffect, useMemo, useState } from 'react';
import { LocaleContext } from './LocaleContext.js';
import { localeResources } from './localeResources.js';
import { readBrowserLanguage, readStoredLocale, readUrlLocale, saveLocalePreference } from './localePreference.js';
import { resolveInitialLocale } from './resolveInitialLocale.js';

function detectInitialLocale() {
  return resolveInitialLocale({
    urlLocale: readUrlLocale(),
    storedLocale: readStoredLocale(),
    browserLanguage: readBrowserLanguage(),
  });
}

export default function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(detectInitialLocale);
  const { uiText, content } = localeResources[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = uiText.documentTitle;
  }, [locale, uiText]);

  const localeState = useMemo(() => {
    function setLocale(nextLocale) {
      saveLocalePreference(nextLocale);
      setLocaleState(nextLocale);
    }
    return { locale, setLocale, uiText, content };
  }, [locale, uiText, content]);

  return <LocaleContext.Provider value={localeState}>{children}</LocaleContext.Provider>;
}
