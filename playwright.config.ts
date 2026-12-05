import { defineConfig, devices } from '@playwright/test';

import { STATIC_ARTIFACT_MODE, TEST_BASE_PATH } from './tests/e2e/support/paths';

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: Boolean(process.env.CI),
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : '55%',
  timeout: 45_000,
  expect: {
    timeout: 8_000,
  },
  reporter: 'line',
  use: {
    baseURL: `http://127.0.0.1:4173${TEST_BASE_PATH}`,
    headless: true,
    launchOptions: {
      args: ['--use-gl=angle', '--use-angle=swiftshader-webgl', '--enable-unsafe-swiftshader'],
    },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'desktop-chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'mobile-chromium',
      use: {
        ...devices['Pixel 7'],
      },
    },
  ],
  webServer: {
    command: STATIC_ARTIFACT_MODE ? 'yarn serve:static' : 'yarn dev --host 127.0.0.1 --port 4173',
    env: {
      NUXT_APP_BASE_URL: TEST_BASE_PATH,
    },
    url: `http://127.0.0.1:4173${TEST_BASE_PATH}`,
    reuseExistingServer: !process.env.CI && !STATIC_ARTIFACT_MODE,
    timeout: 120_000,
  },
});
