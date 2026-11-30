const { test: base, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

const test = base.extend({
  localSite: async ({}, use, testInfo) => {
    if (process.env.CI && !process.env.FORM_FIELD_BASE_URL) {
      testInfo.skip(true, 'Set FORM_FIELD_BASE_URL in CI to run tests against the local site.');
    }

    await use();
  },

  loginPage: async ({ page, localSite }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await use(loginPage);
  },
});

module.exports = { test, expect };
