import { describe, expect, it } from 'vitest';
import { resolveInitialLocale } from './resolveInitialLocale.js';

const noSignals = { urlLocale: null, storedLocale: null, browserLanguage: null };

describe('resolveInitialLocale', () => {
  it('prefers the URL parameter over everything else', () => {
    expect(resolveInitialLocale({ urlLocale: 'en', storedLocale: 'pt-BR', browserLanguage: 'pt-BR' })).toBe('en');
  });

  it('normalizes free-form URL values', () => {
    expect(resolveInitialLocale({ ...noSignals, urlLocale: 'pt' })).toBe('pt-BR');
    expect(resolveInitialLocale({ ...noSignals, urlLocale: 'EN-us' })).toBe('en');
  });

  it('uses the saved preference when there is no URL parameter', () => {
    expect(resolveInitialLocale({ ...noSignals, storedLocale: 'en', browserLanguage: 'pt-BR' })).toBe('en');
  });

  it('ignores an unknown saved preference', () => {
    expect(resolveInitialLocale({ ...noSignals, storedLocale: 'fr', browserLanguage: 'pt-PT' })).toBe('pt-BR');
  });

  it('maps any Portuguese browser language to pt-BR and any other language to English', () => {
    expect(resolveInitialLocale({ ...noSignals, browserLanguage: 'pt-PT' })).toBe('pt-BR');
    expect(resolveInitialLocale({ ...noSignals, browserLanguage: 'de-DE' })).toBe('en');
  });

  it('falls back to pt-BR without any signal', () => {
    expect(resolveInitialLocale(noSignals)).toBe('pt-BR');
  });
});
