import { defineConfig, devices } from '@playwright/test';

const SHOP = 'https://www.saucedemo.com';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    // Вхід виконується один раз; baseURL потрібен, бо setup викликає page.goto('/')
    { name: 'setup', testMatch: /auth\.setup\.ts/, use: { baseURL: SHOP } },
    {
      name: 'chromium',
      testIgnore: /the-internet\//,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: SHOP,
        storageState: '.auth/standard.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'the-internet', // лабораторна № 7: без входу й без збереженого стану
      testMatch: /the-internet\/.*\.spec\.ts/,
      timeout: 45_000,
      expect: { timeout: 10_000 },
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://the-internet.herokuapp.com',
        actionTimeout: 15_000,
      },
    },
  ],
});
