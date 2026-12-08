import { useLocale } from '../../i18n/useLocale.js';
import { desktopApps } from '../appRegistry.js';
import { focusLauncher, focusWindow } from '../domFocus.js';
import { useWindowManager } from '../window-manager/useWindowManager.js';
import styles from './SkipToContentButton.module.css';

// A button (not an anchor) because the URL hash is reserved for section links.
export default function SkipToContentButton() {
  const { uiText } = useLocale();
  const { focusedAppId } = useWindowManager().state;

  function skipToContent() {
    if (focusedAppId) focusWindow(focusedAppId);
    else focusLauncher(desktopApps[0].id);
  }

  return (
    <button type="button" className={styles.skipButton} onClick={skipToContent}>
      {uiText.skipToContent}
    </button>
  );
}
