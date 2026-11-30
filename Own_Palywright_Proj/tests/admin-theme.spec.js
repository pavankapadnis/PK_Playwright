const { expect, test } = require('../fixtures/login.fixture');
const AdminDashboardPage = require('../pages/AdminDashboardPage');
const AdminLoginPage = require('../pages/AdminLoginPage');
const { credentials } = require('../testdata/login.data');
const { themes } = require('../testdata/theme.data');

test('admin changes the current storefront theme to the other theme', async ({ page, localSite }, testInfo) => {
  if (!credentials.adminUser.email.trim() || !credentials.adminUser.password) {
    testInfo.skip(true, 'Add the admin email and password to testdata/login.data.js.');
  }

  await page.goto('admin-login.php');
  const adminLoginPage = new AdminLoginPage(page);
  await adminLoginPage.signIn(credentials.adminUser.email, credentials.adminUser.password);
  await expect(page).toHaveURL(/\/admin\.php(?:[?#]|$)/);

  const adminDashboard = new AdminDashboardPage(page);
  await expect(adminDashboard.heading).toBeVisible();
  await expect(adminDashboard.appearanceHeading).toBeVisible();
  await expect(adminDashboard.themeOptions).toHaveCount(2);

  const currentTheme = await adminDashboard.selectedTheme.inputValue();
  expect([themes.classic, themes.noir]).toContain(currentTheme);
  const otherTheme = currentTheme === themes.classic ? themes.noir : themes.classic;

  await adminDashboard.themeOption(otherTheme).check();
  await expect(adminDashboard.themeOption(otherTheme)).toBeChecked();
  await adminDashboard.saveThemeButton.click();

  await expect(page).toHaveURL(/\/admin\.php(?:[?#]|$)/);
  await expect(adminDashboard.selectedTheme).toHaveValue(otherTheme);
  await expect(page.locator('html')).toHaveAttribute('data-theme', otherTheme);

  await page.reload();

  await expect(adminDashboard.selectedTheme).toHaveValue(otherTheme);
  await expect(page.locator('html')).toHaveAttribute('data-theme', otherTheme);
});
