// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const td = require('./tests/data/testData.json');

module.exports = defineConfig({
  testDir: './tests/specs',
  globalSetup: require.resolve('./tests/global-setup.js'),
  timeout: 90 * 1000,                 // one test max 90 s (site is slow sometimes)
  expect: { timeout: 15 * 1000 },
  fullyParallel: false,
  workers: 1,                         // tests share one user account -> run one by one
  retries: 1,                         // retry once if the site is slow / ad popup
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['allure-playwright', {
      resultsDir: 'allure-results',
      detail: true,                   // show test.step() in Allure
      suiteTitle: false,
      environmentInfo: {
        Application: td.baseURL,
        Browser: 'Chromium',
        OS: process.platform,
        Node: process.version,
      },
    }],
  ],
  use: {
    baseURL: td.baseURL,
    headless: true,
    viewport: { width: 1366, height: 768 },
    actionTimeout: 15 * 1000,
    navigationTimeout: 45 * 1000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    acceptDownloads: true,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
