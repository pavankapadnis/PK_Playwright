const { expect, test } = require('../fixtures/login.fixture');
const ProductPage = require('../pages/ProductPage');

test('guests are redirected to sign in when opening the product catalog', async ({ page, localSite }) => {
  const productPage = new ProductPage(page);

  await productPage.open();

  await expect(page).toHaveURL(/\/index\.php(?:[?#]|$)/);
  await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
});
