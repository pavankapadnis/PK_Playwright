const { defineConfig } = require('@playwright/test');
const { websiteUrl } = require('./Own_Palywright_Proj/testdata/site.data');

module.exports = defineConfig({
  testDir: './Own_Palywright_Proj/tests',
  workers: 1,
  use: {
    baseURL: websiteUrl,
    headless: false,
  },
  projects: [
    {
      name: 'Own_Palywright_Proj',
      use: {
        browserName: 'chromium',
        launchOptions: {
          args: ['--start-maximized'],
        },
        viewport: null,
      },
    },
  ],
});
