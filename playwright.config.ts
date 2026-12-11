import { defineConfig, devices } from '@playwright/test';

const SHOP = 'https://www.saucedemo.com';
const AUTH = '.auth/standard.json';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  // Режим конвеєра вмикається змінною CI (її задає Docker-образ і GitHub Actions)
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }], ['allure-playwright']],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    { name: 'setup', testMatch: /auth\.setup\.ts/, use: { baseURL: SHOP } },
    {
      name: 'chromium',
      testIgnore: /the-internet\//,
      use: { ...devices['Desktop Chrome'], baseURL: SHOP, storageState: AUTH },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      testIgnore: /the-internet\//,
      use: { ...devices['Desktop Firefox'], baseURL: SHOP, storageState: AUTH },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      testIgnore: /the-internet\//,
      use: { ...devices['Desktop Safari'], baseURL: SHOP, storageState: AUTH },
      dependencies: ['setup'],
    },
    {
      name: 'the-internet',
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
