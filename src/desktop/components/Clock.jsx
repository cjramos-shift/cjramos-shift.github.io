import { useLocale } from '../../i18n/useLocale.js';
import { useCurrentMinute } from '../hooks/useCurrentMinute.js';
import styles from './Clock.module.css';

// Decorative (ND-11): hidden from assistive technology.
export default function Clock() {
  const { locale } = useLocale();
  const now = useCurrentMinute();
  const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(now);
  return (
    <time className={styles.clock} dateTime={now.toISOString()} aria-hidden="true">
      {time}
    </time>
  );
}
