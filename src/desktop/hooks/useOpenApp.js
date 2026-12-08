import { useCallback } from 'react';
import { useWindowManager } from '../window-manager/useWindowManager.js';
import { useIsPortableMode } from './useIsPortableMode.js';

// Opens an app the way the current mode expects: in portable mode it replaces the open one (WM06).
export function useOpenApp() {
  const { openApp } = useWindowManager();
  const isPortableMode = useIsPortableMode();
  return useCallback(
    (appId, launchOptions = null) => openApp(appId, { isExclusive: isPortableMode, launchOptions }),
    [openApp, isPortableMode],
  );
}
