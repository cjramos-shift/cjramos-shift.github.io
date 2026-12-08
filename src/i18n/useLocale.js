import { useContext } from 'react';
import { LocaleContext } from './LocaleContext.js';

export function useLocale() {
  const localeState = useContext(LocaleContext);
  if (!localeState) throw new Error('useLocale must be used inside <LocaleProvider>.');
  return localeState;
}
