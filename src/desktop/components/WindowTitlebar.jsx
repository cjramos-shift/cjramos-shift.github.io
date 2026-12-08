import { useLocale } from '../../i18n/useLocale.js';
import { windowTitleId } from '../domFocus.js';
import TitlebarButton from './TitlebarButton.jsx';
import styles from './Window.module.css';

export default function WindowTitlebar({ appId, title, isPortableMode, actions, dragHandlers }) {
  const { uiText } = useLocale();
  return (
    <header className={styles.titlebar} {...dragHandlers}>
      {isPortableMode && <TitlebarButton iconName="arrowLeft" label={uiText.window.back} onClick={actions.close} />}
      <h2 id={windowTitleId(appId)} className={styles.title}>
        {title}
      </h2>
      {!isPortableMode && (
        <TitlebarButton iconName="minimize" label={uiText.window.minimize(title)} onClick={actions.minimize} />
      )}
      <TitlebarButton iconName="close" label={uiText.window.close(title)} onClick={actions.close} />
    </header>
  );
}
