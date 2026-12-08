import { DEFAULT_APP_ID, desktopAppIds } from './desktop/appRegistry.js';
import DesktopShell from './desktop/components/DesktopShell.jsx';
import { appIdFromHash } from './desktop/sectionHash.js';
import WindowManagerProvider from './desktop/window-manager/WindowManagerProvider.jsx';
import LocaleProvider from './i18n/LocaleProvider.jsx';

// RF02 + RF16: a section link opens that section; otherwise "About me" opens first.
function resolveInitialAppId() {
  return appIdFromHash(window.location.hash, desktopAppIds) ?? DEFAULT_APP_ID;
}

export default function App() {
  return (
    <LocaleProvider>
      <WindowManagerProvider initialAppId={resolveInitialAppId()}>
        <DesktopShell />
      </WindowManagerProvider>
    </LocaleProvider>
  );
}
