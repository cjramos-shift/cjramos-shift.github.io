import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// User site (cjramos-shift.github.io) is served from the domain root.
export default defineConfig({
  base: '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    globals: false,
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
