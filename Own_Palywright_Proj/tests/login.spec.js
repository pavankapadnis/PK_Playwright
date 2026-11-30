const { expect, test } = require('../fixtures/login.fixture');
const AdminLoginPage = require('../pages/AdminLoginPage');
const LoginPage = require('../pages/LoginPage');
const { credentials } = require('../testdata/login.data');

function skipWithoutCredentials(testInfo, userCredentials, userType) {
  if (!userCredentials.email.trim() || !userCredentials.password) {
    testInfo.skip(true, `Add the ${userType} email and password to testdata/login.data.js.`);
  }
}

test('login page exposes its sign-in fields and navigation', async ({ loginPage }) => {
  await expect(loginPage.region).toBeVisible();
  await expect(loginPage.brandLink).toHaveAttribute('href', 'index.php');
  await expect(loginPage.illustration).toHaveAttribute('alt', /.+/);
  await expect(loginPage.heading).toBeVisible();
  await expect(loginPage.description).toBeVisible();
  await expect(loginPage.form).toBeVisible();
  await expect(loginPage.csrfToken).toHaveCount(1);
  await expect(loginPage.email).toHaveAttribute('type', 'email');
  await expect(loginPage.email).toHaveAttribute('required', '');
  await expect(loginPage.password).toHaveAttribute('type', 'password');
  await expect(loginPage.password).toHaveAttribute('required', '');
  await expect(loginPage.signInButton).toBeVisible();
  await expect(loginPage.adminSignInLink).toHaveAttribute('href', 'admin-login.php');
  await expect(loginPage.signUpPrompt).toBeVisible();
  await expect(loginPage.signUpLink).toHaveAttribute('href', 'register.php');
  await expect(loginPage.moreNavigation).toBeVisible();
  await expect(loginPage.aboutLink).toHaveAttribute('href', 'about.php');
  await expect(loginPage.contactLink).toHaveAttribute('href', 'contact.php');
  await expect(loginPage.footer).toBeVisible();
});

test('normal user can sign in and access the product page', async ({ loginPage }, testInfo) => {
  skipWithoutCredentials(testInfo, credentials.normalUser, 'normal user');

  await loginPage.signIn(credentials.normalUser.email, credentials.normalUser.password);

  await expect(loginPage.page).toHaveURL(/\/products\.php(?:[?#]|$)/);
  await expect(loginPage.page.getByRole('main')).toBeVisible();
  await expect(loginPage.page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
});

test('admin link opens the administrator sign-in form', async ({ loginPage }) => {
  await loginPage.adminSignInLink.click();

  const adminLoginPage = new AdminLoginPage(loginPage.page);
  await expect(loginPage.page).toHaveURL(/\/admin-login\.php(?:[?#]|$)/);
  await expect(adminLoginPage.region).toBeVisible();
  await expect(adminLoginPage.heading).toBeVisible();
  await expect(adminLoginPage.email).toHaveAttribute('type', 'email');
  await expect(adminLoginPage.email).toHaveAttribute('required', '');
  await expect(adminLoginPage.password).toHaveAttribute('type', 'password');
  await expect(adminLoginPage.password).toHaveAttribute('required', '');
  await expect(adminLoginPage.signInButton).toBeVisible();
  await expect(adminLoginPage.returnToStorefrontLink).toHaveAttribute('href', 'index.php');
});

test('admin user can sign in from the administrator login form', async ({ loginPage }, testInfo) => {
  skipWithoutCredentials(testInfo, credentials.adminUser, 'admin user');

  await loginPage.adminSignInLink.click();
  const adminLoginPage = new AdminLoginPage(loginPage.page);
  await adminLoginPage.signIn(credentials.adminUser.email, credentials.adminUser.password);

  await expect(loginPage.page).not.toHaveURL(/\/admin-login\.php(?:[?#]|$)/);
  await expect(loginPage.page.getByRole('main')).toBeVisible();
});
