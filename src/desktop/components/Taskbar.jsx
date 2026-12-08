import { useLocale } from '../../i18n/useLocale.js';
import Clock from './Clock.jsx';
import LanguageSwitch from './LanguageSwitch.jsx';
import StartMenu from './StartMenu.jsx';
import styles from './Taskbar.module.css';
import TaskbarWindowButtons from './TaskbarWindowButtons.jsx';

export default function Taskbar() {
  const { uiText } = useLocale();
  return (
    <footer className={styles.taskbar} aria-label={uiText.taskbar.label}>
      <StartMenu />
      <TaskbarWindowButtons />
      <span className={styles.systemName} aria-hidden="true">
        {uiText.desktop.systemName}
      </span>
      <LanguageSwitch />
      <Clock />
    </footer>
  );
}
