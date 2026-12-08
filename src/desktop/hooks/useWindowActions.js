import { goBackInHistory, isWindowHistoryEntry } from '../sectionHistory.js';
import { useWindowManager } from '../window-manager/useWindowManager.js';
import { useIsPortableMode } from './useIsPortableMode.js';

// Window commands as seen by the visitor. In portable mode closing goes "back" in history,
// so the on-screen Back button and the system Back button behave the same way.
export function useWindowActions(appId) {
  const { closeApp, minimizeApp, focusApp, moveWindow } = useWindowManager();
  const isPortableMode = useIsPortableMode();

  function close() {
    if (isPortableMode && isWindowHistoryEntry()) goBackInHistory();
    else closeApp(appId);
  }

  return {
    close,
    minimize: () => minimizeApp(appId),
    focus: () => focusApp(appId),
    move: (position) => moveWindow(appId, position),
  };
}
