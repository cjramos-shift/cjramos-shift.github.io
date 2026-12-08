import { describe, expect, it } from 'vitest';
import { toColorRuns } from './PixelIcon.jsx';
import { pixelIcons } from './pixelIcons.js';

describe('pixel icons', () => {
  it.each(Object.entries(pixelIcons))('%s is a square grid', (_, icon) => {
    const width = icon.rows.length;
    expect(icon.rows.every((row) => row.length === width)).toBe(true);
  });

  it.each(Object.entries(pixelIcons))('%s only uses colors from its palette', (_, icon) => {
    const usedKeys = new Set(icon.rows.join('').replaceAll('.', ''));
    expect([...usedKeys].filter((key) => !(key in icon.palette))).toEqual([]);
  });
});

describe('toColorRuns', () => {
  it('merges neighbouring pixels of the same color and skips transparent ones', () => {
    expect(toColorRuns('kk.aak')).toEqual([
      { colorKey: 'k', start: 0, length: 2 },
      { colorKey: 'a', start: 3, length: 2 },
      { colorKey: 'k', start: 5, length: 1 },
    ]);
  });
});
