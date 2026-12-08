import { useIsPortableMode } from '../hooks/useIsPortableMode.js';
import { useSectionHashSync } from '../hooks/useSectionHashSync.js';
import { useWindowFocusManagement } from '../hooks/useWindowFocusManagement.js';
import DesktopLayout from './DesktopLayout.jsx';
import PortableLayout from './PortableLayout.jsx';

export default function DesktopShell() {
  const isPortableMode = useIsPortableMode();
  useSectionHashSync(isPortableMode);
  useWindowFocusManagement();
  return isPortableMode ? <PortableLayout /> : <DesktopLayout />;
}
