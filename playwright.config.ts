import { defineConfig, devices } from '@playwright/test';

const uiBaseURL =
  process.env.UI_BASE_URL ?? 'https://sauce-demo.myshopify.com';
const petstoreApiBase =
  process.env.PETSTORE_API_BASE_URL ??
  'https://petstore3.swagger.io/api/v3';
const petstoreBaseURL = petstoreApiBase.endsWith('/')
  ? petstoreApiBase
  : `${petstoreApiBase}/`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium-desktop',
      testMatch: '**/ui/**/*.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: uiBaseURL,
      },
    },
    {
      name: 'chromium-mobile',
      testMatch: '**/ui/**/*.spec.ts',
      use: {
        ...devices['iPhone 13'],
        browserName: 'chromium',
        baseURL: uiBaseURL,
      },
    },
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.ts',
      use: {
        baseURL: petstoreBaseURL,
      },
    },
  ],
});
