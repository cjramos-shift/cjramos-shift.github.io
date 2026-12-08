import { useMemo, useReducer } from 'react';
import { WindowManagerContext } from './WindowManagerContext.js';
import { emptyWindowManagerState, openApp, windowActionTypes, windowManagerReducer } from './windowManagerReducer.js';

function createInitialState(initialAppId) {
  return initialAppId ? openApp(emptyWindowManagerState, initialAppId) : emptyWindowManagerState;
}

export default function WindowManagerProvider({ initialAppId, children }) {
  const [state, dispatch] = useReducer(windowManagerReducer, initialAppId, createInitialState);

  const actions = useMemo(
    () => ({
      openApp: (appId, { isExclusive = false, launchOptions = null } = {}) =>
        dispatch({ type: windowActionTypes.openApp, appId, isExclusive, launchOptions }),
      closeApp: (appId) => dispatch({ type: windowActionTypes.closeApp, appId }),
      minimizeApp: (appId) => dispatch({ type: windowActionTypes.minimizeApp, appId }),
      focusApp: (appId) => dispatch({ type: windowActionTypes.focusApp, appId }),
      moveWindow: (appId, position) => dispatch({ type: windowActionTypes.moveWindow, appId, position }),
    }),
    [],
  );

  const windowManager = useMemo(() => ({ state, ...actions }), [state, actions]);
  return <WindowManagerContext.Provider value={windowManager}>{children}</WindowManagerContext.Provider>;
}
