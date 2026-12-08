import { useLocale } from '../../i18n/useLocale.js';
import { joinClassNames } from '../../ui/joinClassNames.js';
import { desktopApps } from '../appRegistry.js';
import DesktopIcon from './DesktopIcon.jsx';
import styles from './LauncherList.module.css';

const NEXT_KEYS = ['ArrowDown', 'ArrowRight'];
const PREVIOUS_KEYS = ['ArrowUp', 'ArrowLeft'];

// layout: "column" on the desktop, "grid" in portable mode.
export default function LauncherList({ layout }) {
  const { uiText } = useLocale();
  return (
    <nav className={styles.navigation} aria-label={uiText.desktop.launchersLabel}>
      <ul className={joinClassNames(styles.list, styles[layout])} onKeyDown={moveFocusWithArrowKeys}>
        {desktopApps.map((app) => (
          <li key={app.id}>
            <DesktopIcon app={app} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

function moveFocusWithArrowKeys(event) {
  const step = NEXT_KEYS.includes(event.key) ? 1 : PREVIOUS_KEYS.includes(event.key) ? -1 : 0;
  if (step === 0) return;
  const launchers = [...event.currentTarget.querySelectorAll('button')];
  const nextIndex = launchers.indexOf(document.activeElement) + step;
  if (nextIndex < 0 || nextIndex >= launchers.length) return;
  event.preventDefault();
  launchers[nextIndex].focus();
}
