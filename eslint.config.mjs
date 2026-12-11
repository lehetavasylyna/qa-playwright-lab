import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default [
  { ignores: ['node_modules', 'playwright-report', 'test-results', 'blob-report', 'allure-results', 'allure-report', '.auth'] },
  ...tseslint.configs.recommended,
  { ...playwright.configs['flat/recommended'], files: ['tests/**/*.ts'] },
];
