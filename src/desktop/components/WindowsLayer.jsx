import { findDesktopApp } from '../appRegistry.js';
import { useIsPortableMode } from '../hooks/useIsPortableMode.js';
import { useWindowManager } from '../window-manager/useWindowManager.js';
import Window from './Window.jsx';
import styles from './WindowsLayer.module.css';

export default function WindowsLayer() {
  const { state } = useWindowManager();
  const isPortableMode = useIsPortableMode();
  const visibleWindows = state.openWindows.filter(
    (openWindow) => !openWindow.isMinimized && (!isPortableMode || openWindow.appId === state.focusedAppId),
  );

  return (
    <div className={styles.layer}>
      {visibleWindows.map((openWindow) => (
        <Window
          key={openWindow.appId}
          app={findDesktopApp(openWindow.appId)}
          windowState={openWindow}
          isFocused={openWindow.appId === state.focusedAppId}
        />
      ))}
    </div>
  );
}
