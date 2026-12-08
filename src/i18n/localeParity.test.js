import { describe, expect, it } from 'vitest';
import { localeResources } from './localeResources.js';

// Describes a value by structure only (keys, list sizes, value kinds), ignoring the text itself.
function describeShape(value) {
  if (Array.isArray(value)) return value.map(describeShape);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, describeShape(value[key])]),
    );
  }
  return typeof value;
}

describe('locale parity (RC08)', () => {
  it('gives English the same structure as pt-BR', () => {
    expect(describeShape(localeResources.en)).toEqual(describeShape(localeResources['pt-BR']));
  });

  it('never leaves a text empty', () => {
    const emptyTexts = Object.entries(localeResources).flatMap(([locale, resources]) =>
      JSON.stringify(resources).includes('""') ? [locale] : [],
    );
    expect(emptyTexts).toEqual([]);
  });
});
