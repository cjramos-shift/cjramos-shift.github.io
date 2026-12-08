import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';

const restrictFolders = (folders, reason) => ({
  'no-restricted-imports': [
    'error',
    { patterns: [{ group: folders.map((folder) => `**/${folder}/**`), message: reason }] },
  ],
});

export default [
  { ignores: ['dist/', 'coverage/', 'node_modules/'] },
  js.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    files: ['*.config.js', '**/*.test.{js,jsx}'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['src/content/**', 'src/i18n/uiText.*.js'],
    rules: restrictFolders(
      ['apps', 'desktop', 'ui', 'i18n', 'styles'],
      'AD1: content and UI text modules are plain data and must not import project code.',
    ),
  },
  {
    files: ['src/ui/**'],
    rules: restrictFolders(
      ['apps', 'desktop', 'content'],
      'AD1: ui components are generic and must not know apps, the desktop shell or content.',
    ),
  },
];
