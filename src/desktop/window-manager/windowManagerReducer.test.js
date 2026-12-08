import { describe, expect, it } from 'vitest';
import { emptyWindowManagerState, windowActionTypes, windowManagerReducer } from './windowManagerReducer.js';
import { cascadePosition } from './windowPosition.js';

function applyActions(...actions) {
  return actions.reduce(windowManagerReducer, emptyWindowManagerState);
}

const open = (appId, isExclusive = false, launchOptions = null) => ({
  type: windowActionTypes.openApp,
  appId,
  isExclusive,
  launchOptions,
});
const close = (appId) => ({ type: windowActionTypes.closeApp, appId });
const minimize = (appId) => ({ type: windowActionTypes.minimizeApp, appId });
const focus = (appId) => ({ type: windowActionTypes.focusApp, appId });
const move = (appId, position) => ({ type: windowActionTypes.moveWindow, appId, position });
const openAppIds = (state) => state.openWindows.map((openWindow) => openWindow.appId);

describe('windowManagerReducer', () => {
  it('opens a window, focuses it and places it in cascade (WM04)', () => {
    const state = applyActions(open('about'), open('projects'));
    expect(openAppIds(state)).toEqual(['about', 'projects']);
    expect(state.focusedAppId).toBe('projects');
    expect(state.openWindows[1].position).toEqual(cascadePosition(1));
  });

  it('never duplicates a window and brings the existing one to the front (WM01, WM02)', () => {
    const state = applyActions(open('about'), open('projects'), open('about'));
    expect(openAppIds(state)).toEqual(['about', 'projects']);
    expect(state.focusedAppId).toBe('about');
    const [about, projects] = state.openWindows;
    expect(about.stackOrder).toBeGreaterThan(projects.stackOrder);
  });

  it('restores a minimized window when it is opened again', () => {
    const state = applyActions(open('about'), minimize('about'), open('about'));
    expect(state.openWindows[0].isMinimized).toBe(false);
    expect(state.focusedAppId).toBe('about');
  });

  it('passes focus to the next visible window on top when the focused one closes (WM03)', () => {
    const state = applyActions(open('about'), open('skills'), open('projects'), minimize('skills'), close('projects'));
    expect(state.focusedAppId).toBe('about');
    expect(state.lastDismissedAppId).toBe('projects');
  });

  it('leaves nothing focused when the last visible window is minimized', () => {
    const state = applyActions(open('about'), minimize('about'));
    expect(state.focusedAppId).toBeNull();
    expect(state.lastDismissedAppId).toBe('about');
  });

  it('keeps the same state when focusing the window that is already in front', () => {
    const state = applyActions(open('about'));
    expect(windowManagerReducer(state, focus('about'))).toBe(state);
  });

  it('replaces the other windows when opening in exclusive (portable) mode (WM06)', () => {
    const state = applyActions(open('about'), open('skills'), open('projects', true));
    expect(openAppIds(state)).toEqual(['projects']);
  });

  it('restarts the content at a given view when launch options are passed', () => {
    const opened = applyActions(open('projects'));
    const launched = windowManagerReducer(opened, open('projects', false, { projectId: 'acervo' }));
    expect(launched.openWindows[0].launchOptions).toEqual({ projectId: 'acervo' });
    expect(launched.openWindows[0].launchKey).toBeGreaterThan(opened.openWindows[0].launchKey);
  });

  it('keeps the current view when an app is opened again without launch options', () => {
    const launched = applyActions(open('projects', false, { projectId: 'acervo' }), open('projects'));
    expect(launched.openWindows[0].launchOptions).toEqual({ projectId: 'acervo' });
  });

  it('moves a window', () => {
    const state = applyActions(open('about'), move('about', { x: 300, y: 120 }));
    expect(state.openWindows[0].position).toEqual({ x: 300, y: 120 });
  });

  it('ignores actions for windows that are not open', () => {
    const state = applyActions(open('about'));
    expect(windowManagerReducer(state, close('contact'))).toBe(state);
    expect(windowManagerReducer(state, minimize('contact'))).toBe(state);
    expect(windowManagerReducer(state, move('contact', { x: 1, y: 1 }))).toBe(state);
  });
});
