import { useLocale } from '../../i18n/useLocale.js';
import PixelIcon from '../../ui/PixelIcon.jsx';
import { LAUNCHER_ATTRIBUTE } from '../domFocus.js';
import { useIsPortableMode } from '../hooks/useIsPortableMode.js';
import { useWindowManager } from '../window-manager/useWindowManager.js';
import styles from './DesktopIcon.module.css';

// AD9: a single click (or Enter/Space) opens the app.
export default function DesktopIcon({ app }) {
  const { uiText } = useLocale();
  const { openApp } = useWindowManager();
  const isPortableMode = useIsPortableMode();
  const launcherAttribute = { [LAUNCHER_ATTRIBUTE]: app.id };

  return (
    <button
      type="button"
      className={styles.icon}
      onClick={() => openApp(app.id, { isExclusive: isPortableMode })}
      {...launcherAttribute}
    >
      <PixelIcon name={app.iconName} size="var(--launcher-icon-size)" />
      <span className={styles.label}>{uiText.appTitles[app.id]}</span>
    </button>
  );
}
