import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from '../../i18n/useLocale.js';
import PixelIcon from '../../ui/PixelIcon.jsx';
import { desktopApps } from '../appRegistry.js';
import { useDismissOnOutsidePointer } from '../hooks/useDismissOnOutsidePointer.js';
import { useWindowManager } from '../window-manager/useWindowManager.js';
import LanguageSwitch from './LanguageSwitch.jsx';
import styles from './StartMenu.module.css';

const START_MENU_ID = 'start-menu';

// RF07: every section as plain text, an accessible alternative to the desktop icons.
export default function StartMenu() {
  const { uiText } = useLocale();
  const { openApp } = useWindowManager();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const startButtonRef = useRef(null);
  const closeMenu = useCallback(() => setIsOpen(false), []);
  useDismissOnOutsidePointer(containerRef, isOpen, closeMenu);

  useEffect(() => {
    if (isOpen) containerRef.current.querySelector(`#${START_MENU_ID} button`)?.focus();
  }, [isOpen]);

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !isOpen) return;
    event.stopPropagation();
    closeMenu();
    startButtonRef.current.focus();
  }

  function launch(appId) {
    closeMenu();
    openApp(appId);
  }

  return (
    <div ref={containerRef} className={styles.container} onKeyDown={closeOnEscape}>
      <button
        ref={startButtonRef}
        type="button"
        className={styles.startButton}
        aria-expanded={isOpen}
        aria-controls={START_MENU_ID}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        <PixelIcon name="vaporLogo" size={20} />
        {uiText.taskbar.startButton}
      </button>
      {isOpen && (
        <div id={START_MENU_ID} className={styles.menu} role="group" aria-label={uiText.startMenu.label}>
          <p className={styles.brandStrip} aria-hidden="true">
            {uiText.desktop.systemName}
          </p>
          <div className={styles.sections}>
            <h2 className={styles.heading}>{uiText.startMenu.programsHeading}</h2>
            <ul className={styles.programs}>
              {desktopApps.map((app) => (
                <li key={app.id}>
                  <button type="button" className={styles.program} onClick={() => launch(app.id)}>
                    <PixelIcon name={app.iconName} size={24} />
                    {uiText.appTitles[app.id]}
                  </button>
                </li>
              ))}
            </ul>
            <h2 className={styles.heading}>{uiText.startMenu.languageHeading}</h2>
            <LanguageSwitch />
          </div>
        </div>
      )}
    </div>
  );
}
