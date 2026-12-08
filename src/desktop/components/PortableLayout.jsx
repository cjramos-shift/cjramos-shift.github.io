import personalDetails from '../../content/personalDetails.js';
import { useLocale } from '../../i18n/useLocale.js';
import { useWindowManager } from '../window-manager/useWindowManager.js';
import LanguageSwitch from './LanguageSwitch.jsx';
import LauncherList from './LauncherList.jsx';
import styles from './PortableLayout.module.css';
import Wallpaper from './Wallpaper.jsx';
import WindowsLayer from './WindowsLayer.jsx';

// RF15: phone-sized "home screen"; each app opens full screen, one at a time.
// While a window covers the screen, the home screen behind it is inert (no focus, not read aloud).
export default function PortableLayout() {
  const { content } = useLocale();
  const isWindowOpen = Boolean(useWindowManager().state.focusedAppId);
  return (
    <div className={styles.portable}>
      <Wallpaper />
      <header className={styles.header} inert={isWindowOpen}>
        <div className={styles.identity}>
          <h1 className={styles.name}>{personalDetails.fullName}</h1>
          <p className={styles.role}>{content.profile.role}</p>
        </div>
        <LanguageSwitch />
      </header>
      <main className={styles.home} inert={isWindowOpen}>
        <LauncherList layout="grid" />
      </main>
      <WindowsLayer />
    </div>
  );
}
