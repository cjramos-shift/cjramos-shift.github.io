import { useEffect, useRef } from 'react';
import { desktopAppIds } from '../appRegistry.js';
import { appIdFromHash, sectionHashFor } from '../sectionHash.js';
import { isWindowHistoryEntry, pushWindowHistoryEntry, replaceSectionInUrl } from '../sectionHistory.js';
import { useWindowManager } from '../window-manager/useWindowManager.js';

// RF16: keeps the URL hash and the focused window in step, in both directions.
export function useSectionHashSync(isPortableMode) {
  const { state, openApp, closeApp } = useWindowManager();
  const focusedAppId = state.focusedAppId;
  const focusedAppIdRef = useRef(focusedAppId);

  useEffect(() => {
    focusedAppIdRef.current = focusedAppId;
    writeFocusedAppToUrl(focusedAppId, isPortableMode);
  }, [focusedAppId, isPortableMode]);

  useEffect(() => {
    function openAppFromUrl() {
      const appId = appIdFromHash(window.location.hash, desktopAppIds);
      if (appId) openApp(appId, { isExclusive: isPortableMode });
      else if (focusedAppIdRef.current) closeApp(focusedAppIdRef.current);
    }
    window.addEventListener('popstate', openAppFromUrl);
    return () => window.removeEventListener('popstate', openAppFromUrl);
  }, [isPortableMode, openApp, closeApp]);
}

function writeFocusedAppToUrl(focusedAppId, isPortableMode) {
  const needsPortableEntry = isPortableMode && focusedAppId && !isWindowHistoryEntry();
  if (window.location.hash === sectionHashFor(focusedAppId) && !needsPortableEntry) return;
  if (isPortableMode && focusedAppId) pushWindowHistoryEntry(focusedAppId);
  else replaceSectionInUrl(focusedAppId);
}
