import { useLocale } from '../../i18n/useLocale.js';
import styles from './AppContentPlaceholder.module.css';

// Phase 2 stand-in for every app; each one gets its real content in Phase 3.
export default function AppContentPlaceholder() {
  const { uiText } = useLocale();
  return <p className={styles.notice}>{uiText.placeholder.pendingContent}</p>;
}
