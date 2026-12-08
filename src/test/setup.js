import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { installMatchMediaStub, setPortableViewport } from './viewport.js';

installMatchMediaStub();

afterEach(() => {
  cleanup();
  setPortableViewport(false);
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
});
