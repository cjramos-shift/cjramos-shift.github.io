import { useEffect, useRef } from 'react';
import { focusLauncher, focusWindow } from '../domFocus.js';
import { useWindowManager } from '../window-manager/useWindowManager.js';

// WM03 + §6.8: an opened or restored window receives focus; when the last one goes away,
// focus returns to the icon that launched it. The initial window does not steal focus on load.
export function useWindowFocusManagement() {
  const { focusedAppId, lastDismissedAppId, focusSequence } = useWindowManager().state;
  const focusChangeKey = `${focusedAppId}|${lastDismissedAppId}|${focusSequence}`;
  const previousFocusChangeKey = useRef(focusChangeKey);

  useEffect(() => {
    if (previousFocusChangeKey.current === focusChangeKey) return;
    previousFocusChangeKey.current = focusChangeKey;
    if (focusedAppId) focusWindow(focusedAppId);
    else if (lastDismissedAppId) focusLauncher(lastDismissedAppId);
  }, [focusChangeKey, focusedAppId, lastDismissedAppId]);
}
