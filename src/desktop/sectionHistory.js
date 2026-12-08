import { sectionHashFor } from './sectionHash.js';

// Browser history helpers for section links. Portable mode stacks one entry per opened window,
// so the system Back button closes it; the desktop only replaces the current entry (RF16).
const WINDOW_ENTRY_MARKER = 'vaporOsWindow';

export function isWindowHistoryEntry() {
  return window.history.state?.[WINDOW_ENTRY_MARKER] === true;
}

export function replaceSectionInUrl(appId) {
  window.history.replaceState(window.history.state, '', urlWithHash(sectionHashFor(appId)));
}

export function pushWindowHistoryEntry(appId) {
  if (!isWindowHistoryEntry()) window.history.replaceState(null, '', urlWithHash(''));
  window.history.pushState({ [WINDOW_ENTRY_MARKER]: true }, '', urlWithHash(sectionHashFor(appId)));
}

export function goBackInHistory() {
  window.history.back();
}

function urlWithHash(hash) {
  return `${window.location.pathname}${window.location.search}${hash}`;
}
