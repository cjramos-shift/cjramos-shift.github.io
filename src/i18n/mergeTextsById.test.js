import { describe, expect, it } from 'vitest';
import { mergeTextsById } from './mergeTextsById.js';

describe('mergeTextsById', () => {
  it('keeps the order of the facts and adds the texts of each item', () => {
    const merged = mergeTextsById([{ id: 'b', year: 2 }, { id: 'a', year: 1 }], { a: { name: 'A' }, b: { name: 'B' } });
    expect(merged).toEqual([
      { id: 'b', year: 2, name: 'B' },
      { id: 'a', year: 1, name: 'A' },
    ]);
  });

  it('fails when an item has no texts', () => {
    expect(() => mergeTextsById([{ id: 'a' }], {})).toThrow('"a"');
  });
});
