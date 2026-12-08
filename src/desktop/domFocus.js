// DOM ids and focus helpers shared by windows, launchers and focus management.
export function windowElementId(appId) {
  return `window-${appId}`;
}

export function windowTitleId(appId) {
  return `window-title-${appId}`;
}

export const LAUNCHER_ATTRIBUTE = 'data-launcher-for';

export function focusWindow(appId) {
  const windowElement = document.getElementById(windowElementId(appId));
  if (windowElement && !windowElement.contains(document.activeElement)) windowElement.focus();
}

export function focusLauncher(appId) {
  document.querySelector(`[${LAUNCHER_ATTRIBUTE}="${appId}"]`)?.focus();
}
