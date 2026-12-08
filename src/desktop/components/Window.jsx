import { useRef } from 'react';
import { useLocale } from '../../i18n/useLocale.js';
import { joinClassNames } from '../../ui/joinClassNames.js';
import { windowElementId, windowTitleId } from '../domFocus.js';
import { useIsPortableMode } from '../hooks/useIsPortableMode.js';
import { useWindowActions } from '../hooks/useWindowActions.js';
import { useWindowDrag } from '../hooks/useWindowDrag.js';
import styles from './Window.module.css';
import WindowTitlebar from './WindowTitlebar.jsx';

// §6.8: a non-modal dialog labelled by its title; Esc closes it.
// isHidden: minimized (or behind the full-screen app) windows stay mounted, so their state (e.g. a draft) survives.
export default function Window({ app, windowState, isFocused, isHidden }) {
  const { uiText } = useLocale();
  const isPortableMode = useIsPortableMode();
  const actions = useWindowActions(app.id);
  const windowRef = useRef(null);
  const dragHandlers = useWindowDrag({
    isEnabled: !isPortableMode,
    position: windowState.position,
    onMove: actions.move,
    windowRef,
  });
  const { Content } = app;

  function closeOnEscape(event) {
    // Esc inside a text field must not throw away what the visitor typed.
    if (event.key !== 'Escape' || isTextEntry(event.target)) return;
    event.stopPropagation();
    actions.close();
  }

  return (
    <section
      ref={windowRef}
      id={windowElementId(app.id)}
      role="dialog"
      aria-modal={isPortableMode}
      aria-labelledby={windowTitleId(app.id)}
      tabIndex={-1}
      hidden={isHidden}
      className={joinClassNames(styles.window, isFocused && styles.focused, isPortableMode && styles.portable)}
      style={isPortableMode ? undefined : desktopPlacement(app, windowState)}
      onPointerDownCapture={actions.focus}
      onKeyDown={closeOnEscape}
    >
      <WindowTitlebar
        appId={app.id}
        title={uiText.appTitles[app.id]}
        isPortableMode={isPortableMode}
        actions={actions}
        dragHandlers={dragHandlers}
      />
      <div className={styles.body}>
        <Content key={windowState.launchKey} launchOptions={windowState.launchOptions} />
      </div>
    </section>
  );
}

function isTextEntry(element) {
  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName) || element.isContentEditable;
}

function desktopPlacement(app, windowState) {
  return {
    left: windowState.position.x,
    top: windowState.position.y,
    zIndex: windowState.stackOrder,
    '--window-preferred-width': `${app.preferredWidth}px`,
    '--window-left': `${Math.max(0, windowState.position.x)}px`,
    '--window-top': `${windowState.position.y}px`,
  };
}
