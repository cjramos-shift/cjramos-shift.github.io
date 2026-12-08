import { useLocale } from '../../i18n/useLocale.js';
import { useWindowManager } from '../window-manager/useWindowManager.js';
import styles from './Taskbar.module.css';

// One button per open window: restores/focuses it, or minimizes it when it is already in front.
export default function TaskbarWindowButtons() {
  const { uiText } = useLocale();
  const { state, openApp, minimizeApp } = useWindowManager();

  function toggleWindow(openWindow, isInFront) {
    if (isInFront) minimizeApp(openWindow.appId);
    else openApp(openWindow.appId);
  }

  return (
    <ul className={styles.windowButtons} aria-label={uiText.taskbar.openWindowsLabel}>
      {state.openWindows.map((openWindow) => {
        const isInFront = openWindow.appId === state.focusedAppId && !openWindow.isMinimized;
        return (
          <li key={openWindow.appId}>
            <button
              type="button"
              className={styles.windowButton}
              aria-pressed={isInFront}
              onClick={() => toggleWindow(openWindow, isInFront)}
            >
              {uiText.appTitles[openWindow.appId]}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
