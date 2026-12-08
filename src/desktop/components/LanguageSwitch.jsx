import { LOCALE_OPTIONS } from '../../i18n/locales.js';
import { useLocale } from '../../i18n/useLocale.js';
import styles from './LanguageSwitch.module.css';

export default function LanguageSwitch() {
  const { locale, setLocale, uiText } = useLocale();
  return (
    <div className={styles.switch} role="group" aria-label={uiText.languageSwitch.label}>
      {LOCALE_OPTIONS.map((option) => (
        <button
          key={option.code}
          type="button"
          className={styles.option}
          lang={option.code}
          aria-label={`${option.shortLabel} – ${option.nativeName}`}
          aria-pressed={locale === option.code}
          onClick={() => setLocale(option.code)}
        >
          {option.shortLabel}
        </button>
      ))}
    </div>
  );
}
