import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '**/storybook-static/**',
      'playwright-report/**',
      'test-results/**',
      'coverage/**',
      '.cache/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
    },
    languageOptions: {
      globals: { ...globals.browser },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // Allowed for the "latest ref" pattern that keeps action identities stable.
      'react-hooks/refs': 'off',
      'no-restricted-globals': [
        'error',
        { name: 'requestAnimationFrame', message: 'FestiveUI animates with CSS. Do not start JavaScript animation loops.' },
      ],
    },
  },
  {
    files: ['scripts/**', '*.config.{js,ts}', 'tests/**', 'apps/*/vite.config.ts', 'apps/storybook/.storybook/**'],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
);
