import { useSyncExternalStore } from 'react';

// Must match the 900px breakpoint documented in tokens.css (--breakpoint-portable).
const PORTABLE_MEDIA_QUERY = '(max-width: 899.98px)';

function subscribe(onChange) {
  const mediaQueryList = window.matchMedia(PORTABLE_MEDIA_QUERY);
  mediaQueryList.addEventListener('change', onChange);
  return () => mediaQueryList.removeEventListener('change', onChange);
}

function readIsPortableMode() {
  return window.matchMedia(PORTABLE_MEDIA_QUERY).matches;
}

export function useIsPortableMode() {
  return useSyncExternalStore(subscribe, readIsPortableMode);
}
