import { cascadePosition } from './windowPosition.js';

export const windowActionTypes = {
  openApp: 'openApp',
  closeApp: 'closeApp',
  minimizeApp: 'minimizeApp',
  focusApp: 'focusApp',
  moveWindow: 'moveWindow',
};

export const emptyWindowManagerState = {
  openWindows: [],
  focusedAppId: null,
  lastDismissedAppId: null,
  topStackOrder: 0,
  focusSequence: 0,
};

export function windowManagerReducer(state, action) {
  switch (action.type) {
    case windowActionTypes.openApp:
      return openApp(state, action.appId, action.isExclusive, action.launchOptions);
    case windowActionTypes.closeApp:
      return closeApp(state, action.appId);
    case windowActionTypes.minimizeApp:
      return minimizeApp(state, action.appId);
    case windowActionTypes.focusApp:
      return focusApp(state, action.appId);
    case windowActionTypes.moveWindow:
      return moveWindow(state, action.appId, action.position);
    default:
      return state;
  }
}

// WM01 + WM06: never duplicates a window; in portable mode the opened app replaces the others.
// launchOptions (e.g. { projectId }) restart the app's content at a given view.
export function openApp(state, appId, isExclusive = false, launchOptions = null) {
  const keptWindows = isExclusive ? state.openWindows.filter((appWindow) => appWindow.appId === appId) : state.openWindows;
  const isAlreadyOpen = keptWindows.some((appWindow) => appWindow.appId === appId);
  const openWindows = isAlreadyOpen ? keptWindows : [...keptWindows, createWindow(appId, keptWindows.length)];
  const launchedWindows = launchOptions
    ? updateWindow(openWindows, appId, { launchOptions, launchKey: state.focusSequence + 1 })
    : openWindows;
  return bringToFront({ ...state, openWindows: launchedWindows }, appId);
}

function focusApp(state, appId) {
  const appWindow = findWindow(state, appId);
  const isAlreadyOnTop = state.focusedAppId === appId && appWindow?.stackOrder === state.topStackOrder;
  if (!appWindow || isAlreadyOnTop) return state;
  return bringToFront(state, appId);
}

function closeApp(state, appId) {
  if (!findWindow(state, appId)) return state;
  const openWindows = state.openWindows.filter((appWindow) => appWindow.appId !== appId);
  return dismiss({ ...state, openWindows }, appId);
}

function minimizeApp(state, appId) {
  if (!findWindow(state, appId)) return state;
  const openWindows = updateWindow(state.openWindows, appId, { isMinimized: true });
  return dismiss({ ...state, openWindows }, appId);
}

function moveWindow(state, appId, position) {
  if (!findWindow(state, appId)) return state;
  return { ...state, openWindows: updateWindow(state.openWindows, appId, { position }) };
}

function createWindow(appId, openWindowCount) {
  return {
    appId,
    isMinimized: false,
    position: cascadePosition(openWindowCount),
    stackOrder: 0,
    launchOptions: null,
    launchKey: 0,
  };
}

// WM02
function bringToFront(state, appId) {
  const topStackOrder = state.topStackOrder + 1;
  return {
    ...state,
    openWindows: updateWindow(state.openWindows, appId, { isMinimized: false, stackOrder: topStackOrder }),
    focusedAppId: appId,
    topStackOrder,
    focusSequence: state.focusSequence + 1,
  };
}

// WM03: focus moves to the next visible window on top, if any.
function dismiss(state, appId) {
  if (state.focusedAppId !== appId) return { ...state, lastDismissedAppId: appId };
  return { ...state, focusedAppId: findTopVisibleAppId(state.openWindows), lastDismissedAppId: appId };
}

function findTopVisibleAppId(openWindows) {
  const visibleWindows = openWindows.filter((appWindow) => !appWindow.isMinimized);
  const topWindow = visibleWindows.toSorted((first, second) => second.stackOrder - first.stackOrder)[0];
  return topWindow?.appId ?? null;
}

function findWindow(state, appId) {
  return state.openWindows.find((appWindow) => appWindow.appId === appId);
}

function updateWindow(openWindows, appId, changes) {
  return openWindows.map((appWindow) => (appWindow.appId === appId ? { ...appWindow, ...changes } : appWindow));
}
