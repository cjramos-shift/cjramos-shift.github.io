import { describe, expect, it } from 'vitest';
import {
  CASCADE_LIMIT,
  CASCADE_ORIGIN,
  MINIMUM_VISIBLE_WIDTH,
  TITLEBAR_HEIGHT,
  cascadePosition,
  clampWindowPosition,
} from './windowPosition.js';

const area = { windowWidth: 600, areaWidth: 1200, areaHeight: 800 };

describe('cascadePosition', () => {
  it('starts at the origin and restarts after the cascade limit', () => {
    expect(cascadePosition(0)).toEqual(CASCADE_ORIGIN);
    expect(cascadePosition(CASCADE_LIMIT)).toEqual(CASCADE_ORIGIN);
  });
});

describe('clampWindowPosition (WM05)', () => {
  it('keeps a position that is already reachable', () => {
    expect(clampWindowPosition({ x: 200, y: 100 }, area)).toEqual({ x: 200, y: 100 });
  });

  it('keeps part of the window visible on the left and on the right', () => {
    expect(clampWindowPosition({ x: -5000, y: 100 }, area).x).toBe(MINIMUM_VISIBLE_WIDTH - area.windowWidth);
    expect(clampWindowPosition({ x: 5000, y: 100 }, area).x).toBe(area.areaWidth - MINIMUM_VISIBLE_WIDTH);
  });

  it('never hides the title bar above the top or below the bottom', () => {
    expect(clampWindowPosition({ x: 0, y: -50 }, area).y).toBe(0);
    expect(clampWindowPosition({ x: 0, y: 5000 }, area).y).toBe(area.areaHeight - TITLEBAR_HEIGHT);
  });
});
