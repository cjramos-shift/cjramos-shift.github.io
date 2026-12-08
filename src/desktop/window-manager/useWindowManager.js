import { useContext } from 'react';
import { WindowManagerContext } from './WindowManagerContext.js';

export function useWindowManager() {
  const windowManager = useContext(WindowManagerContext);
  if (!windowManager) throw new Error('useWindowManager must be used inside <WindowManagerProvider>.');
  return windowManager;
}
