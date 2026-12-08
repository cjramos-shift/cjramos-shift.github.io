import { describe, expect, it } from 'vitest';
import { appIdFromHash, sectionHashFor } from './sectionHash.js';

const knownAppIds = ['about', 'projects'];

describe('section links', () => {
  it('turns an app id into a hash and back', () => {
    expect(sectionHashFor('projects')).toBe('#projects');
    expect(appIdFromHash('#projects', knownAppIds)).toBe('projects');
  });

  it('uses an empty hash when no app is focused', () => {
    expect(sectionHashFor(null)).toBe('');
  });

  it('ignores unknown or empty hashes', () => {
    expect(appIdFromHash('#projetos', knownAppIds)).toBeNull();
    expect(appIdFromHash('', knownAppIds)).toBeNull();
  });
});
